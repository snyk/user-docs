---
description: >-
  How to create custom regex addition and suppression rules for Snyk Secrets
last_reviewed: 2026-07-30
last_reviewed_source: focused-edit
---

# Custom RegEx for Secrets

Snyk Secrets lets you define custom regular expressions (regex) for your Organization. An **addition** rule detects secrets that are specific to your Organization, such as database passwords. A **suppression** rule removes matching findings from scan results. You can scope a custom regex rule to a **Group** or one or more **Organizations**.

Suppressions are not the same as [ignoring a finding](../../fix/prioritize-issues-for-fixing/ignore-issues/README.md): a suppression is a Group or Organization rule that matches secret values by pattern, and an ignore applies to a specific finding.

{% hint style="warning" %}
A published suppression hides every finding whose detected secret value matches the pattern. Review suppression patterns carefully so you do not hide real secrets from results.
{% endhint %}

## Prerequisite

To create a custom regex rule, you need the necessary permissions:

| Permission                   | Name                   | What it allows                                                          |
| ---------------------------- | ---------------------- | ----------------------------------------------------------------------- |
| group.rule\_extension.read   | View Rule Extensions   | See the rule extensions (including Secrets custom regexes) in the group |
| group.rule\_extension.create | Create Rule Extensions | Add new rule extensions in the group                                    |
| group.rule\_extension.edit   | Edit Rule Extensions   | Change existing rule extensions in the group                            |
| group.rule\_extension.delete | Delete Rule Extensions | Permanently remove rule extensions from the group                       |

Refer to [user role management](https://docs.snyk.io/platform-administration/user-management/user-role-management) for further information on configuring custom roles.

## How suppressions work

* Snyk matches the suppression pattern against the **detected secret value** on each finding.
* Matching applies to findings from built-in detectors and from custom **addition** rules.
* When the same value matches both a suppression and an addition, the **suppression takes precedence**, and Snyk does not report the finding.
* Only **published** suppression rules apply to scans. **Draft** rules have no effect until you save and activate them.
* You can also manage suppression rules with the Snyk API. For details, visit [SecretsRuleExtensions](https://docs.snyk.io/developer-tools/snyk-api/reference/secretsruleextensions).

## Create a custom regex rule

1. Navigate to **Group settings** > **Snyk Secrets**. The **Custom RegEx Rules** section appears.
2. Click **+ New Rule**.
3. In the **RegEx pattern** field, enter your regex pattern.
4. Optionally, add sample strings to the **Test strings** box to validate the pattern.
5. If the form shows **Rule type**, select **addition** to detect matching secrets, or **suppression** to remove matching findings from results.
6. Optionally, add a description in the **Description** box.
7. Click **Save Draft**.
8. Select the Group or one or more Organizations for the rule scope.
9. Click **Save and activate**.

{% hint style="warning" %}
You cannot edit a custom regex rule after you publish it. You must delete and recreate the rule.
{% endhint %}
