---
description: >-
  Run a test configuration to check that Snyk Continuous Offensive Security can
  reach your target and log in as each test user before you scan.
---

# Validate your target readiness

Target Readiness checks that Snyk Continuous Offensive Security (COS) can reach your target, log in as each test user, and reach the hosts your application depends on. Evo calls this check the test configuration. It also helps you define your scope by suggesting hosts to add to the allowlist. Run it while you set up or edit a target to find login and scope problems before you start a scan. Target Readiness does not use credits and does not run attacks against your target.

To run a test configuration, you must have a Tenant role with full Evo access, the same role that creating and editing a target requires. Test configuration is not available for targets that use a Gateway or for demo targets.

{% hint style="warning" %}
A test configuration logs in with the same test users as your scans. A run can end an active session for an application that allows one session per user, or count toward an account lockout.
{% endhint %}

The target wizard has four steps: **Target and access**, **Log in**, **Scope**, and **Summary**. You check readiness in the last two. To open the wizard, create a target (**Targets** > **New target**) or edit one (**Edit target** in the target row menu).

You can check readiness in three places:

| Where                                 | Action                                                   | What it does                                                                    |
| ------------------------------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------- |
| **Scope** step of the target wizard   | **Discover hosts**                                       | Runs every check, then lists the hosts your application calls outside the scope |
| **Summary** step of the target wizard | **Run test configuration**                               | Checks every host and every login in the current configuration                  |
| **Targets** page                      | **Run test configuration** or **See test configuration** | Runs the checks again, or shows the last result                                 |

## Discover hosts

**Discover hosts** saves the target and runs a full test configuration from scratch. It then lists up to 20 hosts that your application called outside the scope while COS logged in and browsed. You cannot start **Discover hosts** while another test configuration is running.

1. Create or edit a target, navigate to the **Scope** step, and click **Discover hosts**.
2. When discovery finishes, click **Review hosts**.
3. Click **Add** on each host you want, or select several hosts and click **Add selected**.
4. Click **Done**.

Added hosts go into the **Allow list** right away. Save the target to keep them. Hosts that are not in the **Allow list** yet show **New**. Hosts already in it show **Allowed**. If COS finds no hosts outside your scope, the **Scope** step says so.

If COS cannot log in, discovery stops and names the reason, for example rejected credentials. Click **Fix in Log in**, correct the test user, and click **Discover hosts** again.

## Run the test configuration

1. In the target wizard, navigate to the **Summary** step.
2. Click **Run test configuration**.

COS runs **Connection**, **Navigation**, **URL discovery**, **Access**, and **Login** for each test user, and shows the progress of each check. When the run finishes, the **Summary** step shows:

* a message for each problem, with a link to the step that fixes it, such as **Fix in Log in**
* **Logins**, with the result for each test user
* **Hosts**, with whether the main URL is reachable and one shared result for the other hosts

| Status                 | Meaning                                                                                |
| ---------------------- | -------------------------------------------------------------------------------------- |
| **Validated**          | The check passed.                                                                      |
| **Failed**             | The check ran and found a problem. The message names the cause and the fix.            |
| **Not tested**         | COS did not contact the host because it is on the **Reject list**.                     |
| **Warning**            | The check passed with a warning. The message names it.                                 |
| **Not verified**       | COS could not finish the check, so it did not pass.                                    |
| **Not validated yet**  | No test configuration has covered this check yet.                                      |
| **Out of date**        | The target configuration changed after the last run. Run the test configuration again. |
| **Login failed**       | A login failed earlier in the run, so COS could not check this item.                   |
| **Target unreachable** | COS could not reach the main URL, so it could not check this item.                     |

After you fix a problem, click **Run test configuration** again. The **Summary** step shows when the configuration was last validated.

## Check readiness from the Targets page

The **Configuration** column on **Targets** shows the result of the last test configuration for each target: **Running**, **Completed**, **Partial validation**, **Not verified**, or **Failed**. A dash means that no test configuration has run yet. A **Setup incomplete** badge means that a test user is missing a login method or a credential, and scans cannot start until you complete it. Click **Failed** to open the error in the test configuration.

In a target's row menu:

* **See test configuration** opens the **Summary** step with the last result.
* **Run test configuration** opens the **Summary** step and runs all checks again.

Run the checks again after your application or target changes, for example after you add a host or rotate credentials.

## Related pages

* [Define the Target Scope](https://docs.snyk.io/agent-security/evo-by-snyk/continuous-offensive-security-cos/targets/define-the-target-scope)
* [Configure Authentication](configure-authentication.md)
* [Before you begin](https://docs.snyk.io/agent-security/evo-by-snyk/continuous-offensive-security-cos/targets/before-you-begin)
