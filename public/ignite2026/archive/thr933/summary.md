## Short Summary

Presented at Microsoft Ignite 2026, session THR933 explores the deep integration between Microsoft and SAP through a modern agentic connectivity architecture. The session demonstrated how Microsoft Copilot and SAP Joule bridge their ecosystems using integration patterns ranging from UI autopilot and APIs to Model Context Protocol (MCP) and Agent-to-Agent (A2A) frameworks. It also highlighted the introduction of Microsoft Work IQ to deliver low-latency, token-efficient agent-ready context while preserving enterprise security and governance.

## Key Takeaways

- SAP is rebuilding its Copilot and Joule integration using Microsoft Work IQ, resulting in significantly lower latency and up to 80% fewer LLM tokens while keeping files secure in the Microsoft Cloud.
- Integration patterns have evolved from basic UI-based prompt forwarding and Graph APIs to standardized Model Context Protocol (MCP) toolsets and Agent-to-Agent (A2A) frameworks.
- A live demonstration showcased Microsoft Autopilot (tested under the Microsoft Frontier program as Scout) navigating api.sap.com and interacting with SAP Joule.
- Microsoft announced bi-directional governance capabilities within Agent 365 to govern SAP agents and custom enterprise agents.
- Although Microsoft Graph API usage has increased 10x over the past year as a free SKU, Work IQ provides external agents like Joule with a cleaner, more efficient agent-ready context without raw endpoint round trips.
- The underlying architecture deeply unifies Azure (with SAP-optimized VMs and networking for Fabric/Power BI), SAP Business Technology Platform (BTP) on Azure, and Microsoft security stacks like Entra ID and Sentinel.
- Enterprise best practices recommend validating AI use cases with Autopilot via UI interactions first, transitioning to API-based tools, and scaling up with standardized MCP or A2A architectures.
