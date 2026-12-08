---
description: Diagnose and fix Snyk pull request checks that are missing, never start, or stay on Expected
nav_context: agnostic
last_reviewed: 2026-10-09
last_reviewed_source: bulk-sync
---

# Troubleshoot PR checks

Use this page to diagnose and fix a Snyk pull request (PR) check that is missing, never starts, or stays on **Expected** or **Required**, before you contact support.

For how PR checks work and how to turn them on, visit [Pull Request checks](README.md) and [Configure Pull Request checks](configure-pull-request-checks.md). For how to read results, visit [Analyze PR checks results](analyze-pr-checks-results.md).

## Diagnosis order

Work through these checks in order. Stop when you find the cause that matches your symptom.

1. Confirm the repository still has a Snyk webhook and that deliveries succeed. If the way the repository reaches Snyk changed, for example after a Broker URL change, recreate the webhook by deactivating and reactivating every Project in the Target, or by reimporting the repository. Visit [Fix a missing or inactive webhook](troubleshoot-pr-checks.md#fix-a-missing-or-inactive-webhook).
2. Confirm PR checks are enabled for the scan type at the Integration level and the Project level. Project settings override Integration settings. Visit [Configure Pull Request checks](configure-pull-request-checks.md).
3. Confirm the SCM integration is connected in the Snyk Organization that owns the Project. An SCM app installed in the Git provider is not enough on its own. Visit the prerequisites in [Configure Pull Request checks](configure-pull-request-checks.md#prerequisites-for-automated-pr-checks).
4. Confirm the Target still has active Snyk Open Source or Snyk Code Projects that PR checks can run against. A branch protection rule that requires a Snyk check keeps waiting when the matching Project is deactivated, deleted, or was never imported.
5. Confirm the pull request changes files that Snyk tests for that Project. When the Project manifest is unchanged, Open Source PR checks report success with **No manifest changes detected** instead of running a full test. This does not apply when the fail condition is **Fail if the repo has any issues**. In that case, Snyk runs the full test.
6. If the hang happens only after you add the pull request to a GitHub merge queue, visit [GitHub merge queues hang on a Snyk check](troubleshoot-pr-checks.md#github-merge-queues-hang-on-a-snyk-check).
7. To force a new run after you fix configuration, [re-run PR checks results](troubleshoot-pr-checks.md#re-run-pr-checks-results).

## Symptom lookup

| Symptom | Likely cause | Action |
| --- | --- | --- |
| The PR check never appears on the pull request. | Missing or inactive webhook, PR checks turned off, SCM integration not connected in the Organization, or no matching active Project. | Follow [Diagnosis order](troubleshoot-pr-checks.md#diagnosis-order), starting with the webhook and Integration settings. |
| The PR check is listed as **Expected** or **Required** and never completes. | Branch protection still requires a Snyk check, but Snyk has nothing to run or never received the event. | Follow [Expected or Required check never completes](troubleshoot-pr-checks.md#expected-or-required-check-never-completes). |
| Several Snyk checks of the same type run on one pull request. | The repository is imported into more than one Snyk Organization, or through more than one SCM integration. | Read the Organization name in the check name. Visit [Multiple Snyk checks of the same type](troubleshoot-pr-checks.md#multiple-snyk-checks-of-the-same-type). |
| GitHub merge queues hang on the Snyk check, then time out. | GitHub merge queues send a `merge_group` event that Snyk does not handle for PR checks. | Visit [GitHub merge queues hang on a Snyk check](troubleshoot-pr-checks.md#github-merge-queues-hang-on-a-snyk-check). |
| You need to run the check again after a fix. | Configuration or webhook was corrected, but the open pull request still shows the old status. | [Re-run PR checks results](troubleshoot-pr-checks.md#re-run-pr-checks-results). |
| PR check found vulnerabilities or license issues, but the pull request is not blocked. | Whether a failed check blocks merging is controlled in your SCM, for example GitHub branch protection rules, not in Snyk alone. | Configure branch protection in your SCM. For how Snyk status relates to merge blocking, visit [Pull Request checks](README.md). |

## Fix a missing or inactive webhook

PR checks start when your SCM sends a webhook event for the pull request. If the webhook is missing, disabled, or cannot reach Snyk, no check starts.

### Signs of a webhook problem

* The Project Settings integration page shows a banner that a webhook is absent.
* The repository webhook list in your SCM has no Snyk webhook, or deliveries fail.
* Broker customers: the webhook URL no longer matches `BROKER_CLIENT_URL`.

### Recreate the webhook

Snyk creates the repository webhook when the first eligible Project in a Target becomes active, and removes it when the last monitored Project in that Target is deactivated, unless Repo Content Sync keeps the webhook in place.

1. In Snyk, group Projects by Target and select every Project in the Target, including every scanned branch.
2. Deactivate all of those Projects.
3. In your SCM, confirm the Snyk webhook is removed. If it remains and you are sure you deactivated the correct Organization Target, remove the stale webhook manually.
4. Reactivate the Projects. When the first eligible Project is active again, Snyk creates a new webhook.
5. Confirm the new webhook appears on the repository, then [re-run PR checks results](troubleshoot-pr-checks.md#re-run-pr-checks-results).

Alternatively, delete the Target and reimport the repository. Snyk recommends that you try deactivating and reactivating first.

{% hint style="warning" %}
Reimport recreates the webhook. It also removes Project history, Project-scoped ignores, and tags for that Target. Consistent Ignores for Snyk Code stay in place for the repository.
{% endhint %}

If the webhook still does not appear, confirm the Integration credentials can create repository webhooks. Required scopes differ by SCM. Visit the webhook prerequisite in [Configure Pull Request checks](configure-pull-request-checks.md#prerequisites-for-automated-pr-checks).

{% hint style="info" %}
Repo Content Sync is enabled by default for Enterprise plans. When it is enabled, Snyk keeps the webhook after you deactivate the last Project, so deactivating and reactivating does not recreate it. To recreate the webhook, delete the Target and reimport the repository, or [contact support](https://support.snyk.io) to pause [Repo Content Sync](../../scan-with-snyk/snyk-projects/import-project-repository/snyk-repo-content-sync.md) while you deactivate and reactivate.
{% endhint %}

## Expected or Required check never completes

Your SCM shows **Expected** or **Required** when branch protection waits for a named status that never arrives. Typical causes:

| Cause | What to do |
| --- | --- |
| PR checks are disabled for that scan type at Integration or Project level. | Enable the matching Open Source, license, or Code PR check setting. Visit [Configure Pull Request checks](configure-pull-request-checks.md). |
| The Project or Target was deactivated or deleted, or the repository was imported with no testable files. | Import or reactivate the Project. If the Project is gone on purpose, edit or remove the branch protection rule that still requires the Snyk check name. |
| The webhook is missing or not delivering. | Follow [Fix a missing or inactive webhook](troubleshoot-pr-checks.md#fix-a-missing-or-inactive-webhook). |
| The Organization named in the check is not the one you are looking at. | Open the check details. The check name includes the Organization. |

## GitHub merge queues hang on a Snyk check

When a pull request enters a GitHub merge queue, GitHub can wait on the same Snyk check name that already passed on the pull request. Merge queues use a `merge_group` event. Snyk PR checks listen for pull request and push events, not `merge_group`, so Snyk does not update that status. The queue waits until GitHub times out.

Use one of the following workarounds:

* Make the Snyk check optional for merge, if your policy allows it, so the merge queue does not wait on it.
* Add a GitHub Action that runs on `merge_group` and succeeds using the exact Snyk check name your ruleset requires, for example `code/snyk (`*your-org-name*`)`. Add one job per required Snyk check name. The required check must not pin a check source in the ruleset for this to work. The pull request must still pass the real Snyk check before it enters the queue.
* Run `snyk test` or the matching Snyk CLI command in your CI pipeline, and require that CI check instead of the native Snyk PR check.

Snyk PR checks do not support GitHub merge queues natively.

## Multiple Snyk checks of the same type

If the repository is imported into more than one Snyk Organization, or through more than one SCM integration for the same Organization, each import can create its own webhook and its own PR checks. Results can differ because settings differ per Organization.

Use the Organization name in the check name, or open the check details, to see which Organization ran the check.

## Open-source and licensing checks

PR checks that are configured to fail only when the issues found have a fix available do not alert for Projects in languages that do not support Fix PR checks. For feature support by language, visit the supported-languages pages linked from [Configure Pull Request checks](configure-pull-request-checks.md#types-of-snyk-scans-supported).

If you see false positive or false negative results, diagnose and report them as follows.

| Scenario | Description | Action |
| --- | --- | --- |
| False positive | Snyk marks the result as **Failed** for a package version that does not have the reported vulnerability. | [Contact support](https://support.snyk.io) to correct the dependency version data. To unblock the pull request in the meantime, [mark the result as successful](troubleshoot-pr-checks.md#mark-as-successful). For a worked example, visit [Example: fix dependency issues with PR checks](analyze-pr-checks-results.md#example-fix-dependency-issues-with-pr-checks). |
| False negative | Snyk marks the result as **Passed** and misses a vulnerability that exists. | Submit a [vulnerability disclosure](https://snyk.io/vulnerability-disclosure/). If Snyk missed the vulnerability because of a misidentified package or a missing code path, [contact support](https://support.snyk.io). |

## Code analysis checks

| Error | Description | Action |
| --- | --- | --- |
| Failed to start code analysis. | The PR check record cannot be created, or the commit status cannot be sent. | Wait a few minutes, then [re-run PR checks results](troubleshoot-pr-checks.md#re-run-pr-checks-results). |
| Could not complete the PR analysis. | The PR check result has an unexpected status. | Wait a few minutes, then [re-run PR checks results](troubleshoot-pr-checks.md#re-run-pr-checks-results) or [mark as successful](troubleshoot-pr-checks.md#mark-as-successful). |
| Failed to analyze code. | Analysis cannot finish, or the commit status cannot be sent. | Wait a few minutes, then [re-run PR checks results](troubleshoot-pr-checks.md#re-run-pr-checks-results) or [mark as successful](troubleshoot-pr-checks.md#mark-as-successful). |
| Upstream rate limit triggered while analyzing code. | The Git provider rate limit was reached, so the repository cannot be read. | Wait a few minutes, then [re-run PR checks results](troubleshoot-pr-checks.md#re-run-pr-checks-results) or [mark as successful](troubleshoot-pr-checks.md#mark-as-successful). |
| No valid credentials to perform code analysis. | The personal access token or OAuth credentials are not recognized, or user access is not provisioned. | Fix credentials and access on the Git repository side, then try again. |

## Re-run PR checks results

To trigger PR checks again on an open pull request:

* Push a new commit that includes a fix or other change.
* Create an empty commit, for example with `git commit --allow-empty`, and push it.
* Close and reopen the pull request in your connected Git repository.

## Mark as successful

Users with the required permissions can pass a PR check when an error blocks the pull request. Open the Snyk link from the PR check in your SCM, then click **Mark as successful in SCM**. For the full procedure, visit [Analyze PR checks results](analyze-pr-checks-results.md).

## Next steps

If the steps on this page do not resolve the problem, [contact Snyk support](https://support.snyk.io). Include:

* The SCM pull request URL
* The Snyk Organization and Project names or public IDs
* Whether a Snyk webhook exists on the repository and whether recent deliveries succeed
* The exact check name shown as **Expected** or **Required**, including the Organization suffix
* Whether the hang happens on an ordinary pull request or only in a GitHub merge queue
