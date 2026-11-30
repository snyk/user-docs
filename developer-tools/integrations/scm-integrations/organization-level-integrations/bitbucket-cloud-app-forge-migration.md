---
nav_context: classic
description: >-
  How to migrate the Snyk Bitbucket Cloud App from the Atlassian Connect
  framework to the Atlassian Forge framework
last_reviewed: 2026-11-19
last_reviewed_source: reviewed
---

# Migrate the Bitbucket Cloud App to Forge

Atlassian is ending support for Connect, the framework behind the original Snyk Bitbucket Cloud App, on January 31, 2027. After that date, Atlassian no longer provides updates or fixes for Connect apps, and Connect apps can stop working as Bitbucket Cloud changes.

Snyk is replacing the Connect app with an app built on Atlassian Forge. A Bitbucket workspace administrator must install the Forge app in each affected workspace. Complete the migration before January 31, 2027.

{% hint style="info" %}
Snyk is working with Atlassian to make the Forge app available on the Atlassian Marketplace in December 2026. Until then, keep using the Connect app. Snyk will notify your customer contacts when the listing is live. You can prepare now by identifying the workspace administrator for each affected workspace, as described in [Migration process](#migration-process).
{% endhint %}

## Who must migrate

You must migrate if your [Bitbucket Cloud App](bitbucket-cloud-app.md) integration still uses the original Connect app. This applies to every Snyk plan, including the Free plan. Install the Forge replacement in every affected Bitbucket workspace.

If your integration already uses Forge, you do not need to install it again. If Connect remains installed after migration, keep it until Snyk confirms that it is safe to remove.

To check whether a workspace uses the Connect app, in Bitbucket, navigate to **Workspace settings** > **Apps and features** > **Installed apps**. Look for **Snyk Security for Bitbucket Cloud** in the **Connect apps** and **Forge apps** sections.

If only Connect is installed, follow the steps in [Migration process](#migration-process). If both apps are installed and you are unsure whether migration has completed, contact [Snyk Support](https://support.snyk.io) before making further changes.

You do not need to migrate if you use only the [Bitbucket Cloud API token integration](bitbucket-cloud.md).

The Bitbucket Cloud App supports only a one-to-one connection: one Snyk Organization connects to one Bitbucket Cloud workspace. The Forge app keeps this behavior. If you have several Bitbucket workspaces, migrate each one separately.

## What changes

The migration preserves your existing Snyk Projects. You do not reimport repositories. Snyk does not plan to remove any product functionality.

| Area                      | Before migration (Connect)                | After migration (Forge)                                          |
| ------------------------- | ----------------------------------------- | ---------------------------------------------------------------- |
| Snyk Projects             | Existing Projects, settings, and results  | Same Projects, Project IDs, settings, and vulnerability data     |
| Scanning and PR checks    | Recurring tests and pull request checks   | Same recurring tests and pull request checks                     |
| **Snyk security** tab     | Available in Bitbucket Cloud              | Available in Bitbucket Cloud                                     |
| Authentication            | Connect credentials                       | Forge tokens managed by Atlassian                                |
| Repository events         | Webhooks on each imported repository      | Workspace-level Forge events                                     |
| Installation              | Connect app in each workspace             | Forge app in each workspace, installed by a workspace administrator |

{% hint style="warning" %}
During the migration, do not disconnect the Bitbucket Cloud App integration in Snyk, do not reimport repositories, and do not uninstall the Connect app. Keep the Connect app installed until Snyk confirms that it is safe to remove.
{% endhint %}

## Migration process

For each affected Bitbucket workspace, identify an administrator, install Forge, and verify the integration. Then keep Connect installed while Snyk completes migration verification and removes the legacy repository webhooks. Remove Connect only after Snyk confirms that it is safe.

{% stepper %}
{% step %}
### Identify the workspace administrator

Only a Bitbucket workspace administrator can install the Forge app. For each affected workspace:

* Confirm who has administrator permissions in the workspace.
* Arrange any internal approvals that your company requires to install apps.
* Plan around change freezes so that you finish before January 31, 2027.
{% endstep %}

{% step %}
### Install the Forge app

1. In Bitbucket, navigate to **Workspace settings** > **Apps and features** > **Installed apps**.
2. In the **Connect apps** section, find **Snyk Security for Bitbucket Cloud** and click **Get the Forge app**.
3. On the Atlassian app page, review the permissions that the app requests and click **Get app**.
4. In **Select a site to install this app on**, select the workspace and click **Install**.\
   The list shows only the workspaces where you are an administrator.
5. Return to **Installed apps** and confirm that **Snyk Security for Bitbucket Cloud** is listed in the **Forge apps** section.

Snyk links the Forge app to your existing integration and moves scanning and pull request checks to the Forge app. You do not need to log in to Snyk or reconnect the integration.
{% endstep %}

{% step %}
### Verify the integration

After you install the Forge app, confirm that the integration works for the workspace and its connected Snyk Organization:

1. In Snyk, navigate to **Projects** and confirm that your Bitbucket Cloud Projects, their settings, and their vulnerability data are unchanged.
2. In a monitored repository with Snyk pull request testing enabled, open or update a pull request. Confirm that the Snyk check completes and links to the expected Snyk result. A check that reports vulnerabilities does not by itself indicate an integration failure.
3. If scanning on push is enabled, push a commit to a monitored branch and confirm that the corresponding scan runs in Snyk.
4. In Bitbucket Cloud, open a monitored repository, navigate to **Apps** > **Snyk Security for Bitbucket Cloud** > **Snyk security**, and confirm that the page loads.

If any check fails, keep both apps installed and contact [Snyk Support](https://support.snyk.io). Include the workspace name and a description of the problem. Do not uninstall the Forge app to recover.
{% endstep %}
{% endstepper %}

## Remove the Connect app

Remove the Connect app only after Snyk confirms that the migration is complete and that it is safe to remove. Before it confirms, Snyk verifies the migration and removes the webhooks that the Connect app created on your repositories.

Snyk confirms with a **Remove the Snyk Connect app** message at the top of the Connect app's Snyk pages, in your repositories and in **Workspace settings**. After you see this message, a workspace administrator removes the Connect app:

1. In Bitbucket, navigate to **Workspace settings** > **Apps and features** > **Installed apps**.
2. In the **Connect apps** section, expand **Snyk Security for Bitbucket Cloud** and click **Remove**.

Do not remove the Forge app listed in the **Forge apps** section.

To change the connected Snyk Organization or disconnect the integration, visit [Bitbucket Cloud App](bitbucket-cloud-app.md).
