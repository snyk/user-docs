---
description: How to create a .dcignore file to exclude files and directories from Snyk Code scans
nav_context: agnostic
last_reviewed: 2026-12-03
last_reviewed_source: reviewed
---

# Create a .dcignore file

To ignore certain files and directories, for example, `node_modules`, create a `.dcignore` file. You can create it in any directory on any level, starting from the directory where your Project resides. The file syntax is identical to `.gitignore`.

* Snyk recommends adding the file when there is no `.gitignore` file. Adding the file significantly reduces the files that need to be uploaded and speeds up the analysis.
* The extension applies `.dcignore` rules only while the Organization setting **Apply file exclusions from .snyk** is enabled. SCM scans do not read `.dcignore`. For details, visit [Choose whether Snyk Code applies the `.snyk` file exclusions](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-projects/import-project-repository/exclude-directories-and-files-from-project-import#choose-whether-snyk-code-applies-the-.snyk-file-exclusions).
* To quickly add the default `.dcignore` file, use the command provided by VS Code and the Snyk extension, `snyk create .dcignore file`, and save the newly created `.dcignore` file.

