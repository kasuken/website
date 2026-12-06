## Short Summary

Microsoft Ignite 2026 session BRK239 explores the evolution and management of Employee Self-Service (ESS) intelligent agents from initial deployment to enterprise scale. The session details how ESS acts as a single front door for HR, IT, and facilities, and introduces new agent lifecycle management tooling, Model Context Protocol (MCP) integrations, and shared plugin registries to govern, evaluate, and scale mission-critical enterprise agents.

## Key Takeaways

- The Employee Self-Service (ESS) agent has transitioned from a custom Copilot agent into the Copilot chat stack and shared plugin registry, serving as a single front door across HR, IT, and facilities while meeting users directly within Copilot and Office.
- A Fortune 100 US financial services company successfully rolled out ESS to over 180,000 employees, achieving over 90% answer accuracy and 95% data grounding while respecting backend permissions.
- The newly introduced Agent Lifecycle Management tools address major customer deployment hiccups—such as conflicting policies, stale knowledge base articles, and broken third-party system connections—by providing automated testing, testbeds ("golden sets"), and diagnostic tracing.
- Enterprise agent deployments have been accelerated significantly using Microsoft's lifecycle tooling, enabling a Fortune 500 customer to go from basic pilot to production in four weeks, with targets to reduce onboarding times below two weeks by early next year.
- Extensibility is being modernized through support for Model Context Protocol (MCP) servers and MCP apps (such as custom interactive UI widgets rendered directly inside chat), simplifying integrations with enterprise platforms like ServiceNow and Workday.
- Admins can govern and configure agent routing via admin-led implicit/explicit invocation in Copilot, ensuring that responses adhere strictly to authoritative corporate policies and governance (A365 policies).
- Proactive content and knowledge management capabilities within the lifecycle tooling scan knowledge bases to flag conflicting policies, outdated attachments, or problematic conversational loops (such as LLMs persistently defaulting to human support numbers).
