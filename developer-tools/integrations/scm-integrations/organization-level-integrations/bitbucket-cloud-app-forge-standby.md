---
nav_context: classic
description: >-
  How to set up the Snyk Bitbucket Cloud App, the default Bitbucket Cloud
  integration
hidden: true
noIndex: true
last_reviewed: 2026-10-09
last_reviewed_source: bulk-sync
---

# Bitbucket Cloud App

{% include "../../../.gitbook/includes/new-navigation-banner.md" %}

{% include "../../../.gitbook/includes/bitbucket-cloud-forge-migration-banner.md" %}

## Bitbucket Cloud App

The Bitbucket Cloud App is the default Bitbucket Cloud integration. Snyk builds the app on Atlassian Forge, the current Atlassian app framework, and distributes it through the Atlassian Marketplace as **Snyk Security for Bitbucket Cloud**. The regional apps are **Snyk Security for Bitbucket Cloud (US)** for `SNYK-US-02`, **Snyk Security for Bitbucket Cloud (EU)** for `SNYK-EU-01`, and **Snyk Security for Bitbucket Cloud (AU)** for `SNYK-AU-01`. Install the app for your Snyk region.

The Bitbucket Cloud App integration lets you connect your Snyk Organization to a Bitbucket Cloud workspace and get the core Snyk SCM integration features:

* Continuously perform security scanning across all the integrated repositories
* Detect vulnerabilities in your Open Source components
* Provide automated fixes and upgrades
* Provide developer teams with first-party visibility of vulnerabilities in the Bitbucket interface

{% hint style="info" %}
Snyk recommends using the Bitbucket Cloud App integration for smoother integration and to ensure long-term support.
{% endhint %}

### Set up the Bitbucket Cloud App

To give Snyk access to your Bitbucket Cloud workspace, install **Snyk Security for Bitbucket Cloud** from the Atlassian Marketplace, then connect the app to your Snyk Organization from Bitbucket Cloud.

{% hint style="warning" %}
If your workspace already uses the original Connect version of the app, do not follow these steps. Visit [Migrate the Bitbucket Cloud App to Forge](bitbucket-cloud-app-forge-migration.md) instead, so that Snyk links the Forge app to your existing integration and keeps your Projects.

