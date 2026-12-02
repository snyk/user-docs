---
description: Tutorial for a Tenant Admin who is new to Evo by Snyk, from first login to the first assets in Inventory
last_reviewed: 2026-11-18
last_reviewed_source: unknown
---

# Getting started with Evo by Snyk

In this tutorial, you log in to Evo, give your team access, connect your source code, and see your first assets in **Inventory**.

{% hint style="info" %}
You must be a Tenant Admin, and Evo must be enabled for your Snyk Tenant. To enable Evo, contact your Snyk account team.
{% endhint %}

{% stepper %}
{% step %}
## Log in to Evo

Navigate to the Evo URL for your region and log in with your existing Snyk authentication workflow. For the regional URLs, visit [Access and authentication](../evo-by-snyk/access-and-authentication.md).
{% endstep %}

{% step %}
## Give your team access

Assign each user a Tenant role that matches the access they need. For the roles and what each one can do, visit [Roles and permissions](../evo-by-snyk/roles-and-permissions.md).
{% endstep %}

{% step %}
## Connect your source code

Import the repositories you want Evo to scan in one of these ways:

* Use a source code management (SCM) integration in Snyk. For setup, visit [SCM integrations](https://docs.snyk.io/developer-tools/integrations/scm-integrations).
* Upload an AI-BOM with the Snyk CLI: `snyk aibom --upload --repo` *`repository-url`*. For details, visit [AI-BOM](https://docs.snyk.io/developer-tools/snyk-cli/commands/aibom).

Snyk scans the repositories you import within 24 hours. Scan status appears on the **Scans and jobs** page. For what Evo discovers in your code, visit [AI asset visibility](../evo-by-snyk/ai-spm/ai-asset-visibility.md).
{% endstep %}

{% step %}
## Review your assets in Inventory

Open **Inventory** to review the AI assets discovered across your environment and their assessed risk. To learn more, visit [Inventory](../evo-by-snyk/platform-surfaces/inventory.md).
{% endstep %}
{% endstepper %}
