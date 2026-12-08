---
description: How to resolve missing or differing Snyk Code results caused by ignore files
nav_context: agnostic
last_reviewed: 2026-12-03
last_reviewed_source: reviewed
---

# Missing or differing results in Snyk Code

## .gitignore and .dcignore files <a href="#gitignore-and-.dcignore-files" id="gitignore-and-.dcignore-files"></a>

* Rename all `.gitignore` and `.dcignore` files to, for example, `.dcignore.bak.`
* Rerun Snyk Code.
* If the result is now better, check the rules in `.gitignore` and `.dcignore` files to see if they cause the ignoring of files.
* Ignores can be analyzed in Jetbrains by enabling debug logging for the Snyk Code logger.
* Ignores can be analyzed in the Language Server by enabling trace logging, for example, by setting the env-variable `SNYK_DEBUG_LEVEL=trace.`
* If an Organization Admin disabled **Apply file exclusions from .snyk**, the IDE skips `.dcignore` and `.snyk` exclusions, and `.gitignore` rules still apply. For details, visit [Choose whether Snyk Code applies the `.snyk` file exclusions](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-projects/import-project-repository/exclude-directories-and-files-from-project-import#choose-whether-snyk-code-applies-the-.snyk-file-exclusions).
* Enable ignore patterns step-by-step until results are correct, and the only files that are ignored should be ignored.
* If the `.dcignore` is filled with a lot of ignores and was created automatically, it should be emptied. IntelliJ before 2.4.63 added this file automatically when no `.gitignore` was found at the top level. It contained many rules that can interfere with repositories and source files.
