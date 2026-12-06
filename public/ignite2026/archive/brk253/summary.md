## Short Summary

Microsoft Ignite 2026 session BRK253 explores how organizations can govern and operate AI agent fleets at enterprise scale using Microsoft Foundry and Agent 365. The speakers demonstrated practical governance capabilities, including Azure policy enforcement for model and tool access, custom LLM-based safety guardrails for complex scenarios like financial hardship detection, and FinOps cost management dashboards.

## Key Takeaways

- Administrators can configure Azure policies to restrict approved model publishers (e.g., OpenAI only), enforce allowed tool lists (such as file search or approved MCP endpoints), and control network egress across Foundry projects and subscriptions.
- Foundry enforces runtime tool controls via JSON configuration and assigns each agent a unique Microsoft Entra ID object and agent blueprint to enable precise tracking and user-consented permissions.
- A new built-in cost dashboard provides granular spend tracking by model, project, or agent, along with budget-capping rules that can alert teams or block usage when dollar or token thresholds are reached.
- The enhanced safety guardrails and Agent Control Service API support custom rules and LLM judges (such as a hardship classifier) across various intervention points (input, output, and tool calls) to trigger human-in-the-loop workflows and prevent PII leakage.
- A centralized compliance dashboard aggregates Azure policy adherence, Microsoft Defender insights, and Microsoft Purview data to proactively highlight non-compliant assets across the AI estate.
- Agent 365 acts as a broad enterprise control plane integrating Foundry, Fabric, Copilot Studio, and multi-cloud agents, automatically propagating tenant-level policy packs down to Foundry via Azure policy integration.
