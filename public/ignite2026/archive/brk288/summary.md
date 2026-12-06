## Short Summary

Session BRK288 at Microsoft Ignite 2026 explores how IT administrators can govern Visual Studio and AI development tools across enterprise environments in the agentic era. The presenters demonstrated deployment mechanisms like full layouts and standard user controls, private extension marketplaces with upstreaming and allowlisting, and flexible AI governance options including Bring Your Own Key (BYOK) and model policy enforcement. They also showcased centralized management for Model Context Protocol (MCP) servers and agent capability restrictions.

## Key Takeaways

- Full Visual Studio Layouts & Standard User Control: IT admins can create an 86GB full layout and configure AllowStandardUserControl (value 2 via Intune/Group Policy ADMX templates) so developers can install workloads and updates without local admin rights.
- Team-Specific Configuration via .vsconfig: Teams define and version-control required workloads using .vsconfig JSON files checked into source control alongside projects for repeatable setups.
- Private Extension Marketplace with Upstreaming & Allowlisting: In preview today, organizations can host internal extensions (marked with lock icons), proxy public marketplace extensions via upstreaming, and enforce allowlisting based on publisher, ID, and version.
- Flexible AI Paths and BYOK: Organizations can use GitHub Copilot subscriptions or bring their own API keys (from Microsoft Foundry, Anthropic, OpenAI, Open Router), organization-hosted inference endpoints, or local inference tools like Ollama or LM Studio.
- Granular Agent Capability Controls: Admins can centrally restrict agent execution by disabling agent mode, preview features, Model Context Protocol (MCP) connections, or bypass permissions (preventing autonomous execution).
- MCP Registry & Organization Expertise: Admins can publish approved MCP server catalogs via a private registry and centrally configure custom instructions (team conventions) or custom agents (reusable specialists).
- Upcoming Enterprise Roadmap: Visual Studio is actively developing Entra ID authentication for private marketplaces, plugin governance, GitHub-verified enterprise connectors, sandboxing for disk/network/credentials, and GitHub-administered BYOK.
