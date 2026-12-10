---
nav_context: classic
last_reviewed: 2026-12-02T00:00:00.000Z
last_reviewed_source: reviewed
description: >-
  How to configure Agentic Development Security and install it on one machine or
  across your company
---

# Activation and deployment

You configure and deploy Agentic Development Security (ADS) from **Settings** in Evo. Choose which products to roll out, then install on a single machine or across your company through your mobile device management (MDM) tool.

{% hint style="info" %}
The **Settings** page requires a Tenant role with full Evo access. A user restricted to specific Organizations cannot open it. To learn more, visit [Access and authentication](../../access-and-authentication.md).
{% endhint %}

## Authenticate

ADS uses push keys to bind installed agents to your Snyk Tenant, so each machine pushes data to your Tenant. You can create multiple push keys and keep them active simultaneously, for example one for each MDM tool or device fleet. To create and revoke push keys, visit [Manage push keys](./#manage-push-keys).

ADS uses push keys to bind installed agents to your Snyk Tenant, so each machine's data lands in your Tenant. You can create several push keys and keep them active at the same time, for example one for each MDM tool or fleet. To create, describe, and revoke push keys, see [Manage push keys](./#manage-push-keys).

## Choose products

Under **Capabilities**, select the products to roll out:

* **Machines** (Agent Supply Chain Security)
* **Agent Behavior Governance**
* **Snyk Studio** (Trusted Output Assurance)

Each product defaults to the latest published version. You can pin a specific version instead, as described in [Choose a version](./#choose-a-version).

{% hint style="info" %}
The ADS installer installs Snyk Studio through the Snyk CLI. Studio and the Snyk CLI ship together, so you deploy one self-contained package. To install Studio on a single machine without ADS, use the Snyk CLI. For steps, visit [Install on your machine](../../../agentic-security-with-snyk-studio/getting-started-with-snyk-studio.md#install-on-your-machine).
{% endhint %}

After you select the products, click **Save & Publish**. Publishing writes the configuration manifest that the installer reads when it runs.

## If you log in outside the United States

Every deployment method needs your region's API host when you log in outside the default US region. The host mirrors the URL you log in with, so `evo.eu.snyk.io` uses `https://api.eu.snyk.io`.

| Region               | Base URL                 |
| -------------------- | ------------------------ |
| SNYK-US-01 (default) | not needed               |
| SNYK-US-02           | `https://api.us.snyk.io` |
| SNYK-EU-01           | `https://api.eu.snyk.io` |
| SNYK-AU-01           | `https://api.au.snyk.io` |

Each deployment page shows where to set the base URL for that method.

{% hint style="warning" %}
A push key works only against its own region. If you use the wrong base URL, authentication fails. The installer does not fall back to another region.
{% endhint %}

## Install

The manifest is the published record of which products your Tenant has selected. The installer fetches it each time it runs.

Before you install, ensure that you have published the configuration. If you changed the product selection since then, click **Save & Publish** again before you install.

### Choose a deployment method

| Method                                                          | Use it for                                                                                 |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| [Install on a single machine](install-on-a-single-machine.md)   | One machine, for testing or a demo. Also the install route on Linux, which has no package. |
| [Deploy with Jamf Pro](deploy-with-jamf-pro.md)                 | macOS devices managed with Jamf Pro                                                        |
| [Deploy with Microsoft Intune](deploy-with-microsoft-intune.md) | Windows devices managed with Microsoft Intune                                              |

On macOS, the scan needs Full Disk Access to read locations that macOS protects. To grant it to managed Macs, deploy a configuration profile with Jamf Pro or Microsoft Intune, as described in [Grant Full Disk Access on macOS](grant-full-disk-access-on-macos.md). To stop users from switching off ADS in Login Items, deploy the profile in [Allow ADS in Login Items on macOS](allow-ads-in-login-items-on-macos.md).

After you install, confirm the result with [Verify an installation](verify-an-installation.md). If the install or uninstall returns an error, visit [Troubleshooting](troubleshooting.md).

### Get the installer

In **Settings**, under **Install on a local machine or your MDM tool of choice**, choose your **Operating system** and **Architecture**, then click **Download ADS Installer**. You get a `.pkg` on macOS and an `.msi` on Windows. The command shown below the button is the one you run after installing, pointing at the installed binary.

In the same section, click **Manage push keys** to create or revoke a push key. The installer command and deployment parameters remain unchanged. Each machine authenticates with the push key specified in your deployment command. For details, visit [Manage push keys](./#manage-push-keys).

In the same section, click **Manage push keys** to create or revoke a push key. The installer command and the way you deploy it do not change. Each machine authenticates with the push key in the command you deploy. For details, see [Manage push keys](./#manage-push-keys).

Linux has no package. On Linux, use the command-line install shown in **Settings**.

### Choose a version

Two versions are involved in an install:

* The **installer version** is the version of the ADS installer itself. You choose it in **Settings**, under **Installer version**, which defaults to the latest version.
* The **product versions** decide which build of each product the installer sets up. Under **Capabilities**, each product has a version selector that defaults to the latest published version. Machines and Agent Behavior Governance share one version. Snyk Studio is versioned separately. Its versions follow the Snyk CLI version numbers. To learn why, visit [Choose products](./#choose-products). In the version selector, the numbers move from 1.0.19 to 1.1308.4, the first CLI-based version. You pin a Studio version in the same way as any other product version. Machines that already have Studio from the standalone installer, or that pin a version at or below 1.0.19, keep working. When the installer updates one of these machines to a CLI-based version, it overwrites the Studio hooks, as in any Studio upgrade. You do not need to change an existing pin.

Pin a product version when every machine in a rollout needs the same build. A pinned version does not change until you change it, and the installer applies it the next time it runs.

{% hint style="warning" %}
Scheduled scanning requires version 0.6.0 or later of Machines. Earlier versions run one scan each time the installer runs, not on a schedule.
{% endhint %}

### Installation mode

The installer runs in one of two modes. If you do not pass `--install-mode`, the installer uses the mode set in your Tenant's configuration, and uses user mode when none is set.

| Feature                | User mode                           | Managed mode              |
| ---------------------- | ----------------------------------- | ------------------------- |
| **Privileges**         | No elevated privileges              | Elevated privileges       |
| **Applies to**         | The user who runs the installer     | Every user on the machine |
| **Removal protection** | No                                  | Yes                       |
| **Codex governance**   | Each developer must accept a prompt | No prompt                 |

**User mode** needs no elevated privileges, and the installer sets up the products for the user who runs it.

{% hint style="warning" %}
**Codex in user mode requires each developer to accept a prompt**

After installation in user mode, Codex prompts the developer to allow hook configuration outside the managed path. The developer must accept the prompt. If the developer does not accept, the hooks stay installed but do not run, and Agent Behavior Governance does not govern Codex on that machine until the developer reviews and trusts the hook in Codex.

Managed mode does not show this prompt. Use managed mode for fleets where developers use Codex.
{% endhint %}

**Managed mode** is for companies that need the products to apply to every user on a machine and to be protected from removal by the people using them. Managed mode does not show the Codex prompt. Add `--install-mode managed` and run the installer with elevated privileges. Managed mode requires ADS installer v1.88.0 or later, with Machines and Agent Behavior Governance on version 0.6.4 or later. Existing user-mode installs are not migrated.

The mode applies to the whole installer run. Agent Supply Chain Security, Agent Behavior Governance, and Snyk Studio all take the mode you pass. There is no per-component setting, so you cannot install one product in user mode and another in managed mode. In managed mode, ADS installer v1.91.0 or later installs Snyk Studio when the Studio version is 1.1308.4 or later. Earlier installer versions do not install Studio in managed mode.

For Agent Supply Chain Security, the mode changes where the installer registers the scheduled task. In user mode, the installer registers it for the user who ran the installer. In managed mode, the installer registers it at the system level, so a non-privileged user cannot remove or disable it.

The scan always runs at user level, with that user's permissions, in both modes. Managed mode protects the scheduled task from removal. It does not give the scan elevated permissions.

### Install to a custom directory

By default, the installer uses its standard install locations. To install to a different directory, add `--install-dir <DIRECTORY>` when you run the installer:

```bash
<PATH_TO_INSTALLER> --tenant-id <TENANT_ID> --push-key <PUSH_KEY> --install-dir <DIRECTORY>
```

When you remove ADS later, pass the same directory to `uninstall`, as described in [Find the installer](./#find-the-installer).

{% hint style="info" %}
The Windows `.msi` does not accept this flag. To use a custom directory on Windows, run the installer executable directly.
{% endhint %}

### Install to a custom directory

By default, the installer uses its standard install locations. To install to a different directory, add `--install-dir <DIRECTORY>` when you run the installer:

```bash
<PATH_TO_INSTALLER> --tenant-id <TENANT_ID> --push-key <PUSH_KEY> --install-dir <DIRECTORY>
```

When you remove ADS later, pass the same directory to `uninstall`, as described in [Find the installer](./#find-the-installer).

{% hint style="info" %}
The Windows `.msi` does not accept this flag. To use a custom directory on Windows, run the installer executable directly.
{% endhint %}

### Scheduled scans

Agent Supply Chain Security scans run every 24 hours by default on macOS, Linux, and Windows. The installer registers a scheduled job on the machine, and that job runs the scan and exits. Your MDM tool does not need to run the installer again to trigger a scan.

The first scan runs at install time rather than waiting for the job's first run. Running the installer again before the configured scan interval has elapsed does not trigger another scan or disturb the schedule, so you can safely run the installer on a frequent MDM policy.

The scheduled scan job runs the scan only. It does not fetch changes to your product selection or versions. Changes apply when the installer itself runs again, either through the sync job that keeps components up to date (below) or through an MDM or manual run of the installer.

#### Change the schedule

Your Tenant's configuration sets how often scans run. To override the interval on a machine, add this flag when you run the installer:

| Flag                                | What it does                                                                                                                                          |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--start-interval-second <SECONDS>` | Sets the time between scheduled scans, in seconds. For example, `43200` scans every 12 hours. `0` uses the interval from your Tenant's configuration. |
| `--scheduler launchd-agent`         | Registers the scheduled job. Despite its name, this value works on both macOS and Windows.                                                            |
| `--scheduler none`                  | Registers no scheduled job. The machine scans only when the installer runs, so your MDM policy sets how often scans happen.                           |

For example, to scan every 12 hours:

```bash
<PATH_TO_INSTALLER> --tenant-id <TENANT_ID> --push-key <PUSH_KEY> --start-interval-second 43200
```

{% hint style="info" %}
The Windows `.msi` accepts only `TENANTID`, `PUSHKEY`, `INSTALLMODE`, and `BASEURL`. From installer 1.99.0, it also accepts the sync job properties `SYNCJOB` and `SYNCINTERVALSECOND`, described in the following section. A `.msi` install that onboards in one command gets the schedule from your Tenant's configuration. To override the schedule on Windows, run the installer executable directly with the flags above, for example from the Intune remediation script.
{% endhint %}

### What the installer does

When the installer runs, it sets up each selected product on the machine:

* **Agent Supply Chain Security** discovers the skills and MCP servers in the known directories, performs a risk assessment, and sends the results to the Evo Tenant associated with the push key.
* **Agent Behavior Governance** checks whether the supported agents have the required hooks configured. If they do not, it writes them with the push key, so subsequent agent activity is pushed to Evo and evaluated against your Tenant's policies.
* **Trusted Output Assurance** checks whether the required configuration is in place: the Snyk CLI (which provides Studio and its MCP server), the Secure at inception hooks, and the package health check, fix commands, and skills. It adds anything missing, and downloads its own copy of the Snyk CLI version that matches the selected Studio version. It does not use a Snyk CLI that a developer installed. Subsequent agent activity runs through the Secure-at-inception loop. Each developer still authenticates the Snyk CLI and MCP server individually.

## Manage push keys

Push keys bind deployments to your Snyk Tenant. Create one or more push keys and add a description that says which MDM tool or fleet each key covers. You can keep several keys active at the same time.

To open the push key page, go to **Settings**, and under **Install on a local machine or your MDM tool of choice** click **Manage push keys**. The **Authentication** page opens. The list shows each active key with its description, the start of the key, and the date it was created. Revoked keys do not appear in the list.

### Create a push key

1. On the **Authentication** page, click **Create push key**.
2. Optional: enter a **Description**, for example the name of the MDM tool or fleet that will use the key.
3. Confirm to create the key.
4. Copy the push key. Evo shows the full key only once, right after you create it. Reloading the page does not show it again.

### Revoke a push key

On the **Authentication** page, find the key in the list and revoke it. Revoking one key does not affect your other push keys.

### Rotate a push key

To rotate a key without interrupting a fleet:

1. Create a new push key.
2. Deploy the installer with the new key through your MDM tool. Use the install command on the **Settings** page.
3. After the fleet has moved to the new key, revoke the old key.

{% hint style="info" %}
Creating or revoking a key updates the registry immediately. A machine picks up a key only when you deploy the installer with that key through your MDM tool.

Push keys are managed separately from the installer configuration. **Save & Publish** does not apply them.
{% endhint %}

### Keep components up to date (sync job)

From installer 1.99.0, installing also registers a sync job on the machine by default, in user mode and in managed mode. The sync job keeps the components up to date without an MDM push. Every 24 hours by default, it re-runs the installer, which applies the products, versions and configuration published in **Settings**. If a download or check of a component update fails, the machine keeps the version it already has.

The sync job does not update the installer itself. New installer versions still reach devices through your MDM or a manual run. A machine gets the sync job only when it runs installer 1.99.0 or later, so update the installer through your MDM before you rely on the job.

* To opt out, pass `--sync-job off` on every install run. On the Windows `.msi`, pass `SYNCJOB=off`. You can also pass `--install-config <ABSOLUTE_PATH>`, a JSON or YAML file whose keys are flag names, with `sync-job: "off"` in that file. Flags on the command line take precedence over the file. The path must be absolute. In a managed run, the installer checks the file's ownership and refuses a file that a non-admin user could replace. The opt-out is not saved on the device: a later run without it registers the job again. Pass `--sync-job` only to installer 1.99.0 or later, because earlier installers can fail a run that passes it.
* To change how often the job runs on one device, pass `--sync-interval-second <SECONDS>` (or `SYNCINTERVALSECOND=<SECONDS>` for the `.msi`), with a value of at least 900 (15 minutes). Omit it, or pass `0`, to use the default interval of 24 hours.
* Removing all products with `uninstall --all` removes the sync job.

## Manage push keys

Push keys bind deployments to your Snyk Tenant. Create one or more push keys. When you create a key, you can add a description that says which MDM tool or fleet it covers. You cannot change the description afterwards. You can keep several keys active at the same time.

To open the push key page, navigate to **Settings**, and under **Install on a local machine or your MDM tool of choice** click **Manage push keys**. The **Authentication** page opens. The list shows each active key with its description, the start of the key, and the date it was created. Revoked keys do not appear in the list.

### Create a push key

1. On the **Authentication** page, click **Create push key**.
2. Optional: enter a **Description**, for example the name of the MDM tool or fleet that uses the key.
3. Confirm to create the key.
4. Copy the push key. Evo displays the full key only once, immediately after creation. Reloading the page does not display it again.

### Revoke a push key

On the **Authentication** page, find the key in the list and revoke it. Revoking one key does not affect your other push keys. A machine that still uses a revoked key is rejected at its next check-in, so redeploy the installer to that machine with an active push key.

### Rotate a push key

To rotate a key without interrupting a fleet:

1. Create a new push key.
2. Deploy the installer through your MDM tool with the new push key in the install command.
3. After the fleet has moved to the new key, revoke the old key.

{% hint style="info" %}
Creating or revoking a key takes effect immediately. A machine uses a new key only after you deploy the installer with that key through your MDM tool.

Push keys are managed separately from the installer configuration. **Save & Publish** does not apply them.
{% endhint %}

## Uninstall

Unselecting a product in ADS settings and running `uninstall` do different things.

| What you want to do                                                | Use this                                |
| ------------------------------------------------------------------ | --------------------------------------- |
| Stop a product from being rolled out to new machines in your fleet | Unselect it in ADS settings             |
| Remove a product from a machine that already has it                | Run the installer's `uninstall` command |

### Stop rolling out a product to new machines

Unselecting a product in ADS settings stops the installer from setting it up on machines that do not have it yet.

It does not change machines that already have the product. By default, the installer does not reconcile existing machines and removes nothing on later runs. If you pass `--auto-uninstall`, the installer removes unselected Agent Behavior Governance and Snyk Studio components. Without that flag, the scheduled scan keeps running and Agent Behavior Governance hooks stay in place. To remove a product from those machines, run the `uninstall` command described in [Remove an ADS product from a machine](./#remove-an-ads-product-from-a-machine).

1. In ADS settings, unselect the product.
2. Click **Save & Publish**. Publishing updates the manifest, and the installer reads it the next time it runs on a new machine.

### Remove an ADS product from a machine

Use `uninstall` to remove a product from a machine. Unselecting the product in ADS settings does not remove it. To remove a product across a fleet, run `uninstall` on each machine, for example through your MDM tool.

{% hint style="warning" %}
**Run `uninstall` before you remove the package.**

Removing the package removes the installer, not the products. The products and the scheduled scan stay on the machine, and the tool you need to remove them is gone. This applies on Windows, where `msiexec /x` and an Intune uninstall assignment remove only the installer, and on macOS, where a `.pkg` has no uninstaller.
{% endhint %}

#### Find the installer

The `uninstall` command is part of the ADS installer, so the installer must be on the machine. Its location depends on how you installed.

If you installed from a package, the installer is already on the machine:

* macOS: `/usr/local/bin/snyk-ads/snyk-ads-installer`
* Windows: `C:\Program Files\Snyk\ADS Installer\snyk-ads-installer-windows-x86_64.exe`

If you installed from the command line on macOS or Linux, the command deleted the installer after the install finished. Download the installer again from **Settings**, or run your original command again without the step that deletes it, for example `&& rm -f /tmp/snyk-ads-installer-macos-arm64`.

If the install used a custom installation directory, pass the same directory to `uninstall` with `--install-dir <DIRECTORY>`.

#### Remove a managed install

A user-mode install does not need `sudo` to uninstall. A managed install does: `uninstall` does not read the installation mode from your Tenant's configuration and assumes user mode, so to remove managed products, run it with elevated privileges and add `--install-mode managed`.

```bash
sudo <PATH_TO_INSTALLER> uninstall --all --install-mode managed
```

On Windows, run the same command from an elevated PowerShell, without `sudo`.

#### Remove all products

`--all` removes all three ADS products from the machine: Machines, Agent Behavior Governance, and Snyk Studio. It removes them whether or not they are still selected in ADS settings.

```bash
<PATH_TO_INSTALLER> uninstall --all
```

#### Remove specific products

To remove one or two products rather than all three, pass a component flag for each product you want to remove. You cannot combine `--all` with component flags. You must pass one or the other, because the installer rejects `uninstall` with no flags.

If the installer installed Studio through the Snyk CLI, `--studio` and `--all` also remove the copy of the Snyk CLI that the installer downloaded.

| ADS product                                | Flag       |
| ------------------------------------------ | ---------- |
| **Machines** (Agent Supply Chain Security) | `--scan`   |
| **Agent Behavior Governance**              | `--guard`  |
| **Snyk Studio** (Trusted Output Assurance) | `--studio` |

```bash
<PATH_TO_INSTALLER> uninstall --tenant-id <TENANT_ID> --scan
```

`--scan` also requires `--tenant-id`, so that the installer removes only that Tenant's scheduled scan and configuration.

If you pass both `--tenant-id` and `--push-key`, the installer reports the uninstall to Evo. Without them, the installer still removes the products.

Selective uninstall keeps the sync job. The job installs a removed product again at its next run if the product is still selected in **Settings**. To keep a product off that machine, uninstall all products, or unselect the product in **Settings**.
