## Short Summary

This Microsoft Ignite 2026 session presents an enterprise data and AI architecture spanning Azure, Snowflake, and Azure Databricks using a single open Apache Iceberg format on Azure Data Lake Storage. The speaker demonstrates how to achieve multi-engine interoperability without data duplication by combining Microsoft Entra ID security, Microsoft Foundry and API Management as an AI control plane, and Model Context Protocol (MCP) servers with Snowflake Cortex and Azure Databricks Genie agents. Through live demonstrations, the session highlights how independent platforms can bring their own compute to a shared data foundation while governance and agent orchestration remain centrally managed.

## Key Takeaways

- Store data once in open Apache Iceberg format on Azure Data Lake Storage (ADLS) using the DFS endpoint to avoid query federation fallbacks and double compute across engines.
- Enforce a strict one-writer pattern where Snowflake writes via Horizon catalog and Databricks writes via Unity catalog, with storage rules ensuring each engine only writes to its designated container.
- Leverage catalog federation so Azure Databricks can read Snowflake tables directly via metadata transfer and file access without duplicating data pipelines.
- Use Microsoft Entra ID as the unified identity provider for human sign-on and workload authentication, mapping Entra groups to Snowflake roles and Unity catalog groups.
- Deploy per-product AI agents behind Model Context Protocol (MCP) servers, utilizing Snowflake Cortex agents (GA) and Azure Databricks Genie agents (Preview) for domain-specific queries.
- Govern multi-platform agents centrally using Microsoft Foundry as the control plane and API Management as the AI gateway to enforce quotas, IP filtering, and OAuth identity pass-through.
- Account for security boundary limitations where catalog federation transfers metadata but not row-level masking policies, requiring security policies to be enforced natively on each engine.
