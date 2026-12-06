## Short Summary

In session BRK338 at Microsoft Ignite 2026, Microsoft Purview team members Nathalia Borges and Shilpa discussed strategies and new capabilities for securing AI agents at scale. The session highlighted Data Security Posture Management (DSPM) for agent discovery, newly announced Data Loss Prevention (DLP) controls for local agents to stop data leaks at runtime, and Compliance Manager templates for navigating evolving AI regulations. Speakers also demonstrated how Purview integrates with Microsoft Entra and Defender to provide a unified agent risk view and detailed audit trails.

## Key Takeaways

- Agent Inventory and AI Observability: Organizations can use Data Security Posture Management (DSPM) to view an inventory of active and retired agents, assess risk levels, and drill down into AI-related activities.
- Unified Agent Risk View: Purview integrates natively with Microsoft Entra and Microsoft Defender to deliver a unified agent risk view that helps administrators manage and restrict agent access.
- Runtime DLP Controls for Local Agents: Microsoft announced new Data Loss Prevention (DLP) controls for local agents (such as Claude Code) to block prompts, tool invocations, and Model Context Protocol (MCP) servers containing sensitive information types in real time.
- Enhanced Sensitive Information Types (SITs): Microsoft announced enhancements to built-in SITs starting with the top 100 in January and extending across all built-in sets to improve data discovery and classification precision.
- Detailed Auditing and Insider Risk Management: Purview Audit tracks complete interaction details (prompts, responses, and tool/agent calls), while Insider Risk Management allows organizations to set behavioral thresholds and receive alerts for agent activities.
- Regulatory Readiness with Compliance Manager: Compliance Manager provides around 400-500 templates (including for the EU AI Act) with automated and guided improvement actions, alongside Communication Compliance to detect unethical agent usage like persuasive partner outreach emails.
- Default Copilot Agent Policies: Agents created within M365 Copilot are automatically provisioned with a baseline DLP policy that can be fine-tuned within Purview.
