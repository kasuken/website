## Short Summary

Simon Mahieu of Aikido demonstrates the Aikido plugin for VS Code, which scans files while you develop for secrets, code security issues, IaC issues and code quality issues. He shows inline issue details, AI-assisted fixes, workspace scans and an open-source dependency scan that finds outdated packages in a pom.xml. The plugin also includes a pre-commit secrets hook, Safe Chain malware scanning and an MCP for vibe coding, positioned as the ultimate shift-left approach.

## Key Takeaways

- **Shift-Left Scanning in the IDE**: The VS Code plugin scans open files for secrets, code security, infrastructure-as-code and code quality issues as you work; installation is simple but requires an Aikido license, with login via button or personal access token.
- **Issue Triage and AI Fixes**: Clicking an issue shows exactly where and what it is; you can assess impact with Aikido AI, report false positives, or use "fix with Aikido AI", which opens a diff (red bad lines, green good lines) that you can apply or reject.
- **Workspace Scan**: A full workspace scan runs through an entire repo and lists every file with detected issues that you can click through.
- **Dependency Scan**: An open-source dependency scan flags vulnerable packages; the demo found issues in a POM XML and offered an autofix in the IDE to update packages.
- **Pre-Commit Secrets Hook**: A pre-commit hook checks for secrets before you commit.
- **Safe Chain Malware Protection**: Safe Chain is a malware package scanner included to block malicious packages from reaching your machine.
- **Aikido MCP for Vibe Coding**: The Aikido MCP runs on generated code and on each prompt so AI-created code is checked too; expansion packs bring these features into the IDE plugin.
