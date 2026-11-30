---
nav_context: classic
description: >-
  How Snyk SCM integrations add security at each stage: importing a Project,
  writing code, and building
last_reviewed: 2026-10-09
last_reviewed_source: bulk-sync
---

# SCMs

{% include "../../.gitbook/includes/new-navigation-banner.md" %}

## SCMs

Snyk supports SCM integrations that allow you to implement security at each point in your workflow: importing a Project, writing your code, and building and deployment. Snyk can also [automatically create pull requests (PRs)](https://docs.snyk.io/scan-fix-and-prevent/fix/snyk-pull-or-merge-requests/enable-automatic-upgrade-prs-for-new-dependency-upgrades) on your behalf to upgrade your dependencies based on scan results, compatible with a variety of SCM integrations.

Snyk Source Control Manager (SCM) integrations allow you to:

* Continuously perform security scanning across all integrated repositories
* Detect vulnerabilities in your open-source components
* Provide automated fixes

You can implement SCM integrations in a Snyk environment as follows:

* [Group level](group-level-integrations/) - At the Group level, set up the SCM integrations for an enriched context.
* [Organization level](organization-level-integrations/) - At the Organization level, set up the SCM integrations for testing your repositories.

To use the same SCM integration at both Group and Organization levels, you must set up that integration on both levels.

{% hint style="warning" %}
If you have added the GitHub integration at Organizational and/or Group levels and you have configured SAML SSO for it, then you must authorize your GitHub PAT. Navigate to the [How to authorize your Personal Access Token and enable SSO](organization-level-integrations/github-enterprise.md#how-to-authorize-your-personal-access-token-and-enable-sso) page for more details.
{% endhint %}

### Workspaces for SCM integrations

{% hint style="info" %}
This feature is available for GitHub, GitHub Enterprise, GitHub Cloud App, GitLab, Bitbucket Server, Bitbucket Cloud App, Bitbucket Cloud (Legacy), and Azure Repos (TFS) integrations.
{% endhint %}

The Workspaces feature enables Snyk to ingest a temporary snapshot of repository contents, and all commit metadata through your configured SCM integrations.

For detailed information on this feature, including enablement steps, see [Workspaces for SCM integrations](workspaces.md).

### Choose an Integration

If you are an Enterprise customer, see [Choose rollout integrations](https://docs.snyk.io/implementation-guides/team-implementation-guide/phase-1-discovery-and-planning/choose-rollout-integrations) in the Enterprise implementation guide for tips and considerations on import strategies, as well as context for which integrations suit your SDLC.

#### GitHub vs GitHub Enterprise

As an Enterprise plan user, Snyk recommends using the GitHub Enterprise integration as it enables you to use a single GitHub service account personal access token (PAT) across your Snyk Organization rather than depending on a PAT for an individual user account. You can use this integration whether or not you have a GitHub Enterprise (GHE) license or subscription.

Another benefit to using the GitHub Enterprise integration is that you can choose to clone integration settings when you are creating new Snyk Organizations. This means you can use one GitHub Enterprise integration for all Organizations in your Snyk Group.

As a Free or Team plan user, Snyk recommends using the GitHub integration as it only requires a PAT for an individual user account, which should meet your needs at this level.

If you use the self-hosted GitHub Enterprise product, you must use the GitHub Enterprise integration.

{% hint style="info" %}
For detailed steps on migrating from GitHub to GitHub Enterprise, see [Migrate to GitHub Enterprise](organization-level-integrations/github.md#migrate-to-the-github-enterprise-integration).
{% endhint %}

#### Bitbucket Cloud (API token) vs Bitbucket Cloud App

In general, Snyk recommends using the new Bitbucket Cloud app integration. However, the new integration does not fit all cases. The information in this section is intended to help you decide which integration is right for you.

To switch from the Bitbucket Cloud API token integration, visit [Migrate to the Bitbucket Cloud App](organization-level-integrations/bitbucket-cloud.md#migrate-to-the-bitbucket-cloud-app). Review the effects on existing Projects before you migrate.

If you already use the Bitbucket Cloud App and must replace its original Connect version, visit [Migrate the Bitbucket Cloud App to Forge](organization-level-integrations/bitbucket-cloud-app-forge-migration.md).

**Main capabilities unlocked by the new app integration**

* Allows using Snyk with Bitbucket's [allowlisting IP addresses](https://support.atlassian.com/bitbucket-cloud/docs/control-access-to-your-private-content/) premium tier feature.
* Helps handle rate-limiting issues for companies who spread their repos across multiple workspaces in Bitbucket Cloud.
* Supports the first-party interface in Bitbucket Cloud (Snyk's Security tab) out-of-the-box, meaning you need not install and maintain the first-party extension app to consume Snyk's security insights from Bitbucket Cloud.

**Limitations of the new app integration**

* In the new app integration, every Snyk Organization can connect to only one workspace in Bitbucket Cloud. If you want to import Projects from various workspaces in Bitbucket into the same single Organization in Snyk, use the PAT integration.
* The new app integration does not yet support Snyk Multi-Tenant EU, Snyk Multi-Tenant AUS, and Snyk Single-Tenant cloud deployments.
* For customers who are part of the custom branch closed beta, the new app integration's first-party interface in Bitbucket Cloud does not allow importing Projects from non-default branches. It is possible to import a non-default branch; you must do it from the Snyk.io import modal.

**Are there any plans for end-of-life for the Personal Access Token (PAT) integration?**

To improve security, the use of app passwords in Bitbucket Cloud is transitioning to API tokens. Existing integrations that use app passwords will continue to function temporarily until 9 June, 2026:

To ensure continued support and functionality, update your Bitbucket Cloud integration in Snyk to use an API token.
