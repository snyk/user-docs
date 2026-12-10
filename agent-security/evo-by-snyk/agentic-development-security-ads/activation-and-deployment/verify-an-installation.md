---
last_reviewed: 2026-12-02T00:00:00.000Z
last_reviewed_source: reviewed
description: >-
  How to confirm ADS installed on a machine, and what to check when the results
  are not what you expect
---

# Verify an installation

Confirm that Agentic Development Security (ADS) installed correctly on a machine: check that the installer is present, then confirm that the machine appears in Evo.

## Check that the installer is present

These checks apply to package installs, which leave the installer at a fixed path.

{% tabs %}
{% tab title="macOS" %}
```bash
/usr/local/bin/snyk-ads/snyk-ads-installer --version
pkgutil --pkg-info io.snyk.ads-installer
```
{% endtab %}

{% tab title="Windows" %}
```powershell
& "C:\Program Files\Snyk\ADS Installer\snyk-ads-installer-windows-x86_64.exe" --version
```
{% endtab %}
{% endtabs %}

For a managed mode install on Windows, run the check from an elevated PowerShell session.

For a managed mode install on Windows, run the check from an elevated PowerShell session.

A command-line install on macOS or Linux deletes the installer when it finishes. Confirm those installs in Evo instead. From installer 1.99.0, you can also check that the install registered the sync job, as described in [Keep components up to date (sync job)](install-on-a-single-machine.md#keep-components-up-to-date-sync-job).

## Managed mode on Windows

After Intune reports the app as installed, confirm the products are in place. Run these commands from an elevated PowerShell session, because managed mode places the products in machine-wide paths owned by the system:

```powershell
& "C:\Program Files\Snyk\ADS Installer\snyk-ads-installer-windows-x86_64.exe" --version
Get-ChildItem "$env:ProgramFiles\Snyk\ads-scan\bin" -File | Select-Object Name, Length
Get-ChildItem "$env:ProgramData\Snyk\ads-scan" -File | Select-Object Name, Length
schtasks /Query /TN "\Snyk\ADS\" /V /FO LIST 2>$null | Select-String "TaskName|Run As User"
Get-Item "C:\Program Files\Snyk\ads-scan\bin\snyk-cli-windows-x86_64.exe" | Select-Object FullName, Length
Get-Item "$env:ProgramData\snyk-studio\install-state.json" | Select-Object FullName, Length
```

`Run As User` for the scan task, `\Snyk\ADS\io.snyk.ads.scan.managed`, must show `BUILTIN\Users` rather than one specific account. That is the machine-wide principal that applies the scan to every local user.

The scheduled task exists only when Machines is on version 0.6.0 or later. On an earlier version the query returns nothing, which does not mean the install failed.

When Snyk Studio is enabled with a CLI pin and the ADS installer is v1.91.0 or later, the Studio `Get-Item` checks confirm the Snyk CLI at `C:\Program Files\Snyk\ads-scan\bin\snyk-cli-windows-x86_64.exe` and the machine record at `%ProgramData%\snyk-studio\install-state.json`. Those checks fail when Studio is not selected, the Studio version is below 1.1308.4, or the installer is older than v1.91.0.

## Managed mode on Windows

After Intune reports the app as installed, confirm the products are in place. Run these commands from an elevated PowerShell session, because managed mode places the products in machine-wide paths owned by the system:

```powershell
& "C:\Program Files\Snyk\ADS Installer\snyk-ads-installer-windows-x86_64.exe" --version
Get-ChildItem "$env:ProgramFiles\Snyk\ADS\ads-scan\bin" -File | Select-Object Name, Length
Get-ChildItem "$env:ProgramData\Snyk\ads-scan" -File | Select-Object Name, Length
schtasks /Query /TN "\Snyk\ADS\" /V /FO LIST 2>$null | Select-String "TaskName|Run As User"
```

`Run As User` for the scheduled task should show `BUILTIN\Users` rather than one specific account. That is the machine-wide principal that applies the scan to every local user.

The scheduled task exists only when Machines is on version 0.6.8 or later. On an earlier version the query returns nothing, which does not mean the install failed.

## If a machine is missing from Evo

The first scan runs when the installer runs, so a machine appears in Evo once that run finishes. If it does not, check the causes in [Troubleshooting](troubleshooting.md): an unpublished configuration, a failed onboarding step, or the wrong region.

If none of these applies, collect the output from the installer run and your Tenant ID, and contact your Snyk account team.
