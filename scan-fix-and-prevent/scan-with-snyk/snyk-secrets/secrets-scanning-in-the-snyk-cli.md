---
description: Scan codebases for exposed secrets with the Snyk CLI.
last_reviewed: 2026-12-02
last_reviewed_source: reviewed
---

# Secrets scanning in the Snyk CLI

{% hint style="info" %}
To use Snyk Secrets in the CLI, consider these system parameters:

* Maximum file size: 50MB
* Maximum repository or bundle size: 10GB
* Maximum number of files in a repository or bundle: 300,000
* Maximum file path length: 256 characters

The repository size and file-count limits apply to the plain text files that remain after Snyk filters out files that are out of scope for the scan. Before scanning, Snyk skips empty files, files larger than 50MB, paths listed in your `.gitignore` files, and files and directories you exclude with a `.snyk` file or by name with the `--exclude` option. Snyk also skips files that cannot contain readable secrets, such as binaries, archives, media files, fonts, dependency lockfiles, and vendored dependency directories such as `node_modules`.
{% endhint %}

Scan your codebase for hard-coded secrets, including API keys and passwords. Use the `snyk secrets test` command to run a secrets scan from the command line.

<table data-card-size="large" data-view="cards"><thead><tr><th></th><th></th><th></th></tr></thead><tbody><tr><td><h3>Command reference</h3></td><td>Review the comamnd syntax, options, and exit codes.</td><td><a href="https://docs.snyk.io/developer-tools/snyk-cli/commands/secrets-test">Snyk secrets test command reference</a></td></tr><tr><td><h3>Scan guidance</h3></td><td>Learn how to scan for secrets using the Snyk CLI.</td><td><a href="https://docs.snyk.io/developer-tools/snyk-cli/scan-and-maintain-projects-using-the-cli/snyk-cli-for-secrets/secrets-scanning-in-the-snyk-cli">Secrets scanning in the Snyk CLI</a></td></tr></tbody></table>
