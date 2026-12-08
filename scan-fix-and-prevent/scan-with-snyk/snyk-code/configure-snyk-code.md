---
nav_context: classic
description: How to configure Snyk Code for your Organization
last_reviewed: 2026-12-03
last_reviewed_source: reviewed
---

# Configure Snyk Code

{% include "../../.gitbook/includes/new-navigation-banner.md" %}

## Configure Snyk Code

### Conditions

To use Snyk Code in an [IDE](https://docs.snyk.io/developer-tools/integrations/snyk-ide-plugins-and-extensions), [Snyk CLI](https://docs.snyk.io/developer-tools/snyk-cli/scan-and-maintain-projects-using-the-cli/snyk-cli-for-snyk-code), and [Snyk API](https://docs.snyk.io/developer-tools/snyk-api/snyk-api), you must perform the following actions:

1. [Enable Snyk Code in Snyk Web UI](configure-snyk-code.md#enable-snyk-code-in-snyk-web-ui)
2. [Integrate Git repository with Snyk](configure-snyk-code.md#integrate-git-repository-with-snyk)
3. [Import repositories to scan with Snyk Code](configure-snyk-code.md#import-repositories-to-scan-with-snyk-code)

Snyk Code only scans and tests new repositories that are imported to Snyk. If a repository has already been imported, Snyk Code analysis will not be applied. To analyze repositories that have already been imported, you will need to [re-import them](import-project-with-snyk-code.md#re-import-repository-to-snyk).

### Prerequisites for using Snyk Code in Snyk Web UI

Before scanning your code with Snyk Code, ensure the following:

* You have completed the steps to [Getting started](https://docs.snyk.io/getting-started-guides/getting-started).
* Your repositories contain code in a [supported language and platform](https://docs.snyk.io/supported-languages/supported-languages-package-managers-and-frameworks).

### Enable Snyk Code in Snyk Web UI

#### Prerequisites

To enable Snyk Code in your Organization, you need to be an [Org Admin](https://docs.snyk.io/platform-administration/user-management/pre-defined-roles).

#### Enable Snyk Code

If you've already set up an integration for the first time and enabled Snyk Code, you can check if the setting is still valid before importing repositories.

1. Log in to the Snyk Web UI and select your [Group and Organization](https://docs.snyk.io/platform-administration/snyk-hierarchy/groups-and-organizations).
2. Navigate to **Settings** > **Snyk Code**.
3. In the **Enable Snyk Code** section, change the setting to **Enabled**.
4. Click **Save changes**.

The next step is to [integrate your Git repositories with Snyk](configure-snyk-code.md#integrate-git-repository-with-snyk).

### Integrate Git repository with Snyk

After you have activated Snyk Code and imported repositories to Snyk for testing, you can view and work with the Snyk Code test results, which include vulnerabilities and fixes. See [Manage code vulnerabilities.](manage-code-vulnerabilities/)

{% hint style="info" %}
If your SCM is already integrated with your Snyk Account, and you do not want to add additional SCMs, you can skip this step and move to [Import repository to Snyk](import-project-with-snyk-code.md).

\
If you are using Snyk Code with the API, but not the CLI, this step is mandatory.
{% endhint %}

After you enable Snyk Code in your Snyk Organization settings to work in the Web UI or with the API but not the CLI, you must integrate your account with the Git repository you want to test.

Then, you can import the required repositories to your Snyk account, and Snyk Code automatically analyzes them and displays the analysis results.

{% hint style="info" %}
Snyk Code temporarily clones your repositories for code analysis. This requires appropriate permissions and HTTPS access to your SCM.

For more information on how data is stored in Snyk, see [How Snyk handles your data](https://docs.snyk.io/snyk-data-and-governance/how-snyk-handles-your-data). For more details about integrations, see [Integrate with Snyk](https://docs.snyk.io/developer-tools/integrations/scm-integrations).
{% endhint %}

To integrate your SCM with your Snyk account:

1\. In the Snyk Web UI, navigate to **Settings** > **Integrations** > **Source control**.

{% hint style="info" %}
If you already have an integrated SCM, it is marked as **Configured**. If you want to use the configured SCM, continue with [Import repository to Snyk](import-project-with-snyk-code.md).
{% endhint %}

2\. From the available options, select the SCM system you want to integrate by clicking **Edit settings**.

The **Source control** integrations display only SCMs that are supported by Snyk Code.

<figure><img src="../../.gitbook/assets/snyk_code_source_control_options.png" alt="Source control options for Snyk Code"><figcaption><p>Source control options for Snyk Code</p></figcaption></figure>

3\. On the integration page, enter your account credentials and save your details.

This grants Snyk access permissions for the integrated SCM.

For more information on integrating Snyk with each of the available SCMs, see [Git repositories (SCMs)](https://docs.snyk.io/developer-tools/integrations/scm-integrations/organization-level-integrations).

After you have integrated the SCM with your Snyk account, you can import the repositories you want to scan using Snyk Code.

### Import repositories to scan with Snyk Code

After you enable Snyk Code and integrate your Git repository with Snyk, you must import the repositories you want Snyk Code to scan for vulnerabilities.

Depending on your existing Snyk account and what you want to do:

* If you do not have any repositories in your Snyk account, import your first repository to Sny&#x6B;**.**
* If you already have repositories in your Snyk account and do not want to import additional ones but want to scan your existing repositories with Snyk Code, you must [re-import these repositories](import-project-with-snyk-code.md#re-import-repository-to-snyk).
* If you already have repositories in your Snyk account and want to import more repositories to scan with Snyk Code, [import additional repositories to Snyk](import-project-with-snyk-code.md).

Before you import or re-import a repository to scan with Snyk Code, you can [exclude certain directories and files from the import by using the .snyk file](../snyk-projects/import-project-repository/exclude-directories-and-files-from-project-import.md). An Organization Admin can [turn off the `.snyk` file exclusions](../snyk-projects/import-project-repository/exclude-directories-and-files-from-project-import.md#choose-whether-snyk-code-applies-the-.snyk-file-exclusions).

### What's next?

* [Manage code vulnerabilities](manage-code-vulnerabilities/)
* [Fix code vulnerabilities automatically](manage-code-vulnerabilities/fix-code-vulnerabilities-automatically.md)
* [See Snyk Code security rules](snyk-code-security-rules/)
