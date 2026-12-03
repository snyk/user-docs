---
description: How to resolve Snyk Code appearing disabled in an IDE plugin
nav_context: agnostic
last_reviewed: 2026-10-09
last_reviewed_source: bulk-sync
---

# Snyk Code appears disabled

## **Problem**

Snyk Code is marked as disabled in the IDE plugin, even when Snyk Code is enabled for your Organization in the Snyk Web UI. In the Snyk panel, Snyk Code shows one of these labels:

* **(disabled at Snyk)**: Snyk Code is not available for the Organization the plugin is using.
* **(disabled in Settings)**: Snyk Code is turned off in the plugin settings.

## **Cause**

Common causes include:

* The plugin is using a different Organization than you expect. **Auto select organization** can pick another Organization, or the **Organization** setting can hold the wrong Organization ID or slug.
* You are not a member of the Organization the plugin is using, for example after you were removed from it.
* Snyk Code is turned off in the plugin settings, for all folders or for one folder. That setting is separate from the Snyk Code setting in the Snyk Web UI.

## **Solution**

1. In the IDE plugin settings, check which Organization the plugin is using. Review **Auto select organization** and **Organization**. For details, visit [Visual Studio Code extension configuration, environment variables, and proxy](../visual-studio-code-extension/visual-studio-code-extension-configuration-environment-variables-and-proxy.md) and [Configuration for the Snyk JetBrains plugin and IDE proxy](../jetbrains-plugin/configuration-for-the-snyk-jetbrains-plugin-and-ide-proxy.md).
2. In the Snyk Web UI, confirm that you are a member of that Organization.
3. In the plugin settings, select **Snyk Code**. Check the folder settings as well.
4. Restart the IDE and check whether Snyk Code is still marked as disabled.
5. If the issue continues, in your Snyk account ([https://app.snyk.io/account](https://app.snyk.io/account) in `SNYK US-01`), update your preferred Organization to another one and then back to the original.
6. If Snyk Code is still marked as disabled, contact [Snyk Support](https://support.snyk.io).
