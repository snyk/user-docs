---
description: Use install request observability to review package install decisions.
last_reviewed: 2026-12-04
last_reviewed_source: reviewed
---

# Review Dependency Firewall install requests

Review install requests to see which package installs Dependency Firewall served, blocked, or could not evaluate, and which policy decided each one.

## Install request fields

In Evo, **Application Supply Chain** > **Install requests** records every proxied request. Use it to see whether packages were served or stopped.

| Field             | Meaning                                                                                                                                                                                                                                                                                 |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Operation**     | `metadata` for an index or packument request, or `artifact` for a download.                                                                                                                                                                                                             |
| **Outcome**       | <p><code>served</code>: the request cleared policy and was served to the client.</p><p></p><p><code>quarantined</code>: the version was withheld and an older allowed version was offered to the client.</p><p></p><p><code>blocked</code>: nothing was served to the client.</p> |
| **Action**        | Per-version outcome, listed under **Intercepted versions** when you open a request: `blocked` or `warn`. A version that skipped its cooldown shows no action. For details, visit [Recognize a skipped cooldown](#recognize-a-skipped-cooldown).                                                                                                                                                                                |
| **Matched rules** | The rule that matched, displayed beside each version. For example, `malware-npm`, `cooldown-npm`, or `unmaintained-npm`.                                                                                                                                                                |

When the registry cannot apply a policy, it records the request as blocked. Open the request to tell a policy block from a failure. A policy block displays a **Decision** panel that names the rule that fired. A failure displays a **Degraded** panel with the reason `package temporarily unavailable`. Snyk does not provide a column, filter, or count for degraded requests. Check the reason for any unexpected `403` error before assuming a policy block.

## Recognize a skipped cooldown

When a Cooldown policy skips vulnerability fixes, the registry records a download served before its cooldown ends as `served`. Open the request to see the version under **Intercepted versions** with the **Cooldown skipped** label, the cooldown rule, and the advisories the version fixes. Evo shows no action for the version and does not count it as a warning. For details, visit [Skip the cooldown for vulnerability fixes](manage-dependency-firewall-policies.md#skip-the-cooldown-for-vulnerability-fixes).

## Recognize an Unmaintained package block

Open the request's **Decision** panel to see the matched rule and reason. For a 12-month threshold, the reason is `package has not had a release in the last 12 months`. A policy created in the UI has an ID such as `unmaintained-npm` or `unmaintained-pypi`.

The default Go module policy IDs are `malware-golang` and `cooldown-golang`, and the default NuGet policy IDs are `malware-nuget` and `cooldown-nuget`. Use the actual rule ID shown on the request when investigating a block.

To fix a blocked install, visit [Resolve blocked installs](developer-experience-with-dependency-firewall.md#resolve-blocked-installs). For connection issues and failures, visit [Dependency Firewall limitations and troubleshooting](dependency-firewall-limitations-and-troubleshooting.md).
