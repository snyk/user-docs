---
nav_context: classic
description: Fix problems when a user sees no assets or issues in Evo, sees different totals from a colleague, or cannot use the Evo MCP server
last_reviewed: 2026-10-30
last_reviewed_source: focused-edit
---

# Troubleshoot Evo access

For what each role can see and do, visit [Roles and permissions](roles-and-permissions.md).

## Evo shows no assets or issues

A Tenant Member or Tenant Viewer sees no assets or issues in Evo in these cases:

* The user does not belong to any Organization.
* The user's role in every Organization they belong to omits the **View Evo Organization** permission.

Tenant-wide items, such as policies and reports, stay visible.

Add the user to the Organizations they need, with a role that includes **View Evo Organization**. Organization Admin and Organization Collaborator include this permission.

## Machines, targets, scans, or findings are empty

Assets on developer machines, and Continuous Offensive Security targets, scans, and findings, do not belong to an Organization. Organization-scoped users cannot see them. Assign a Tenant role with full Evo access to view these surfaces.

## Two users see different totals

Counts and totals reflect the access of the user who views them. The lower number is correct for the Organization-scoped user.

## A membership change does not take effect

Evo caches a user's Organization access for one minute. Wait one minute, then reload the page.

## A user still sees the whole Tenant after you restrict them

The Tenant Member with Evo access and Tenant Viewer with Evo access roles grant access to the entire Tenant. The user keeps unrestricted access until you remove the role. To change a role, visit [Manage users in a Tenant](https://docs.snyk.io/platform-administration/snyk-hierarchy/tenant/manage-users-in-a-tenant).

## Evo MCP server

### Authorization page does not open

Verify that your MCP client supports OAuth for remote Streamable HTTP servers. Check that the configured endpoint includes `/mcp`.

### Request returns HTTP 401

The access token is missing, expired, or invalid. Disconnect and reconnect Evo MCP in your MCP client to start the authorization flow again.

### Tool call returns permission\_denied

Evo MCP denies a tool call in these cases:

* The tool is not available to you. For example, write tools require full Evo access.
* You no longer have access to the Tenant.

Reconnect Evo MCP in your MCP client to refresh the list of tools. If the error persists, ask your Tenant Admin for the access you need.

### Write tools return unsupported\_client

Your MCP client does not support elicitation, so it cannot ask you to approve changes. Use a client that supports MCP elicitation to create or update policies or to change the MCP server allow list. The read tools work in any compatible client.

### Request returns HTTP 429

You exceeded a rate limit. Wait the number of seconds in the `Retry-After` header, then retry. For the limits, visit [Evo MCP server tools](platform-surfaces/evo-mcp-server/evo-mcp-server-tools.md#rate-limits).
