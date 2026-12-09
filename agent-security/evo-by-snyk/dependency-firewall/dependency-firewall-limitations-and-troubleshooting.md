---
description: Review coverage limits, failure behavior, and common connection issues.
last_reviewed: 2026-12-04
last_reviewed_source: reviewed
---

# Dependency Firewall limitations and troubleshooting

Use this page to plan around what Dependency Firewall does not cover, and to fix common connection and policy issues.

{% hint style="warning" %}
Dependency Firewall prevents risky packages on the install path. It does not inspect or remove installed packages. It does not replace vulnerability management, endpoint security, or code review.
{% endhint %}

## Best practices

* Use Known malware and Cooldown policies together for an extra layer of protection against novel attack patterns that are not immediately detected as malware.
* Use service account tokens for shared infrastructure.
* Manage package manager client configuration centrally and optionally pair it with direct-egress controls to prevent bypass to public upstream registries.
* Clear the private package repository cache after connecting the registry, and set a time to live (TTL) that reflects your risk tolerance, so that previously cached packages are within policy on the next install.


## Policy application failures

If the registry cannot apply the policy, it rejects the request with HTTP `403` and marks it `degraded`, with the reason `package temporarily unavailable`.

This occurs when the proxy cannot read policy, fetch or read upstream metadata, or apply policy. If malicious package intelligence is unavailable while the Known malware policy is enabled, affected versions are unverified and blocked.

Broad install failures with this reason need the same attention as any other outage. To confirm the cause of an individual request, open it in [Install requests](review-dependency-firewall-install-requests.md) and check whether a blocked install displays **Degraded** or a policy decision. You cannot filter or count degraded requests in the interface.

## Coverage limits

Enforcement applies only to traffic sent through the registry. It does not cover:

* Registry overrides, removed client configuration, or a different package tool.
* Direct traffic to public registries. Block direct egress separately.
* Local caches, existing installations, virtual environments, or warm private package repository caches.
* Ecosystems other than npm, PyPI, Go modules, and NuGet.

Deploy client configuration with fleet management. Bake it into CI images and base containers. Audit for drift.

## Private packages

The registry serves public upstream registries only. It does not serve private or commercial packages.