To check which version your workspace uses, visit [Who must migrate](bitbucket-cloud-app-forge-migration.md#who-must-migrate).
{% endhint %}

To set up the integration, you must have the following permissions:

* **Admin** permissions for the workspace in Bitbucket Cloud
* Permission to edit integrations in the Snyk Organization

Without permission to edit integrations, the **Install from Atlassian Marketplace** button does not appear.

{% hint style="warning" %}
The Bitbucket Cloud App supports only a one-to-one connection: one Snyk Organization connects to one Bitbucket Cloud workspace. You cannot connect one workspace to several Snyk Organizations, or one Snyk Organization to several workspaces. To connect several workspaces, use a separate Snyk Organization for each workspace.
{% endhint %}

#### Install the app

1. In Snyk, navigate to **Integrations** > **Source control** > **Bitbucket Cloud App**.
2. In the **Install Snyk for Bitbucket Cloud** box, click **Install from Atlassian Marketplace**.\
   The Atlassian Marketplace listing for **Snyk Security for Bitbucket Cloud** opens in a new tab.
3. On the listing, review the [permissions that the app requests](../bitbucket-cloud-app-scopes-forge-standby.md):
   * Access and interact from outside of Atlassian
   * View users
   * View repositories
   * Modify repositories
   * View pull requests
   * Modify pull requests
   * View workspaces
   * Share data with one domain outside of Atlassian: the Snyk API domain for your Snyk region, for example, `https://api.snyk.io`
4. Click **Get app**.
5. In **Select a site to install this app on**, select the workspace to connect and click **Install**.\
   The list shows only the workspaces where you are an administrator.

#### Connect the app to your Snyk Organization

1. In Bitbucket Cloud, navigate to **Workspace settings** > **Forge Apps** > **Snyk Security for Bitbucket Cloud** > **Snyk Integration Settings**.
2. In the **Connect Bitbucket with Snyk** box, click **Sign up or Log in** and log in to Snyk.
3. On the **Bitbucket Cloud is requesting access permissions** page, review the access that the app requests in Snyk:
   * Read and write access:
     * Add new Projects
     * Edit Organization integration information
   * Read access:
     * View Organization information, settings, and integration information
     * View Project information and settings
     * View Project dependencies, vulnerabilities, and other scan results
4. In the **Give Bitbucket Cloud access to the following** list, select the Snyk Group that contains your Organization.
5. Under **Give Bitbucket Cloud access to the following organizations**, select the **Select Organizations** option.
6. In the **Organization** field, find the Organization to connect and select it. Select only one Organization.
7. Click **Grant app access**.\
   The **You successfully authorized Bitbucket** page opens. Close the tab.
8. In Snyk, navigate to **Integrations** > **Source control** > **Bitbucket Cloud App** and refresh the page.\
   When the setup is complete, the **Integration details** box lists your workspace under **Connected Bitbucket workspaces**.

After you connect Snyk to Bitbucket Cloud, the **Snyk security** tab appears on the repository page. In this tab, you can import repositories and explore the issues and vulnerabilities for your repository Projects directly in Bitbucket.

<figure><img src="../../../.gitbook/assets/bbcloud-app_snyk-security_6oct2022.png" alt="Bitbucket security insights with Snyk Bitbucket Cloud App"><figcaption><p>Bitbucket security insights with Snyk Bitbucket Cloud App</p></figcaption></figure>

### Installing the Snyk App from Bitbucket Cloud

You can also start the installation from a repository in Bitbucket Cloud:

1. In Bitbucket Cloud, open a repository in the workspace to connect and navigate to **Security**.
2. In the **Integrate security into your Bitbucket workspace with Snyk** section, click **Install Snyk**. This path installs the app for the `SNYK-US-01` region only. For any other Snyk region, follow the steps in [Install the app](#install-the-app).
3. Follow the installation prompts, then connect the app to your Snyk Organization as described in [Connect the app to your Snyk Organization](#connect-the-app-to-your-snyk-organization).

### Adding Bitbucket repositories to Snyk

After you connect Snyk to your Bitbucket Cloud account, you can select repositories for Snyk to monitor.

1. In Snyk, navigate to **Integrations**, then **Bitbucket Cloud App** card and click to start importing repositories to Snyk.
2. Choose the repositories you want to import to Snyk and click **Add selected repositories**.

After you add them, Snyk scans the selected repositories for dependency files in the entire directory tree, that is, `package.json`, `pom.xml`, and so on, and imports them to Snyk as Projects.

The imported Projects appear on your **Projects** page and are continuously checked for vulnerabilities.

### Bitbucket integration features

After the integration is in place, you can use capabilities such as:

* [Project-level security reports](#project-level-security-reports)
* [Pull request testing](#pull-request-tests)
* [First-party interface in Bitbucket Cloud](#first-party-interface-in-bitbucket-cloud)

#### Project-level security reports

Snyk produces advanced [remediation reports](https://docs.snyk.io/scan-fix-and-prevent/prevent/analytics/reports-tab/remediation-reports) that let you explore the vulnerabilities found in your repositories, and fix them immediately by opening a fix pull request directly to your repository, with the required upgrades or patches.

The example that follows shows a Project-level security report.

<figure><img src="../../../.gitbook/assets/bbc_project-sec-rpt_21sept2022.png" alt="Project-level security report"><figcaption><p>Project-level security report</p></figcaption></figure>

Snyk scans your Projects on either a daily or a weekly basis. When new vulnerabilities are found, Snyk notifies you by email and by opening [automated pull requests](https://docs.snyk.io/scan-fix-and-prevent/fix/snyk-pull-or-merge-requests/enable-automatic-fix-prs) with fixes for your repositories.

The example that follows shows a fix pull request opened by Snyk.

<figure><img src="../../../.gitbook/assets/bbc-app_pr_6oct2022.png" alt="Fix pull request opened by Snyk"><figcaption><p>Fix pull request opened by Snyk</p></figcaption></figure>

To review and adjust the automatic fix pull request settings:

1. In Snyk, navigate to **Organization settings** > **Integrations** > **Source control** > **Bitbucket Cloud App**, and click **Edit Settings**.
2.  Scroll to the **Automatic fix PRs** section and configure the relevant options.

    <div align="left"><figure><img src="../../../.gitbook/assets/automatic-fix-pr-settings.png" alt="Automatic fix PR settings"><figcaption><p>Automatic fix PR settings</p></figcaption></figure></div>

{% hint style="info" %}
Unlike manual pull requests opened from the Bitbucket interface, Snyk pull requests are _not_ automatically assigned to the default reviewer set in your Bitbucket Cloud account.

For more information, visit [Automated pull request creation for new fixes](https://docs.snyk.io/scan-fix-and-prevent/fix/snyk-pull-or-merge-requests/enable-automatic-fix-prs).
{% endhint %}

#### Pull request tests

Snyk tests any newly created pull request in your repositories for security vulnerabilities and sends a build check to Bitbucket Cloud. You can see directly from Bitbucket Cloud whether the pull request introduces new vulnerabilities.

The example that follows shows a Snyk pull request build check on the Bitbucket Cloud **Pull Request** page.

<figure><img src="../../../.gitbook/assets/example-snyk-pull-request-build-check-bitbucket-cloud-pull.png" alt="BitBucket Cloud pull request page showing Snyk pull request"><figcaption><p>BitBucket Cloud pull request page showing Snyk pull request</p></figcaption></figure>

To review and adjust the pull request test settings, follow these steps:

1. In Snyk, navigate to **Organization settings** > **Integrations** > **Source control** > **Bitbucket Cloud App**, and click **Edit Settings**.
2. Scroll to **Default Snyk test for pull requests** > **Open Source Security & Licenses**, and configure the relevant options. For more information, visit [Configure PR Checks](https://docs.snyk.io/scan-fix-and-prevent/prevent/pull-request-checks/configure-pull-request-checks).

#### First-party interface in Bitbucket Cloud

When you install the Snyk Bitbucket Cloud App integration in your Bitbucket workspace, the members of your workspace can import repositories and see the security issues related to their repositories in a dedicated Snyk security tab in Bitbucket Cloud.

<figure><img src="../../../.gitbook/assets/bbcloud-app_snyk-security_6oct2022.png" alt="Snyk Security tab in Bitbucket Cloud"><figcaption><p>Snyk Security tab in Bitbucket Cloud</p></figcaption></figure>

{% hint style="warning" %}
The first-party interface supports only the [Snyk Open Source](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-open-source) and [Snyk Container](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-container) products. Issues from other Snyk products do not show up on this page.
{% endhint %}

You can **associate a first-party interface with a different Snyk account or Organization**.

During the first-time Bitbucket Cloud App onboarding process, you associate the first-party interface with one Snyk Organization. Bitbucket users import repositories to this Organization and view its Snyk issues.

To change the Snyk Organization after onboarding, navigate in Bitbucket Cloud to **Workspace settings** > **Forge Apps** > **Snyk Security for Bitbucket Cloud** > **Snyk Integration Settings** and click **Connect via a different Snyk user/organization**.

The installation process begins again, and you can choose the relevant Snyk Organization.

### Required permission scopes for the Bitbucket Cloud App integration

For detailed information on the permissions required for this integration, visit [Bitbucket permission requirements](../bitbucket-cloud-app-scopes-forge-standby.md).

### Disabling the Bitbucket Cloud App integration

{% hint style="warning" %}
When you disconnect the integration, Snyk removes the integration credentials and deactivates the Projects that it monitors through this integration.

To re-enable the integration later, repeat the steps in [Connect the app to your Snyk Organization](#connect-the-app-to-your-snyk-organization) and reactivate your Projects.
{% endhint %}

To disable this integration, in **Organization settings** > **Integrations** > **Source Control** > **Bitbucket Cloud App:**

1. In your list of integrations, select the Bitbucket Cloud App integration you want to deactivate and click **Edit settings** to open a page with the current status of your integration.\
   \
   The page includes sections that are specific to each integration, where you can manage your credentials, API key, Service Principal, or connection details.
2. Scroll to the **Disconnect** section and click **Remove Bitbucket Cloud**.

{% hint style="info" %}
Disconnecting the integration in Snyk does not uninstall the app from your Bitbucket Cloud workspace. To uninstall the app, navigate in Bitbucket Cloud to **Workspace settings** > **Apps and features** > **Installed apps**. In the **Forge apps** section, click **Uninstall** for **Snyk Security for Bitbucket Cloud**.

If the workspace still uses the original Connect app and you are not migrating to the Forge app, expand **Snyk Security for Bitbucket Cloud** in the **Connect apps** section and click **Remove**. If you are migrating, remove the Connect app only after Snyk confirms that it is safe. For details, visit [Remove the Connect app](bitbucket-cloud-app-forge-migration.md#remove-the-connect-app).
{% endhint %}
