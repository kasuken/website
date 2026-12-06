## Short Summary

Presented by Carlin Cherry at Microsoft Ignite 2026, session `BRK283` addresses how the explosion of AI-generated code has dramatically increased security debt, vulnerability volume, and malware in open source packages, while compressing time-to-exploitation from months to days. The session demonstrates GitHub Advanced Security features—such as package firewalls, reachability analysis, AI scan, push protection, and agentic autofix with Copilot—designed to prevent, prioritize, and remediate security backlogs at scale.

## Key Takeaways

- GitHub experienced 7.4 billion commits last quarter in 2026, with pushes surpassing 2024 and 2025 combined, driven heavily by AI coding tools.
- Malware in open source packages has surged to an 8-to-1 ratio compared to standard vulnerabilities, while time from disclosure to exploitation has shrunk from months to mere days.
- GitHub Package Firewall acts as a proxy between endpoints/CI/coding agents and public registries, enabling enterprises to block known malware, cvss severities, attestation downgrades, newly introduced pre/post-install scripts (preventing attacks like Shy Halud), and brand-new packages using cool-down periods.
- Dependabot Reachability Analysis uses static analysis to trace code paths between direct and transitive dependencies, helping teams prioritize which vulnerabilities are actually called by their code.
- Agentic auto fix allows developers to assign vulnerability findings (such as Dependabot alerts or CodeQL code scanning findings) to AI agents like GitHub Copilot or Claude to automatically generate a pull request fixing the issue and resolving breaking changes.
- VS Code Security Review allows developers to run security checks locally on their current diff before committing code, catching CWE vulnerabilities like cross-site scripting, SSRF, and SQL injection early.
- GitHub Advanced Security Campaigns enable security managers to bundle specific security findings into targeted remediation campaigns with defined due dates and tracking.
