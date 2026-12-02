---
description: >-
  The tools the Evo MCP server advertises, the access each one needs, and the
  rate limits that apply
nav_context: agnostic
last_reviewed: 2026-11-02
last_reviewed_source: focused-edit
---

# Evo MCP server tools

Evo MCP provides read tools and write tools. The tools you see depend on your permissions and on the features enabled for your Tenant. Users with read access see only the read tools. Users with write access also see the write tools. Evo MCP does not list the write tools for users who cannot use them.

To connect a client, visit [Evo MCP server](README.md).

## Schema discovery

| Tool               | Description                                                                                                           |
| ------------------ | --------------------------------------------------------------------------------------------------------------------- |
| `get_query_schema` | Returns the fields available for a given schema, with their meanings. Your MCP client calls this tool before it runs a query tool. |

## Inventory and relationships

| Tool                   | Description                                                                                                                                                                                               |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `query_assets`         | Returns AI assets and their metadata: models, agents, MCP servers, skills, prompts, datasets, packages, repositories, applications, developer machines, and Continuous Offensive Security targets, scans, and findings. |
| `query_related_assets` | Returns relationships between assets, including indirect ones. Used for questions that map one asset type to another, such as the models a repository references or the MCP servers present on a machine. |

## Policies and issues

| Tool             | Description                                                                                                                      |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `query_policies` | Returns policy definitions and metadata, including each policy's conditions and whether it is a Snyk default or a custom policy. |
| `query_issues`   | Returns policy violations, with the violating asset and the location it was found in.                                            |

## Reports

| Tool                | Description                                                                                                  |
| ------------------- | ------------------------------------------------------------------------------------------------------------ |
| `get_query_results` | Returns a page of results from an existing report, using the report's query ID. You can filter, sort, and search the results. |

## Policy authoring

| Tool             | Description                                                                                                                                 |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `resolve_values` | Returns the canonical value for a policy clause from a readable name, such as a vendor or a license. Used when preparing a policy.          |
| `create_policy`  | Creates a new custom policy for your Tenant. Requires write access and explicit approval in your client.                                    |
| `update_policy`  | Updates an existing custom policy by UUID. Requires write access and explicit approval in your client. You can update only custom policies. |

## MCP server allow list

| Tool                           | Description                                                                                                                                   |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `find_approvable_mcp_servers`  | Looks up MCP servers by name, package name, or URL, covering both servers detected in your environment and known servers in Snyk's catalogue. |
| `get_mcp_server_allow_list`    | Returns the current MCP server allow list for your Tenant.                                                                                    |
| `update_mcp_server_allow_list` | Adds servers to, or removes them from, your allow list. Requires write access and explicit approval in your client.                           |

{% hint style="info" %}
The allow list and policies are separate. Adding an MCP server to the allow list is not the same as writing a policy, and `create_policy` does not add anything to the allow list.

The allow list does not block MCP servers by itself. Policies in Evo control which MCP servers are blocked.
{% endhint %}

## Supported features

The Evo MCP server supports the following:

* Querying AI assets in your inventory and the relationships between them
* Querying policies and the issues they raise
* Creating and updating custom policies
* Viewing and updating the MCP server allow list

Some tools appear only when the related feature is enabled for your Tenant.

## Rate limits

Snyk applies rate limits per Snyk user. The limits are shared across every client and connection you use in the same region.

| Request type    | Per second | Per minute | Per hour |
| --------------- | ---------- | ---------- | -------- |
| Authenticated   | 20         | 300        | 10,000   |
| Unauthenticated | 10         | 120        | 2,000    |

Snyk applies unauthenticated limits per source IP address.

When you exceed a limit, the server returns an HTTP 429 response with a `Retry-After` header. Wait the number of seconds in the header, then retry.
