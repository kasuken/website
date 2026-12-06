## Short Summary

Alexander Wachtel demonstrates how engineering teams can move AI agents from black-box POCs to governed production systems across Microsoft Fabric, Agent 365, Microsoft Purview, Microsoft Foundry, and Azure Monitor. Through a multi-persona workflow (developer, data engineer, and compliance officer), he showcases publishing Fabric Data Agents to Microsoft 365 Copilot, auditing AI interactions in Purview, running scheduled evaluations and red teaming in Foundry, enforcing custom guardrails/blocklists, and throttling token quotas via an AI Gateway.

## Key Takeaways

- Treating AI like software engineering requires observability, testing, and governance across the stack to eliminate "shadow AI" and black-box agent behavior.
- Fabric Data Agents built on OneLake ontologies can be published in one click to Microsoft 365 Copilot (alongside Work IQ mail), while Agent 365 (introduced at Ignite) provides an inventory of created and published agents (202 in the demo tenant) across Copilot Studio, Foundry, and Web IQ.
- Microsoft Purview's Activity Explorer and DSPM for AI track AI interactions and sensitive info types across the last 30 days—requiring log retention/export for longer KQL hunting—to catch unauthorized queries or jailbreak attempts.
- In Microsoft Foundry, teams can inspect end-to-end agent traces, generate evaluation datasets directly from existing production traces, and schedule continuous evaluations (coherence, groundedness, relevance, token spend, error rates) and automated red teaming (including PyRIT).
- When red teaming uncovered an undesirable response (e.g., offering sports betting odds despite refusing to place bets), Wachtel added a custom blocklist and regex rules (e.g., credit cards) to Foundry Guardrails, immediately blocking the prompt on retest.
- Azure Monitor / Log Analytics Workspaces enable KQL-based alerting and advanced hunting over custom agent events, while an API Management-backed AI Gateway enforces per-user daily/monthly token quotas to prevent denial-of-wallet/quota exhaustion attacks.
