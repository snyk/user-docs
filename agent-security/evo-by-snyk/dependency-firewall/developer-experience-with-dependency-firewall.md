---
description: Understand allowed and blocked package installs.
last_reviewed: 2026-12-04
last_reviewed_source: reviewed
---

# Developer experience with Dependency Firewall

Compliant installs behave like installs from the public registry. When a policy blocks a version, the Snyk registry tells the package manager why, in the form that each package manager can display.

## Filtered versions

Blocked versions are removed from metadata before the resolver sees them. Standard installs resolve to the newest allowed version.

```console
$ npm install express
added 68 packages in 3s
```

For npm, `npm view express version` and `express@latest` reflect the allowed `latest` tag.

## Direct version requests

A lockfile, pinned dependency, or cache can request an exact blocked version. The registry rejects the download with HTTP `403` and a reason. npm, PyPI, NuGet, and Go modules share these reasons:

| Policy               | Reason                                                                   |
| -------------------- | ------------------------------------------------------------------------ |
| Known malware        | `version is known to be malicious`                                       |
| Known malware        | `version was detected as malicious by Snyk`                              |
| Known malware        | `package was removed from npm as malware; only a placeholder remains`    |
| Known malware        | `version could not be verified as safe`                                  |
| Cooldown             | `version is younger than the minimum allowed age`                        |
| Unmaintained package | `package has not had a release in the last 12 months`                    |
| None                 | `package temporarily unavailable`                                        |

