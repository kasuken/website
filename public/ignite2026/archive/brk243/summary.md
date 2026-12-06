## Short Summary

In Microsoft Ignite 2026 session BRK243, Microsoft Foundry product managers Glenn and Lakshmi, along with guest Jeffrey Cannell (CTO of Neuse Research), explore how to choose the right agent architecture without creating platform dead ends. The session demonstrates building and deploying increasingly powerful agents—ranging from managed prompt agents and voice assistants to workflow-based hosted agents and autonomous enterprise autopilots like Hermes. Practical deployments were shown across Microsoft Teams, the Microsoft Admin Center, and VS Code, highlighting enterprise-grade governance, identity, and scaling capabilities.

## Key Takeaways

- Managed vs. Hosted Architectures in Microsoft Foundry: Foundry supports managed prompt/harness agents (where Microsoft hosts and patches the harness for lower TCO) and hosted agents (where developers bring custom frameworks like LangGraph or Microsoft Agent Framework with isolated per-session sandboxes and custom protocols).
- Microsoft Copilot Harness & MCP Integration: Developers can leverage the Microsoft Copilot Harness in public preview to gain built-in capabilities like sub-agents and web access, connecting external systems using MCP (Model Context Protocol) and Foundry IQ knowledge bases.
- Voice Agent Wrappers: Demonstrated a live voice agent wrapper around a site safety managed agent, enabling hands-free, telephone-accessible incident reporting with automated classification and voice cloning.
- Local Dev & CI/CD with VS Code and AZD: Hosted agents can be developed locally in VS Code with detailed waterfall tracing for every tool call and workflow step, then deployed to the cloud via AZD, Bicep, or Terraform.
- M365 Autopilots and Dedicated Identities: Foundry allows deploying autonomous "autopilots" equipped with dedicated M365 identities (email, OneDrive, SharePoint), enabling them to act as co-workers in collaborative Teams group chats without leaking individual user credentials.
- Enterprise Governance with Hermes Agent: Through a partnership with Neuse Research, the open-source Hermes Agent can be deployed on Foundry as an autopilot, allowing IT admins to govern blueprints via the Microsoft Admin Center (Agent 365 experience) using Entra, Purview, and Defender policies, VNet isolation, and customer-managed keys (CMK).
