## Short Summary

Microsoft Ignite 2026 session BRK302 introduces Work IQ, a foundational platform service that bridges the context gap by combining personal and organizational data from M365, business apps, and communications into AI agents. Presenters demonstrated how developers integrate Work IQ via REST, Model Context Protocol (MCP), and Agent-to-Agent (A2A) interfaces across Copilot Studio, GitHub Copilot, VS Code, and third-party platforms. The session highlighted upcoming features including the retrieve tool, event-driven Listen triggers, long-running agent tasks, document generation, and enterprise governance through Agent 365.

## Key Takeaways

- Work IQ exposes a stable, minimalist API surface of 13 core tools (including fetch, update entity, create entity, ask a question, and do action) organized under namespaces like `/me` and `/business_apps`.
- The `retrieve` tool supplies cited passages and evidence directly to models while respecting user permissions, achieving faster task completion and lower token costs.
- The `Listen` tool (entering public preview on December 4th) wakes up agents proactively when contextual signals or meeting action items occur, eliminating inefficient polling loops.
- Agent 365 provides enterprise governance by assigning individual identities to agents, enforcing tenant- and agent-level security boundaries, monitoring monthly spending limits, and forecasting agent ROI.
- Work IQ integrates with over 300 connectors (such as Jira, CRM, HR, and ticketing) and extends beyond Microsoft surfaces into ChatGPT, with upcoming support for Anthropic and Gemini Business.
- Agents powered by Work IQ can autonomously execute long-running tasks and create or edit Word, Excel, and PowerPoint documents via natural language interfaces.
- Partners like Adobe (CX Co-worker), Atlassian (Rover Studio), SLB, and N8N showcased how Work IQ combines organizational context with specialized domain data and workflows.