The first Known malware reason is a third-party disclosure, and the second is malware detection by Snyk, which applies to npm and PyPI. The placeholder reason applies to npm only. The Unmaintained package reason names the configured threshold. `package temporarily unavailable` means the registry could not apply the policy. For details, visit [Policy application failures](dependency-firewall-limitations-and-troubleshooting.md#policy-application-failures).

## Block messages by ecosystem

| Ecosystem  | A blocked version is filtered from metadata                           | An exact blocked version is requested                     |
| ---------- | --------------------------------------------------------------------- | --------------------------------------------------------- |
| npm        | npm prints an npm notice that names the policy and the next step.     | `403` with the same sentence as the notice, and a JSON body. |
| PyPI       | pip and uv report that no matching version exists.                    | `403` with a JSON body.                                   |
| NuGet      | `dotnet restore` reports `NU1102`, or uses another version.           | `403` with a text reason.                                 |
| Go modules | Go resolves `@latest` and version queries to an allowed version.      | `403` with a text reason, which Go prints.                |

### npm

When a policy blocks the newest version of a package, or every version, the registry sends an npm notice with the package metadata. The npm CLI prints it. The notice names the policy, the setting the version failed, and the next step.

An install that resolves to an older allowed version succeeds, and the notice explains why npm did not install the newest one:

```console
$ npm install left-pad
npm notice [Snyk Dependency Firewall] Blocked left-pad@1.3.0: it violates your Cooldown policy because it was published less than 7 days ago. Newest allowed version is 1.2.0.

added 1 package in 1s
```

An install that pins the blocked version fails with `ETARGET`, and the notice explains the missing version:

```console
$ npm install left-pad@1.3.0
npm notice [Snyk Dependency Firewall] Blocked left-pad@1.3.0: it violates your Cooldown policy because it was published less than 7 days ago. Newest allowed version is 1.2.0.
npm error code ETARGET
npm error notarget No matching version found for left-pad@1.3.0.
```

When every version is blocked, the install fails with `ENOVERSIONS`, and the notice ends with instructions:

```console
$ npm install some-typosquat
npm notice [Snyk Dependency Firewall] Blocked every version of some-typosquat: it violates your Known malware policy because Snyk identified it as malicious. No version is allowed. Choose another package or ask your Snyk admin for an exception.
npm error code ENOVERSIONS
```

The notice has three parts:

| Part        | Text                                                                                                                                           |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Subject     | `Blocked <package>@<version>` when the newest version is blocked, or `Blocked every version of <package>`.                                    |
| Reason      | The policy and the setting the version failed. For details, visit [npm notice reasons](#npm-notice-reasons).                                  |
| Next step   | `Newest allowed version is <version>.`, or `Only prerelease versions are allowed.`, or, when every version is blocked, the instructions.     |

The notice always explains the newest version, because the registry answers before it knows which version npm wants. An install that pins an older blocked version fails with `ETARGET`, and the notice, if there is one, names the newest version. npm prints no notice when a policy blocks only older versions, or when the policy is set to **Warn**.

npm and npx print npm notices. pnpm, Yarn, and bun ignore them and report only their own error for a missing version, for example `[ERR_PNPM_NO_MATCHING_VERSION] No matching version found for left-pad@1.3.0`.

#### npm notice reasons

| Policy               | Reason in the notice                                                                                             |
| -------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Known malware        | `it violates your Known malware policy because Snyk identified it as malicious`                                  |
| Known malware        | `it violates your Known malware policy because Snyk detected it as malicious`                                    |
| Known malware        | `it violates your Known malware policy because npm removed it as malware and only a placeholder remains`         |
| Known malware        | `it violates your Known malware policy because Snyk could not verify it is free of malware`                      |
| Cooldown             | `it violates your Cooldown policy because it was published less than 7 days ago`                                 |
| Unmaintained package | `it violates your Unmaintained package policy because its latest release was published more than 12 months ago`  |

The Cooldown and Unmaintained package reasons name the configured threshold.

#### Lockfile installs

A lockfile install downloads the exact version without reading the package metadata, so npm prints no notice. The registry rejects the download with `403`, and npm prints the same sentence as its error:

```console
$ npm ci
npm error code E403
npm error 403 403 Forbidden - GET https://<regional-host>/hidden/tenants/<tenant-id>/registry/npm/left-pad/-/left-pad-1.3.0.tgz - [Snyk Dependency Firewall] Blocked left-pad@1.3.0: it violates your Cooldown policy because it was published less than 7 days ago. Newest allowed version is 1.2.0.
```

The response body carries the sentence in `error`, with the reason and the matched policy for tools that read it:

```json
{
  "error": "[Snyk Dependency Firewall] Blocked left-pad@1.3.0: it violates your Cooldown policy because it was published less than 7 days ago. Newest allowed version is 1.2.0.",
  "ecosystem": "npm",
  "package": "left-pad",
  "version": "1.3.0",
  "reason": "version is younger than the minimum allowed age",
  "matched_rules": ["cooldown-npm"]
}
```

pnpm, bun, and Yarn 2 and later print only the status, for example `[ERR_PNPM_FETCH_403] GET …/left-pad-1.3.0.tgz: Forbidden - 403`. Inspect the request in **Install requests** to see the matched rule.

Rule IDs identify the configured policy. Policies created in the UI use IDs such as `malware-npm`, `cooldown-npm`, or `unmaintained-npm`.

#### Customize the npm instructions

When a policy blocks every version of a package, the notice ends with instructions for the developer. The default is `No version is allowed. Choose another package or ask your Snyk admin for an exception.` An administrator can replace it for each npm policy, for example to name the channel where developers request an exception.

1. In Evo, navigate to **Application Supply Chain** > **Policies**.
2. Open an npm policy with the **Block** action: Known malware, Cooldown, or Unmaintained package.
3. Under **Message**, review the preview of the notice that npm prints.
4. Turn on **Customize instructions** and enter your text. The preview shows it in place of the default.
5. Click **Save changes**.

```console
npm notice [Snyk Dependency Firewall] Blocked every version of some-typosquat: it violates your Known malware policy because Snyk identified it as malicious. Report this in #security-help and do not retry the install.
```

Instructions can have up to 500 characters and must use printable ASCII characters only, because npm cannot display other characters in a notice. To return to the default, turn off **Customize instructions**. **Policy history** records each change.

Instructions apply to npm only, and only when no version of the package is allowed. When an allowed version exists, the notice names it instead. When several policies block versions of one package, npm prints the instructions of the policy that blocks the most versions.

### PyPI

pip and uv read the package index, and the registry leaves blocked files out of it. A pinned blocked version fails as a version that does not exist:

```console
$ pip install example-package==2.0.1
ERROR: Could not find a version that satisfies the requirement example-package==2.0.1 (from versions: 1.9.0, 2.0.0)
ERROR: No matching distribution found for example-package==2.0.1
```

None of these package managers displays the policy reason. Inspect the request in **Install requests** to see the matched rule.

A direct download of a blocked file, for example from a lockfile that records file URLs, returns `403` with a JSON body:

```json
{
  "error": "policy denied",
  "ecosystem": "pypi",
  "package": "example-package",
  "version": "2.0.1",
  "reason": "version was detected as malicious by Snyk",
  "matched_rules": ["malware-pypi"]
}
```

### NuGet

NuGet reads the version list first, and the registry leaves blocked versions out of it. So `dotnet restore` rarely downloads a blocked version, and the result depends on how the project references the package:

| `PackageReference`                             | Result                                                                                  |
| ---------------------------------------------- | --------------------------------------------------------------------------------------- |
| An exact version, `Version="[1.1.0]"`, blocked | Restore fails with `NU1102: Unable to find package`, naming the nearest allowed version. |
| A minimum version, `Version="1.1.0"`, blocked  | Restore uses the lowest allowed version above it and warns `NU1603`.                    |
| A floating version, `Version="1.*"`            | Restore uses the highest allowed version.                                               |

For an exact version that a policy blocks, `dotnet restore` reports:

```text
error: NU1102: Unable to find package SixLabors.ImageSharp with version (= 3.2.1)
error:   - Found 52 version(s) in nuget.org [ Nearest version: 4.0.0 ]
```

The source is still named `nuget.org`, because it keeps its name when it points at the Snyk registry. `NU1102` does not include the policy reason. Inspect the request in **Install requests** to see the matched rule. A direct download of a blocked package returns HTTP `403` with a text response such as `blocked by Snyk policy: version is younger than the minimum allowed age`.

### Go modules

The registry returns `403` with a text reason, which Go prints as the server response:

```text
go: golang.org/x/exp@v0.0.0-20261128033645-f63ec7c7eed0: reading …/registry/golang/…/@v/….info: 403 Forbidden
    server response: blocked by Snyk policy: version is younger than the minimum allowed age
```

The response does not name the policy. Inspect the request in **Install requests** to see the matched rule.

If the public Go module mirror refuses a module itself, for example because it considers the module malicious, the client receives `403` with the mirror's reason:

```text
go: github.com/example/module@v1.3.1: reading …/@v/v1.3.1.info: 403 Forbidden
    server response: refused by the upstream module proxy: SECURITY ERROR The module proxy considers this module to be malicious …
```

Go does not fall back to `direct` after this response. Remove or replace the module.

## Resolve blocked installs

1. Check the message for the policy and reason. If it does not name them, open the request in **Install requests**.
2. For a Cooldown block, use a previous release or wait for the cooldown. The version becomes installable automatically.
3. For a Known malware block, remove the dependency or replace it. If it is transitive, update the direct dependency that requires it.
4. For an Unmaintained package block, choose a maintained alternative or ask an administrator to review the age threshold or an exception list entry. Installing an older version of the same package does not avoid this policy.
5. For urgent cooldown blocks, an administrator can shorten the cooldown, use warn mode, or add an exception list entry. If the blocked version is the fix that a security advisory names, an administrator can let it skip the cooldown. For details, visit [Skip the cooldown for vulnerability fixes](manage-dependency-firewall-policies.md#skip-the-cooldown-for-vulnerability-fixes).

{% hint style="warning" %}
Escalate known-malware blocks. A typosquat can indicate a typo or generated package name. A compromised existing dependency can affect other projects and environments.
{% endhint %}