For npm, configure private scopes with their own registry. For PyPI, retain the private index as an `extra-index-url`. For Go modules, list private modules in `GOPRIVATE`. With `direct` after the Snyk registry in `GOPROXY`, Go fetches any other module the registry does not have from its origin, without policy evaluation. For NuGet, keep private feeds as package sources of their own. NuGet restores a package the Snyk registry does not have from them. To pin private package ID prefixes to their feed, use [package source mapping](https://learn.microsoft.com/nuget/consume-packages/package-source-mapping), and map every other package to the `nuget.org` source that points at the Snyk registry. With Artifactory or Nexus, use a virtual or group repository that combines private hosted packages with the registry remote.

## Registry protocol limits

The proxy supports only read operations.

| Ecosystem  | Supported paths                                                                                                                                                                                                                     |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| npm        | `GET /-/ping`, `GET /{package}`, `GET /{package}/-/{filename}`, `GET /-/v1/search`, and the audit endpoints `POST /-/npm/v1/security/advisories/bulk`, `POST /-/npm/v1/security/audits`, and `POST /-/npm/v1/security/audits/quick` |
| PyPI       | `GET /simple/{project}/` and `GET /files/{path}`                                                                                                                                                                                    |
| Go modules | `GET /{module}/@v/list`, `GET /{module}/@latest`, `GET /{module}/@v/{version}.{info,mod,zip}`, and `GET /{module}/@v/{query}.info`                                                                                                  |
| NuGet      | `GET /v3/index.json` and the resources it names: package versions and downloads (`PackageBaseAddress`), registration, search, autocomplete, vulnerability data, and repository signatures                                           |

For Go modules, the proxy also supports `GET /sumdb/{name}/supported` and relays checksum database `lookup`, `tile`, and `latest` requests for the configured database (`sum.golang.org` by default). Module paths and versions use Go's case encoding: an uppercase letter becomes `!` followed by its lowercase form. Branch, commit, and partial-version queries are supported for `.info` only.

For npm, search leaves out packages your policies block and shows each remaining package at its latest allowed version. `npm audit` reports vulnerability and malware advisories from Snyk, and so do the audit commands of pnpm, Yarn, and bun. For details, visit [npm vulnerability warnings](configure-dependency-firewall.md#npm-vulnerability-warnings).

For NuGet, the proxy accepts package IDs and versions in nuget.org's normalized lowercase form only, as nuget.org does. Registration is served as `registration5-gz-semver2`, which NuGet 4.3 and later read. Older clients still restore, but cannot use the commands that read registration, such as `dotnet list package --outdated`.

All other paths return `404`. Publishing is not supported for any ecosystem. For npm, the proxy does not support dist-tag management, login, `whoami`, or single-version metadata. For PyPI, it does not support the root index, the Warehouse JSON API, or XML-RPC.

Point unsupported workflows at the public upstream registry.

## Additional limitations

### Macs set up by the Snyk installer

The installer configures npm, pnpm, bun, pip, Go, and NuGet. Other package managers, such as Yarn, uv, and Poetry, read configuration of their own and keep installing from wherever they did before.

* Go fetches some modules from their origin. The installer sets `GOPROXY` to the Snyk registry followed by `direct`. Go fetches modules that match `GOPRIVATE` or `GONOPROXY`, and modules the Snyk registry does not have, straight from their origin without policy evaluation. A version that a policy blocks stays blocked. For details, visit [Private packages](#private-packages).
* NuGet installs from company feeds without policy evaluation. NuGet takes a package from any source that has it, so the Snyk registry does not screen packages that a company feed also serves. A company feed that mirrors nuget.org can serve a version that a policy blocks, and Snyk still reports NuGet as protected. To cover company feeds, have them pull nuget.org through the Snyk registry.
* A NuGet configuration with only company feeds is not configured. If the user NuGet configuration has no `nuget.org` source, the installer writes nothing for NuGet and reports a conflict that names the file (Snyk CLI exit code `78`). NuGet stays unprotected until the company feeds pull nuget.org through the Snyk registry, or you add the `nuget.org` source back and the installer configures it the next time it runs.
* Version 1.3.11 of bun sends the registry credential to the public npm registry. When bun 1.3.11 resolves a package, as `bun add` does, it downloads the package from registry.npmjs.org with the registry credential attached. Installs are still screened. Upgrade to bun 1.4.5, which sends it only to the Snyk registry.
* A pnpm or bun lockfile install skips the Snyk registry. The installer configures a registry URL that keeps public registry URLs in lockfiles, so pnpm and bun record each package's download URL on registry.npmjs.org, and an install from the lockfile does not ask the Snyk registry. A version blocked after it was locked, for example one later found malicious, still installs.

### Unknown publication dates

Cooldown policies allow versions without a trusted publication date and record the unknown age. npm and PyPI usually provide publication dates. For Go modules, the age starts at the time Snyk first indexed the version, rather than the timestamp claimed in the module's `.info` response. If Snyk has no timestamp, the age is unknown and the version is allowed unless its `.info` timestamp already shows that it is too young. Keep checksum verification enabled. Go's `go.sum` and checksum database checks still apply.

For NuGet, the age starts when the version became installable on nuget.org: the later of its push and its appearance in the nuget.org catalog. If Snyk has no date for a version, Snyk allows the version and records its age as unknown, unless its registration `published` date already shows that it is too young.

### Cooldown skips for vulnerability fixes

A Cooldown policy that skips vulnerability fixes serves only the exact version an advisory names as its fix. A release published after the fix waits for the cooldown to end. For Go modules, only an advisory that names the module itself counts. An advisory that names a package inside the module does not, so the fix waits for the cooldown to end. For details, visit [Skip the cooldown for vulnerability fixes](manage-dependency-firewall-policies.md#skip-the-cooldown-for-vulnerability-fixes).

### PyPI file hosts

PyPI downloads resolve against `files.pythonhosted.org`. Projects that use another file host return `404`.

### npm dist-tags

If `latest` points to a blocked version, the proxy repoints it to the highest allowed stable version. If no stable version is allowed, it removes `latest`. It removes other dangling tags instead of repointing them.

### Policy limits

* Create one Known malware, Cooldown, Unmaintained package, and Exception list policy per ecosystem.
* Avoid exception list entries for known-malware blocks. Use them only to address a confirmed false positive.
* Add up to 100 packages and 50 exact versions per package to an exception list.
* Scope policy by Tenant, not Organization, Project, or repository.

## Troubleshooting

| Symptom                             | Cause and fix                                                                                                                                           |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `401` or `403` on every request     | Confirm the token. For npm, ensure the `_authToken` host and path exactly match the registry URL, including the trailing slash.                         |
| `401` on a Mac the installer set up | The Mac was removed, or its registry credential expired. Register the Mac again, or rerun the policy. The `dotnet` CLI shows `NU1301`.                   |
| `404` for an existing package       | The package is private or internal. For npm, configure a scoped registry. For PyPI, add an `extra-index-url`. For NuGet, keep the private feed as a package source. For Go, list the module in `GOPRIVATE`. |
| `403 policy denied`                 | A policy blocked the version. Review the message for your ecosystem in [Block messages by ecosystem](developer-experience-with-dependency-firewall.md#block-messages-by-ecosystem). |
| NuGet `NU1102` for a pinned version | A policy blocked the version, so the registry left it out of the version list. Review the package in **Install requests**.                              |
| Installer does not configure NuGet  | The user NuGet configuration has no `nuget.org` source. For details, visit [Macs set up by the Snyk installer](#macs-set-up-by-the-snyk-installer).     |
| NuGet installs a blocked version    | A source that still points at nuget.org, or a private feed that proxies nuget.org, served it. Point the source at the Snyk registry, keeping its name. To stop a repository's `nuget.config` adding nuget.org back, block `api.nuget.org` at the network. |
| A prior build now fails for malware | Snyk identified the version as malicious. Replace the dependency. Waiting does not unblock it.                                                          |
| Go `403 refused by the upstream`    | The public Go module mirror refused the module, for example as malicious. Replace the module. Go does not fall back to `direct` after a `403`.          |
| A version is missing from the index | Policy filtered it. Review the package in **Install requests**.                                                                                         |
| A security fix is still held by Cooldown | The skip serves only the exact version an advisory names, at or above the policy **Minimum severity**, on a **Block** cooldown. For details, visit [Skip the cooldown for vulnerability fixes](manage-dependency-firewall-policies.md#skip-the-cooldown-for-vulnerability-fixes). |
| No install request appears          | Traffic is not reaching the proxy. Check the client registry configuration and caches.                                                                  |
| Installs are never blocked          | Confirm policies are enabled and use **Block**, not **Warn**. Confirm that no exception list entry is placed above the blocking policy in the policy order. |
| Publishing fails                    | The proxy does not support publishing. Use the public upstream registry.                                                                                |
| `502 upstream registry error`       | The public registry is unavailable or returned an error. Retry and check its status page.                                                               |
