---
description: Create, order, and review package install policies.
last_reviewed: 2026-12-04
last_reviewed_source: reviewed
---

# Manage Dependency Firewall policies

Configure policies per Tenant in Evo, under **Application Supply Chain** > **Policies**. Each policy has criteria, an ecosystem, an action, and a state.

Policy changes apply to the next request. To review changes, click **History** on the **Policies** page.

## Policy availability by ecosystem

| Policy                    | npm                                                | PyPI                    | Go modules              | NuGet                   |
| ------------------------- | -------------------------------------------------- | ----------------------- | ----------------------- | ----------------------- |
| Known malware             | Snyk malware detection and third-party disclosures | Snyk malware detection and third-party disclosures | Third-party disclosures | Third-party disclosures |
| Cooldown                  | Available                                          | Available               | Available               | Available               |
| Unmaintained package      | Available                                          | Available               | Available               | Available               |
| Exception list            | Available                                          | Available               | Available               | Available               |

The Policies page shows npm, PyPI, Go modules, and NuGet.

## Policy types

### Known malware

Blocks malicious package versions. For npm and PyPI, this includes versions that malware detection by Snyk identifies and third-party disclosures. For NuGet and Go modules, it uses third-party disclosures of malicious packages. This policy type requires no further configuration.

| Setting  | Value                                                                                                              |
| -------- | ------------------------------------------------------------------------------------------------------------------ |
| Criteria | Malicious versions identified by Snyk detection for npm and PyPI, or third-party disclosures for npm, PyPI, NuGet, and Go modules. |
| Action   | **Block**                                                                                                          |
| Limit    | One Known malware policy per ecosystem.                                                                              |

{% hint style="warning" %}
Known malware blocks apply to future installs. When Snyk detects malware for npm or PyPI, or a third party discloses it for npm, PyPI, NuGet, or Go modules, the Known malware policy blocks the affected version. A previously successful build can then fail. This does not remove installed packages.
{% endhint %}

### Cooldown

Holds newly published versions for a defined period. A version matches when `now - published_at` is less than the configured window.

| Setting | Value                              |
| ------- | ---------------------------------- |
| Unit    | Days                               |
| Range   | 0–365                              |
| Action  | **Block** or **Warn**              |
| Limit   | One Cooldown policy per ecosystem. |

Snyk recommends a cooldown between 48 hours and seven days. Longer windows reduce risk but delay upgrades.

#### Skip the cooldown for vulnerability fixes

A Cooldown policy can serve a version before its window ends when a security advisory names that exact version as the fix for a vulnerability at or above a minimum severity. A security fix then reaches your builds shortly after Snyk publishes the advisory, without waiting for the cooldown to end or turning it off.

| Setting          | Value                                                             |
| ---------------- | ----------------------------------------------------------------- |
| Minimum severity | **Low**, **Medium**, **High**, or **Critical**. Default: **High** |
| Applies to       | Only the exact version an advisory names as its fix               |

* The skip works only when the policy action is **Block**. A **Warn** cooldown holds nothing back, so Evo hides the **Vulnerability fixes** section. Switching a Cooldown policy to **Warn** turns the skip off.
* A release published after the fix waits for the cooldown to end, even one published minutes later.
* The **Known malware** policy still applies, so Dependency Firewall blocks a malicious fix.
* The skip starts shortly after Snyk publishes the advisory. Until then, the cooldown holds the version as usual. If advisory data is unavailable, the cooldown holds.
* For Go modules, only an advisory that names the module itself counts, not one that names a package inside the module.
* A download that skips the cooldown appears in **Install requests** as **Cooldown skipped**, with the advisories the version fixes. For details, visit [Recognize a skipped cooldown](review-dependency-firewall-install-requests.md#recognize-a-skipped-cooldown).

{% hint style="warning" %}
The skip trusts the advisory, not the package. An advisory confirms that a version fixes a vulnerability. It does not confirm that the package published under that version is the maintainer's genuine release, so Dependency Firewall can serve a compromised fix release shortly after Snyk publishes its advisory.
{% endhint %}

To turn on the skip:

1. In Evo, navigate to **Application Supply Chain** > **Policies**.
2. Open the Cooldown policy for the ecosystem. Its action must be **Block**.
3. In the **Vulnerability fixes** section, select **Let a version that fixes a known vulnerability skip the cooldown**.
4. In **Minimum severity**, select the lowest advisory severity whose fix skips the cooldown. The default is **High**.
5. Click **Save changes**.

### Unmaintained package

Blocks packages whose most recent release is older than a configured number of months.

The check applies to the package as a whole: when its most recent release is too old, every version matches, including pinned older versions. A package with a recent release does not match merely because the version being installed is old.

| Setting | Value                                               |
| ------- | --------------------------------------------------- |
| Unit    | Months                                              |
| Range   | 1–120                                               |
| Action  | **Block** or **Warn**                               |
| Limit   | One Unmaintained package policy per ecosystem.      |

If the most recent release date is unavailable, this policy does not match the package.

### Exception list

Serves specified packages without further checks. An entry can cover every version or exact versions.

{% hint style="danger" %}
An exception list skips the policies after it. The first matching policy decides the outcome. Snyk recommends not placing an exception list above **Known malware** to reduce the risk of allowing malicious code to be installed.
{% endhint %}

| Setting                             | Value                                |
| ----------------------------------- | ------------------------------------ |
| Action                              | **Allow**                            |
| Maximum packages                    | 100                                  |
| Maximum pinned versions per package | 50                                   |
| Limit                               | One Exception list policy per ecosystem. |

Pin versions exactly. The exception list does not support range syntax. PyPI package names follow PEP 503 normalization. NuGet package IDs are case-insensitive.

## Policy actions

| Mode      | Behavior                                                      | Available for                                           |
| --------- | ------------------------------------------------------------- | ------------------------------------------------------- |
| **Block** | Removes matching versions from indexes and rejects downloads. | Known malware, Cooldown, and Unmaintained package.      |
| **Warn**  | Serves matching versions and records the match.               | Cooldown and Unmaintained package.                      |
| **Allow** | Serves listed packages.                                       | Exception list, and when all other policies are disabled. |

Use warn mode to assess Cooldown and Unmaintained package policies. Review **Install requests**, then switch to **Block**.

For npm, a policy set to **Block** also has a **Message** section, where you can replace the next step that npm prints when the policy blocks every version of a package. For details, visit [Customize the npm instructions](developer-experience-with-dependency-firewall.md#customize-the-npm-instructions).

## Policy order

Each ecosystem has an ordered policy list. Each version is evaluated from top to bottom. The first matching policy decides the outcome.

| Decision   | Matched? | Effect                                      |
| ---------- | -------- | ------------------------------------------- |
| **Block**  | Yes      | Blocks the version and stops evaluation.    |
| **Allow**  | Yes      | Serves the version and stops evaluation.    |
| **Warn**   | Yes      | Records the match and continues evaluation. |
| Any action | No       | Continues evaluation.                       |

Versions that match no policy are served. On the **Policies** page, drag entries to change their order.

## Default policies

Each Tenant starts with these enabled block policies for npm, PyPI, Go modules, and NuGet:

1. **Known malware**
2. **Cooldown**, set to seven days

Unmaintained package and Exception list policies are optional and are not enabled by default. Review the Cooldown before routing production traffic through the Snyk registry.

## Policy history

**Policy history** records every save. Each revision includes the change, time, and editor. Open or restore an earlier revision to investigate a blocked install or undo a disruptive change.
