---
description: Configure machines, CI/CD pipelines, and private package repositories to use the Snyk registry.
last_reviewed: 2026-12-04
last_reviewed_source: reviewed
---

# Configure Dependency Firewall

Dependency Firewall is part of Evo Application Supply Chain. Configure package manager clients on machines and in continuous integration/continuous delivery (CI/CD) pipelines, or private package repositories, to route npm, PyPI, NuGet, and Go module requests through the Snyk registry.

## Prerequisites

* A Snyk Tenant with Evo access.
* Your Tenant ID. This UUID appears in endpoint URLs in Evo under **Application Supply Chain** > **Connections**.
* A Snyk credential for registry requests. Use an API token, personal access token (PAT), or service account token.

{% hint style="info" %}
**Choose a credential**

Use an API token or [personal access token](https://docs.snyk.io/developer-tools/snyk-api/authentication-for-api/personal-access-tokens-pats) on a personal machine. Use a [service account](https://docs.snyk.io/platform-administration/service-accounts/service-accounts) token for CI/CD pipelines, managed fleets, Artifactory, and Nexus. On Macs you manage with Jamf Pro, use a fleet key instead. For details, visit [Deploy Dependency Firewall with Jamf Pro](deploy-dependency-firewall-with-jamf-pro.md).
{% endhint %}

## Registry endpoints

The registry uses these endpoint patterns. Replace `<regional-host>` with the host shown on **Application Supply Chain** > **Connections**. Replace `<tenant-id>` with your Tenant ID.

| Package ecosystem | API endpoint                                                                         |
| ----------------- | ------------------------------------------------------------------------------------ |
| npm               | `https://<regional-host>/hidden/tenants/<tenant-id>/registry/npm/`                   |
| PyPI              | `https://<regional-host>/hidden/tenants/<tenant-id>/registry/pypi/simple/`           |
| Go modules        | `https://<regional-host>/hidden/tenants/<tenant-id>/registry/golang/`                |
| NuGet             | `https://<regional-host>/hidden/tenants/<tenant-id>/registry/nuget/v3/index.json`    |

{% hint style="warning" %}
Use the URLs under **Application Supply Chain** > **Connections**. Hosts differ by region. The page includes your Tenant ID and ready-to-paste configuration.
{% endhint %}

## Configure a package manager client

Use this option for developer machines and containers. For pipelines, visit [Configure a package manager client in CI/CD](#configure-a-package-manager-client-in-ci-cd). You can also deploy this configuration through mobile device management (MDM). On Macs you manage with Jamf Pro, the Snyk installer writes this configuration for the user who is logged in, and you do not need to distribute a Snyk token. For details, visit [Deploy Dependency Firewall with Jamf Pro](deploy-dependency-firewall-with-jamf-pro.md).

{% tabs %}
{% tab title="npm, pnpm, bun" %}
Add the registry URL and credential to `.npmrc`. Use a project-level file for one repository. Use `~/.npmrc` for the whole machine.

```ini
registry=https://<regional-host>/hidden/tenants/<tenant-id>/registry/npm/
//<regional-host>/hidden/tenants/<tenant-id>/registry/npm/:_authToken=<SNYK_TOKEN>
always-auth=true
```

{% hint style="warning" %}
Do not commit a token. Keep it in `~/.npmrc`, or reference `${SNYK_TOKEN}`. Commit only the `registry=` line to a project `.npmrc`.
{% endhint %}

Vulnerability warnings from `npm install` and `npm audit` keep working, from vulnerability and malware advisories from Snyk. Each advisory links to `security.snyk.io`. For details, visit [npm vulnerability warnings](#npm-vulnerability-warnings).
{% endtab %}

{% tab title="pip, uv" %}
PyPI uses HTTP Basic authentication. Use `snyk` as the username and your Snyk token as the password. Add this index to `pip.conf`:

```ini
[global]
index-url = https://snyk:<SNYK_TOKEN>@<regional-host>/hidden/tenants/<tenant-id>/registry/pypi/simple/
```

Store `pip.conf` in `~/.config/pip/pip.conf` on Linux, `~/Library/Application Support/pip/pip.conf` on macOS, or `%APPDATA%\pip\pip.ini` on Windows. uv also accepts `UV_DEFAULT_INDEX`, or `UV_INDEX_URL` in older versions.

{% hint style="warning" %}
Embedding a token in `index-url` risks exposing it. In shared environments, use `~/.netrc` or a [keyring](https://pip.pypa.io/en/stable/topics/authentication/). Keep the plain index URL in `pip.conf`.
{% endhint %}
{% endtab %}

{% tab title="Go modules" %}
Set the Snyk registry as the Go module proxy, followed by `direct`:

```bash
go env -w GOPROXY="https://<regional-host>/hidden/tenants/<tenant-id>/registry/golang/,direct"
```

This replaces `https://proxy.golang.org` in Go's default, `https://proxy.golang.org,direct`. Go fetches a module from its origin only when the Snyk registry answers `404` or `410`, so private modules keep building. Snyk does not evaluate policies for a module that Go fetches from its origin. A blocked version is always `403`, which Go does not fall back from.

Go uses HTTP Basic authentication. Add the regional host and your Snyk credential to `~/.netrc` (or `%USERPROFILE%\_netrc` on Windows):

```
machine <regional-host>
login snyk
password <SNYK_TOKEN>
```

On macOS and Linux, restrict access to the credentials file:

```bash
chmod 600 ~/.netrc
```

Keep credentials out of `GOPROXY` and committed files.

Leave `GOSUMDB` at its default and never set it to `off`. The proxy relays requests for the configured checksum database, and the checksum database is what verifies a module fetched from its origin.

List private modules in `GOPRIVATE`, for example `go env -w GOPRIVATE="github.com/<your-org>/*"`. Go then fetches them directly without asking the Snyk registry or the checksum database.

Do not separate entries with `|`. It falls back after any error, including a policy block. Do not add another proxy to `GOPROXY`. The Snyk registry serves public modules only, so a private module proxy belongs in `GOPRIVATE`.
{% endtab %}

{% tab title="dotnet (NuGet)" %}
NuGet uses HTTP Basic authentication. Use `snyk` as the username and your Snyk token as the password. Point your `nuget.org` package source at the Snyk registry, keeping its name:

```bash
dotnet nuget update source nuget.org --source https://<regional-host>/hidden/tenants/<tenant-id>/registry/nuget/v3/index.json --username snyk --password <SNYK_TOKEN> --store-password-in-clear-text
```

Because the source keeps its name, package source mapping and anything else that names `nuget.org` keep working, and private feeds stay enabled. If another source also points at `https://api.nuget.org/v3/index.json`, update it the same way. If you have no `nuget.org` source, run `dotnet nuget add source` with the same options and `--name nuget.org`.

The dotnet CLI encrypts a stored password only on Windows. On macOS and Linux, it stores the password only with `--store-password-in-clear-text`, so the command uses that option on every platform.

To configure one solution or repository instead, add a `nuget.config` next to it:

```xml
<?xml version="1.0" encoding="utf-8"?>
<configuration>
  <packageSources>
    <clear />
    <add key="nuget.org" value="https://<regional-host>/hidden/tenants/<tenant-id>/registry/nuget/v3/index.json" />
  </packageSources>
  <packageSourceCredentials>
    <nuget.org>
      <add key="Username" value="snyk" />
      <add key="ClearTextPassword" value="<SNYK_TOKEN>" />
    </nuget.org>
  </packageSourceCredentials>
</configuration>
```

`<clear />` removes every source inherited from another configuration file, and the `nuget.org` key now names the Snyk registry.

{% hint style="warning" %}
Do not leave any enabled package source pointing at nuget.org. NuGet queries every source it has, and installs a version that Snyk refuses from any source that still points at nuget.org. A private feed that also proxies nuget.org lets packages bypass the Snyk registry in the same way. Remove nuget.org from its upstreams, or point them at the Snyk registry. A repository's `nuget.config` can add nuget.org back. To stop that, block `api.nuget.org` at the network.

Do not commit a token. Keep the `<packageSourceCredentials>` section in your user-level NuGet configuration, which NuGet also reads, and commit only the `<packageSources>` section.
{% endhint %}

Vulnerability warnings from `dotnet restore` (NuGetAudit) keep working, from vulnerability data from Snyk. Each warning links to the advisory on `security.snyk.io`.
{% endtab %}
{% endtabs %}

## Configure a package manager client in CI/CD

A pipeline uses the same client configuration as a machine. The difference is the credential: a pipeline has no user, so it authenticates with a [service account](https://docs.snyk.io/platform-administration/service-accounts/service-accounts) token that your CI system stores as a secret and passes to the jobs that install packages.

1. Create a service account in Snyk and copy its token. Snyk shows the token only once. The Tenant Admin, Tenant Member, and Tenant Viewer roles include registry access by default. A service account with a custom role needs the `tenant.supplychain.registry.read` permission.
2. Store the token as a secret in your CI system, and grant the secret to the repositories whose pipelines install packages.
3. In each job, pass the secret to the install steps as the `SNYK_TOKEN` environment variable.
4. Before the first install step, write the client configuration from `SNYK_TOKEN`.

{% hint style="warning" %}
Use one service account for pipelines, separate from the tokens people use on their machines, so that you can rotate it without affecting developers. Do not print the token, commit it, or copy it into a container image layer. For `docker build`, pass it as a [build secret](https://docs.docker.com/build/building/secrets/).
{% endhint %}

To limit the token to registry requests, create a role that has only the `tenant.supplychain.registry.read` permission, then create a service account that has only that role.

### Grant the token to a pipeline

{% tabs %}
{% tab title="GitHub Actions" %}
1. To grant the token to one repository, open the repository and navigate to **Settings** > **Secrets and variables** > **Actions**, then click **New repository secret**. Name it `SNYK_TOKEN` and paste the service account token.
2. To grant the token to several repositories, create an organization secret under the organization's **Settings** > **Secrets and variables** > **Actions**. Set **Repository access** to **Selected repositories** and select the repositories that install packages.
3. Pass the secret to the steps that configure the client, with `env`. A workflow reads a secret only when it names it.

```yaml
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - name: Configure the Snyk registry
        env:
          SNYK_TOKEN: ${{ secrets.SNYK_TOKEN }}
        run: |
          npm config set registry "https://<regional-host>/hidden/tenants/<tenant-id>/registry/npm/"
          npm config set "//<regional-host>/hidden/tenants/<tenant-id>/registry/npm/:_authToken" "${SNYK_TOKEN}"
      - run: npm ci
```

GitHub does not pass secrets to workflows that a pull request from a fork triggers, so installs in those runs fail with `401`. Dependabot reads its own secrets: add `SNYK_TOKEN` under **Settings** > **Secrets and variables** > **Dependabot** for the workflows that Dependabot pull requests trigger.
{% endtab %}

{% tab title="CircleCI" %}
1. To grant the token to several projects, navigate to **Organization Settings** > **Contexts** and create a context, for example `snyk-dependency-firewall`. Add an environment variable named `SNYK_TOKEN` with the service account token. To limit which projects can use the context, add a project restriction or a security group.
2. To grant the token to one project, navigate to **Project Settings** > **Environment Variables** and add `SNYK_TOKEN` there instead.
3. Name the context on each job that installs packages. A project environment variable needs no change to the configuration.

```yaml
version: 2.1

jobs:
  build:
    docker:
      - image: cimg/node:22.11
    steps:
      - checkout
      - run:
          name: Configure the Snyk registry
          command: |
            npm config set registry "https://<regional-host>/hidden/tenants/<tenant-id>/registry/npm/"
            npm config set "//<regional-host>/hidden/tenants/<tenant-id>/registry/npm/:_authToken" "${SNYK_TOKEN}"
      - run: npm ci

workflows:
  build:
    jobs:
      - build:
          context: snyk-dependency-firewall
```

CircleCI does not pass contexts or project environment variables to builds of pull requests from forks unless you enable **Pass secrets to builds from forked pull requests**. Without the token, installs in those builds fail with `401`.
{% endtab %}

{% tab title="Other CI systems" %}
1. Store the service account token in your CI system's secret store as a masked secret. Scope it to the projects or pipelines that install packages. Examples are a masked CI/CD variable on a GitLab group or project, a Jenkins secret text credential, and a secret variable in an Azure Pipelines variable group.
2. Expose the secret to the install job as the `SNYK_TOKEN` environment variable. Do not expose it to jobs that run untrusted code, such as builds of pull requests from forks.
3. Run the commands for your package manager from [Write the client configuration](#write-the-client-configuration) before the first install step.
{% endtab %}
{% endtabs %}

### Write the client configuration

Run these commands in the job before the first install step. Each one reads the token from `SNYK_TOKEN`. The GitHub Actions and CircleCI examples use the npm commands. Replace them with the commands for your package manager.

{% tabs %}
{% tab title="npm, pnpm, bun" %}
```bash
npm config set registry "https://<regional-host>/hidden/tenants/<tenant-id>/registry/npm/"
npm config set "//<regional-host>/hidden/tenants/<tenant-id>/registry/npm/:_authToken" "${SNYK_TOKEN}"
```

The commands write the user `.npmrc`, which pnpm and bun also read.
{% endtab %}

{% tab title="pip, uv" %}
```bash
export PIP_INDEX_URL="https://snyk:${SNYK_TOKEN}@<regional-host>/hidden/tenants/<tenant-id>/registry/pypi/simple/"
export UV_DEFAULT_INDEX="${PIP_INDEX_URL}"
export UV_INDEX_URL="${PIP_INDEX_URL}"
```

uv reads `UV_DEFAULT_INDEX`. Older versions read `UV_INDEX_URL`, so the commands set both.

An exported variable lasts for one step. To set it for every later step, append it to `$GITHUB_ENV` in GitHub Actions or to `$BASH_ENV` in CircleCI.
{% endtab %}

{% tab title="Go modules" %}
```bash
go env -w GOPROXY="https://<regional-host>/hidden/tenants/<tenant-id>/registry/golang/,direct"
printf 'machine <regional-host>\nlogin snyk\npassword %s\n' "${SNYK_TOKEN}" >> ~/.netrc
chmod 600 ~/.netrc
```
{% endtab %}

{% tab title="dotnet (NuGet)" %}
```bash
dotnet nuget update source nuget.org --source https://<regional-host>/hidden/tenants/<tenant-id>/registry/nuget/v3/index.json --username snyk --password "${SNYK_TOKEN}" --store-password-in-clear-text
```
{% endtab %}
{% endtabs %}

The notes for each package manager in [Configure a package manager client](#configure-a-package-manager-client) also apply in a pipeline.

### Lockfiles in a pipeline

Pipelines usually install from a lockfile. Most package managers send a lockfile install through the registry the job configures, so the Snyk registry still applies your policies:

| Package manager                         | Lockfile install                                                                                   |
| --------------------------------------- | -------------------------------------------------------------------------------------------------- |
| npm                                     | Goes through the Snyk registry. npm replaces `registry.npmjs.org` in the lockfile with the configured registry. |
| pnpm                                    | Goes through the Snyk registry. The lockfile records no download URL.                              |
| bun                                     | Goes through the Snyk registry. `bun.lock` records the Snyk registry URLs.                          |
| Go                                      | Goes through the Snyk registry. `go.sum` records hashes only.                                      |
| Yarn 1                                  | Skips the Snyk registry. `yarn.lock` records each download URL, and Yarn 1 fetches it as written.  |
| uv with `uv sync --frozen`              | Skips the Snyk registry. uv downloads the file URLs in `uv.lock`.                                  |

On Macs set up by the Snyk installer, pnpm and bun lockfile installs skip the Snyk registry. For details, visit [Macs set up by the Snyk installer](dependency-firewall-limitations-and-troubleshooting.md#macs-set-up-by-the-snyk-installer).

For the package managers that skip the Snyk registry, a lockfile written against the public registry installs a blocked version. Regenerate the lockfile through the Snyk registry and commit it. For uv, `uv sync --locked` resolves against the configured index and fails on a blocked version, so use it in place of `--frozen` until the lockfile is regenerated.

A lockfile written through the Snyk registry records your Tenant's registry URLs for npm, Yarn 1, bun, uv, and `pip lock`. Installs from it need the Snyk registry and a credential, on developer machines as well as in pipelines.

### Pipeline caches

A dependency cache that the pipeline restores, such as `node_modules` or a package manager cache directory, is served without policy evaluation. Clear the caches when you first route a pipeline through the Snyk registry.

## Configure a private package repository

Use this option when developers install through a private package repository. The registry becomes its upstream source for packages. When a private package repository requests a package that violates a blocking policy, Snyk blocks it and does not add it, making it unavailable to package manager clients.

### JFrog Artifactory

{% tabs %}
{% tab title="npm" %}
1. Create a **Remote Repository** of type **npm**.
2. Set **URL** to your Dependency Firewall npm endpoint.
3. Under **Advanced** > **Custom HTTP Headers**, add `Authorization: Bearer <SNYK_TOKEN>`.
4. Save, then trigger a resolve through Artifactory.
{% endtab %}

{% tab title="PyPI" %}
1. Create a **Remote Repository** of type **PyPI**.
2. Set **URL** to your Dependency Firewall PyPI endpoint.
3. Under **Basic** > **Remote Authentication**, set the username to `snyk` and the password to your Snyk token.
4. Save, then trigger a resolve through Artifactory.
{% endtab %}

{% tab title="Go modules" %}
1. Create a **Remote Repository** of type **Go**.
2. Set **URL** to your Dependency Firewall Go modules endpoint.
3. Under **Basic** > **Remote Authentication**, set the username to `snyk` and the password to your Snyk token. Use Basic authentication for Go.
4. Create a **Virtual Repository** of type **Go** that contains the remote repository.
5. Disable **Enable 'go-import' Meta Tags** on the virtual repository to prevent direct resolution from module origins.
6. Set clients' `GOPROXY` to the virtual repository URL alone, and configure authentication to Artifactory as required by your instance.

**Test connection** can return `404` because the proxy has no root page. Verify by downloading a module through the virtual repository.
{% endtab %}

{% tab title="NuGet" %}
1. Create a **Remote Repository** of type **NuGet**.
2. Set **URL** to `https://<regional-host>/hidden/tenants/<tenant-id>/registry/nuget`, without `/v3/index.json`.
3. Set **NuGet V3 Feed URL** to your Dependency Firewall NuGet endpoint, `https://<regional-host>/hidden/tenants/<tenant-id>/registry/nuget/v3/index.json`. Leave **NuGet Feed Context Path** and **NuGet Download Context Path** at their defaults.
4. Under **Basic** > **Remote Authentication**, set the username to `snyk` and the password to your Snyk token.
5. Point clients at `https://<artifactory>/artifactory/api/nuget/v3/<repository>/index.json` with `dotnet nuget add source`. Add `--username` and `--password` with their Artifactory credentials, and on macOS and Linux `--store-password-in-clear-text`. Make it their only package source.

Artifactory drops the registry's vulnerability data, so `dotnet restore` reports no vulnerability warnings. To keep them, add the Snyk registry as an audit source. For details, visit [NuGet vulnerability warnings](#nuget-vulnerability-warnings).
{% endtab %}
{% endtabs %}

### Sonatype Nexus Repository Manager

{% tabs %}
{% tab title="npm" %}
1. Create a proxy repository with the **npm** format.
2. Set **Remote storage** to your Dependency Firewall npm endpoint.
3. Under **HTTP** > **Authentication**, select **Bearer Token** and enter your Snyk token.
4. Under **Security** > **Realms**, enable **npm Bearer Token Realm**.
5. Save, then trigger a resolve through Nexus.
{% endtab %}

{% tab title="PyPI" %}
1. Create a proxy repository with the **pypi** format.
2. Set **Remote storage** to your Dependency Firewall PyPI endpoint.
3. Under **HTTP** > **Authentication**, select **Username**. Set the username to `snyk` and the password to your Snyk token.
4. Save, then trigger a resolve through Nexus.
{% endtab %}

{% tab title="Go modules" %}
1. Create a proxy repository with the **go** format.
2. Set **Remote storage** to your Dependency Firewall Go modules endpoint.
3. Under **HTTP** > **Authentication**, select **Username**. Set the username to `snyk` and the password to your Snyk token. Use Basic authentication for Go.
4. Save, then set clients' `GOPROXY` to the Nexus repository URL alone. Configure authentication to Nexus as required by your instance.
5. Keep checksum verification enabled. Nexus's Go repository does not relay the checksum database, so clients must be able to reach `sum.golang.org` directly.
{% endtab %}

{% tab title="NuGet" %}
1. Create a proxy repository with the **nuget** format, and set **Protocol version** to **NuGet V3**.
2. Set **Remote storage** to your Dependency Firewall NuGet endpoint, `https://<regional-host>/hidden/tenants/<tenant-id>/registry/nuget/v3/index.json`.
3. Under **HTTP** > **Authentication**, select **Username**. Set the username to `snyk` and the password to your Snyk token.
4. Save, then point clients at `https://<nexus>/repository/<repository>/index.json` with `dotnet nuget add source`. If the repository requires credentials, add `--username` and `--password`, and on macOS and Linux `--store-password-in-clear-text`. Make it their only package source.

Nexus passes on the registry's vulnerability data URL unchanged, and dotnet cannot authenticate to it, so `dotnet restore` warns `NU1900`. Autocomplete requests fail with `401` for the same reason. To keep vulnerability warnings, add the Snyk registry as an audit source. For details, visit [NuGet vulnerability warnings](#nuget-vulnerability-warnings).
{% endtab %}
{% endtabs %}

### Cloudsmith

{% tabs %}
{% tab title="npm" %}
1. Create a repository.
2. On the **Sources** tab, click **+ Configure upstream**, select **Manual setup**, and choose **npm**.
3. Give the upstream a name.
4. Set the **Proxy URL** to your Snyk registry endpoint.
5. Under **Authentication**, select **None**.
6. Under **Additional options** > **Headers**, set the key to `Authorization` and the value to `Bearer <SNYK_TOKEN>`.
7. Save, then trigger a resolve through Cloudsmith.
{% endtab %}

{% tab title="PyPI" %}
1. Create a repository.
2. On the **Sources** tab, click **+ Configure upstream**, select **Manual setup**, and choose **Python**.
3. Give the upstream a name.
4. Set the **Proxy URL** to your Snyk registry endpoint.
5. Under **Authentication**, select **None**.
6. Under **Additional options** > **Headers**, set the key to `Authorization` and the value to `Bearer <SNYK_TOKEN>`.
7. Save, then trigger a resolve through Cloudsmith.
{% endtab %}
{% endtabs %}

{% hint style="info" %}
**Cached artifacts**

Private package repositories serve artifacts already in their cache without policy evaluation. Clear the remote repository cache after connecting it.
{% endhint %}

For Go, Artifactory and Nexus can turn an upstream policy block into their own `404` response and omit the reason. Keep the repository manager as the only `GOPROXY` entry so that a blocked version cannot fall back to a public proxy. Negative caches can also keep a version unavailable after a policy change. Review the manager's cache settings.

For NuGet, Artifactory and Nexus also turn a policy block into a `404` without the reason. Restore rarely reaches that response, because both managers serve the version list without the blocked versions. A restore that pins a blocked version fails with `NU1102`. A version that leaves its cooldown, or that a policy change allows, appears after the manager refreshes its version list. Nexus refreshes it after **Metadata max age** (1,440 minutes by default), and Artifactory after **Metadata Retrieval Cache Period** (7,200 seconds by default). Artifactory also remembers a missing version for **Missed Retrieval Cache Period** (1,800 seconds by default).

{% hint style="warning" %}
Artifactory and Nexus still serve a NuGet package that Snyk blocks after they cached it. Neither Artifactory nor Nexus removes a cached package when Snyk starts blocking it, for example when a known-malware disclosure lands. Until the manager refreshes its version list, restore can still install the cached copy, and a direct download by URL gets it at any time. To remove it, delete the cached package in the manager, or on Nexus, use **Invalidate cache** on the repository. On Artifactory, **Zap caches** refreshes metadata only and does not remove the package.
{% endhint %}

## Vulnerability warnings

The Snyk registry answers each package manager's vulnerability checks with data from Snyk, so the warnings developers already see keep working.

### npm vulnerability warnings

`npm install` reports the number of vulnerabilities it finds, and `npm audit` lists them. The Snyk registry answers both with every advisory in Snyk intelligence for the installed versions, as published on [security.snyk.io](https://security.snyk.io/). The audit commands of pnpm, Yarn, and bun get the same answer.

Each advisory has its Snyk ID and title, and links to its page on `security.snyk.io`. A malware advisory is reported with `critical` severity.

### NuGet vulnerability warnings

NuGetAudit, which reports vulnerable packages during `dotnet restore`, reads vulnerability data from each package source. Artifactory and Nexus do not pass it on in a form that dotnet can use. To keep the warnings, add the Snyk registry as an audit source in `nuget.config`, with your Snyk credentials. NuGet reads only vulnerability data from an audit source, never packages. When audit sources are set, NuGet reads vulnerability data from them instead of from the package sources.

```xml
<auditSources>
  <clear />
  <add key="snyk" value="https://<regional-host>/hidden/tenants/<tenant-id>/registry/nuget/v3/index.json" />
</auditSources>
<packageSourceCredentials>
  <snyk>
    <add key="Username" value="snyk" />
    <add key="ClearTextPassword" value="<SNYK_TOKEN>" />
  </snyk>
</packageSourceCredentials>
```

As for package sources, keep the `<packageSourceCredentials>` section in your user-level NuGet configuration, and do not commit a token.

## Verify the connection

Install a package through the proxy:

```bash
npm install lodash --registry https://<regional-host>/hidden/tenants/<tenant-id>/registry/npm/
```

For PyPI, after configuring the index, install a package:

```bash
pip install requests
```

For Go modules, after configuring `GOPROXY` and authentication, download a module:

```bash
go mod download golang.org/x/text@latest
```

For NuGet, after configuring the package source, add a package to a project and restore it:

```bash
dotnet add package Newtonsoft.Json
```

In Evo, navigate to **Application Supply Chain** > **Install requests**. The proxied install appears within seconds. If it does not appear, visit [Dependency Firewall limitations and troubleshooting](dependency-firewall-limitations-and-troubleshooting.md).
