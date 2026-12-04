---
description: How the Snyk Artifactory Gatekeeper Plugin blocks vulnerable packages
nav_context: classic
last_reviewed: 2026-12-04
last_reviewed_source: reviewed
---

{% include "../../../.gitbook/includes/new-navigation-banner.md" %}

# Artifactory Gatekeeper Plugin

{% hint style="info" %}
**Feature availability**\
This feature is available only with Enterprise plans. For more information, see [plans and pricing](https://snyk.io/plans/).
{% endhint %}

With the Snyk plugin for Artifactory, you can scan your artifacts for open-source vulnerabilities and license issues.

After the plugin is installed, it runs in the background and can do the following automatically:

* Add vulnerability and license issue counts from Snyk as properties in an artifact
* Block developers from downloading packages with vulnerability and license issues according to a configured threshold

By scanning artifacts as part of your workflow and then displaying those test results directly from the Artifactory UI, the Snyk Artifactory Gatekeeper Plugin enables you to track and identify issues that are risks to your application security more quickly and to avoid using those artifacts in your Projects.

{% hint style="info" %}
This page refers to the Artifactory Plugin, an independent piece of software that is installed on the Artifactory machine and serves as a gatekeeper, blocking vulnerable packages from being downloaded from the Artifactory instance.

This plugin is separate from the [Artifactory Registry for Maven](../package-repository-integrations/artifactory-package-repository-connection-setup/artifactory-registry-for-maven.md), a Snyk integration that allows configuring SCM scans to use custom package registries.
{% endhint %}

## Package managers supported by the Artifactory Plugin

* npm
* Maven (.jar files)
* Gradle (.jar files)
* sbt (.jar files)
* pip (PyPI)
* CocoaPods
* RubyGems
* NuGet

## Prerequisites for the Artifactory plugin

* Snyk Enterprise Account
* Artifactory Version 7.4.3 and higher

## Data exchanged between Artifactory and Snyk

Artifactory transmits the package name and version to the Snyk API. In the header, the authorization token is transmitted.

If the Artifactory installation is configured to use a proxy, Snyk will automatically use it too. Potentially, there could be an issue if the proxy is an authenticated or Kerberos proxy, but a standard, unauthenticated, forwarding proxy should work if the Artifactory installation and its underlying JVM are configured correctly with a proxy.

The plugin calls one of two Snyk API endpoints, relative to the `snyk.api.url` base URL:

* The REST packages issues API (`rest/orgs/{org_id}/packages/{purl}/issues`) for CocoaPods, NuGet, and RubyGems packages, and for Maven, npm, and pip packages when `snyk.api.rest.enabled` is `true`. For more information, visit [Issues: List issues for a package](https://docs.snyk.io/developer-tools/snyk-api/using-specific-snyk-apis/issues-list-issues-for-a-package).
* The v1 test API (`v1/test`) for Maven, npm, and pip packages when `snyk.api.rest.enabled` is `false`, which is the default.

To change how Maven, npm, and pip packages are tested, visit [Test Maven, npm, and pip packages with the REST API](artifactory-gatekeeper-plugin.md#test-maven-npm-and-pip-packages-with-the-rest-api).

## Installation of the Artifactory Plugin

1. Log in to your Snyk account.
2. Select **Settings** > **General** to locate, copy, and save the following:
   1. Service account token or Organization API token
   2. The Organization ID for any one of your organizations
3. Navigate to [the Snyk Artifactory plugin repo in GitHub](https://github.com/snyk/artifactory-snyk-security-plugin) and then to **Releases**.
4. From the most current release, expand the **Assets** section to download the artifactory-snyk-security-plugin-\<version>.zip archive.
5. Extract the archive. It should have the following structure: `plugins (directory)` followed by
   * `snykSecurityPlugin.groovy — plugin`
   * `snykSecurityPlugin.properties — plugin configuration`
   * `lib (directory)`
     * `artifactory-snyk-security-core.jar - plugin library`
     * `snykSecurityPlugin.version - plugin version`
6. Open `snykSecurityPlugin.properties` in a text editor.
   1. Set the API Token and Organization ID from the earlier steps as `snyk.api.token` and `snyk.api.organization` respectively.
   2. Configure the rest of the properties as needed or leave them as defaults. See the section [Plugin configuration](artifactory-gatekeeper-plugin.md#plugin-configuration).
   3. For a full list of properties, [view the properties file on GitHub](https://github.com/snyk/artifactory-snyk-security-plugin/blob/main/core/src/main/groovy/io/snyk/plugins/artifactory/snykSecurityPlugin.properties).
7. Place all the files under `$JFROG_HOME/artifactory/etc/artifactory/plugins`.
8. Restart your Artifactory server. Note that **Refresh now** or **Reload** is not sufficient. Artifactory must be restarted.
9. Log in to your Artifactory instance and navigate to the **System Logs** to check that Snyk has been installed successfully.

<figure><img src="../../../.gitbook/assets/artifactory-system-logs.png" alt="Successful installation of Snyk"><figcaption><p>Successful installation of Snyk</p></figcaption></figure>

## How the Artifactory plugin works

Whenever a download is requested from an Artifactory remote repository, whether from a package manager or a URL, Snyk automatically scans the artifact for vulnerabilities and license issues. The issues found by Snyk are persisted as artifact properties. Access to the package is later controlled according to these properties, and in line with severity thresholds set in the plugin config.

Depending on the configuration, the plugin can periodically re-scan packages to keep the issue metadata up to date.

The plugin only works with remote repositories. It does not scan locally stored artifacts, but instead queries the Snyk API with the meta-information about the artifacts. Therefore, only published artifacts of the proxied remote repository can be examined by the Snyk Artifactory plugin.

To view details about the download status, open the **System Logs**.

If a scan finds issues, based on your configuration, the download request can be blocked with an HTTP status code "403 Forbidden".

You can find the results of a scan under the artifact properties, where you can decide to ignore the issues and allow downloads. To find the artifact, use the Artifactory search bar or navigate the **t**ree view.

<figure><img src="../../../.gitbook/assets/results-scan.png" alt="Results of a scan"><figcaption><p>Results of a scan</p></figcaption></figure>

## Plugin configuration

Plugin configuration is loaded from this file: `$JFROG_HOME/artifactory/etc/artifactory/plugins/snykSecurityPlugin.properties`. For changes in this file to take effect, Artifactory must be restarted.

<table data-header-hidden><thead><tr><th width="411"></th><th width="116"></th><th></th></tr></thead><tbody><tr><td><strong>Parameter</strong></td><td><strong>Default value</strong></td><td><strong>Description</strong></td></tr><tr><td><code>snyk.api.token</code></td><td></td><td>Service account token or Organization API token</td></tr><tr><td><code>snyk.api.organization</code></td><td></td><td>The Organization ID for any one of your Snyk organizations</td></tr><tr><td><code>snyk.api.url</code></td><td>https://api.snyk.io/</td><td>Snyk API base URL. If the URL ends in <code>v1/</code>, the plugin removes <code>v1/</code>.</td></tr><tr><td><code>snyk.api.rest.enabled</code></td><td>false</td><td>Available in plugin version 5.0.0 and later. When <code>true</code>, the plugin tests Maven, npm, and pip packages with the REST packages issues API instead of the v1 test API. CocoaPods, NuGet, and RubyGems packages always use the REST packages issues API. For the effects of this setting, visit <a href="artifactory-gatekeeper-plugin.md#test-maven-npm-and-pip-packages-with-the-rest-api">Test Maven, npm, and pip packages with the REST API</a>.</td></tr><tr><td><code>snyk.scanner.test.continuously</code></td><td>false</td><td>Decides whether the plugin should periodically refresh vulnerability data from Snyk or filter access according to results obtained while the package was first requested. Without the continuous mode, new vulnerabilities aren't reported for a package that has already been allowed through the gatekeeper.</td></tr><tr><td><code>snyk.scanner.frequency.hours</code></td><td>168</td><td>Scan result expiry (continuous mode only). When the most recent scan was made within this time frame, filtering respects the previous result. Beyond that time, a new Snyk Test request is made. When this property is set to 0, the plugin triggers a test each time an artifact is accessed.</td></tr><tr><td><code>snyk.scanner.vulnerability.threshold</code></td><td>low</td><td>Global threshold for vulnerability issues. Accepted values: "low", "medium", "high", "critical", "none"</td></tr><tr><td><code>snyk.scanner.license.threshold</code></td><td>low</td><td>Global threshold for license issues. Accepted values: "low", "medium", "high", "none"</td></tr></tbody></table>

For a full list of properties, [view the properties file on GitHub](https://github.com/snyk/artifactory-snyk-security-plugin/blob/main/core/src/main/groovy/io/snyk/plugins/artifactory/snykSecurityPlugin.properties).

### Test Maven, npm, and pip packages with the REST API

By default, the plugin tests Maven, npm, and pip packages with the v1 test API. In plugin version 5.0.0 and later, you can test these packages with the REST packages issues API, which the plugin already uses for CocoaPods, NuGet, and RubyGems packages.

The v1 test API tests pip packages against the Python version set for the Organization. If that version does not match the Python version your packages are built for, pip results can be inaccurate.

{% hint style="warning" %}
If you use `snyk.scanner.license.threshold` to block Maven, npm, or pip packages, do not set `snyk.api.rest.enabled` to `true`. With this setting, the plugin reports no license issues for these packages.
{% endhint %}

To switch, add `snyk.api.rest.enabled=true` to `snykSecurityPlugin.properties`, then restart Artifactory. The properties file does not include this property by default.

When `snyk.api.rest.enabled` is `true`, the following applies to Maven, npm, and pip packages:

* The plugin reports no license issues. The REST packages issues API does not return license issues, so `snyk.scanner.license.threshold` does not block these packages.
* The plugin tests each package for its own vulnerabilities only. The result for a package does not include vulnerabilities in its dependencies. The plugin tests each dependency separately when that dependency is downloaded through Artifactory.
* Packages that the plugin already tested keep their earlier result. The plugin tests them again with the REST packages issues API only when `snyk.scanner.test.continuously` is `true` and the earlier result is older than `snyk.scanner.frequency.hours`.

## Artifact properties

These are the properties set by the plugin on scanned artifacts. Artifact access is allowed or forbidden depending on the values of these properties.

<table data-header-hidden><thead><tr><th width="444"></th><th></th></tr></thead><tbody><tr><td><strong>Property</strong></td><td><strong>Description</strong></td></tr><tr><td><code>snyk.test.timestamp</code></td><td>Date and time when the artifact was last scanned by Snyk.</td></tr><tr><td><code>snyk.issue.url</code></td><td>This is the URL to the Snyk database and explanation of the vulnerability, including specific details about vulnerable versions, available upgrades, and Snyk patches.</td></tr><tr><td><code>snyk.issue.url.plaintext</code></td><td>The same URL as <code>snyk.issue.url</code>, stored as plain text.</td></tr><tr><td><code>snyk.issue.vulnerabilities</code></td><td>Regardless of the thresholds configured, this row displays vulnerability summary scan results.</td></tr><tr><td><code>snyk.issue.vulnerabilities.forceDownload</code></td><td>When <code>true</code>, allows downloads for this artifact even when there are vulnerabilities.</td></tr><tr><td><code>snyk.issue.vulnerabilities.forceDownload.info</code></td><td>Use this field to provide additional information about why the forceDownload is enabled.</td></tr><tr><td><code>snyk.issue.licenses</code></td><td>Regardless of the thresholds configured, this row displays license summary scan results.</td></tr><tr><td><code>snyk.issue.licenses.forceDownload</code></td><td>When <code>true</code>, allows downloads for this artifact even when there are license issues.</td></tr><tr><td><code>snyk.issue.licenses.forceDownload.info</code></td><td>Use this field to provide additional information about why the forceDownload is enabled.</td></tr><tr><td><code>snyk.block.reason</code></td><td>Available in plugin version 5.0.0 and later. The reason the plugin blocked the latest download of this artifact, for example, an issue above a configured threshold, or a Snyk API failure when <code>snyk.scanner.block-on-api-failure</code> is <code>true</code>. The plugin removes this property when it allows the download.</td></tr></tbody></table>

## Troubleshooting for the Artifactory Gatekeeper Plugin

You can enable debug logs by modifying your `${ARTIFACTORY_HOME}/var/etc/artifactory/logback.xml`file and adding the following line:

```
<logger name="io.snyk" level="debug"/>
```

Artifactory automatically picks up the new configuration. If this does not happen, restart Artifactory.
