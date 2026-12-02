---
nav_context: classic
last_reviewed: 2026-10-09T00:00:00.000Z
last_reviewed_source: bulk-sync
description: How to ignore vulnerabilities and license issues in Snyk
---

# Ignore issues

{% include "../../../.gitbook/includes/new-navigation-banner.md" %}

## Ignore issues

You can ignore a vulnerability or open-source license issue if you do not need to fix it and want to avoid seeing the issue in scan results. You can ignore issues temporarily or permanently and set ignores individually or as actions. By using Snyk ignores you can display results only for issues you need to fix

For Open Source details, see [How to set ignores](./#how-to-set-ignores). This information provides a useful background for using ignores with other Snyk scanning methods. For more information, see the following sections on this page:

* [Ignore issues in Snyk Code](./#ignore-issues-in-snyk-code)
* [Ignore issues in Snyk Container](./#ignore-issues-in-snyk-container)
* [Ignore issues in Snyk IaC](./#ignore-issues-in-snyk-iac)

### Decisions to ignore issues

Optimally, it allows you to fix or patch vulnerabilities or remove vulnerable dependencies. However, you may want to suppress an issue for any of the following reasons:

* There is no fix.
* The issue is not relevant to the Project. One example is a distributed denial-of-service (DDoS) attack for an internal service.

It is optimal to fix an issue even if it has a path that makes it non-exploitable. A vulnerability that is not exploitable now may become exploitable in the future.

### How to set ignores

You can view and ignore issues in several ways:

* [Ignore issues in the Snyk Web UI](./#ignore-issues-in-the-snyk-web-ui)
* [Ignore issues in the CLI](./#ignore-issues-in-the-cli)
* [Scan from the CLI or CI/CD, ignore in the Web UI](./#scan-from-the-cli-or-ci-cd-ignore-in-the-web-ui)
* [Use the .snyk file to ignore issues](./#use-the-.snyk-file-to-ignore-issues)
* [Ignore issues with the API](./#ignore-issues-with-the-api)
* [Use policy actions to ignore issues](./#use-policy-actions-to-ignore-issues)

#### Ignore issues in the Snyk Web UI

Each issue card has an **Ignore** button that opens a dialog where you can select how or why you want to ignore the issue and how long to ignore it.

<figure><img src="../../../.gitbook/assets/Ignore dialog from issue card.png" alt="Ignore dialog from issue card"><figcaption><p>Ignore dialog from issue card</p></figcaption></figure>

You can select **Not vulnerable** for any issue that is not exploitable at the time you create the ignore.

If you select **Ignore temporarily,** then you can check the **Until fix is available** checkbox:

<figure><img src="../../../.gitbook/assets/ignore-temporarily.png" alt="Ignore temporarily"><figcaption><p>Ignore temporarily</p></figcaption></figure>

This is checked by default if no fix is available for the issue. The vulnerability resurfaces as soon as Snyk has a fix for it, and optionally you can provide additional details on why you are ignoring the issue.

{% hint style="info" %}
An issue is ignored until either of these conditions occurs: the ignore period expires, or the vulnerability becomes fixable.

An issue ignored in an Open Source or Code Project in the Snyk web UI will be reflected and not flagged in any subsequent [PR checks](../../../prevent/pull-request-checks/) across all branches of the Project.
{% endhint %}

When you ignore an issue in the Snyk Web UI, the issue shows who ignored it and allows you to edit the ignore or unignore the issue.

<figure><img src="../../../.gitbook/assets/ignore-set-snyk-web-ui.png" alt="Ignore set in the Snyk Web UI"><figcaption><p>Ignore set in the Snyk Web UI</p></figcaption></figure>

For more information, see the training: [Ignoring issues](https://learn.snyk.io/lesson/ignoring-issues/).

#### Ignore issues in the CLI

You can suppress issues through the CLI by using the `snyk ignore` command, for example:

`snyk ignore --id='npm:braces:20180219' --expiry='2018-04-01' --reason='testing'`

For more information, see the [`ignore`](https://docs.snyk.io/developer-tools/snyk-cli/commands/ignore) command help and [Ignore vulnerabilities using Snyk CLI](https://docs.snyk.io/developer-tools/snyk-cli/scan-and-maintain-projects-using-the-cli/ignore-vulnerabilities-using-the-snyk-cli).

When you use `snyk ignore` for Open Source, the `.snyk` policy file is updated with the path and reason given if one was provided. An example follows:

```
'npm:moment:20170905':
- moment:
reason: The reason given
expires: '2017-12-29T16:10:16.946Z'
```

For more information, see [Use the .snyk file to ignore issues](./#use-the-.snyk-file-to-ignore-issues).

#### Scan from the CLI or CI/CD, ignore in the Web UI

Ignores for Open Source issues found in a CLI or CI/CD run are synchronized with the Web UI as follows:

1. You scan a Project and push the results to the Web UI using `snyk monitor`.
2. You see the results of the scan in the Web UI and choose to ignore an issue.
3. The issue is ignored when you run `snyk test` or `snyk monitor` in the CI/CD or CLI.

Refer to the following example. Issues are identified as **CI/CLI**, meaning the Project was imported from `snyk monitor`. The issue is `npmconf`. It is **Not vulnerable,** and the user can select **Ignore**.

The following shows `snyk test` results before an ignore is set in the Web UI.

<figure><img src="../../../.gitbook/assets/snyk-test-results-before-ignoring-web-ui.png" alt="Snyk test results before ignoring in the Web UI"><figcaption><p>Snyk test results before ignoring in the Web UI</p></figcaption></figure>

The following shows `snyk test` results after an ignore is set in the Web UI:

<figure><img src="../../../.gitbook/assets/snyk-test-results-after-ignoring-web-ui.png" alt="Snyk test results after ignoring in the Web UI"><figcaption><p>Snyk test results after ignoring in the Web UI</p></figcaption></figure>

The same repository imported from the SCM is considered to be a different Project, and any ignore set for an SCM Project does not impact the results of `snyk test` from the CLI or a CI/CD. SCM and CI Projects behave as two standalone Projects.

#### Use the .snyk file to ignore issues

{% hint style="info" %}
You can use the `.snyk` file to ignore Snyk Open Source, Snyk Container, and Snyk IaC issues. You cannot use it to ignore Snyk Code findings; see [Ignore issues in Snyk Code](./#ignore-issues-in-snyk-code).
{% endhint %}

{% hint style="warning" %}
Ignore duration depends on how you create the ignore:

* Hand-edited `.snyk` file: The `expires` field is optional. Omit it for a permanent ignore.
* `snyk ignore` CLI with `--id`: If you omit `--expiry` or pass a value that is not a valid date, the CLI writes an expiry of 30 days from now. To keep an ignore in place for a long time when you create it with the CLI, set `--expiry` to a date far in the future. For details, visit [the `--expiry` option](https://docs.snyk.io/developer-tools/snyk-cli/commands/ignore#expiry-less-than-expiry-greater-than).
* Ignores API: Omit the `expires` field for a permanent ignore. To set an expiry, use a future ISO 8601 timestamp. The API rejects an empty `expires` string. For details, visit [Ignore issues with the API](./#ignore-issues-with-the-api).

To make Snyk enforce an expiry in a `.snyk` file, write `expires` in ISO 8601 format, such as `YYYY-MM-DD` or `YYYY-MM-DDThh:mm:ss.fffZ`. Snyk compares the value as text with the current time in that format, so other formats are not enforced as expected. For example, an ignore with an RFC 2822 date never expires.
{% endhint %}

For Open Source Projects, you can ignore the vulnerability by creating a `.snyk` YAML file or modifying the existing `.snyk` file.

<figure><img src="../../../.gitbook/assets/snyk-file.png" alt="A .snyk file"><figcaption><p>A .snyk file</p></figcaption></figure>

For example, if you want to ignore the vulnerability with SNYK ID [SNYK-RUBY-FASTREADER-20085](https://snyk.io/vuln/SNYK-RUBY-FASTREADER-20085) in `fastreader`, with the reason “No fix available” until 01 Jan 2024, you would write the following:

```
version: v1.5.0
ignore:
    'SNYK-RUBY-FASTREADER-20085':
     - '* > fastreader':
        reason: 'No fix available'
        expires: '2024-01-01T00:00:00.000Z'
```

{% hint style="info" %}
For more information, see [The .snyk file](../../../prevent/policies/the-.snyk-file.md), including the section about [.snyk files in monorepos](../../../prevent/policies/the-.snyk-file.md#use-the-.snyk-file-with-monorepos-and-complex-projects) and .[snyk files in different directories from manifest files](https://docs.snyk.io/developer-tools/snyk-cli/scan-and-maintain-projects-using-the-cli/a-.snyk-policy-file-in-a-different-directory-from-the-manifest-file).
{% endhint %}

#### Ignore issues with the API

You can create, list, replace, and delete Project ignores with the [Ignores (v1)](https://docs.snyk.io/developer-tools/snyk-api/reference/ignores-v1) API. These endpoints manage ignores stored for the Project. They do not include ignores from a `.snyk` file.

To create a permanent ignore, omit the `expires` field. Temporary ignores include an `expires` value, which must be a future ISO 8601 timestamp. An empty `expires` string does not create a permanent ignore. The API rejects it.

Example: create a permanent ignore for an issue:

```bash
curl --request POST \
  --url "https://api.snyk.io/v1/org/{orgId}/project/{projectId}/ignore/{issueId}" \
  --header "Authorization: token <SNYK_TOKEN>" \
  --header "Content-Type: application/json" \
  --data '{
    "ignorePath": "*",
    "reason": "Not vulnerable in this configuration",
    "reasonType": "not-vulnerable",
    "disregardIfFixable": false
  }'
```

For request parameters and response schemas, visit [Ignores (v1)](https://docs.snyk.io/developer-tools/snyk-api/reference/ignores-v1).

#### Use policy actions to ignore issues

You can set [Security policy actions](../../../prevent/policies/security-policies/security-policy-actions.md) to ignore all vulnerabilities that match the conditions specified in a policy rule.

For more information, see [Security policies](../../../prevent/policies/security-policies/).

### Ignore issues in Snyk Code

{% hint style="warning" %}
Snyk Code does not use the `.snyk` file to ignore findings. For Snyk Code, the `.snyk` file excludes files and directories from the scan. For details, see [Use the `.snyk` file with Snyk Code](../../../prevent/policies/the-.snyk-file.md#use-the-.snyk-file-with-snyk-code).
{% endhint %}

#### How to ignore a Snyk Code finding

To ignore a Snyk Code finding, use one of the following methods:

<table><thead><tr><th width="180">Method</th><th>When to use it</th></tr></thead><tbody><tr><td>Snyk Web UI</td><td>Ignore a single finding from its issue card. For details, see <a href="./#ignore-issues-in-the-snyk-web-ui">Ignore issues in the Snyk Web UI</a>.</td></tr><tr><td><code>snyk ignore create</code></td><td>Ignore a finding from the command line. This command is an Early Access feature of the Ignore Approval Workflow. For details, visit <a href="https://docs.snyk.io/developer-tools/snyk-cli/commands/ignore-create">Ignore create</a>.</td></tr><tr><td>Snyk Code Security policies</td><td>Ignore findings in bulk across a Group, matching on CWE, Snyk Code rule ID, or severity. Available to Enterprise customers only; it must be enabled by Snyk before it is accessible. For details, see <a href="consistent-ignores-for-snyk-code/#manage-ignores-at-the-group-level-through-snyk-code-security-policies">Manage ignores at the Group level through Snyk Code Security policies</a>.</td></tr></tbody></table>

With [Consistent Ignores for Snyk Code](consistent-ignores-for-snyk-code/), these ignores apply everywhere Snyk Code runs: the Snyk Web UI, the CLI, the IDE, and pull request checks. Ignores created with `snyk ignore create` apply only to CLI and IDE test runs; they do not apply to SCM (stateful) tests run through the Import API, and they do not support CLI Upload projects. A policy scoped by Project attributes does not apply in the CLI or IDE when no Snyk Project is available. To find the Snyk Code rule ID to use in a policy, run `snyk code test --sarif`.

#### View ignored Snyk Code findings

With Consistent Ignores for Snyk Code enabled and the correct Organization selected, the CLI hides ignored findings by default. To display them, run `snyk code test --include-ignores`. The ignore metadata is available in the `suppressions` module of the SARIF output. For details, see [Consistent Ignores for Snyk Code CLI](consistent-ignores-for-snyk-code/snyk-cli.md).

#### How Snyk Code matches ignored findings

For [Snyk Code](../../../scan-with-snyk/snyk-code/), the ignore functionality may capture a wider range of issues than other products.

Snyk Code transforms the input code into an intermediate representation, which captures the flow of code but abstracts away some details.

Snyk Code uses this intermediate representation to recognize the same issue even when you refactor your code or rename a variable.

Thus when you ignore an issue, Snyk Code can also ignore that issue if it occurs in multiple places in your code, even with minor code changes. This avoids generating multiple duplicate reports for pieces of code with the same ignored issue.

As an example, the following two code snippets, denote the same issue, as the developer only renamed the variables:

```
var fs = require('fs');
var logFileName = req.query.file || 'standard_log.log';
var logfile = fs.readFile(logFileName, "utf8", function(err, data) {...
```

```
var filesystem = require('fs');
var generalLogFileName = req.query.file || 'standard_log.log'; 
var handleLogFile = filesystem.readFile(generalLogFileName, "utf8", function(err, data) {...
```

### Ignore issues in Snyk Container

When you scan container images using `snyk container test`, you can ignore issues that are not relevant to you by setting an ignore in [The .snyk file](../../../prevent/policies/the-.snyk-file.md).

Snyk recommends storing and versioning the `.snyk` file in the root of your working directory.

After you set an ignore, when you use the `snyk container test` or `snyk container monitor` command, you must use the `--policy-path=` option. An example follows:

`snyk container test node --policy-path=.snyk.`

### Ignore issues in Snyk IaC

When scanning your IaC configuration files using `snyk iac test`, you can ignore issues that are not relevant to you by using [The .snyk file](../../../prevent/policies/the-.snyk-file.md).

Snyk recommends storing and versioning the `.snyk` file in the root of your working directory, where you store your IaC configuration files.

For more information, see [IaC ignores using the .snyk policy file](https://docs.snyk.io/developer-tools/snyk-cli/scan-and-maintain-projects-using-the-cli/snyk-cli-for-iac/iac-ignores-using-the-.snyk-policy-file).

### Configure ignore settings

Suppressing vulnerabilities carries a level of risk, so you can make this function available to admins only as follows:

1. Navigate to your Organization **Settings** > **General** > **Ignores**.
2. Under **Ignore an issue or edit ignore settings using Snyk Web UI or Snyk API**, select **Group and Org Admin users (Default user roles only)**.\
   This also prevents ignores from being added through the CLI.
3. Under **Require reason for each ignore**, you can set to **Required** to enter a reason for each ignore.
4. Select **Update** to make the changes.

<figure><img src="../../../.gitbook/assets/settings-general-ignore-settings.png" alt="Update ignore settings"><figcaption><p>Update ignore settings</p></figcaption></figure>

{% hint style="warning" %}
When Consistent Ignores is enabled, the **Group and Org Admin (Default user roles only)** configuration is disregarded.
{% endhint %}

Enterprise customers can generate a [report](../../../prevent/analytics/reports-tab/remediation-reports.md#issues-summary-report) showing only open, ignored issues.
