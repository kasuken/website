## Short Summary

In this Microsoft Ignite 2026 session, Prashant demonstrates how to build an enterprise customer-retention agent that turns Fabric data into proactive action by combining traditional machine learning with generative AI. The architecture leverages Fabric Machine Learning for churn prediction, AI Functions for feedback enrichment, and Microsoft IQ layers—specifically Fabric IQ and Foundry IQ—for governed semantic context. Finally, it orchestrates the workflow using Microsoft Foundry agents with modular Agent Skills and Azure Logic Apps for human-in-the-loop escalations.

## Key Takeaways

- The Microsoft IQ ecosystem comprises four core layers: Work IQ (M365 context), Fabric IQ (Fabric workloads and ontologies), Foundry IQ (agentic enterprise retrieval from Azure SQL and Blob storage), and WebIQ (real-time web information).
- Traditional machine learning models are preserved alongside generative AI for their superior explainability, low latency, stability, and cost-efficiency in small data regimes and edge devices.
- Fabric data agents can be published as Model Context Protocol (MCP) endpoints, utilizing ontologies as a governed contract to bridge business terms (such as churn risk and revenue at risk) with agents.
- Fabric AI Functions enable scalable enrichment of customer feedback to automatically extract sentiment, core themes, competitors, and mentioned products.
- Developers should decompose large business logic into modular, reusable Agent Skills rather than writing monolithic instructions, reducing LLM token overhead and agent latency.
- Microsoft Foundry provides a model catalog with over 11,000 models and managed runtimes supporting prompt and hosted agents, with flexibility to swap in Copilot Studio.
- Workflows integrate with Azure Logic Apps to send automated Outlook emails and Teams notifications, facilitating human-in-the-loop review and approval of dealer mitigation actions.
