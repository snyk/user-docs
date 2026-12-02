---
nav_context: classic
description: How to enable Evo by Snyk for your Tenant, add members, and assign roles
last_reviewed: 2026-10-30
last_reviewed_source: focused-edit
---

# Access and authentication

{% hint style="info" %}
**Feature availability**

You must have Evo enabled for your Snyk Tenant. To enable Evo, contact your Snyk account team.

Snyk supports private, single-Tenant deployments. Contact your Snyk representative for more details.
{% endhint %}

After you enable Evo, follow these steps:

1. Navigate to the Evo URL for your region, from the following table.
2. Log in using your existing Snyk authentication workflow.

The following table maps regions to environment URLs:

| Region              | URL                                              |
| ------------------- | ------------------------------------------------ |
| Default, SNYK-US-01 | [https://evo.snyk.io](https://evo.snyk.io)       |
| SNYK-US-02          | [https://evo.us.snyk.io](https://evo.us.snyk.io) |
| SNYK-AU-01          | [https://evo.au.snyk.io](https://evo.au.snyk.io) |
| SNYK-EU-01          | [https://evo.eu.snyk.io](https://evo.eu.snyk.io) |

### Add members

You must be a Tenant Admin to add members or modify roles.

A user joins a Tenant as a Tenant Member. This role gives read-only Evo access limited to the Organizations the user belongs to. Navigate to **Tenant** > **Members** in app.snyk.io and assign the role that matches the user's required access. For what each role can see and do, visit [Roles and permissions](roles-and-permissions.md).

To limit user access to specific Organizations, follow [Restrict access to specific Organizations](#restrict-access-to-specific-organizations).

For more information, visit [Manage users in a Tenant](https://docs.snyk.io/platform-administration/snyk-hierarchy/tenant/manage-users-in-a-tenant).

### Restrict access to specific Organizations

Users with Organization-scoped access see only the assets and issues within the Organizations they can read.

The Tenant Member and Tenant Viewer roles are limited by Organization. To scope user access:

* Assign the user the Tenant Member or Tenant Viewer role.
* Remove Tenant Member with Evo access or Tenant Viewer with Evo access if the user holds one. These roles grant access to the entire Tenant. The user retains unrestricted access until you remove the role. To change a role, visit [Manage users in a Tenant](https://docs.snyk.io/platform-administration/snyk-hierarchy/tenant/manage-users-in-a-tenant).
* Add the user to each Organization that requires access to Evo data. Ensure the role includes the View Evo Organization permission. Organization Admin and Organization Collaborator include this permission.

#### Restricted actions

Organization-scoped users have read-only access. For the actions they cannot perform, visit [Roles and permissions](roles-and-permissions.md#actions-restricted-to-full-evo-access).

#### Coverage and limitations

Some surfaces appear empty for Organization-scoped users, and counts reflect each user's access. For what these users see, visit [Roles and permissions](roles-and-permissions.md#what-organization-scoped-users-see). If a user sees no assets or issues, visit [Troubleshoot Evo access](troubleshoot-evo-access.md).
