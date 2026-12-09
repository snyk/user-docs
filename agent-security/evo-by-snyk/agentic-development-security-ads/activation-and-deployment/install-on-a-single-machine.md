---
description: >-
  How to install Agentic Development Security on one machine, without a device
  management tool
last_reviewed: 2026-12-02
last_reviewed_source: reviewed
---

# Install on a single machine

Install Agentic Development Security (ADS) on your own machine, for testing or a demo. To deploy across a fleet, use your device management tool instead: visit [Deploy with Jamf Pro](deploy-with-jamf-pro.md) or [Deploy with Microsoft Intune](deploy-with-microsoft-intune.md).

From installer 1.99.0, the install also registers the sync job that keeps components up to date, by default, in user mode and in managed mode. Every 24 hours by default, the job re-runs the installer and applies the products, versions and configuration published in **Settings**. The sync job does not update the installer itself.

Linux has no package. On Linux, use [Install from the command line](install-on-a-single-machine.md#install-from-the-command-line). The package sections of this page apply to macOS and Windows.

## Prerequisites

You need the following:

* a published product selection: in **Settings**, select your products and click **Save & Publish**
* your Tenant ID from **Settings**, and a push key. To create a push key, visit [Manage push keys](./#manage-push-keys).
* the installer version you want: **Settings** defaults to the latest published version
* administrator access on the machine: to install the package on macOS and Windows, and to run the installer with `sudo` in managed mode
* a supported operating system:
  * Linux (x86\_64 and arm64): Ubuntu 22.04, Debian 12, Amazon Linux 2023, or Fedora 40, or a later version of the same distribution
  * Windows (x86\_64): Windows 10 or later
  * macOS (Apple silicon and Intel): 15 or later

{% hint style="info" %}
These are the minimum versions Snyk tests for the Agent Scan and Agent Behavior Governance binaries. On Ubuntu 20.04 and earlier, the installation fails with the error `GLIBC_2.35 not found`. Linux distributions that use musl instead of glibc, such as Alpine, are not supported.
{% endhint %}

{% hint style="info" %}
On macOS, the package delivers the installer only. Installing it does not set up the products or start a scan, so you run the installer with your credentials as a second step. On Windows, the `.msi` installs and onboards in one step when you pass your Tenant ID and push key.
{% endhint %}

{% hint style="warning" %}
**Codex in user mode requires each developer to accept a prompt**

In user mode, Codex prompts you to allow hook configuration outside the managed path after installation. Accept the prompt, or review and trust the hook later in Codex. If you do not, the hooks stay installed but do not run, and Agent Behavior Governance does not govern Codex on this machine.
{% endhint %}

## Install

{% tabs %}
{% tab title="macOS" %}
1. In **Settings**, under **Install on a local machine or your MDM tool of choice**, set **Operating system** to macOS and **Architecture** to match your processor, then click **Download ADS Installer (.pkg)**. The package that matches your selection is:
   * `snyk-ads-installer-macos-arm64.pkg` for Apple silicon
   * `snyk-ads-installer-macos-x86_64.pkg` for Intel
2.  Install the package, either by opening the `.pkg` and following the prompts, or from Terminal. Replace `<PACKAGE_FILE>` with the file name for your processor:

    ```bash
    sudo installer -pkg <PACKAGE_FILE> -target /
    ```
3.  Run the installer with your credentials, as yourself and without `sudo`. In user mode, the installer refuses to set up Agent Behavior Governance when it runs with elevated privileges. To install in managed mode, which requires `sudo`, visit [Install in managed mode](#install-in-managed-mode).

    ```bash
    /usr/local/bin/snyk-ads/snyk-ads-installer \
      --tenant-id "<TENANT_ID>" \
      --push-key "<PUSH_KEY>"
    ```

    The first run can take several minutes while the installer downloads the products your Tenant has selected.
{% endtab %}

{% tab title="Windows" %}
1. In **Settings**, under **Install on a local machine or your MDM tool of choice**, set **Operating system** to Windows, then click **Download ADS Installer (.msi)**. This downloads `snyk-ads-installer-windows-x86_64.msi`.
2.  From an elevated PowerShell, install and onboard in one command. The products are set up for the account that runs the command, so run it as the person who uses the machine. The `-Wait` flag and the log file let you see whether the install succeeded:

    ```powershell
    Start-Process msiexec.exe -Wait -ArgumentList '/i snyk-ads-installer-windows-x86_64.msi TENANTID=<TENANT_ID> PUSHKEY=<PUSH_KEY> /qn /l*v ads-install.log'
    ```
{% endtab %}
{% endtabs %}

Replace `<TENANT_ID>` and `<PUSH_KEY>` with your own values before you run a command. The command copied from **Settings** fills in only the Tenant ID.

### Install in managed mode

The preceding steps install in user mode. Use `sudo` for the installer only when you install in [managed mode](./#installation-mode). To test managed mode on one machine, run the installer with elevated privileges and add `--install-mode managed`. A managed install that runs without elevated privileges fails with the error `managed install requires an elevated invocation`.

{% tabs %}
{% tab title="macOS" %}
Run both commands with `sudo`. Replace `<PACKAGE_FILE>` with the file name for your processor:

```bash
sudo installer -pkg <PACKAGE_FILE> -target /
sudo /usr/local/bin/snyk-ads/snyk-ads-installer \
  --tenant-id "<TENANT_ID>" \
  --push-key "<PUSH_KEY>" \
  --install-mode managed
```
{% endtab %}

{% tab title="Linux" %}
Download the installer, then run it with `sudo`. Replace `<ARCHITECTURE>` with `arm64` or `x86_64`:

```bash
curl -fsSL https://downloads.snyk.io/ads/installer/latest/snyk-ads-installer-linux-<ARCHITECTURE> -o /tmp/snyk-ads-installer-linux-<ARCHITECTURE>
chmod +x /tmp/snyk-ads-installer-linux-<ARCHITECTURE>
sudo /tmp/snyk-ads-installer-linux-<ARCHITECTURE> \
  --tenant-id "<TENANT_ID>" \
  --push-key "<PUSH_KEY>" \
  --install-mode managed
```

Keep the downloaded installer. You need it to remove a managed install.
{% endtab %}

{% tab title="Windows" %}
From an elevated PowerShell, add `INSTALLMODE=managed` to the install command:

```powershell
Start-Process msiexec.exe -Wait -ArgumentList '/i snyk-ads-installer-windows-x86_64.msi TENANTID=<TENANT_ID> PUSHKEY=<PUSH_KEY> INSTALLMODE=managed /qn /l*v ads-install.log'
```
{% endtab %}
{% endtabs %}

To remove a managed install, visit [Remove a managed install](./#remove-a-managed-install). To roll managed mode out across a fleet, use your device management tool.

## Install from the command line

The command-line install is still supported. Use it when you are not ready to move to packages, when your tooling cannot use a downloaded package, or on Linux, where there is no package. The command downloads the installer, runs it with your credentials, and, on macOS and Linux, deletes it. It installs in user mode, so it does not need elevated privileges.

Copy the command for your platform from **Settings**, or use the following commands. The command in **Settings** fills in your Tenant ID and downloads the version you choose under **Installer version**. The following commands always download the latest installer.

{% tabs %}
{% tab title="macOS" %}
Apple silicon:

```bash
curl -fsSL https://downloads.snyk.io/ads/installer/latest/snyk-ads-installer-macos-arm64 -o /tmp/snyk-ads-installer-macos-arm64 && chmod +x /tmp/snyk-ads-installer-macos-arm64 && /tmp/snyk-ads-installer-macos-arm64 --tenant-id <TENANT_ID> --push-key <PUSH_KEY> && rm -f /tmp/snyk-ads-installer-macos-arm64
```

Intel:

```bash
curl -fsSL https://downloads.snyk.io/ads/installer/latest/snyk-ads-installer-macos-x86_64 -o /tmp/snyk-ads-installer-macos-x86_64 && chmod +x /tmp/snyk-ads-installer-macos-x86_64 && /tmp/snyk-ads-installer-macos-x86_64 --tenant-id <TENANT_ID> --push-key <PUSH_KEY> && rm -f /tmp/snyk-ads-installer-macos-x86_64
```
{% endtab %}

{% tab title="Linux" %}
arm64:

```bash
curl -fsSL https://downloads.snyk.io/ads/installer/latest/snyk-ads-installer-linux-arm64 -o /tmp/snyk-ads-installer-linux-arm64 && chmod +x /tmp/snyk-ads-installer-linux-arm64 && /tmp/snyk-ads-installer-linux-arm64 --tenant-id <TENANT_ID> --push-key <PUSH_KEY> && rm -f /tmp/snyk-ads-installer-linux-arm64
```

x86\_64:

```bash
curl -fsSL https://downloads.snyk.io/ads/installer/latest/snyk-ads-installer-linux-x86_64 -o /tmp/snyk-ads-installer-linux-x86_64 && chmod +x /tmp/snyk-ads-installer-linux-x86_64 && /tmp/snyk-ads-installer-linux-x86_64 --tenant-id <TENANT_ID> --push-key <PUSH_KEY> && rm -f /tmp/snyk-ads-installer-linux-x86_64
```
{% endtab %}

{% tab title="Windows" %}
From PowerShell:

```powershell
$ProgressPreference = 'SilentlyContinue'; Invoke-WebRequest -UseBasicParsing -Uri "https://downloads.snyk.io/ads/installer/latest/snyk-ads-installer-windows-x86_64.exe" -OutFile "$env:TEMP\snyk-ads-installer-windows-x86_64.exe"; & "$env:TEMP\snyk-ads-installer-windows-x86_64.exe" --tenant-id <TENANT_ID> --push-key <PUSH_KEY>
```
{% endtab %}
{% endtabs %}

{% hint style="warning" %}
On macOS and Linux, the command deletes the installer when it finishes. You need the installer again to uninstall, so either download it again or run the command without the final `rm -f` step. On Windows, the installer stays in `%TEMP%`.
{% endhint %}

### Keep components up to date (sync job)

From installer 1.99.0, onboarding also registers the sync job. It re-runs the installer every 24 hours by default.

To opt out, add `--sync-job off` to the onboarding command and keep it in every later run. The machine does not remember the opt-out. On Windows `.msi`, pass `SYNCJOB=off`.

To check that the sync job is registered in user mode, run the command for your platform. Replace `<FIRST_8_TENANT_ID_CHARS>` with the first 8 characters of your Tenant ID. If the command reports that the service or timer cannot be found, the job is not registered.

{% tabs %}
{% tab title="macOS" %}
```bash
launchctl print gui/$(id -u)/io.snyk.ads.sync.<FIRST_8_TENANT_ID_CHARS>
```
{% endtab %}

{% tab title="Linux" %}
```bash
systemctl --user list-timers 'io.snyk.ads.sync.<FIRST_8_TENANT_ID_CHARS>*'
```
{% endtab %}

{% tab title="Windows" %}
```powershell
schtasks /Query /TN "\Snyk\ADS\" /V /FO LIST 2>$null | Select-String "TaskName"
```

Look for a task named `io.snyk.ads.sync.<FIRST_8_TENANT_ID_CHARS>` followed by a suffix for your account.
{% endtab %}
{% endtabs %}

### Differences from the package install

To pin the installer version for a command-line install, choose it under **Installer version** in **Settings** and copy the command shown there. The commands on this page always download the latest installer.

The command-line install leaves nothing at a predictable path on macOS and Linux, which makes a later uninstall harder. A package keeps the installer at a fixed path, which is why packages are the default.

## If you log in outside the United States

Add your region's base URL, as listed in [If you log in outside the United States](./#if-you-log-in-outside-the-united-states). For a package install, add `--base-url "<BASE_URL>"` on macOS, or `BASEURL=<BASE_URL>` before `/qn` on Windows. For a command-line install, add `--base-url "<BASE_URL>"` on every platform.

## What gets installed

In user mode, either method sets up the products for the signed-in user. In [managed mode](./#installation-mode), the products apply to every user on the machine.

## Apply a configuration change

Publish your changes in **Settings**. With the sync job, a change reaches the machine at the job's next run (within 24 hours by default). Without it, or to apply a change sooner, run the same command again. The installer fetches your current published configuration each time and skips anything already up to date, so you can safely repeat it.

## Upgrade the installer

After a package install, install the newer package over the existing one, then run the installer again. After a command-line install, run the command again. The commands on this page always fetch the latest installer. If you copied the command from **Settings**, choose the newer version under **Installer version** and copy the updated command.

## Remove ADS

For the `uninstall` command and its flags, visit [Remove an ADS product from a machine](./#remove-an-ads-product-from-a-machine).
