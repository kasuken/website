## Short Summary

At Microsoft Ignite 2026, Rahul Bahuja (Field CTO at CData) presented session THRSP1119 on extending Copilot Studio agents beyond the Microsoft ecosystem to securely read and act on heterogeneous enterprise data using the CData Connect AI Gateway and MCP platform. The session demonstrated how centralized governance, an enterprise context engine, and Model Context Protocol (MCP) tooling enable governed read/write actions across external systems like Salesforce, Zendesk, and Snowflake. It also highlighted significant architectural benefits, including major token and cost optimizations and end-to-end auditability.

## Key Takeaways

- CData Connect AI Gateway provides certified Model Context Protocol (MCP) connectors in Copilot Studio, granting agents access to over 350 enterprise data sources across CRM, ERP, finance, HR, data lakes, and warehouses.
- The CData platform features a centralized governance plane and context engine that govern access from the prompt level down to individual records and CRUD-level permissions.
- CData Labs studies showed a 25 percentage point increase in query accuracy compared to other MCP providers, achieved through schema-aware MCP architecture and a cross-source data processing engine.
- Deterministic pre-joined views ('derived views') across platforms like Salesforce, Zendesk, and Snowflake enabled accurate results using lower-cost open-weight models (like Mistral Small), delivering up to a 178x cost spread advantage.
- When using probabilistic approaches with contextual MCP routing, CData achieved up to 93% token optimization efficiency compared to other MCP servers.
- The LLM gateway provides budgeting, rate limits, prompt attack guardrails, monthly spend caps per project/user group, and SIEM integration for end-to-end prompt-to-record auditing.
- Customer case study Annaqua successfully rolled out a governed AI agent on Claude and Copilot Studio across five disparate enterprise systems, moving from proof-of-concept to production in just 6 to 8 weeks.
