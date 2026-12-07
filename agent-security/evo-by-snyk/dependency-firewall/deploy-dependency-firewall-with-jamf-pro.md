---
description: How to deploy Dependency Firewall to macOS devices with Jamf Pro
last_reviewed: 2026-12-04
last_reviewed_source: reviewed
---

# Deploy Dependency Firewall with Jamf Pro

Deploy Dependency Firewall to managed Macs with Jamf Pro. The installer enrolls each Mac with a fleet key and configures npm, pnpm, bun, pip, Go, and NuGet to use the Snyk registry for the user who is logged in. You do not need to distribute a Snyk token, and this replaces the manual steps in [Configure a package manager client](configure-dependency-firewall.md#configure-a-package-manager-client).

Dependency Firewall uses the same installer packages and Jamf policies as Agentic Development Security. Follow [Deploy with Jamf Pro](../agentic-development-security-ads/activation-and-deployment/deploy-with-jamf-pro.md), with the changes on this page.

## Prerequisites

In addition to the [prerequisites for Deploy with Jamf Pro](../agentic-development-security-ads/activation-and-deployment/deploy-with-jamf-pro.md#prerequisites), you need the following:

* **Dependency Firewall** selected in your published product selection.
* The Snyk installer 1.96.0 or later. Use 1.99.0 or later for the sync job and status checks.
* A fleet key in place of the push key that [Deploy with Jamf Pro](../agentic-development-security-ads/activation-and-deployment/deploy-with-jamf-pro.md) uses. To create one, visit [Create a fleet key](#create-a-fleet-key).
* The serial number of each Mac registered in **Settings**. To register Macs, visit [Register your Macs](#register-your-macs).

## Deployment limits

* Dependency Firewall installs in user mode only.
* Dependency Firewall supports one user per Mac: the user who is logged in when the Mac enrolls. If another user logs in to that Mac, the policy fails for them. For details, visit [Troubleshooting](#troubleshooting).
* A fleet key expires 30 days after you create it. For details, visit [Create a fleet key](#create-a-fleet-key).

## Create a fleet key

A fleet key is one credential for every Mac in a fleet. Snyk stores only its public half, so Snyk shows the key once, when you create it.

1. In **Settings**, navigate to **Deployment**, and click **Create fleet key**.
2. Enter a name for the key, for example `Jamf Pro`.
3. Copy the fleet key, and store it somewhere safe. You cannot view it again.

A fleet key expires 30 days after you create it. When you revoke a key or it expires, Macs cannot enroll with it, but Macs that already enrolled keep working. You can have one active fleet key at a time. To replace it, revoke it, create a new fleet key, and update **Parameter 5** on your policies. Until you update the policies, Macs that have not enrolled yet cannot enroll.

## Register your Macs

A Mac can enroll with the fleet key only after you register its serial number.

1. In **Settings**, navigate to **Deployment**, and click **Register devices**. If you registered Macs before, click **Manage devices**, then **Register devices**.
2. Enter the serial numbers, one per line, or separated by commas or semicolons.
3. Click **Register device**. With several serial numbers, the button shows how many you are registering.

To get the serial numbers from Jamf Pro, run an advanced computer search that includes the **Serial Number** field, and export the results.

## Create the Jamf policy

Follow [Deploy](../agentic-development-security-ads/activation-and-deployment/deploy-with-jamf-pro.md#deploy) in Deploy with Jamf Pro, with these changes:

1. In step 3, create the script with this content instead, and set the label of **Parameter 5** to Fleet Key:

   {% code title="Shell (bash)" overflow="wrap" expandable="true" %}

   ```bash
   #!/bin/zsh
   set -u

   tenant_id="${4:-}"
   fleet_key="${5:-}"
   base_url="${6:-}"

   if [[ -z "$tenant_id" || -z "$fleet_key" ]]; then
     echo "Dependency Firewall onboarding failed: tenant ID and fleet key are required."
     exit 2
   fi

   # The package receipt records where this version installed the installer.
   location=$(pkgutil --pkg-info io.snyk.ads-installer 2>/dev/null | sed -n 's/^location: //p')
   if [[ -z "$location" ]]; then
     echo "Dependency Firewall onboarding failed: package io.snyk.ads-installer is not installed."
     exit 3
   fi
   installer="/${location#/}/snyk-ads-installer"

   if [[ ! -x "$installer" ]]; then
     echo "Dependency Firewall onboarding failed: installer not found at $installer"
     exit 3
   fi

   console_user=$(stat -f%Su /dev/console 2>/dev/null)
   if [[ -z "$console_user" || "$console_user" == "root" || "$console_user" == "loginwindow" ]]; then
     echo "Dependency Firewall onboarding skipped: no user is logged in."
     exit 4
   fi

   args=(--tenant-id "$tenant_id" --fleet-key "$fleet_key" --install-mode user --auto-uninstall)
   if [[ -n "$base_url" ]]; then
     args+=(--base-url "$base_url")
   fi

   "$installer" "${args[@]}"
   exit $?
   ```

   {% endcode %}

2. In step 4, set **Parameter 5** to your fleet key. With installer 1.99.0 or later and the sync job on, keep **Once per computer**. Below 1.99.0, or if you opt out of the sync job, set **Execution Frequency** to **Once every day**. If your policy already runs daily, keep it daily until every Mac runs installer 1.99.0. For why, visit [What keeps each Mac up to date](#what-keeps-each-mac-up-to-date).

Do not add `--install-mode managed`, which skips Dependency Firewall, even where the Codex warning in Deploy with Jamf Pro recommends it. The Managed mode and Grant Full Disk Access sections do not apply.

The script exits with code `4` when nobody is logged in. If your Macs often check in with nobody logged in, use the **Login** trigger instead, as Deploy with Jamf Pro suggests.

## What keeps each Mac up to date

Each time the installer runs, it corrects configuration drift: if a developer or a tool changed the Snyk registry settings that the installer wrote, it restores them. It also renews the Mac's registry credential before it expires, and applies your current published configuration.

With installer 1.99.0 or later, the installer also sets up two jobs for the logged-in user:

* A sync job runs it every 24 hours by default, so you do not need a recurring Jamf policy to keep Macs up to date. For how it works and how to opt out, visit [Keep components up to date (sync job)](../agentic-development-security-ads/activation-and-deployment/deploy-with-jamf-pro.md#keep-components-up-to-date-sync-job) in Deploy with Jamf Pro.
* A status check runs at login and every 4 hours while the user is logged in. It checks that the package managers still use the Snyk registry, and reports the result to **Application Supply Chain** > **Machines** in Evo. It does not change any configuration. Its logs are the `ads-supply-chain-status-run-*.log` files in `~/.ads-scan/logs`.

Below installer 1.99.0, or with the sync job off, only a policy run keeps a Mac up to date, so run the policy **Once every day**. Neither job updates the installer itself, which you still update through Jamf. When the installer removes Dependency Firewall from a Mac, it also removes the status check.

## Verify the deployment

1. In Evo, navigate to **Settings** > **Deployment** > **Manage devices**, and check that the Mac has a **Last enrolled** time.
2. On the Mac, as the logged-in user, check each package manager:
   * `npm config list` shows `registry` set to your Dependency Firewall npm endpoint, with the tenant ID shown as `***`. The registry credential shows as `(protected)`.
   * `go env GOPROXY` returns your Dependency Firewall Go modules endpoint, followed by `,direct`.
   * `dotnet nuget list source` lists the `nuget.org` source with your Dependency Firewall NuGet endpoint.
   * `pip config list` shows `global.index-url` set to your Dependency Firewall PyPI endpoint.
3. With installer 1.99.0 or later, check that the Mac shows **Protected** in **Application Supply Chain** > **Machines**.
4. Install a package, for example `npm install lodash`, and check that it appears in [Install requests](review-dependency-firewall-install-requests.md).

Installer logs are in `~/.ads-scan/logs` in the user's home folder.

## Add Go and NuGet to deployed Macs

The installer configures Go and NuGet with Snyk CLI preview build 1.1310.0-preview.5de2eb48 or later. No stable Snyk CLI release includes Go and NuGet support yet. Your Macs move to that version without changes to the policy or the script:

* If the Dependency Firewall **Version** in **Settings** shows **Not pinned**, each Mac moves the next time the installer runs on it.
* If you selected a **Version**, select 1.1310.0-preview.5de2eb48 or later, then click **Save & Publish** and confirm. Each Mac moves the next time the installer runs on it.

The first time the installer runs on the new version, it adds the Go configuration file, `~/Library/Application Support/go/env`, and the user NuGet configuration, `~/.nuget/NuGet/NuGet.Config`. It leaves `~/.npmrc`, `pip.conf`, and `~/.netrc` as they are, unless the same run renews the registry credential. To check a Mac, follow [Verify the deployment](#verify-the-deployment).

If a user's NuGet configuration lists company feeds but no `nuget.org` source, the installer does not configure NuGet for them. For details, visit [Dependency Firewall limitations and troubleshooting](dependency-firewall-limitations-and-troubleshooting.md#macs-set-up-by-the-snyk-installer).

{% hint style="warning" %}
Contact Snyk before you move back to an earlier version. A Snyk CLI version without Go and NuGet support does not remove their configuration. Go keeps using the Snyk registry, and the registry credential stays in `~/.netrc` and the user NuGet configuration.
{% endhint %}

## Remove a Mac

In Evo, navigate to **Settings** > **Deployment** > **Manage devices**, and remove the Mac. Installs through the Snyk registry then fail with a `401` error. They do not fall back to the public registries. To restore installs, register the Mac again, then run the policy on it again.

## Remove Dependency Firewall from your fleet

The script includes `--auto-uninstall`, which removes Dependency Firewall from a Mac the next time the installer runs on it after you clear it in **Settings** and publish. With installer 1.99.0 or later, the sync job removes Dependency Firewall from each Mac within 24 hours by default.

## Troubleshooting

With a **Once per computer** policy, run the installer on a Mac again by flushing that Mac's policy log in Jamf Pro, or with a second policy as in [Apply a configuration change](../agentic-development-security-ads/activation-and-deployment/deploy-with-jamf-pro.md#apply-a-configuration-change) in Deploy with Jamf Pro.

| Symptom | Cause and fix |
| ------- | ------------- |
| The script exits with code `4` | Nobody was logged in. Run the policy again after a user logs in, or use the **Login** trigger. |
| No machine with this serial number is registered | Register the Mac's serial number, then rerun the policy. |
| Enrollment fails with a `401` error | The fleet key is wrong, revoked, or expired. Create a new fleet key, and update **Parameter 5**. |
| This machine is already enrolled and a fleet key cannot enroll it again | Another user on this Mac enrolled it first, or the Mac lost its enrollment, for example after a reinstall. For a lost enrollment, remove the Mac in **Manage devices**, register it again, and rerun the policy. |
| Installs do not appear in **Install requests** | A project `.npmrc` or `nuget.config`, a `pip.conf` in a virtual environment, or an environment variable such as `GOPROXY` overrides the registry. For details, visit [Dependency Firewall limitations and troubleshooting](dependency-firewall-limitations-and-troubleshooting.md). |
