---
description: >-
  How to keep Agentic Development Security allowed in Login Items on managed
  Macs with a configuration profile
last_reviewed: 2026-11-30
last_reviewed_source: reviewed
---

# Allow ADS in Login Items on macOS

Agentic Development Security (ADS) appears in macOS Login Items as one **Snyk Limited** switch, under **System Settings** > **General** > **Login Items & Extensions** > **Allow in the Background**. If a user switches it off, macOS stops the scheduled scan at once. Reinstalling ADS does not start it again, and the installer can still report success.

To keep the switch on, deploy the Login Items profile through your mobile device management (MDM) tool. It allows every login item signed with the Snyk Team ID `97QYW7LHSF`, and users cannot switch it off.

{% hint style="info" %}
This page applies to managed mode. macOS applies this profile only when an MDM tool delivers it at the device level.
{% endhint %}

{% file src="../../../.gitbook/assets/Snyk-ADS-Login-Items.mobileconfig" %}
Login Items profile for Apple silicon and Intel
{% endfile %}

## Deploy the profile

Upload `Snyk-ADS-Login-Items.mobileconfig` as a custom device-level profile in Jamf Pro or Microsoft Intune. For the steps, visit [Deploy the profile in Grant Full Disk Access on macOS](grant-full-disk-access-on-macos.md#deploy-the-profile). Where those steps ask for the profile for your processor architecture, select `Snyk-ADS-Login-Items.mobileconfig`. This one profile covers Apple silicon and Intel, so skip the step that repeats the upload for the other architecture, and scope the profile to every Mac that runs ADS.

## Verify the profile

With the profile installed, the **Snyk Limited** switch is on and dimmed in **System Settings**. To confirm that the scan runs, visit [Verify an installation](verify-an-installation.md).
