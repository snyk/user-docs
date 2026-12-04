---
nav_context: new
description: >-
  Recent updates to Snyk products and documentation, including new features,
  changes, and knowledge base improvements
cover: .gitbook/assets/docs-banner-nov25.webp
coverY: 0
last_reviewed: 2026-12-04
last_reviewed_source: reviewed
---

# What's new?

The most recent updates include significant changes to the user docs, such as features added or removed, structural changes that affect how you find relevant information, and other improvements to enhance your interaction with the Snyk knowledge base.

## November 2026

### Evo by Snyk

* A new Global Risk Database page lists every AI model that Snyk has scored, including models that are not in your repositories, so you can weigh risk against capability, filter by provider or cost tier, and compare up to five models side by side. See [Global Risk Database](https://docs.snyk.io/agent-security/evo-by-snyk/ai-spm/risk-intelligence/global-risk-database).
* Risk intelligence now describes Risk Taxonomy v3, with risk categories such as Privacy & Confidentiality and Code Security, severity ceilings for each attacker goal, and remediation advice grouped by type of risk. The framework mappings follow the same risk categories. See [Risk intelligence](https://docs.snyk.io/agent-security/evo-by-snyk/ai-spm/risk-intelligence) and [Framework mappings](https://docs.snyk.io/agent-security/evo-by-snyk/ai-spm/risk-intelligence/framework-mappings).
* MCP Governance documents more Evo MCP server use cases, including creating a policy or updating the allowlist from an MCP client, and Agent Behavior Governance lists macOS, Linux, and Windows support for its supported agents. See [MCP Governance](https://docs.snyk.io/agent-security/evo-by-snyk/agentic-development-security-ads/agent-behavior-governance/mcp-governance) and [Agent Behavior Governance](https://docs.snyk.io/agent-security/evo-by-snyk/agentic-development-security-ads/agent-behavior-governance).
* Agentic Development Security now documents a managed mode install with `sudo` on a single machine, and the Microsoft Intune page describes user-level and managed installs for Windows and macOS, with verify, configuration refresh, and upgrade steps. See [Install on a single machine](https://docs.snyk.io/agent-security/evo-by-snyk/agentic-development-security-ads/activation-and-deployment/install-on-a-single-machine) and [Deploy with Microsoft Intune](https://docs.snyk.io/agent-security/evo-by-snyk/agentic-development-security-ads/activation-and-deployment/deploy-with-microsoft-intune).
* The ADS configuration profiles for macOS now grant Full Disk Access to the ADS installer, which starts the scheduled scan. If you deployed an earlier profile, replace it with the updated one. See [Grant Full Disk Access on macOS](https://docs.snyk.io/agent-security/evo-by-snyk/agentic-development-security-ads/activation-and-deployment/grant-full-disk-access-on-macos).
* The Microsoft Intune and Jamf Pro pages now state that you run the uninstall command before you remove the ADS installer package. See [Activation and deployment](https://docs.snyk.io/agent-security/evo-by-snyk/agentic-development-security-ads/activation-and-deployment).

### Platform administration

* Two new default Tenant roles, Tenant Viewer with Evo access and Tenant Member with Evo access, give full access to the Evo platform and are documented across the pre-defined roles, Tenant, and SSO custom mapping pages. See [Pre-defined roles](https://docs.snyk.io/platform-administration/user-management/pre-defined-roles).
* SSO custom mapping adds a Prerequisites section and a Troubleshooting section for role mappings that do not apply after setup. See [Custom mapping](https://docs.snyk.io/platform-administration/user-management/single-sign-on-sso-for-authentication-to-snyk/custom-mapping).
* Custom roles need the Test Packages permission, together with Test Project, to run Snyk Open Source tests with `snyk test` in the Snyk CLI. Snyk is rolling out this requirement from Snyk CLI v1.1307.3. See [User role management](https://docs.snyk.io/platform-administration/user-management/user-role-management).
* The Snyk Platform Subscription navigation includes a Legacy plans group, and View your plan notes that a Tenant Admin turns capabilities that use Credits on and off in Capability Access. See [View your plan](https://docs.snyk.io/platform-administration/snyk-platform-subscription/viewing-your-plan).

### Snyk API & Web

* New pages explain how to log in for the first time to a Snyk-managed account, how to select a Group and an Organization, and how Snyk roles map to Snyk API & Web permissions. A role change in Snyk can take up to 5 minutes to reach Snyk API & Web, and applies the next time the user logs in or opens the Organization. See [Understand Snyk-managed accounts](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-api-web/managing-account/snyk-managed-accounts).
* Browser login for API targets is no longer in Early Access and now supports two-factor authentication. See [Browser login for APIs](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-api-web/configure-targets/configure-authentication/browser-login-for-apis).
* Configuring an API target without a schema file is no longer in Early Access. See [Configure an API target without a schema file](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-api-web/configure-targets/configure-api-targets/configure-an-api-target-without-a-schema-file).

### Snyk CLI

* The Snyk CLI help adds `snyk cos gateway` pages for the `create`, `list`, `get`, `update`, `delete`, and `run` commands, which let COS scans reach targets in a private network. The gateway reads its token from `SNYK_GATEWAY_TOKEN` or `--token-file`. See [COS gateway](https://docs.snyk.io/developer-tools/snyk-cli/commands/cos-gateway).
* The COS target commands document `snyk cos target create`, `snyk cos target get`, `snyk cos target update`, and `snyk cos target delete`. The target template adds gateway routing, scope rules, and repositories for gray-box scanning. See [COS target](https://docs.snyk.io/developer-tools/snyk-cli/commands/cos-target).
* The `snyk test` and `snyk monitor` pages now describe `--dotnet-runtime-resolution` as on by default for SDK-style Projects when the .NET SDK is on your PATH, with `--dotnet-runtime-resolution=false` to turn it off. See [Test](https://docs.snyk.io/developer-tools/snyk-cli/commands/test) and [Monitor](https://docs.snyk.io/developer-tools/snyk-cli/commands/monitor).

### Snyk Code

* The November 2026 release adds kong-pdk to the Python and JavaScript framework lists, and Kong/go-pdk to the Go list. See [Supported languages list](https://docs.snyk.io/supported-languages/supported-languages-list).
* Snyk Code now supports PHP versions 5.2 through 8.5, up from 8.0, and Swift versions up to 6.4, up from 5.7.x. It also documents support for C# up to version 14 and VB.NET up to version 16.9, and for `using` and `await using` declarations in JavaScript and TypeScript. See [Supported languages list](https://docs.snyk.io/supported-languages/supported-languages-list).

### Snyk Open Source

* Snyk Open Source now supports Ruby 4.0 (4.0.0 to 4.0.10) and newer 3.2, 3.3, and 3.4 patch versions, and Fix PRs require Ruby 3.1 or later. See [Ruby](https://docs.snyk.io/supported-languages/supported-languages-list/ruby).
* The Go page documents that brokered Go package sources need a brokered SCM integration, and that, with full source code analysis disabled, private modules through the GitHub Cloud App or GitHub Server App need a brokered integration. See [Go](https://docs.snyk.io/supported-languages/supported-languages-list/go).
* The npm Teams and npm Enterprise page adds token requirements and Azure Artifacts feed setup, and the NuGet page warns that NuGet on Linux reads only specific `nuget.config` casings. See [npm Teams and npm Enterprise integration](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-open-source/package-repository-integrations/npm-teams-and-npm-enterprise-integration) and [Private NuGet repositories for .NET configuration](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-open-source/package-repository-integrations/private-nuget-repositories-for-.net-configuration).
* The CLI support for .NET page restores the Dependency analysis section, which explains how the Snyk CLI and SCM integrations resolve .NET dependencies and why their results can differ. See [CLI support for .NET](https://docs.snyk.io/supported-languages/supported-languages-list/.net/snyk-cli-for-.net).
* Remediation campaigns now support private packages, and the page explains how campaigns access private dependencies. See [Remediation campaigns](https://docs.snyk.io/scan-fix-and-prevent/fix/remediation-agent/remediation-campaigns).

### Snyk Studio

* The Snyk Studio setup and quickstart guides are refreshed, and the troubleshooting page adds a triage table and steps to recover Codex hook trust. See [Getting started with Snyk Studio](https://docs.snyk.io/agent-security/agentic-security-with-snyk-studio/getting-started-with-snyk-studio) and [Troubleshooting](https://docs.snyk.io/agent-security/agentic-security-with-snyk-studio/troubleshooting).
* ADS now installs Snyk Studio through the Snyk CLI, starting with Studio version 1.1308.4, and the installer downloads the CLI version that matches the Studio version. See [Activation and deployment](https://docs.snyk.io/agent-security/evo-by-snyk/agentic-development-security-ads/activation-and-deployment).

### Other updates

* Snyk release statuses are renamed to Prototype, Experimental Preview, Open Preview, and Generally Available. The page adds notice periods of one, three, or six months and a section on brownouts before a feature is removed. See [Snyk release process](https://docs.snyk.io/snyk-release-process).
* Snyk Learn is deprecated and is unavailable after January 15, 2027. The Snyk Learn pages explain how to download your data and certificates before that date. See [Developer security education and Snyk product training with Snyk Learn](https://docs.snyk.io/developer-education-with-snyk-learn/snyk-learn).
* The Insights Kubernetes connector reached end of life on November 2, 2026. Its setup steps are replaced with uninstall steps, and Snyk removed the retired Insights and risk-factor content. See [Insights Kubernetes connector (end of life)](https://docs.snyk.io/scan-fix-and-prevent/fix/prioritize-issues-for-fixing/set-up-insights/set-up-insights-kubernetes-connector) and [Insights (end of life)](https://docs.snyk.io/scan-fix-and-prevent/fix/prioritize-issues-for-fixing/set-up-insights).
* A new guide explains how to migrate the Bitbucket Cloud App from Atlassian Connect to Atlassian Forge. See [Migrate the Bitbucket Cloud App to Forge](https://docs.snyk.io/developer-tools/integrations/scm-integrations/organization-level-integrations/bitbucket-cloud-app-forge-migration).
* Secrets scanning in the Snyk CLI and SCM integrations now scans files up to 50MB, up from 1MB. See [Secrets scanning in the Snyk CLI](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-secrets/secrets-scanning-in-the-snyk-cli) and [Secrets scanning in the SCM](https://docs.snyk.io/developer-tools/integrations/scm-integrations/secrets-scanning-in-the-scm).
* Regional hosting and data residency now lists Evo by Snyk and explains regional generative AI processing, and the generative AI page adds Snyk API & Web Automated Target Authentication Configuration. See [Regional hosting and data residency](https://docs.snyk.io/snyk-data-and-governance/regional-hosting-and-data-residency) and [How Snyk incorporates generative AI into the platform](https://docs.snyk.io/snyk-data-and-governance/how-snyk-incorporates-generative-ai-into-the-platform).
* SKU-based licensing usage settings now state the Free plan limit of 200 Snyk Open Source tests each month. See [SKU-based licensing usage settings](https://docs.snyk.io/platform-administration/snyk-platform-subscription/legacy-plans/usage-settings).
* The List issues for a package endpoint recognizes Broadcom Tanzu Spring Enterprise commercial builds as fixed, from API version `2025-11-05`, for Organizations where Snyk turns on the feature. See [Issues: List issues for a package](https://docs.snyk.io/developer-tools/snyk-api/using-specific-snyk-apis/issues-list-issues-for-a-package).

## October 2026

### Evo by Snyk

* Evo by Snyk now documents how to disable and enable any policy, including default policies. A disabled policy stops raising new issues, and Evo hides the issues it already raised until you enable the policy again. See [Policies and issues](https://docs.snyk.io/agent-security/evo-by-snyk/platform-surfaces/policies-and-issues).
* MCP Governance now supports risk-based policies. You can classify servers with an allowlist, define conditions on Evo risk dimensions such as prompt injection in a tool or unofficial publisher status, or use both, and preview the impact before you turn on blocking. See [MCP Governance](https://docs.snyk.io/agent-security/evo-by-snyk/agentic-development-security-ads/agent-behavior-governance/mcp-governance).
* Agent Supply Chain Security documents the MCP Risk Score, which combines server behavior, trust, and, for local servers, implementation signals. You can use the score, or any individual risk index, as a policy condition. See [Agent Supply Chain Security](https://docs.snyk.io/agent-security/evo-by-snyk/agentic-development-security-ads/agent-supply-chain-security).
* The Tenant Member role now has read-only Evo access limited to the Organizations the user belongs to, and you can scope both the Tenant Member and Tenant Viewer roles by Organization. See [Access and authentication](https://docs.snyk.io/agent-security/evo-by-snyk/access-and-authentication).
* Agentic Development Security documentation now highlights that Codex governance requires developer consent in user mode, compares user mode and managed mode, and adds steps to trust the Codex hook after you dismiss the prompt. See [Activation and deployment](https://docs.snyk.io/agent-security/evo-by-snyk/agentic-development-security-ads/activation-and-deployment).
* The ADS installer now ships as a signed macOS `.pkg` and Windows `.msi` that you download from **Settings** in Evo, and the installer registers a scheduled job so scans run without MDM. [Activation and deployment](https://docs.snyk.io/agent-security/evo-by-snyk/agentic-development-security-ads/activation-and-deployment), [Install on a single machine](https://docs.snyk.io/agent-security/evo-by-snyk/agentic-development-security-ads/activation-and-deployment/install-on-a-single-machine), and [Deploy with Microsoft Intune](https://docs.snyk.io/agent-security/evo-by-snyk/agentic-development-security-ads/activation-and-deployment/deploy-with-microsoft-intune) document the package flow.
* Activation documentation now covers multiple push keys, including how to rotate and revoke a key, and adds troubleshooting for a revoked push key. See [Activation and deployment](https://docs.snyk.io/agent-security/evo-by-snyk/agentic-development-security-ads/activation-and-deployment).
* The Microsoft Intune deployment page adds managed mode verification and configuration guidance, and an Install to a custom directory section. See [Deploy with Microsoft Intune](https://docs.snyk.io/agent-security/evo-by-snyk/agentic-development-security-ads/activation-and-deployment/deploy-with-microsoft-intune).
* Agent Behavior Governance is now generally available, and Snyk removed the open preview notice from the Agentic Development Security overview. See [Agentic Development Security](https://docs.snyk.io/agent-security/evo-by-snyk/agentic-development-security-ads).

### Snyk API & Web

* The coverage report documentation describes the changes to the **Coverage** tab and expands the reasons a request can be rejected. See [Coverage report](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-api-web/review-and-fix/overview-reports/coverage-report).
* Two-factor authentication documentation now covers sending the one-time password (OTP) from the target settings and adds new login sequence screenshots. See [Configure two-factor authentication](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-api-web/configure-targets/configure-authentication/configure-two-factor-authentication).
* The Postman authentication page adds a variable type example, a test script example that stores the token, the behavior of the **Save and enable** button, and a save step for logout detection. See [Configure Postman authentication](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-api-web/configure-targets/configure-authentication/configure-postman-authentication).
* Snyk API & Web now lists 12 additional vulnerable JavaScript libraries that it detects, including jQuery Validation, Ext JS, markdown-it, Quill, Marked, protobuf.js, and Video.js. See [Vulnerability types detected](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-api-web/vulnerabilities-detected/vulnerability-types-detected).

### Snyk Code

* The October 2026 release adds the latest Java and JavaScript libraries to the framework lists, adds Google Cloud BigQuery to the Java and Kotlin list, and adds a Java mass assignment rule and a Ruby SSRF rule to the rule tables. See [Supported languages](https://docs.snyk.io/supported-languages/supported-languages-list).
* Snyk Code documents how it resolves imports by using `go.mod` and `tsconfig.json`, and removes Mako from the supported template engines. See [Technical specifications and guidance](https://docs.snyk.io/supported-languages/technical-specifications-and-guidance).

### Snyk Platform Subscription

* A new Snyk Platform Subscription section explains the two Enterprise licensing structures: legacy SKU-based licensing and the consumption-based Snyk Platform Subscription. With the subscription, you pre-purchase credits that are valid for the full contract term, and Snyk deducts them daily based on your rate card. See [Snyk Platform Subscription mechanics](https://docs.snyk.io/platform-administration/snyk-platform-subscription/snyk-platform-subscription-mechanics).
* Snyk documents that continued use after you exhaust your credit balance is invoiced on demand at the per-credit price in your contract, and that unused credits are non-refundable and do not automatically carry over to a renewal. See [Snyk Platform Subscription mechanics](https://docs.snyk.io/platform-administration/snyk-platform-subscription/snyk-platform-subscription-mechanics).
* Tenant Admins can enable or disable capabilities in the capability control panel under **Capability Access** in the Tenant settings. All capabilities, including new generally available ones, default to off, so Snyk consumes credits only for capabilities that a Tenant Admin enables. See [Capability control panel](https://docs.snyk.io/platform-administration/snyk-platform-subscription/capability-control-panel).
* A new page explains the **Credit breakdown** dashboard under **Plan and billing**, which shows contract pacing, monthly consumption charts by Group and capability, and an exportable **Billable Events Log**. See [Understanding credit consumption](https://docs.snyk.io/platform-administration/snyk-platform-subscription/understanding-credit-consumption).
* The **Your Plan** page is now documented as Viewing your Plan, and the **Usage** settings page is renamed SKU-based licensing usage settings because it applies only to legacy SKU-based subscriptions. See [Viewing your Plan](https://docs.snyk.io/platform-administration/snyk-platform-subscription/viewing-your-plan) and [SKU-based licensing usage settings](https://docs.snyk.io/platform-administration/snyk-platform-subscription/legacy-plans/usage-settings).

### Snyk Remediation Agent

* A new Remediation campaigns page, in Early Access, describes the prerequisites, supported package managers, and limitations, including private registries. See [Remediation campaigns](https://docs.snyk.io/scan-fix-and-prevent/fix/remediation-agent/remediation-campaigns).
* The Pull requests page now covers campaign pull requests, and the glossary adds the Campaign (Remediation Agent) and Remediation Agent terms. See [Pull requests](https://docs.snyk.io/scan-fix-and-prevent/fix/pull-requests).

### Snyk Secrets

* Repository monitoring configuration now covers Snyk Secrets. You can set the recurring test frequency to **Daily**, **Weekly**, or **Never** in bulk or for a single repository in **Inventory**, and the default is **Weekly**. Scans triggered by pushes and pull request checks are not affected. See [Configure repository monitoring](https://docs.snyk.io/scan-fix-and-prevent/fix/configure-repository-monitoring).
* Snyk Secrets is added to the **Inventory** controls, the **Integrations** lists, the **Related Projects and Issues** column, and the prerequisites for secrets pull request checks. See [Secrets pull request checks](https://docs.snyk.io/scan-fix-and-prevent/prevent/pull-request-checks/secrets-pull-request-checks).

### Other updates

* Snyk deletes Free plan Tenants that have had no activity for 60 days. A web login, CLI command, IDE session, pull request check, or fix pull request resets the period. Scheduled retests do not count as activity, and paid plans, pilots, and trials are not affected. See [Trial limitations](https://docs.snyk.io/implementation-guides/enterprise-implementation-guide/trial-limitations).
* The Ignore Approval Workflow documentation now describes the **Pending Ignore Request** status. See [Ignore Approval Workflow](https://docs.snyk.io/scan-fix-and-prevent/fix/prioritize-issues-for-fixing/ignore-issues/ignore-approval-workflow).
* Snyk Open Source now supports Python 3.15 for scans in the CLI and SCM integrations. See [Python for Snyk Open Source](https://docs.snyk.io/supported-languages/supported-languages-list/python#python-for-snyk-open-source).
* Snyk Container now supports Ubuntu 26.10 (Stonking Stingray). See [Operating system distributions supported by Snyk Container](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-container/how-snyk-container-works/operating-system-distributions-supported-by-snyk-container).
* The Error Catalog adds 11 errors, including SNYK-CLI-0027–SNYK-CLI-0032 and SNYK-SECRETS-0001–SNYK-SECRETS-0003, and no longer lists SNYK-CODE-0008. See [Error Catalog](https://docs.snyk.io/scan-fix-and-prevent/prevent/error-catalog).

## September 2026

### Evo by Snyk

* Evo MCP Server is now generally available. Evo by Snyk documents a hosted remote MCP server with regional endpoints, setup for Cursor, Claude Code, and Codex, and eight read tools and three write tools for querying and managing assets, issues, and policies. See [Evo MCP Server](https://docs.snyk.io/agent-security/evo-by-snyk/platform-surfaces/evo-mcp-server).
* Agent Behavior Governance and Agent Supply Chain Security now list GitHub Copilot as a supported agent. See [Agent Behavior Governance](https://docs.snyk.io/agent-security/evo-by-snyk/agentic-development-security-ads/agent-behavior-governance) and [Agent Supply Chain Security](https://docs.snyk.io/agent-security/evo-by-snyk/agentic-development-security-ads/agent-supply-chain-security).
* Activation documentation now covers the **Save & Publish** step before you install the agent, and the `--scan`, `--guard`, and `--studio` uninstall flags for removing individual products. See [Activation and deployment](https://docs.snyk.io/agent-security/evo-by-snyk/agentic-development-security-ads/activation-and-deployment).

### Snyk API

* The Export API documents new filters for the `prevention_events` dataset, including `event_type`, `effective_severity`, `sdlc_stage`, `git_repo`, and `git_branch`. See [Export API: Specifications, columns, and filters](https://docs.snyk.io/developer-tools/snyk-api/using-specific-snyk-apis/export-api-specifications-columns-and-filters).
* The Model API reference page is now in the Snyk API table of contents. See [Model](https://docs.snyk.io/developer-tools/snyk-api/reference/model).

### Snyk API & Web

* Scanning Agents now report a status of **Connected over UDP**, **Connected over TCP**, or **Disconnected**, and a new Scanning Agent details page shows availability, outages, and the targets that use the agent. See [Scan internal applications](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-api-web/start-scanning/overview-scanning-agent/scan-internal-applications).
* A new page explains how to upload a custom CA certificate in PEM format under **Scan Settings**, so Snyk API & Web can scan targets that use a private PKI. See [Add a custom CA certificate](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-api-web/managing-account/add-a-custom-ca-certificate).
* Snyk API & Web documents the hostnames, IP addresses, and ports used for optional out-of-band vulnerability checks, and removes the deprecated IP addresses. See [Scanner IP address](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-api-web/start-scanning/overview-scan-access-and-connectivity/scanner-ip-address).

### Snyk Code

* Snyk Code documentation now states that the `.snyk` file excludes files from scans but cannot ignore a finding. To ignore a finding, use the Snyk Web UI or `snyk ignore create`. See [Ignore issues](https://docs.snyk.io/scan-fix-and-prevent/fix/prioritize-issues-for-fixing/ignore-issues).
* Snyk Code now supports Java analysis for Java versions up to SE 25. See [Java and Kotlin](https://docs.snyk.io/supported-languages/supported-languages-list/java-and-kotlin).
* Snyk Code removed the fix examples from the fix analysis and Priority Score pages. See [Priority Score](https://docs.snyk.io/scan-fix-and-prevent/fix/prioritize-issues-for-fixing/priority-score).

### Snyk Container

* Snyk Container documents that Go standard library vulnerabilities are reported in container scans starting October 5, 2026. See [Application vulnerabilities in Snyk Container and Snyk Open Source](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-container/how-snyk-container-works/application-vulnerabilities-in-snyk-container-and-snyk-open-source).
* The container image inventory lists the minimum versions for base inventory (Snyk CLI 1.1303.0) and for provenance attestations (Snyk CLI 1.1307.0 or `snyk-monitor` 2.23.24), and notes that images scanned with earlier versions need a re-scan. See [Container image inventory](https://docs.snyk.io/scan-fix-and-prevent/fix/container-image-inventory).

### Snyk Integrations

* Snyk documents how to configure IP allowlists for the GitHub Cloud App at the Organization and Enterprise levels. See [GitHub Cloud App](https://docs.snyk.io/developer-tools/integrations/scm-integrations/organization-level-integrations/github-cloud-app).
* The Snyk Essentials GitHub setup guide now clarifies that the integration uses a classic personal access token (PAT) and adds guidance on generating it from a GitHub Billing Admin account. See [GitHub for Snyk Essentials](https://docs.snyk.io/developer-tools/integrations/scm-integrations/group-level-integrations/github-for-snyk-essentials).

### Other updates

* Snyk Assist, an in-product AI assistant for product, security, and account questions, is now in Early Access on the Snyk Enterprise plan. Open it from the top-right corner of the Snyk Web UI in the new navigation. Group Admins manage it from **Settings** > **Products and features**. See [Snyk Assist](https://docs.snyk.io/navigate-the-snyk-web-ui#snyk-assist).
* The Snyk Credits plan is now the Snyk Platform Subscription plan, and you can use your credits across all generally available Snyk capabilities. The Snyk Platform Access plan is no longer available to purchase or enroll in. See [Snyk Platform Subscription](https://docs.snyk.io/platform-administration/snyk-platform-subscription/snyk-platform-subscription-mechanics).
* The **Your Plan** page is now under **Settings** > **Plan and billing** after you select your Tenant in the scope selector. See [Your Plan](https://docs.snyk.io/platform-administration/snyk-platform-subscription/viewing-your-plan).
* Usage settings now explain that you can check your test limits and usage under **Usage** in your Organization settings, and that limits on Enterprise plans are set by your contract. See [Usage settings](https://docs.snyk.io/platform-administration/snyk-platform-subscription/legacy-plans/usage-settings).
* The "Where things moved" table adds Ignore requests, Cloud, and Custom rules, and notes that the classic Organization Dashboard has no equivalent in the new navigation. See [Navigate the Snyk Web UI](https://docs.snyk.io/navigate-the-snyk-web-ui).
* Snyk documents that deleting a Group member removes the user from every Organization in the Group, and that deleting a Group membership through the API requires `cascade=true`. See [Manage users in a Group](https://docs.snyk.io/platform-administration/snyk-hierarchy/groups/manage-users-in-a-group).
* A new guide covers migrating from legacy to v2 custom mapping. See [Migrating from legacy to v2 custom mapping](https://docs.snyk.io/platform-administration/user-management/single-sign-on-sso-for-authentication-to-snyk/custom-mapping/migrating-from-legacy-to-v2-custom-mapping).

## August 2026

### Snyk Agent Security

* Remediation Agent is now available in Early access. The agent opens autonomous pull requests that fix SCA and SAST vulnerabilities, adding a breaking-change assessment for SCA fixes and using the Agent Fix engine for SAST fixes. Visit [Remediation Agent](https://docs.snyk.io/scan-fix-and-prevent/fix/remediation-agent).
* Agent Fix in the Pull Request experience is now generally available. Snyk removed the Early Access notices from the documentation. Visit [Pull Request experience](https://docs.snyk.io/scan-fix-and-prevent/prevent/pull-request-checks/pull-request-experience).

### Snyk CLI

* Secrets scanning in the Snyk CLI and on SCM imports now honors the `global` and `secrets` sections of the `.snyk` file, adding permanent path exclusions alongside the one-off `--exclude` flag. Snyk never scans excluded paths, so they do not appear as ignored issues. See [Secrets scanning in the Snyk CLI](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-secrets/secrets-scanning-in-the-snyk-cli).
* `snyk secrets test` is now in the CLI command reference, with its exit codes and the `--include-ignores`, `--report`, and `--target-name` options. See [snyk secrets test](https://docs.snyk.io/developer-tools/snyk-cli/cli-commands-and-options-summary#snyk-secrets-test).
* `snyk aibom` documentation now covers the `--enrich` flag. See [snyk aibom](https://docs.snyk.io/developer-tools/snyk-cli/commands#snyk-aibom).
* `snyk fix` documentation now describes interactive fix application and an auto-approve option for `snyk fix --agentic`. Visit [Remediation Agent](https://docs.snyk.io/scan-fix-and-prevent/fix/remediation-agent).

### Snyk Code

* Snyk Code Quality is retired. Snyk removed references to it from the IDE plugin and extension documentation. See the [Snyk release process](https://docs.snyk.io/snyk-release-process).
* Snyk Code Local Engine documentation now consists of a deprecation notice. See [Snyk Code Local Engine](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-code/snyk-code-local-engine).
* COBOL support in Snyk Code is now generally available on all plans and integrations. The documentation confirms support for SCM integrations, the Snyk CLI, IDEs, and CI/CD, and no longer carries Early Access or Snyk Preview notices. See [COBOL](https://docs.snyk.io/supported-languages/supported-languages-list/cobol).
* Framework and language coverage in Snyk Code now includes Vert.x, Jolokia, and Spring Cloud Config for Java and LangChain for Python. The Python page also lists all seven supported AWS Lambda serverless triggers. See [Python](https://docs.snyk.io/supported-languages/supported-languages-list/python).

### Snyk Container

* Container image inventory is a new page in Snyk Container, covering issues, fix recommendations, related projects, and image content views for scanned images. See [Container image inventory](https://docs.snyk.io/scan-fix-and-prevent/fix/container-image-inventory).
* Provenance attestations now appear on the **Image content** tab of the container image inventory. Attestations require minimum Snyk CLI and snyk-monitor versions and a re-scan. See [Container image inventory](https://docs.snyk.io/scan-fix-and-prevent/fix/container-image-inventory).

### Evo by Snyk

* Continuous Offensive Security (COS) is now generally available in Evo by Snyk, covering scan targets, authentication configuration, scope definition, findings, reports, and severity scoring. See [Continuous Offensive Security](https://docs.snyk.io/agent-security/evo-by-snyk/continuous-offensive-security-cos).
* Role-based access control in Evo by Snyk now includes an Organization-scoped user permission, which affects access and authentication, agent supply-chain security, COS scans and targets, Evo Chat, inventory, policies and issues, and reporting. See [Access and authentication](https://docs.snyk.io/agent-security/evo-by-snyk/access-and-authentication).
* Evo by Snyk now documents the Model Risk Score taxonomy, and updates the AI risk framework mappings and guidance under AI-SPM risk intelligence. See [Risk intelligence](https://docs.snyk.io/agent-security/evo-by-snyk/ai-spm/risk-intelligence).

## July 2026

### Evo by Snyk

* Evo by Snyk is now public. Visit [Overview of Evo by Snyk](https://docs.snyk.io/agent-security/evo-by-snyk/overview) for more details.
* Agentic Development Security (ADS) is now GA, including Agent Behavior Governance, AI-SPM, and platform surfaces such as Evo Chat and Inventory. Visit [Agent Behavior Governance](https://docs.snyk.io/agent-security/evo-by-snyk/agentic-development-security-ads/agent-behavior-governance) for more details.

### Snyk Code

* OWASP and CWE mappings expanded, and the Snyk Code security rule pages now map each rule to the OWASP Top 10 2025, OWASP API Top 10 (2023), and OWASP Mobile Top 10 (2024), and note CWE Top 25 (MITRE) inclusion. Visit [Snyk Code security rules](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-code/snyk-code-security-rules) for more details.
* Rule Extensions is now GA, and impact testing is available in the Snyk Web UI, in addition to the API. Visit [Rule Extensions](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-code/rule-extensions) for more details.

### Snyk Secrets

* Snyk Secrets is now GA, with documentation across the Snyk CLI, SCM integrations, and the VS Code, Visual Studio, Eclipse, and JetBrains IDE plugins. Visit [Secrets scanning in the SCM](https://docs.snyk.io/developer-tools/integrations/scm-integrations/secrets-scanning-in-the-scm) for more details.
* The `snyk secrets test` command is now available for scanning secrets from the command line. Visit [Secrets scanning in the Snyk CLI](https://docs.snyk.io/developer-tools/snyk-cli/scan-and-maintain-projects-using-the-cli/snyk-cli-for-secrets/secrets-scanning-in-the-snyk-cli) for more details.

### Snyk API & Web

* Bruno collections are now GA. You can now create an API target from a Bruno collection and configure its authentication. Visit [Configure an API target with a Bruno collection](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-api-web/configure-targets/configure-api-targets/configure-an-api-target-with-a-bruno-collection) for more details.
* Automated target authentication configuration is now documented on a dedicated page. Visit [Automate authentication configuration](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-api-web/configure-targets/configure-authentication/automate-authentication-configuration) for more details.

### Other updates

* Unified IDE configuration is now GA across the Snyk IDE plugins. Visit [Unified IDE configuration dialog](https://docs.snyk.io/developer-tools/integrations/snyk-ide-plugins-and-extensions/unified-ide-configuration-dialog) for more details.
* Snyk Container now reports vulnerabilities in the Go standard library, identified from the Go version recorded in the binary. Visit [Application vulnerabilities in Snyk Container and Snyk Open Source](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-container/how-snyk-container-works/application-vulnerabilities-in-snyk-container-and-snyk-open-source) for more details.
* Notification emails for new vulnerabilities are now off by default, and a new section documents notification precedence rules. Visit [Manage notifications](https://docs.snyk.io/platform-administration/snyk-hierarchy/manage-notifications) for more details.
* Snowflake Data Share added two fields to the prevention events dataset, `finding_branch_key` and `finding_asset_key`. Visit [Data share data dictionary](https://docs.snyk.io/scan-fix-and-prevent/prevent/analytics/reports-tab/reporting-and-bi-integrations-snowflake-data-share/data-share-data-dictionary) for more details.

## June 2026

### Snyk CLI

* Project tags can now be set from the command line: the `snyk code test` command documents the new `--project-tags=<TAG>[,<TAG>...]` option, used with `--report` to apply comma-separated `key=value` tags (set `--project-tags=` to clear them). Visit [snyk code test](https://docs.snyk.io/developer-tools/snyk-cli/commands/code-test) for more details.
* AI-BOM language support has expanded: the `snyk aibom` command now generates a CycloneDX v1.6 AI-BOM for Projects written in Python, Java, JavaScript, or Go, up from Python only. Visit [snyk aibom](https://docs.snyk.io/developer-tools/snyk-cli/commands/aibom) for more details.
* Upgrading is now documented on a dedicated page: the Snyk CLI docs add an "Upgrade the Snyk CLI" page covering how to update existing installations. Visit [Upgrade the Snyk CLI](https://docs.snyk.io/developer-tools/snyk-cli/upgrade-the-snyk-cli) for more details.
* Standalone installation instructions were improved to clarify how to download and install the CLI binary directly. Visit [Install or update the Snyk CLI](https://docs.snyk.io/developer-tools/snyk-cli/install-the-snyk-cli) for more details.

### Snyk Container

* Alpine 3.24 is now listed among the operating system distributions supported by Snyk Container. Visit [Operating system distributions supported by Snyk Container](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-container/how-snyk-container-works/operating-system-distributions-supported-by-snyk-container) for more details.
* OpenJDK coverage improved: the "How Snyk Container works" documentation removes the previous openjdk8 limitation. Visit [How Snyk Container works](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-container/how-snyk-container-works) for more details.

### Snyk Open Source

* uv support was added: Snyk documents source-control-management (SCM) support for the Python uv package manager, available in Early Access. Visit [Snyk for Python](https://docs.snyk.io/supported-languages/supported-languages-list/python).
* Go private dependencies are now documented: the Go language page adds setup guidance for scanning Projects that use private modules. Visit [Snyk for Go](https://docs.snyk.io/supported-languages/supported-languages-list/go) for more details.
* Package repository integrations expanded for Go: Snyk adds new setup pages for the Nexus and Artifactory repository managers with Go. Visit [Package repository integrations](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-open-source/package-repository-integrations) for more details.

### Snyk API & Web

* Snyk API & Web (DAST) documentation is now live at docs.snyk.io, featuring a new overview that describes the product for dynamic application and API security testing. Visit [Overview of Snyk API & Web](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-api-web).
* Getting-started content was published for the product, including setup pages for adding users and enabling two-factor authentication. Visit [Snyk API & Web](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-api-web) for more details.

### Other updates

* Plan and billing information is now documented in a new tenant administration page that describes plan details and billing. Visit [Your Plan](https://docs.snyk.io/platform-administration/snyk-platform-subscription/viewing-your-plan) for more details.
* SSO custom mapping assertions documentation was updated for single sign-on configuration. Visit [Custom mapping](https://docs.snyk.io/platform-administration/user-management/single-sign-on-sso-for-authentication-to-snyk/custom-mapping) for more details.
* Export API added a prevention events dataset, with new columns and filters documented for exporting prevention data. Visit [Export API specifications, columns, and filters](https://docs.snyk.io/developer-tools/snyk-api/using-specific-snyk-apis/export-api-specifications-columns-and-filters) for more details.
* Snowflake data share added prevention events to the data-share data dictionary. Visit [Data share data dictionary](https://docs.snyk.io/scan-fix-and-prevent/prevent/analytics/reports-tab/reporting-and-bi-integrations-snowflake-data-share/data-share-data-dictionary) for more details.
* Prevention reports documentation was published in Early Access under the Analytics Reports tab. Visit [Prevention reports](https://docs.snyk.io/scan-fix-and-prevent/prevent/analytics/reports-tab/prevention-reports) for more details.
* Agent Fix guidance was updated on the page for fixing code vulnerabilities automatically. Visit [Fix code vulnerabilities automatically](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-code/manage-code-vulnerabilities/fix-code-vulnerabilities-automatically) for more details.
* Repo Content Sync documentation was updated for Project repositories. Visit [Snyk Repo Content Sync](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-projects/import-project-repository/snyk-repo-content-sync) for more details.
* Bitbucket for Snyk Essentials group-level integration documentation was updated. Visit [Bitbucket for Snyk Essentials](https://docs.snyk.io/developer-tools/integrations/scm-integrations/group-level-integrations/bitbucket-for-snyk-essentials) for more details.
* Snyk Agent Red Teaming references were removed across the docs as the feature was retired.

## May 2026

### Snyk Analytics

* The [Pull request checks usage and performance report](https://docs.snyk.io/scan-fix-and-prevent/prevent/analytics/reports-tab/prevention-reports#pull-request-checks-usage-and-performance-report) is now in GA for all plans, and PR check data is now available through the [Export API](https://docs.snyk.io/developer-tools/snyk-api/reference/export).
* The [Zero-Day report](https://docs.snyk.io/scan-fix-and-prevent/prevent/analytics/reports-tab/remediation-reports#zero-day-report) now documents the Active security incident assessment banner, which surfaces assets needing triage, assets cleared, and the affected open source packages during a high-severity zero-day event.

### Snyk CLI

* The latest Snyk CLI version is [v1.1304.0](https://github.com/snyk/cli/releases/tag/v1.1304.0).
* Added a new page for [CLI support for uv](https://docs.snyk.io/supported-languages/supported-languages-list/python/support-for-uv), documenting Early Access support for the uv Python package manager across snyk test, snyk monitor, and snyk sbom, and extending coverage to Snyk IDE extensions, the Snyk MCP server, and Snyk GitHub Actions.
* The [snyk sbom](https://docs.snyk.io/developer-tools/snyk-cli/commands/sbom) command page now documents the --allow-incomplete-sbom flag, which generates an SBOM even when individual Projects fail to resolve.
* The [environment variables page](https://docs.snyk.io/developer-tools/snyk-cli/configure-the-snyk-cli/environment-variables-for-snyk-cli) has been updated to include SNYK\_REQUEST\_CONCURRENCY, which controls parallel dependency requests in [container monitor](https://docs.snyk.io/developer-tools/snyk-cli/commands/container-monitor).

### Evo by Snyk

* The [aibom test](https://docs.snyk.io/developer-tools/snyk-cli/commands/aibom-test) command now validates a generated AI-BOM against your tenant's Evo policies in a single step.
* redteam now documents the new exhaustive and eager scan modes, improved JSON output, and the vulnerability summary that appears in Snyk Agent Red Teaming results.

#### Other updates

* The [Snyk Code security rules](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-code/snyk-code-security-rules) section has been updated with new coverage for .NET: TLS protocol misconfiguration ([CWE-326](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-code/snyk-code-security-rules)) across common .NET HTTP and network stacks, and broader insecure cipher detection ([CWE-327](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-code/snyk-code-security-rules)) for C# and VB, including third-party support through BouncyCastle.
* [Snyk Container](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-container) now supports extended Java runtime binary scanning in container test and container monitor.
* Added documentation for automatic closure of obsolete Fix PRs, now in Early Access through Snyk Preview. Snyk closes Fix PRs when the targeted vulnerabilities are no longer present in your Project, whether resolved by a manual fix, a removed dependency, or a transitive update. Snyk closes up to five PRs per Project each day. See [Snyk pull or merge requests](https://docs.snyk.io/scan-fix-and-prevent/fix/snyk-pull-or-merge-requests).
* The [snyk\_package\_health\_check](https://docs.snyk.io/agent-security/agentic-security-with-snyk-studio/getting-started-with-snyk-studio#configure-the-snyk-mcp-profile) directive is now in General Availability and is enabled by default in the Full MCP profile. The docs now reflect supported ecosystems: npm, PyPI, Maven, NuGet, and Go.
* Snyk API & Web documentation now covers native GraphQL scanning, including schema ingestion through a URL, file upload, or introspection endpoint, and new GraphQL-specific authentication options.
* Snyk API & Web compliance reporting now supports the OWASP Top 10:2025 standard, in addition to OWASP Top 10:2021.

## April 2026

### Snyk CLI

* The [Install the Snyk CLI](https://docs.snyk.io/developer-tools/snyk-cli/install-the-snyk-cli) page and sub-pages have been updated to reflect configuration best practice, including easily copied code snippets.
* The [Authenticate to use the Snyk CLI](https://docs.snyk.io/developer-tools/snyk-cli/authenticate-to-use-the-cli) page has been updated to reflect best practice, including easily copied code snippets.

### Snyk supported languages

* [CLI support for uv](supported-languages/supported-languages-list/python/support-for-uv.md) is now in Early Access.
* Snyk now supports [interfile analysis for Ruby](supported-languages/supported-languages-list/ruby.md#ruby-for-snyk-code).

### Other updates

* The `snyk_package_health_check` directive is now available for the Full profile on the [Directives](https://docs.snyk.io/agent-security/agentic-security-with-snyk-studio/directives#secure-at-inception-package-health-check-experimental) page.
* CISA KEV has been added to the list of filters available in [Issue vulnerability details](https://docs.snyk.io/scan-fix-and-prevent/prevent/analytics/reports-tab/issue-columns-dictionary#issue-vulnerability-details).
* The [PR Checks Report](https://docs.snyk.io/scan-fix-and-prevent/prevent/analytics/reports-tab/prevention-reports#pull-request-checks-usage-and-performance-report) is now General Available, with updates to Prevention Reports, Export API, and Snowflake Data Share.
* The [Pull Request experience](https://docs.snyk.io/scan-fix-and-prevent/prevent/pull-request-checks/pull-request-experience#pull-request-experience-feature-requirements) documentation has been updated to reflect that if you are using inline comments or Agent Fix, you must now specify a dedicated GitHub account by providing a GitHub Personal Access Token (PAT) in your integration settings.
* The [Enterprise implementation guide](implementation-guides/enterprise-implementation-guide/) now has embedded video tutorials to guide you in your Enterprise setup as a new user of Snyk.
* The [High availability mode](https://docs.snyk.io/platform-administration/snyk-broker/high-availability-mode) from Snyk Broker is now enabled by default.
* The [Container registry sync](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-container/use-snyk-container/sync-your-container-registry) from Snyk Container is now Generally Available.
* The [Container registry import policy](https://docs.snyk.io/developer-tools/snyk-api/reference/containerregistryimportpolicy) API was enhanced by refactoring schema names, adding test components, and full CRUD operations.

## March 2026

### Evo by Snyk

* Added the [`aibom test`](https://docs.snyk.io/developer-tools/snyk-cli/commands/aibom-test) command under [Snyk CLI Help](https://docs.snyk.io/developer-tools/snyk-cli/commands#snyk-aibom-test).
* Updated `redteam` with additional options, and also added Snyk Agent Red Teaming.

### Snyk Analytics

* The [Analytics Overview](https://docs.snyk.io/scan-fix-and-prevent/prevent/analytics/overview-tab) tab now includes the **Projects Monitored** widget.
* The [Snyk Pull request checks usage & performance report](https://docs.snyk.io/scan-fix-and-prevent/prevent/analytics/reports-tab/prevention-reports#pull-request-checks-usage-and-performance-report) is now in **General Availability** for Enterprise plan users.
* Added the **Assessing active security incidents** option to the [Zero-Day report](https://docs.snyk.io/scan-fix-and-prevent/prevent/analytics/reports-tab/remediation-reports#zero-day-report).

### Snyk CLI

* The latest Snyk CLI version is [1.1303.2](https://github.com/snyk/cli/releases/tag/v1.1303.2).
* The [environment variables page](https://docs.snyk.io/developer-tools/snyk-cli/configure-the-snyk-cli/environment-variables-for-snyk-cli#configure-max-network-attempts) has been updated to include `SNYK_MAX_ATTEMPTS` .

### Other updates

* The [Open Source license compliance](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-open-source/scan-open-source-libraries-and-licenses/open-source-license-compliance#license-updates) page has been updated to clarify that the Snyk database of supported licenses is regularly updated to match new releases of the SPDX License List.
* The `package-health-check` directive [sample script links](https://docs.snyk.io/agent-security/agentic-security-with-snyk-studio/directives#secure-at-inception-package-health-check-experimental) now point to the improved recipes repository in GitHub. Use the [skills](https://github.com/snyk/studio-recipes/tree/main/command_directives/synchronous_remediation/skills/secure-dependency-health-check) script or the [hook](https://github.com/snyk/studio-recipes/tree/main/guardrail_directives/package_enforcement/cursor/hooks) script.
* For Snyk Container, the [Configure repository monitoring](https://docs.snyk.io/scan-fix-and-prevent/fix/configure-repository-monitoring) feature is now in Early Access.
* [Snyk 2.0](https://docs.snyk.io/navigate-the-snyk-web-ui) introduces UI enhancements to the platform navigation and is available in Early Access. This is being rolled out gradually, so not all users see the new navigation at the same time. If you are an existing user, you can switch between the new and classic navigation at any time using the toggle in your user profile menu. What is different:
  * **Global scope selector:** the top bar serves as the primary tool to navigate between different levels of your account. Use the scope selector to switch between Tenant, Groups, and Organizations. When you select a scope, the side menu automatically displays the relevant tools and data for that area.
  * **Analytics** becomes the centralized location for all reporting, including overview reports, dependencies, and license information.
  * **Settings** becomes the unified area for managing members, billing, integrations, and account preferences. When you use the scope selector to switch between Groups and Organizations, all relevant settings for that area are displayed under **Settings**.
  * **The Organization Dashboard** has been replaced by the scope selector and the **Analytics** overview page (accessible only to Tenant users, at Tenant-level).
* The [License Policies](https://docs.snyk.io/scan-fix-and-prevent/prevent/policies/license-policies) page has been updated to reflect that newly supported licenses now have a default **Severity** of **None** and only appear in results if you explicitly configure this behavior.
* The [Enterprise implementation guide](implementation-guides/enterprise-implementation-guide/) has been updated to reflect the actual journey you would take as a new user onboarding with Snyk on the Enterprise plan. This includes adding guidance on how to create your Organization Template, configure all available features, and includes key decision callouts to help guide you when making essential decisions in this process.

## February 2026

### Snyk CLI

* [Container SBOM](https://docs.snyk.io/developer-tools/snyk-cli/commands/container-sbom) has been updated with additional options.
* The Snyk CLI latest release version is [v1.1303.0](https://github.com/snyk/cli/releases/tag/v1.1303.0).

### Snyk Open Source

* [Breakability risk levels](https://docs.snyk.io/scan-fix-and-prevent/fix/snyk-pull-or-merge-requests/breakability-risk-levels) is now in Early Access.
* Improved .NET scanning is now a General Availability feature. The [.NET (C# and VB.NET](supported-languages/supported-languages-list/.net/) section has been updated to reflect this change.

### Snyk supported languages

* [Python](supported-languages/supported-languages-list/python/) has been updated to include support for Python version 3.12 for Snyk Code.
* Snyk Code now supports C# 14 and .NET 10, Kotlin and Java (including Spring WebFlux and JAX-RS), JavaScript and TypeScript (including Sequelize), Go (including Fiber), and Swift (including grpc-swift).
* Ruby 4.0 is supported in Snyk Code, starting with core parser improvements and stronger handling of Ruby modules.

### Snyk Studio

* A [`snyk_package_health_check` directive](https://docs.snyk.io/agent-security/agentic-security-with-snyk-studio/directives#secure-at-inception-package-health-check-experimental) has been added to assist you in evaluating open-source packages for security vulnerabilities, maintenance health, community engagement, and popularity. Snyk has provided a secure dependency health check skill with a sample script and an enforce security scan on new packages hook with a sample script to integrate the `snyk_package_health_check` into your workflow.
* Additional guidance on [available MCP profile types](https://docs.snyk.io/agent-security/agentic-security-with-snyk-studio/getting-started-with-snyk-studio#configure-the-snyk-mcp-profile) and their applicable tools, with configuration instructions, has been added.

### Other updates

* Updated documentation references and rule mappings from OWASP Top 10 (2021) to the OWASP Top 10 (2025) revision. This keeps security-category labels and cross-references aligned with the OWASP taxonomy.
* [Broker Contexts](https://docs.snyk.io/platform-administration/snyk-broker/universal-broker/broker-context) was released for Universal Broker, including how contexts help segment and route Broker connections across environments and Organizations. This improves guidance for running multiple Broker deployments with clearer isolation.

## January 2026

### Snyk Code

* The [Snyk Code Security policies](https://docs.snyk.io/scan-fix-and-prevent/fix/prioritize-issues-for-fixing/ignore-issues/consistent-ignores-for-snyk-code#manage-ignores-at-the-group-level-through-snyk-code-security-policies) documentation has been updated to clarify that Snyk Code Security policies are different to Snyk Security Policies.
* The [Enable Snyk Agent Fix](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-code/manage-code-vulnerabilities/fix-code-vulnerabilities-automatically#enable-snyk-agent-fix) section has been enhanced with more details and clear configuration steps.

### Snyk CLI

* [SBOM test](https://docs.snyk.io/developer-tools/snyk-cli/commands/sbom-test) command is now in Early Access.
* The latest [Snyk CLI version](https://docs.snyk.io/developer-tools/snyk-cli/install-the-snyk-cli) available is v1.1302.1.
* The [debugging mode of the Snyk CLI](https://docs.snyk.io/developer-tools/snyk-cli/debugging-the-snyk-cli) has been enhanced with error catalog codes and exit codes.

### Snyk IDE

* You can now use the Issue View Options in [Eclipse](https://docs.snyk.io/developer-tools/integrations/snyk-ide-plugins-and-extensions/eclipse-plugin/use-the-snyk-plugin-to-secure-your-eclipse-projects#issue-view-options), [JetBrains](https://docs.snyk.io/developer-tools/integrations/snyk-ide-plugins-and-extensions/jetbrains-plugin/configuration-for-the-snyk-jetbrains-plugin-and-ide-proxy#general-settings), and [Visual Studio Code](https://docs.snyk.io/developer-tools/integrations/snyk-ide-plugins-and-extensions/visual-studio-code-extension/visual-studio-code-extension-configuration-environment-variables-and-proxy#scan-configuration) to filter issues by their Code Consistent Ignores status.
* The Risk Score Threshold option has been added to the [Visual Studio Code](https://docs.snyk.io/developer-tools/integrations/snyk-ide-plugins-and-extensions/visual-studio-code-extension/visual-studio-code-extension-configuration-environment-variables-and-proxy#scan-configuration) extension to allow you to filter Open Source issues by their risk score.

### Snyk Studio

* The [Agentic security with Snyk Studio](https://docs.snyk.io/agent-security) documentation has been restructured to accurately reflect the workflow you would go through when using Snyk Studio for the first time, and using the available [Quickstart guides](https://docs.snyk.io/agent-security/agentic-security-with-snyk-studio/quickstart-guides).
* The [Snyk Studio Adoption](https://docs.snyk.io/agent-security/agentic-security-with-snyk-studio/usage-analytics) report is now available under [Redesigned analytics](https://docs.snyk.io/scan-fix-and-prevent/prevent/analytics/overview-tab#snyk-studio-adoption).
* The [supported tools list](https://docs.snyk.io/agent-security#mcp-server-supported-tools) was updated to clarify that Snyk supports `snyk_send_feedback`.

### Snyk supported languages

* [PHP](supported-languages/supported-languages-list/php.md) has been updated to include support for PHP version 8.5.
* [JavaScript](supported-languages/supported-languages-list/javascript/) was updated with support for Yarn 4.
* [Ruby](supported-languages/supported-languages-list/ruby.md) was updated with support for Ruby 4.
* [Python](supported-languages/supported-languages-list/python/) has been updated to remove the limitation note for Projects with downloaded dependencies.
* [Go](supported-languages/supported-languages-list/go.md) has been updated to include support for the Go standard library, for Go with Open Source.
* Several supported language pages and their rules have been updated with Code analysis support in Early Access: [Rust](supported-languages/supported-languages-list/rust.md), [Swift and Objective-C](supported-languages/supported-languages-list/swift-and-objective-c.md), [Dart and Flutter](supported-languages/supported-languages-list/dart-and-flutter.md), [Groovy](supported-languages/supported-languages-list/groovy.md), [Rust rules](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-code/snyk-code-security-rules/rust-rules), [Objective-C rules](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-code/snyk-code-security-rules/objective-c-rules), [Dart and Flutter rules](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-code/snyk-code-security-rules/dart-and-flutter-rules), and [Groovy rules](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-code/snyk-code-security-rules/groovy-rules).

### Other updates

* [Container monitor](https://docs.snyk.io/developer-tools/snyk-cli/commands/container-monitor) has been updated to include a new CLI option `--prune-repeated-subdependencies` to prune depgraphs for large container scans.
* The [redesigned Snyk Analytics experience](https://docs.snyk.io/scan-fix-and-prevent/prevent/analytics/overview-tab) is now in General Availability.
* The [Bitbucket Cloud documentation](https://docs.snyk.io/developer-tools/integrations/scm-integrations/organization-level-integrations/bitbucket-cloud) has been updated to make it clear that scopeless API tokens are not supported for this integration.

## 2025

<details>

<summary>December - January 2025 Documentation updates</summary>

### December 2025

#### \*Snyk API

* The API docs navigation was enhanced with additional package-related reference pages (including `ContainerRegistryImagePolicy`).

#### Snyk Integrations

* The [Partner integrations](https://docs.snyk.io/developer-tools/integrations/partner-integrations) page has been updated, including additional coverage for Coding Assistants and how they can use Snyk Studio (MCP) in agentic workflows.
* [JavaScript](supported-languages/supported-languages-list/javascript/) navigation has been enhanced with better redirect and routing features.

#### Snyk Studio

* The [Snyk Studio - Agentic integrations](https://docs.snyk.io/agent-security) documentation has been updated to provide a clearer explanation of MCP usage and the available Snyk Studio tools.
* The [Quickstart guides for Snyk Studio](https://docs.snyk.io/agent-security/agentic-security-with-snyk-studio/quickstart-guides) were updated with new and refreshed setup guidance, including [Cursor](https://docs.snyk.io/agent-security/agentic-security-with-snyk-studio/quickstart-guides/cursor-guide) and [Windsurf](https://docs.snyk.io/agent-security/agentic-security-with-snyk-studio/quickstart-guides/windsurf-guide).

#### Other updates

* GitHub Cloud App and GitHub Server App have been added to the list of [supported SCMs for Dockerfile analysis](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-container/scan-your-dockerfile#supported-scms-for-dockerfile-analysis).
* The `snyk-scm-contributors-count` docs were updated with prerequisites and setup notes. See [snyk-scm-contributors-count](https://docs.snyk.io/developer-tools/snyk-cli/scan-and-maintain-projects-using-the-cli/cli-tools/snyk-scm-contributors-count).
* The Declining Balance documentation from the [Snyk Declining Balance of Hours Service Description](https://docs.snyk.io/snyk-data-and-governance/snyk-terms-of-support-and-services-glossary/declining-balance) page was updated with service description and expiration details.
* The IaC issue-reporting walkthrough from the 'Getting started with Snyk IaC' page was updated to remove outdated screenshots and copy.
* PR template variables were updated on the [Variables list and description](https://docs.snyk.io/scan-fix-and-prevent/fix/snyk-pull-or-merge-requests/customize-pr-templates/variables-list-and-description) page with a new container base image `short name` values for cleaner PR titles and messages.

### November 2025

#### Snyk Container

* The list of [operated distribution systems supported by Snyk Container](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-container/how-snyk-container-works/operating-system-distributions-supported-by-snyk-container) has been updated with support for Chisel.

#### Snyk CLI

* The latest [Snyk CLI version](https://docs.snyk.io/developer-tools/snyk-cli/install-the-snyk-cli) available is v1.1301.0.
* The [CLI help](https://docs.snyk.io/scan-fix-and-prevent/fix/prioritize-issues-for-fixing/reachability-analysis#using-reachability-analysis-with-snyk-cli) has been updated with commands for reachability analysis.

#### Snyk IDE

* The Automated Org Selection feature uses repository context to choose an Organization. Manual configuration overrides this automated selection. If the selection fails, Snyk defaults to your preferred Organization setting. The feature is available for the [Eclipse plugin](https://docs.snyk.io/developer-tools/integrations/snyk-ide-plugins-and-extensions/eclipse-plugin), the [JetBrains plugin](https://docs.snyk.io/developer-tools/integrations/snyk-ide-plugins-and-extensions/jetbrains-plugin/configuration-for-the-snyk-jetbrains-plugin-and-ide-proxy), the [Visual Studio extension](https://docs.snyk.io/developer-tools/integrations/snyk-ide-plugins-and-extensions/visual-studio-extension), and the [Visual Studio Code extension](https://docs.snyk.io/developer-tools/integrations/snyk-ide-plugins-and-extensions/visual-studio-code-extension/visual-studio-code-extension-configuration-environment-variables-and-proxy).

#### Snyk integrations

* The Amazon Q guide for Snyk Studio now includes [updated instructions](https://docs.snyk.io/agent-security/agentic-security-with-snyk-studio/quickstart-guides/amazon-q-guide#install-the-snyk-mcp-server-in-the-amazon-q-ide-extension) for configuring the Snyk MCP Server in VS Code and JetBrains.

#### Other updates

* [Reachabilty analysis](https://docs.snyk.io/scan-fix-and-prevent/fix/prioritize-issues-for-fixing/reachability-analysis) has been updated with instructions on how it works and how to use it in both the Snyk Web UI and the Snyk CLI and clear support for specific languages and package managers.
* The [Pre-defined roles](https://docs.snyk.io/platform-administration/user-management/pre-defined-roles#role-types) documentation has been updated to communicate that the Organization Admin role and associated permissions supersede any Group Member role restrictions.
* The [severity condition](https://docs.snyk.io/scan-fix-and-prevent/prevent/policies/security-policies/security-policies-conditions) is now available in Group-level policies. Use this feature to create more granular policies for Snyk Code and Snyk Open Source findings, for example, ignoring a finding or changing its severity.

### October 2025

#### Snyk API

* A new [API migration guide](https://docs.snyk.io/developer-tools/snyk-api/api-end-of-life-eol-process-and-migration-guides/guides-to-migration/v1-reporting-apis-to-export-api-migration-guide) is available to help you migrate from the v1 Reporting API to the REST Exporting API.
* The Export API has been improved with the option to [limit the link expiration](https://docs.snyk.io/developer-tools/snyk-api/using-specific-snyk-apis/export-api-specifications-columns-and-filters#data-retention).

#### Snyk Broker

* The [Universal Broker](https://docs.snyk.io/developer-tools/snyk-api/reference/universal-broker) release status has transitioned to Generally Available.
* The page [Upgrade an Organization from Classic Broker to Universal Broker](https://docs.snyk.io/platform-administration/snyk-broker/universal-broker/upgrade-an-organization-integration-from-classic-broker-to-universal-broker#migrating-multiple-organizations) has been updated with steps to migrate multiple Organizations at a time.

#### Snyk CLI

* Snyk CLI now supports uploading files and folders for Snyk Code scanning. The command [`code-test`](https://docs.snyk.io/developer-tools/snyk-cli/commands/code-test) has been updated with options reflecting these capabilities.
* The latest [Snyk CLI version](https://docs.snyk.io/developer-tools/snyk-cli/install-the-snyk-cli) available is v1.1300.2.

#### Snyk integrations

* The list of Snyk MCP quick guides now includes [Devin guide](https://docs.snyk.io/agent-security/agentic-security-with-snyk-studio/quickstart-guides/devin-guide), [Factory guide](https://docs.snyk.io/agent-security/agentic-security-with-snyk-studio/quickstart-guides/factory-guide), [Factory terminal guide](https://docs.snyk.io/agent-security/agentic-security-with-snyk-studio/quickstart-guides/factory-terminal-ide-guide).
* The Snyk MCP Server has been rebranded as [Snyk Studio](https://docs.snyk.io/agent-security).
* [SCM integration support for Python](supported-languages/supported-languages-list/python/scm-integrations-and-python.md) has been updated with support for Python 3.14.

#### Other updates

* The [Operating system distributions supported by Snyk Container](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-container/how-snyk-container-works/operating-system-distributions-supported-by-snyk-container#minimus) have been updated to include include support for Minimus, Ubuntu 25.10 - Questing Quokka, and Ubuntu 25.04 - Plucky Puffin.
* For [Ruby](supported-languages/supported-languages-list/ruby.md), versions 2.3.X are no longer supported. The Ruby-specific versions have been updated to include more version patches.
* PR Check report was added as Early Access to the available reports to identify Snyk PR check locations, increase adoption, and pinpoint common failure impacts on developer workflows.
* You can now label your assets with metadata on repository assets and build artifacts, helping tag, manage security, and group items by features. An asset label differs from an asset tag, which enables key-value tags for structured metadata, allowing for granular filtering, policy creation, and improved system alignment.
* [JavaScript for open source](supported-languages/supported-languages-list/javascript/#javascript-for-snyk-open-source) has been updated to include full support for pnpm Projects.

### September 2025

#### Snyk Container

* The instructions for [installing the Snyk Controller on Amazon Elastic Kubernetes Service (Amazon AKS)](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-container/kubernetes-integration/install-the-snyk-controller/install-the-snyk-controller-on-amazon-elastic-kubernetes-service-amazon-eks#create-an-eks-node-role-for-your-node-group-and-add-the-trust-relationship-for-the-iam-role) have been updated with details for configuring trust relationships for the IAM role.
* The list of [operating system distributions supported by Snyk Container](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-container/how-snyk-container-works/operating-system-distributions-supported-by-snyk-container) has been updated to include SUSE Linux Enterprise Server 15.7 and Rocky Linux 10.

#### Snyk integrations

* The SCM integration for Bitbucket Data Center/Server now supports the Required Builds feature for granular control over pull requests. To learn more, visit [Required Builds](https://docs.snyk.io/developer-tools/integrations/scm-integrations/organization-level-integrations/bitbucket-data-center-server#required-builds).
* [GitLab](https://docs.snyk.io/scan-fix-and-prevent/prevent/pull-request-checks/analyze-pr-checks-results#gitlab) is supported for PR check results. This feature blocks merge requests with security issues when the "Pipelines must succeed" setting is enabled.
* The Snyk MCP quick guides list has been enriched with the following guides: [Claude Code](https://docs.snyk.io/agent-security/agentic-security-with-snyk-studio/quickstart-guides/claude-code-guide), [Continue](https://docs.snyk.io/agent-security/agentic-security-with-snyk-studio/quickstart-guides/continue-guide), [JetBrains AI Assistant](https://docs.snyk.io/agent-security/agentic-security-with-snyk-studio/quickstart-guides/jetbrains-ai-assistant), and [JetBrains Junie](https://docs.snyk.io/agent-security/agentic-security-with-snyk-studio/quickstart-guides/jetbrains-junie)

#### Other updates

* For Java and Kotlin, the list of [supported Gradle versions](supported-languages/supported-languages-list/java-and-kotlin/#supported-package-managers-and-package-registries) now includes Gradle 9.
* For [Ruby](supported-languages/supported-languages-list/ruby.md), an end-of-support notice has been added to say that starting Oct 1, 2025, Fix PRs are no longer supported for Projects using Ruby versions 3.1.x and lower. The table of supported Ruby versions has also been updated.
* For JavaScript, [support for pnpm Projects](supported-languages/supported-languages-list/javascript/#support-for-pnpm) has been added.
* `Raise Support Community Cases` and `View Support Community Cases` Tenant-level permissions have been added. To learn more about which Tenant roles these permissions apply to, visit Pre-defined roles, [Tenant-level permissions](https://docs.snyk.io/platform-administration/user-management/pre-defined-roles#tenant-level-permissions).
* The [Analytics](https://docs.snyk.io/scan-fix-and-prevent/prevent/analytics) menu now updates its data daily instead of hourly.
* Learn how to resolve duplicated and unenriched assets discovered outside Group and Organization-level SCM integrations.
* You can now [exclude specific values](https://docs.snyk.io/scan-fix-and-prevent/prevent/analytics/reports-tab#exclude-filters) when you filter your reports.

### August 2025

#### Snyk API

* The [Export API](https://docs.snyk.io/developer-tools/snyk-api/reference/export) has been enhanced with the project\_target\_file field.
* A new dataset for usage events has been added to the [Export API.](https://docs.snyk.io/developer-tools/snyk-api/reference/export)

#### Snyk CLI

* [Experimental builds](https://docs.snyk.io/developer-tools/snyk-cli/releases-and-channels-for-the-snyk-cli#experimental-builds) information is now available for the CLI releases and channels.
* The [AI-BOM](https://docs.snyk.io/developer-tools/snyk-cli/commands/aibom) Snyk CLI command is now available with any stable CLI release.
* A new Snyk CLI analytics page is now available, providing information about [Essential Operational Analytics](https://docs.snyk.io/developer-tools/snyk-cli/snyk-cli-analytics#essential-operational-analytics) and [Optional Usage Analytics](https://docs.snyk.io/developer-tools/snyk-cli/snyk-cli-analytics#optional-usage-analytics).

#### Snyk integrations

* You can now add the Snyk MCP server to [Goose CLI](https://docs.snyk.io/agent-security/agentic-security-with-snyk-studio/quickstart-guides/goose-cli-guide) to secure code generated with agentic workflows through an LLM.
* You can now integrate Akamai with the Snyk API & Web to discover and scan your API. See the [API Security](https://docs.snyk.io/developer-tools/integrations/partner-integrations#api-security) section under the Partner integrations page for more details.
* The [Jira Cloud documentation](https://docs.snyk.io/developer-tools/integrations/jira-and-slack-integrations/snyk-security-in-jira-cloud-integration) has been updated for parity with the current version.

#### Other updates

* A new [Risk exposure report](https://docs.snyk.io/scan-fix-and-prevent/prevent/analytics/reports-tab/exposure-and-coverage-reports#risk-exposure-report) has been released, providing you with a single, consolidated view of your security risks.
* The rollout to General Availability has started for the [Pull Request Experience](https://docs.snyk.io/scan-fix-and-prevent/prevent/pull-request-checks/pull-request-experience).
* The [Operating system distributions supported by Snyk Container](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-container/how-snyk-container-works/operating-system-distributions-supported-by-snyk-container) now include Debian 14 - Forky.
* Snyk now supports [Ruby versions](supported-languages/supported-languages-list/ruby.md#technical-specifications) 3.3 \[3.3.9] and 3.4 \[3.4.5]. If the Ruby version is not specified in the Gemfile, it defaults to version 3.1.

### July 2025

#### Snyk API

* The [Export API](https://docs.snyk.io/developer-tools/snyk-api/reference/export) is now available as GA.
* The Assets API is now available as Early Access.

#### Snyk CLI

* MCP updates:
  * [Updated the list of supported Snyk security tools into an AI system](https://docs.snyk.io/agent-security#mcp-server-supported-tools).
  * Updated release status from experimental to [Early access](snyk-release-process.md#legacy-release-statuses) and removed the experimental flag.
  * Added [Cursor](https://docs.snyk.io/agent-security/agentic-security-with-snyk-studio/quickstart-guides/cursor-guide) as a new supported agentic IDE for MCP.
* PAT updates:
  * Added PAT support for [Snyk CLI](https://docs.snyk.io/developer-tools/snyk-cli/authenticate-to-use-the-cli).
  * Added PAT support for Snyk CI/CD integrations ([CircleCI](https://docs.snyk.io/developer-tools/integrations/snyk-ci-cd-integrations/circleci-integration-using-a-snyk-orb), [Jenkins](https://docs.snyk.io/developer-tools/integrations/snyk-ci-cd-integrations/jenkins-plugin-integration-with-snyk), [Maven](https://docs.snyk.io/developer-tools/integrations/snyk-ci-cd-integrations/maven-plugin-integration-with-snyk)).

#### Snyk Code

* Support for Python, JavaScript, and Typescript now includes more frameworks.

#### Snyk Container

[Operating system distributions supported by Snyk Container](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-container/how-snyk-container-works/operating-system-distributions-supported-by-snyk-container) have been updated to include: SUSE Linux Enterprise (SLE) 15.3+, Red Hat Enterprise Linux 10, and Oracle Linux 10.

#### Snyk IDE

* Added PAT support for all [Snyk IDE](https://docs.snyk.io/developer-tools/integrations/snyk-ide-plugins-and-extensions) plugins and extensions.
* Added an [IDE Plugin Compatibility Matrix](https://docs.snyk.io/developer-tools/integrations/snyk-ide-plugins-and-extensions/compatibility-matrix) for all supported versions.

#### Snyk integrations

* [Snyk Agent Fix in the PR](https://docs.snyk.io/scan-fix-and-prevent/prevent/pull-request-checks/pull-request-experience#snyk-agent-fix-in-the-pr) has added support for Bitbucket integrations, still in Early Access.
* The [minimum version](https://docs.snyk.io/scan-fix-and-prevent/prevent/pull-request-checks/configure-pull-request-checks) of Bitbucket Server and Bitbucket Data Center required to use the integrations with PR checks has been updated to 7.4 and 8 respectively.

#### Snyk Open Source

[Scan open-source libraries and licenses](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-open-source/scan-open-source-libraries-and-licenses), [Snyk License Compliance Management](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-open-source/scan-open-source-libraries-and-licenses/snyk-license-compliance-management), and [Fix your vulnerabilities](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-open-source/manage-vulnerabilities/fix-your-vulnerabilities) have been updated with the new **Issues** tab layout.

#### Other updates

* A new architecture for user documentation on developer tools is now available. This update groups the main developer tools into a single section and distinctly separates them from the integrations documentation.
* [Analytics](https://docs.snyk.io/scan-fix-and-prevent/prevent/analytics/overview-tab) has a fresh new look.
* Added [Snyk Assist](developer-education-with-snyk-learn/snyk-learn/snyk-assist.md) documentation.
* The [Developer IDE and CLI usage report](https://docs.snyk.io/scan-fix-and-prevent/prevent/analytics/reports-tab/prevention-reports#developer-ide-and-cli-usage-report) has been improved with MCP-related data to provide better visibility into MCP usage.
* [Okta custom mapping documentation](https://docs.snyk.io/platform-administration/user-management/single-sign-on-sso-for-authentication-to-snyk/custom-mapping/examples-setting-up-custom-mapping-for-idps/example-setting-up-custom-mapping-for-okta#construct-a-value-expression-that-creates-a-roles-array-to-be-sent-to-snyk) has been updated to clarify handling of the `Arrays.flatten(appuser.snyk_orgs)` value during setup.

### June 2025

#### Snyk Broker

* Updated the Snyk Broker documentation to include distinct steps for setting up the [Container Registry Agent with Docker](https://docs.snyk.io/platform-administration/snyk-broker/snyk-broker-container-registry-agent#configuring-and-running-the-container-registry-agent), whether using the Classic or Universal Broker.
* Updated the [Using the API to set up Universal Broker](https://docs.snyk.io/platform-administration/snyk-broker/universal-broker/using-the-api-to-set-up-universal-broker) documentation with a Prerequisites section and clarified that the Snyk Broker App ID differs for each [region](https://docs.snyk.io/snyk-data-and-governance/regional-hosting-and-data-residency#broker-client-urls).
* Snyk Learn courses have been integrated into the [Universal Broker](https://docs.snyk.io/platform-administration/snyk-broker/universal-broker) pages.

#### Other updates

* [Usage settings](https://docs.snyk.io/platform-administration/snyk-platform-subscription/legacy-plans/usage-settings) have been updated with the new **Billing and Usage** dashboard, available with the new Snyk Platform Access plan.
* [Snyk Platform Access credits](https://docs.snyk.io/platform-administration/snyk-platform-subscription/legacy-plans/credits-for-the-snyk-platform-access-plan) have been added with brief information on the new Snyk Platform Access plan.
* The troubleshooting sections for all [Snyk IDE plugins](https://docs.snyk.io/developer-tools/integrations/snyk-ide-plugins-and-extensions) have been updated to include clear steps for working with the Logs details, which are available across all plugins.
* A new feature, the [Snyk Agent Fix in the PR](https://docs.snyk.io/scan-fix-and-prevent/prevent/pull-request-checks/pull-request-experience#snyk-agent-fix-in-the-pr), has been released, enabling the user to interact with inline comments by requesting an initial fix or a different suggestion, or by applying a specific fix by using the `@snyk /apply #` command.
* [Consistent Ignores](https://docs.snyk.io/scan-fix-and-prevent/fix/prioritize-issues-for-fixing/ignore-issues/consistent-ignores-for-snyk-code) for Snyk Code now fully supports CLI Upload.
* The page on Docker Desktop Extension integration has been removed due to the end of support.

### May 2025

#### Snyk CLI

* The `--platform` option was added to the [`container sbom`](https://docs.snyk.io/developer-tools/snyk-cli/commands/container-sbom) command.
* The MCP information was expanded to [Developer guardrails for agentic workflows](https://docs.snyk.io/agent-security).

#### IDE plugins and extensions

* Information was added to the [JetBrains plugin troubleshooting](https://docs.snyk.io/developer-tools/integrations/snyk-ide-plugins-and-extensions/jetbrains-plugin/troubleshooting-for-the-jetbrains-plugin).
* Region information was updated on all [IDE pages](https://docs.snyk.io/developer-tools/integrations/snyk-ide-plugins-and-extensions).

#### Snyk Code

* Legacy ignores can be converted using [bulk ignore conversion](https://docs.snyk.io/scan-fix-and-prevent/fix/prioritize-issues-for-fixing/ignore-issues/consistent-ignores-for-snyk-code/convert-project-scoped-ignores-to-asset-scoped-ignores#bulk-ignore-conversion).
* DeepCode AI Fix has a new name: [Snyk Agent Fix](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-code/manage-code-vulnerabilities/fix-code-vulnerabilities-automatically).

#### Snyk Container

[Configure the integration with Docker Hub](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-container/container-registry-integrations/integrate-with-docker-hub/configure-the-integration-with-docker-hub) has been updated to state that Snyk does not support Organization Access Tokens (OAT).

#### Snyk Integrations

The [Bitbucket Cloud App](https://docs.snyk.io/developer-tools/integrations/scm-integrations/organization-level-integrations/bitbucket-cloud-app) and [Jira App](https://docs.snyk.io/developer-tools/integrations/jira-and-slack-integrations/snyk-security-in-jira-cloud-integration) integrations are now available in the `SNYK-US-02` environment.

#### Other updates

* For [SCM integrations with Python](supported-languages/supported-languages-list/python/scm-integrations-and-python.md), the list of dependencies that are not supported has been updated to include `pip` for Python 2.7 and 3.7.
* [Python dependency filtering results](supported-languages/supported-languages-list/python/scm-integrations-and-python.md) have been updated to clarify the conditions in which certain packages and configurations are skipped by SCM scans.
* The list of supported package managers has been updated to include `conan`. See [C/C++](supported-languages/supported-languages-list/c-c++.md), [SBOM test](https://docs.snyk.io/developer-tools/snyk-cli/commands/sbom-test), [Test an SBOM document for vulnerabilities](https://docs.snyk.io/developer-tools/snyk-api/using-specific-snyk-apis/sbom-apis/rest-api-endpoint-test-an-sbom-document-for-vulnerabilities).
* [Instructions for upgrading an Organization integration from Classic Broker to Universal Broker](https://docs.snyk.io/platform-administration/snyk-broker/universal-broker/upgrade-an-organization-integration-from-classic-broker-to-universal-broker) were clarified.

### April 2025

#### Snyk API

* Several APIs have been updated; see the [Changelog](https://docs.snyk.io/developer-tools/snyk-api/changelog).
* The navigation in the API section now reflects the use of Authentication and the Changelog for both the V1 and REST APIs.
* The [Authentication for API](https://docs.snyk.io/developer-tools/snyk-api/authentication-for-api) page has been updated with region information and clarity on using the bearer token.
* The [API endpoints index and tips](https://docs.snyk.io/developer-tools/snyk-api/api-endpoints-index-and-tips) page now has a note about how to find your `org_id`.

#### Snyk Essentials

* [The Inventory Overview tab](https://docs.snyk.io/scan-fix-and-prevent/fix/manage-asset-inventory/assets-inventory-layouts) is now available to provide insights and prescriptive guidance to improve your application security.
* [The Visibility column](https://docs.snyk.io/scan-fix-and-prevent/fix/manage-asset-inventory/assets-inventory-components#visibility) has been added to show the visibility status of your repositories.

#### Snyk Broker

Additional updates have been made to the [Universal Broker](https://docs.snyk.io/developer-tools/snyk-api/reference/universal-broker) documentation to clarify the instructions and add details about the use of the APIs.

#### Snyk CLI

Information has been added about Snyk support for the Model Context Protocol (MCP) through the [`snyk mcp` experimental CLI command](https://docs.snyk.io/agent-security/agentic-security-with-snyk-studio/usage-analytics).

#### Snyk Code

* [Consistent Ignores ](https://docs.snyk.io/scan-fix-and-prevent/fix/prioritize-issues-for-fixing/ignore-issues/consistent-ignores-for-snyk-code)is now available in Early Access. Your development teams can create ignores that are consistently respected regardless of how and where the test is run and what branch is being tested.
* Snyk Code supports gRPC libraries.

#### Snyk Container

* [Using Custom Base Image Recommendation](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-container/use-snyk-container/use-custom-base-image-recommendations) has been updated with clarifications on how Snyk recommends images.
* The list of [Operating system distributions supported by Snyk Container](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-container/how-snyk-container-works/operating-system-distributions-supported-by-snyk-container) has been updated to include Alpine Linux 3.21, Ubuntu 25.04 - Plucky Puffin, and Ubuntu 24.10 - Oracular Oriole.
* The section describing the automated integration process for Amazon Elastic Container Registry (ECR) has been removed, as Snyk no longer supports this method.

#### Snyk Integrations

* For the [Jira integration](https://docs.snyk.io/developer-tools/integrations/jira-and-slack-integrations/jira-integration#prerequisites-for-jira-integration-with-snyk), Snyk now supports Jira versions 5 to 10.
* For [SCM integrations with Gradle](supported-languages/supported-languages-list/java-and-kotlin/git-repositories-with-maven-and-gradle.md), Snyk now supports `allprojects` and `subprojects` blocks, as well as Spring Boot plugins BOMs.

#### Other updates

* DAST scanning is now available with [Snyk API & Web](https://docs.snyk.io/scan-fix-and-prevent#select-scanning-methods), enabling users to discover and test the security of their APIs and web apps, including AI-generated ones.
* PR Checks is now available with a General Availability release status.

### March 2025

#### Snyk Broker

* The Snyk Broker section has been divided into [Universal Broker](https://docs.snyk.io/platform-administration/snyk-broker/universal-broker) and [Classic Broker](https://docs.snyk.io/platform-administration/snyk-broker/classic-broker) documentation and the [main page](https://docs.snyk.io/platform-administration/snyk-broker/snyk-broker) has been updated.
* The Classic Broker installation instructions now include the command to set the `BROKER_SERVER_URL` for [Docker](https://docs.snyk.io/platform-administration/snyk-broker/classic-broker/install-and-configure-snyk-broker/install-and-configure-broker-using-docker) and the `brokerServerUrl` for [Helm](https://docs.snyk.io/platform-administration/snyk-broker/classic-broker/install-and-configure-snyk-broker/install-and-configure-broker-using-helm).

#### Snyk API

* The [V1 API overview](https://docs.snyk.io/developer-tools/snyk-api/v1-api) and [reference](https://docs.snyk.io/developer-tools/snyk-api/reference) are now on the user docs site only. Additional details from Apiary have been added to the V1 reference on the user docs site. The API reference has been removed from the V1 API Apiary site.
* A section has been added for [pages that explain how to use specific APIs in depth](https://docs.snyk.io/developer-tools/snyk-api/using-specific-snyk-apis).

#### Snyk CLI, CI/CD, IDE

* [Advanced use of Snyk Container CLI](https://docs.snyk.io/developer-tools/snyk-cli/scan-and-maintain-projects-using-the-cli/snyk-cli-for-snyk-container/advanced-use-of-snyk-container-cli) now includes support for scanning Kaniko image archives.
* The [support policy for the CI/CD plugins](https://docs.snyk.io/developer-tools/integrations/snyk-ci-cd-integrations#support-policy) was updated to align with the CLI support policy.
* The Net new issues feature was added to the IDE documentation for [Eclipse](https://docs.snyk.io/developer-tools/integrations/snyk-ide-plugins-and-extensions/eclipse-plugin), [JetBrains](https://docs.snyk.io/developer-tools/integrations/snyk-ide-plugins-and-extensions/jetbrains-plugin/run-an-analysis-with-the-jetbrains-plugin#net-new-issues-versus-all-issues), [Visual Studio](https://docs.snyk.io/developer-tools/integrations/snyk-ide-plugins-and-extensions/visual-studio-extension/view-analysis-results-from-visual-studio-extension#net-new-issues-versus-all-issues), and [Visual Studio Code](https://docs.snyk.io/developer-tools/integrations/snyk-ide-plugins-and-extensions/visual-studio-code-extension/view-analysis-results-from-visual-studio-code-extension#net-new-issues-versus-all-issues), and [troubleshooting information](https://docs.snyk.io/developer-tools/integrations/snyk-ide-plugins-and-extensions/troubleshooting-ides/net-new-issues-delta-scan-troubleshooting) was added.

#### Snyk Code

* The Generated Pull Requests report is now available in Early Access. This report provides an overview of how Fix, Backlog, and Upgrade PRs are used and highlights the efficiency of PR merges.
* [The Pull Request Experience](https://docs.snyk.io/scan-fix-and-prevent/prevent/pull-request-checks/pull-request-experience) now supports GitLab and Azure Repos SCM integrations, with a few [limitations](https://docs.snyk.io/scan-fix-and-prevent/prevent/pull-request-checks/pull-request-experience#inline-comments).
* New Snyk Code filters and columns were added to [Snyk Reports](https://docs.snyk.io/scan-fix-and-prevent/prevent/analytics/reports-tab/issue-columns-dictionary#issue-characteristics) and [Snowflake Data Share](https://docs.snyk.io/scan-fix-and-prevent/prevent/analytics/reports-tab/reporting-and-bi-integrations-snowflake-data-share/data-share-data-dictionary): File Path, Code Region, and Asset Finding ID.
* Snyk Code now supports [Rust](supported-languages/supported-languages-list/rust.md) and [Groovy](supported-languages/supported-languages-list/groovy.md) available in Early Access and accessible from Snyk Preview.

#### Snyk Essentials

* A new feature is now available in Snyk Essentials, introducing a new type of [asset tag](https://docs.snyk.io/scan-fix-and-prevent/prevent/policies/assets-policies#asset-tagging) known as GitHub custom properties.
* [Asset tags](https://docs.snyk.io/scan-fix-and-prevent/fix/manage-asset-inventory/assets-inventory-components#tags) have been redefined and are now clearly separated into system tags and user-defined tags.

#### Snyk Integrations

* The [GitHub Server App](https://docs.snyk.io/developer-tools/integrations/scm-integrations/organization-level-integrations/github-server-app) has moved into General Availability.
* The Jira integration documentation has been updated to state that Snyk supports version 5 to version 9.

#### Other updates

* The PCI-DSS v4.0.1 report is now available in Early Access. This report leverages Snyk scan results to assess, prove, and improve readiness for PCI-DSS AppSec compliance regarding SCA and SAST vulnerabilities.
* The [Repositories Tested in CI/CD report](https://docs.snyk.io/scan-fix-and-prevent/prevent/analytics/reports-tab/prevention-reports#repositories-tested-in-ci-cd-report) is available in Early Access. This report tracks Snyk CI/CD testing to prevent vulnerable production deployments.
* [Severity levels](https://docs.snyk.io/scan-fix-and-prevent/fix/prioritize-issues-for-fixing/severity-levels#why-are-there-multiple-cvss-scores-for-the-same-vulnerability) now provide more details about the CVSS v4.0.

### February 2025

#### Snyk Essentials

* The Integrations UI at the Group level has been enhanced to improve readability and actionability and provide inline instructions and inline profile helpers.
* Group-level [Integrations documentation](https://docs.snyk.io/developer-tools/integrations/snyk-essentials-integrations-reference#integrations-syncing-time) has been updated with new, more accurate sync times.
* The [asset filter](https://docs.snyk.io/scan-fix-and-prevent/prevent/policies/assets-policies/create-policies) documentation has been consolidated into one section, and it now links to all relevant areas, such as Inventory and Asset Policy filters.

#### Other updates

* A new [Automated Provisioning guide](implementation-guides/auto-provisioning-guide.md) has been created for **Pilot** and **Enterprise** **users**, detailing the steps of the auto-provisioning process for new and existing user accounts.
* [Snyk Code PR Checks](https://docs.snyk.io/scan-fix-and-prevent/prevent/pull-request-checks/configure-pull-request-checks#configure-for-code-analysis-click-to-expand) are in General Availability.

</details>

## 2024

<details>

<summary>December - January 2024 Documentation updates</summary>

#### December 2024 and January 2025

**Snyk Container**

* Page "Integrate with Docker Desktop Extension" has been updated to include an end-of-support notice. Effective June 20, 2025, the integration with Docker Desktop will no longer receive updates or technical support.

**Snyk CLI and IDEs**

* [Eclipse IDE](https://docs.snyk.io/developer-tools/integrations/snyk-ide-plugins-and-extensions/eclipse-plugin) major update
* [Visual Studio IDE](https://docs.snyk.io/developer-tools/integrations/snyk-ide-plugins-and-extensions/visual-studio-extension) major update
* Region configuration update for [IDEs](https://docs.snyk.io/developer-tools/integrations/snyk-ide-plugins-and-extensions)
* [Snyk images EOL policy updated](https://docs.snyk.io/developer-tools/integrations/snyk-ci-cd-integrations/snyk-images-and-eol-image-policy)
* [`snyk container test`](https://docs.snyk.io/developer-tools/snyk-cli/commands/container-test) and [`snyk container monitor`](https://docs.snyk.io/developer-tools/snyk-cli/commands/container-monitor) option `--exclude-node-modules` added

**Other updates**

* [Snyk Admin](https://docs.snyk.io/platform-administration) pages have been updated to reflect the addition of [Tenants](https://docs.snyk.io/platform-administration/snyk-hierarchy/tenant) in the Snyk hierarchy, including a new infographic to illustrate the Tenant position in the [hierarchy](https://docs.snyk.io/platform-administration/snyk-hierarchy/groups-and-organizations#the-snyk-hierarchy).

#### November 2024

**Snyk Container**

* The list of [operating system distributions supported by Snyk Container](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-container/how-snyk-container-works/operating-system-distributions-supported-by-snyk-container) has been updated to include Ubuntu 24.10 - Oracular Oriole and Ubuntu 24.04 - Noble Numbat 04.
* [How Snyk Container works](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-container/how-snyk-container-works) has been updated with details on the logic Snyk applies when providing public base image recommendations.

**Other updates**

* The Pull Request Checks section has been updated to include the new [Pull Request Experience](https://docs.snyk.io/scan-fix-and-prevent/prevent/pull-request-checks/pull-request-experience) for PR Checks.
* The [Supported languages](supported-languages/supported-languages-package-managers-and-frameworks.md) page has been reorganized to provide detailed information about language availability for each Snyk product. Additionally, it provides a list of package managers, frameworks, and features for each supported language.
* A service account using OAuth 2.0 can now be [created through the Snyk Web UI](https://docs.snyk.io/platform-administration/service-accounts/service-accounts-using-oauth-2.0#create-oauth-service-accounts-through-the-ui).
* The [API index](https://docs.snyk.io/developer-tools/snyk-api/api-endpoints-index-and-tips) now includes entries for each endpoint mentioned in the Snyk user docs.
* The [Developer IDE and CLI usage report](https://docs.snyk.io/scan-fix-and-prevent/prevent/analytics/reports-tab/prevention-reports#developer-ide-and-cli-usage-report) has been enhanced with additional functionalities: **Developer email address** and **PDF export**.
* The [Vulnerabilities Detail report](https://docs.snyk.io/scan-fix-and-prevent/prevent/analytics/reports-tab/remediation-reports#vulnerabilities-detail-report) has been enhanced with additional functionalities, such as **Target indication** and **Column picker**.

#### October 2024

**Snyk API**

* [Asset inventory components](https://docs.snyk.io/scan-fix-and-prevent/fix/manage-asset-inventory/assets-inventory-components#clusters) has been updated to include details on clusters.

**Snyk CLI and IDEs**

* The [CLI authentication page](https://docs.snyk.io/developer-tools/snyk-cli/authenticate-to-use-the-cli) has been updated for the OAuth 2.0 protocol.
* The page [Debugging the Snyk CLI](https://docs.snyk.io/developer-tools/snyk-cli/debugging-the-snyk-cli) has been added.
* [CLI standalone executables](https://docs.snyk.io/developer-tools/snyk-cli/install-the-snyk-cli#direct-binary-download) have been updated to include Alpine Arm64.
* IDE [Eclipse plugin](https://docs.snyk.io/developer-tools/integrations/snyk-ide-plugins-and-extensions/eclipse-plugin) and [JetBrains plugin](https://docs.snyk.io/developer-tools/integrations/snyk-ide-plugins-and-extensions/jetbrains-plugin) documentation pages have been updated.
* Authentication information has been updated for all [IDEs](https://docs.snyk.io/developer-tools/integrations/snyk-ide-plugins-and-extensions).

**Snyk Integrations**

* [Snowflake Data Share](https://docs.snyk.io/scan-fix-and-prevent/prevent/analytics/reports-tab/reporting-and-bi-integrations-snowflake-data-share) is now in [GA](snyk-release-process.md).
* [Snyk SCM integrations](https://docs.snyk.io/developer-tools/integrations/scm-integrations/organization-level-integrations) has been updated with additional notices relating to repository retrieval and permission or scope modifications after initial configuration.
* GitHub Cloud App has been added to feature support notices for Fix, Backlog, and Upgrade PRs.
* Snyk SCM integrations has been updated to include a table detailing the [permissions and scopes](https://docs.snyk.io/developer-tools/integrations/scm-integrations/user-permissions-and-access-scopes#github-cloud-app-permission-requirements) required for the GitHub Cloud App.

**Other updates**

* [Getting started](getting-started-guides/getting-started.md) has been updated to centralize content related to everything you need to know before using Snyk.
* Scanning methods have been added for the [Dart and Flutter](supported-languages/supported-languages-list/dart-and-flutter.md) languages.

#### September 2024

**Snyk API**

* A prerequisites section has been added to the Group level of [GitHub integration](https://docs.snyk.io/developer-tools/integrations/scm-integrations/organization-level-integrations/github-enterprise#prerequisites), and more details about the [Pull personal repositories](https://docs.snyk.io/developer-tools/integrations/scm-integrations/group-level-integrations/github-for-snyk-essentials) option have been added to the same documentation page.
* The [Set up Insights](https://docs.snyk.io/scan-fix-and-prevent/fix/prioritize-issues-for-fixing/set-up-insights) section was updated to emphasize the risk factors availability for each integration option.
* The Snyk Runtime Sensor has been updated to reflect the importance of adopting it to achieve the most effective integration and to access its continuously expanded set of features.

**Snyk Broker**

The Universal Broker feature is now available in Early Access. The Universal Broker separates deployment and container concerns from connection concerns. It allows for a smaller or a single deployment to support numerous connections of varied types.

**Snyk CLI**

* The [CLI commands and options summary](https://docs.snyk.io/developer-tools/snyk-cli/cli-commands-and-options-summary) was updated.
* [Authentication](https://docs.snyk.io/developer-tools/snyk-cli/authenticate-to-use-the-cli) has been updated.
* Configuration has been updated: Environment variables for Snyk CLI, [`snyk config`](https://docs.snyk.io/developer-tools/snyk-cli/commands/config) help, [`snyk config environment`](https://docs.snyk.io/developer-tools/snyk-cli/commands/config-environment) help.

**Snyk Integrations**

The Snowflake Data Share section has been updated to include a [Data Share Dictionary](https://docs.snyk.io/scan-fix-and-prevent/prevent/analytics/reports-tab/reporting-and-bi-integrations-snowflake-data-share/data-share-data-dictionary), designed to help you navigate and build your dataset.

**Other updates**

* The updated [Regional hosting and data residency](https://docs.snyk.io/snyk-data-and-governance/regional-hosting-and-data-residency) page was published.
* [Glossary](glossary.md) terms were updated for SCA, SAST, DAST, and IAST as well as Software Composition Analysis.
* [Early Access](snyk-release-process.md#legacy-release-statuses) release status notices were updated.

#### August 2024

**Snyk API**

* Links in the API reference docs have been updated.
* The [API endpoints index and notes](https://docs.snyk.io/developer-tools/snyk-api/api-endpoints-index-and-tips) have been updated.

**Snyk CLI**

* [`snyk auth`](https://docs.snyk.io/developer-tools/snyk-cli/commands/auth) command help updated to reflect OAuth default.
* [CLI authentication](https://docs.snyk.io/developer-tools/snyk-cli/authenticate-to-use-the-cli) instructions updated for OAuth default and improved flow.
* [`snyk config environment`](https://docs.snyk.io/developer-tools/snyk-cli/commands/config-environment) command help has been added.
* CLI [support for pnpm added](supported-languages/supported-languages-list/javascript/#support-for-pnpm).

**Snyk IDE**

* [CLI authentication](https://docs.snyk.io/developer-tools/snyk-cli/authenticate-to-use-the-cli) instructions updated for IDE.
* IDE authentication instructions updated: [Eclipse](https://docs.snyk.io/developer-tools/integrations/snyk-ide-plugins-and-extensions/eclipse-plugin/authentication-for-the-eclipse-plugin), [Jetbrains](https://docs.snyk.io/developer-tools/integrations/snyk-ide-plugins-and-extensions/jetbrains-plugin/authentication-for-the-jetbrains-plugins), [VS extension](https://docs.snyk.io/developer-tools/integrations/snyk-ide-plugins-and-extensions/visual-studio-extension/authentication-for-visual-studio-extension), [VS Code extension](https://docs.snyk.io/developer-tools/integrations/snyk-ide-plugins-and-extensions/visual-studio-code-extension/authentication-for-visual-studio-code-extension)

**Snyk Integrations**

* Git repository cloning has been renamed [Workspaces for SCM integrations](https://docs.snyk.io/developer-tools/integrations/scm-integrations/workspaces) to better reflect its functionality. Additional detail on [enablement](https://docs.snyk.io/developer-tools/integrations/scm-integrations/workspaces#manage-workspaces) has been added.
* The [relationship](https://docs.snyk.io/developer-tools/integrations/scm-integrations/organization-level-integrations/github-cloud-app#how-to-set-up-the-github-cloud-app) between GitHub organizations and Snyk Organizations when integrating with the GitHub Cloud App has been clarified.

#### July 2024

**Snyk API**

* The API documentation now provides the API Reference and explanatory documentation in the [API section](https://docs.snyk.io/developer-tools/snyk-api/snyk-api).
* The [API End of Life (EOL) process and migration guides](https://docs.snyk.io/developer-tools/snyk-api/api-end-of-life-eol-process-and-migration-guides) are now published and updated to support the process, which began in July.
* [Asset inventory filtering](https://docs.snyk.io/scan-fix-and-prevent/fix/manage-asset-inventory/assets-inventory-components#asset-tabs) describes the new, simplified view that provides an improved experience of filtering the assets.
* The [Asset inventory layouts](https://docs.snyk.io/scan-fix-and-prevent/fix/manage-asset-inventory/assets-inventory-layouts) have been renamed to better reflect their functionality.
* Four new SCM integrations are now available for Snyk:
  * [Atlassian Compass](https://docs.snyk.io/developer-tools/integrations/scm-integrations/application-context-for-scm-integrations#atlassian-compass)
  * [Harness](https://docs.snyk.io/developer-tools/integrations/scm-integrations/application-context-for-scm-integrations#harness)
  * [OpsLevel](https://docs.snyk.io/developer-tools/integrations/scm-integrations/application-context-for-scm-integrations#opslevel)
  * [Datadog Service Catalog](https://docs.snyk.io/developer-tools/integrations/scm-integrations/application-context-for-scm-integrations#datadog-service-catalog)

**Snyk Integrations**

* A comparison of the GitHub and GitHub Enterprise integrations functions now resides on the [SCM, IDE, and CI/CD integrations](https://docs.snyk.io/developer-tools/integrations/scm-integrations#github-vs-github-enterprise) page.
* Steps for [migrating from the GitHub integration to the GitHub Enterprise integration](https://docs.snyk.io/developer-tools/integrations/scm-integrations/organization-level-integrations/github#migrate-to-the-github-enterprise-integration) now reside on the GitHub integration page.
* The [Snyk SCM Integrations](https://docs.snyk.io/developer-tools/integrations/scm-integrations/organization-level-integrations) page now contains information critical to using these integrations successfully in your SDLC. This includes:
  * [Git repository cloning](https://docs.snyk.io/developer-tools/integrations/scm-integrations/workspaces) details
  * [Deployment recommendations](https://docs.snyk.io/developer-tools/integrations/scm-integrations/deployment-recommendations) for Enterprise customers
  * [User permissions and access scope requirements](https://docs.snyk.io/developer-tools/integrations/scm-integrations/user-permissions-and-access-scopes) for each SCM integration
  * Instructions on how to generate [integrated SCM tokens for Snyk Broker](https://docs.snyk.io/developer-tools/integrations/scm-integrations/scm-integrations-and-snyk-broker#integrated-scm-tokens-for-classic-broker)

**Other updates**

* **Snyk Reports:** The [issue column dictionary](https://docs.snyk.io/scan-fix-and-prevent/prevent/analytics/reports-tab/issue-columns-dictionary#issue-vulnerability-details) includes new filters and columns for Jira (JIRA ISSUES LIST, LATEST JIRA ISSUE) and EPSS (EPSS SCORE, EPSS PERCENTILE). This allows you to manage your work with Jira and to include EPSS in your prioritization steps.
* **Snyk Security:** Snyk has improved the prioritization workflow and risk assessment by adopting [CVSS V4.0](https://docs.snyk.io/scan-fix-and-prevent/fix/prioritize-issues-for-fixing/severity-levels#severity-levels-and-cvss) as the default evaluation for new vulnerabilities.
* **Fix code vulnerabilities automatically:** [DeepCode AI Fix](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-code/manage-code-vulnerabilities/fix-code-vulnerabilities-automatically#snyk-agent-fix-language-support) is now available in AWS Environments and JetBrains IDEs. If you use AWS multi-tenant environments, turn on the Snyk Preview [Snyk Code Fix Suggestions](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-code/manage-code-vulnerabilities/fix-code-vulnerabilities-automatically#enable-snyk-agent-fix) and retest with Snyk in your IDE.

</details>
