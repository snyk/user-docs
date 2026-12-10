---
hidden: true
noIndex: true
nav_context: agnostic
description: >-
  The permissions that the Snyk Bitbucket Cloud App requires
last_reviewed: 2026-10-09
last_reviewed_source: bulk-sync
---

# Bitbucket Cloud App scopes

The following table details the permissions required for the Bitbucket Cloud App:

| Action                                | Purpose                                                                                                               | Required Scope                                                                                                                   |
| ------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Daily / weekly tests                  | Used to read manifest files in private repositories.                                                                  | `read:repository:bitbucket`                                                                                                      |
| Snyk tests on pull requests           | Used to read pull requests and send pull request status checks when a new PR is created, or an existing PR is updated. | <p><code>read:repository:bitbucket</code><br><code>read:pullrequest:bitbucket</code></p>                                         |
| Opening fix and upgrade pull requests | Used to create branches, commits, and fix PRs in monitored repositories.                                              | <p><code>read:repository:bitbucket</code><br><code>write:repository:bitbucket</code><br><code>read:pullrequest:bitbucket</code><br><code>write:pullrequest:bitbucket</code></p> |
| Importing new Projects to Snyk        | Used to list the workspaces and repositories available for import.                                                    | <p><code>read:workspace:bitbucket</code><br><code>read:repository:bitbucket</code><br><code>read:user:bitbucket</code></p>       |
| Connection to Snyk                    | Used to let Snyk access Bitbucket Cloud on behalf of the app.                                                         | `read:app-system-token`                                                                                                          |
