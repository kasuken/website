## Short Summary

Microsoft Ignite 2026 session BRK281 explores how organizations can securely scale AI coding agents and manage the exponential growth of agent-generated code using GitHub Advanced Security and enterprise controls. Speakers Ricky and Rohan demonstrate enterprise managed settings, GitHub Copilot sandboxes in the cloud and locally, proactive package firewalls, and agentic auto-fix capabilities. The session highlights how maintaining strict governance, observability platforms like Agent 365, and human-in-the-loop validation ensures developers can safely harness AI-driven development.

## Key Takeaways

- GitHub Copilot Sandboxes: GA'd in both cloud (via Azure Container Apps using action minutes) and local modes (using MXC - Microsoft Execution Containers) to provide isolated, ephemeral test environments that keep production code untouched.
- Enterprise Managed Settings & Repository Rule Sets: Centralized JSON-based enterprise settings and active rule sets enforce policies such as required pull requests, CodeQL high-or-higher scanning, and disabled permission bypasses across all repositories.
- Package Firewall: A proactive security control that blocks malicious or vulnerable third-party packages (such as unsafe npm installs) from reaching developer machines or build systems.
- Integrated Secret Scanning in Copilot Code Review: GitHub Copilot Code Review now natively incorporates secret scanning during PR reviews to catch leaked credentials early before code reaches production or Git history.
- Agentic Autofix: An upgraded remediation capability that generates code fixes for vulnerabilities (like SQL injection and XSS) and recursively validates them against regression tests to ensure nothing breaks.
- Unified Observability with Agent 365 & MCP: Agents deployed across GitHub, Copilot Studio, and Foundry are assigned Agent Entry IDs and tracked in Agent 365 via an agent map, offering granular oversight of MCP tools, permissions, and activity.
- Granular Secrets and Token Scoping: Organizations can create, scope, and manage secrets and variables at the token, repo, or org level, allowing fine-grained lifecycle management and revocation of credentials.
