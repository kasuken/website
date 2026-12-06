## Short Summary

Microsoft Ignite 2026 session THR877 details how Microsoft Entra Agent ID prevents AI agents from operating with unchecked human-level permissions by assigning them unique, dedicated identities. The session demonstrated automated discovery of over 60 local agents (such as Claude Code and GitHub Copilot) using Microsoft Defender and Global Secure Access (GSA), unified agent risk scoring combining Entra, Defender, and Purview signals, and dynamic Conditional Access controls that adapt to runtime, exposure, and blast radius risks in real-time.

## Key Takeaways

- Microsoft Entra Agent ID assigns unique, dedicated identities to AI agents, preventing them from inheriting a "blank check" of user permissions and ensuring full separation of human and agent actions.
- Automated discovery via Microsoft Defender and Global Secure Access (GSA) automatically detects 60+ local agents (including third-party tools like Claude Code and GitHub Copilot) running across endpoints and cloud environments.
- The official Microsoft registry (A365) provides central visibility to over 50 million registered agents across customers, companies, and partners.
- Unified dynamic agent risk scoring combines signals from Microsoft Entra, Microsoft Defender, and Microsoft Purview across three key components: runtime risk, exposure risk, and blast radius risk.
- Conditional Access dynamic controls move beyond simple binary allow/block policies to offer granular mitigation, such as allowing constrained access, restricting sensitive actions (e.g., write/delete vs. read), requiring human approval, or isolating compromised instances.
- Microsoft Purview Data Loss Prevention (DLP) inspects content (such as detecting Social Security Numbers) to block sensitive data from being transferred to LLMs, automatically reporting risk signals back to elevate the agent's risk level.
- Agent-level isolation ensures that security enforcement targets the compromised agent instance without disrupting the human user's direct, non-agentic workflow on the same machine.
