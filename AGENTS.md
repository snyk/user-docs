# AGENTS.md

Instructions for AI coding agents working in `snyk/user-docs`.

## This repository is a read-only copy

`snyk/user-docs` does not publish docs.snyk.io by itself. It is a read-only copy of the published content, updated automatically by pull requests from the source repository, `snyk/user-docs-internal`. The Mintlify project that builds docs.snyk.io reads this repository.

- **Do not edit files, push branches, or open pull requests here.** Anything written here is overwritten by the next update and never reaches the site.
- **Make documentation changes in `snyk/user-docs-internal`.** Public content lives under `docs/` there (with experimental-preview docs under `docs/experimental-preview/`, which never promotes here). That repository's `AGENTS.md` describes its structure, generated files, and pull request rules.
- **The only pull requests expected here are the automated update pull requests**, from branches named `promote/<sha>`. They are reviewed and merged by the Docs team.

## Reading this repository

You can read this repository to look up published content. Top-level Mintlify pages, section folders, `docs.json`, and assets match `docs/<path>` in the source repository. There is no `experimental-preview/` content here.
