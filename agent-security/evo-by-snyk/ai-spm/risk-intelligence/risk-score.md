---
description: How the Model Risk Score in AI-SPM combines likelihood and impact, and how scores map to severity
nav_context: agnostic
last_reviewed: 2026-09-16
last_reviewed_source: bulk-sync
---

# Model Risk Score

The Model Risk Score is a value from 0 to 1,000 that combines two things:

* Likelihood: how often the model fails a test, for example when an attack succeeds or the model takes an unsafe action. Snyk measures this by running each test repeatedly across many tasks and averaging the results.
* Impact: how serious the consequence is when the model fails. Snyk assesses impact once per attacker goal, and it is the same for every model.

Multiplying the two is what makes scores comparable. A failure that happens often but causes little harm scores no higher than **Medium**, and a severe failure that almost never happens scores low. Only a failure that both happens often and causes real harm scores high.

Scores share one 0 to 1,000 scale, so you can compare scores across attacker goals and set thresholds that apply to all of them.

Several tests can measure the same attacker goal. Snyk measures each test separately and gives every test equal weight in the goal's score. Snyk leaves a test with no result out of the score.

{% hint style="info" %}
The Model Risk Score is not a percentage or a failure rate. A score of 300 does not mean the model failed 30% of its tests. Evo shows the resulting score rather than the underlying success rate.
{% endhint %}

{% hint style="info" %}
The Model Risk Score applies to AI models in Evo. It is a different measure from the Snyk platform Risk Score, which prioritizes vulnerabilities in Snyk Open Source and Snyk Container. The two share a 0 to 1,000 range but are not comparable. To learn about the platform score, visit [Risk Score](https://docs.snyk.io/scan-fix-and-prevent/fix/prioritize-issues-for-fixing/risk-score).
{% endhint %}

## Severity

Snyk maps every score to a severity:

| Severity | Score     |
| -------- | --------- |
| Low      | 0–249     |
| Medium   | 250–499   |
| High     | 500–749   |
| Critical | 750–1,000 |

These ranges are fixed. Because the score already accounts for both likelihood and impact, the same range applies to every attacker goal and every risk category.

Not every attacker goal can reach every severity. When the consequence of a failure is limited, the score has a ceiling. A model that reveals its system prompt, for example, scores no higher than **Medium**, however often it does so. Only a few attacker goals can reach **Critical**. This is by design, not a gap in coverage.

A score's severity range does not limit the issues you raise. If a failure matters more in your environment than its score suggests, create a custom policy for that attacker goal with a lower threshold and the issue severity you choose, including **Critical**. To learn how, visit [Policies and issues](../../platform-surfaces/policies-and-issues.md).
