---
description: >-
  Prevent malicious and untrusted public packages from reaching development
  environments.
last_reviewed: 2026-12-04
last_reviewed_source: reviewed
---

# Dependency Firewall

{% hint style="info" %}
**Release status**

Dependency Firewall is in [Open Preview](https://docs.snyk.io/snyk-release-process). If you do not have access to Evo, contact your Snyk account team to request access.
{% endhint %}

Dependency Firewall, part of Evo Application Supply Chain, prevents malicious and untrusted public packages from reaching developer machines, continuous integration/continuous delivery (CI/CD) pipelines, and private package repositories.

The Snyk registry applies your Tenant's policies before serving packages from public registries. It serves npm, PyPI, NuGet, and Go modules. For npm and PyPI, malware protection combines malware detection by Snyk with third-party disclosures. For NuGet and Go modules, it uses third-party disclosures.

Configure development environments to install packages through the Snyk registry, so that only installs within policy reach them.

## How it works

1. Configure machines, CI/CD pipelines, or private package repositories to use the Snyk registry.
2. Create policies for known malware, newly published versions, unmaintained packages, and exceptions.
3. Review install requests to monitor served, blocked, and degraded requests.

## Get started

Start by [configuring Dependency Firewall](configure-dependency-firewall.md) on a machine, in a [CI/CD pipeline](configure-dependency-firewall.md#configure-a-package-manager-client-in-ci-cd), or in a private package repository. For Macs you manage with Jamf Pro, [deploy Dependency Firewall with Jamf Pro](deploy-dependency-firewall-with-jamf-pro.md) instead. Then [manage policies](manage-dependency-firewall-policies.md) and [review install requests](review-dependency-firewall-install-requests.md).

## Glossary

| Term                                 | Definition                                                                                                                                                                                                                                                    | Examples                                                       |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| Public registry or upstream registry | A server that hosts open-source packaged software published by maintainers and used by package manager clients to install packages into an environment.                                                                                                       | [npmjs.org](https://www.npmjs.com/), [PyPI](https://pypi.org/), [nuget.org](https://www.nuget.org/), [proxy.golang.org](https://proxy.golang.org/) |
| Snyk registry                        | Part of Dependency Firewall. Proxies and caches packages from the upstream registry and applies your Tenant policy before serving them. Private package repositories and package manager clients connect to it as an alternative to installing from upstream. | N/A                                                            |
| Private package repository           | A server that hosts your company's own packages and proxies public registries on your behalf, caching what your developers download. Dependency Firewall connects as the upstream source for the proxied public registries.                                   | JFrog Artifactory, Sonatype Nexus                              |
| Package manager client               | The tool a developer or CI job runs to resolve, download, and install packages. Package manager clients connect to Dependency Firewall or a private package repository in place of the public registry.                                                       | npm, pnpm, pip, bun, uv, go, dotnet                            |
