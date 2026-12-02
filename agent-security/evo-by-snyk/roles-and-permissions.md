---
nav_context: classic
description: Tenant roles and Organization permissions that control what each user can see and do in Evo
last_reviewed: 2026-10-30
last_reviewed_source: focused-edit
---

# Roles and permissions

Your Tenant role determines which assets and issues you can see in Evo, and whether you can change anything. The same access applies in the Evo interface, in Evo chat, and through the [Evo MCP server](platform-surfaces/evo-mcp-server/README.md).

## Tenant roles

| Tenant role                   | Evo access                                                                    |
| ----------------------------- | ----------------------------------------------------------------------------- |
| Tenant Admin                  | Every asset and issue in the Tenant, and every write action                   |
| Tenant Viewer                 | Read access to the assets and issues in the Organizations the user belongs to |
| Tenant Member                 | Read access to the assets and issues in the Organizations the user belongs to |
| Tenant Member with Evo access | Every asset and issue in the Tenant, and every write action                   |
| Tenant Viewer with Evo access | Every asset and issue in the Tenant, and every write action                   |

A user joins a Tenant as a Tenant Member. Only a Tenant Admin can add members or change roles. To assign a role, visit [Access and authentication](access-and-authentication.md).

## Organization permissions

Tenant Member and Tenant Viewer access is limited by Organization. To see Evo data in an Organization, the user's role in that Organization must include the **View Evo Organization** permission. The Organization Admin and Organization Collaborator roles include it.

The Organization is the smallest unit of access. A user who can read an Organization reads every Evo asset in it. Evo does not support scoping a user to a subset of the repositories inside one Organization.

## Actions restricted to full Evo access

Organization-scoped users have read-only access. They cannot perform the following actions:

* Create, edit, delete, disable, or enable policies
* Save or delete reports
* Approve or reject custom discovery results
* Delete a repository added with the Snyk CLI
* Open the ADS **Settings** page (activation, deployment, and product selection)
* Start or cancel a Continuous Offensive Security scan, or create, edit, or delete a target
* Change Agent Behavior Governance policies, retention settings, or guardrail settings, or redact or delete events

Evo disables these actions in the interface and explains the reason. Evo chat applies the same limitation. It labels policy changes as restricted, keeps policy reads available, and offers to draft policy clauses for an administrator rather than attempting changes the platform rejects.

## What Organization-scoped users see

* Assets without an Organization: Agent Supply Chain Security discovers assets on end-user machines. Continuous Offensive Security creates targets, scans, and findings. None of these carry an Organization, so these surfaces appear empty for Organization-scoped users. Viewing them requires a Tenant role with full Evo access.
* Policies: policies apply to the entire Tenant, so an Organization-scoped user reads every Tenant policy, including policies that cover Organizations they cannot access. Evo raises issues against assets, so a policy can appear with no issues against it.
* Counts and totals: counts reflect the access of the user viewing them. Two users on the same page can see different totals.

If a user sees less than you expect, visit [Coverage and limitations](access-and-authentication.md#coverage-and-limitations).
