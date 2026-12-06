## Short Summary

This Microsoft Ignite 2026 session (BRK364) details how Azure Databricks deeply integrates across the Microsoft data and AI ecosystem, including OneLake, Fabric, Microsoft Foundry, Copilot Studio, and Microsoft 365. The speakers demonstrated how Azure Databricks serves as a core native first-party Microsoft service providing open governance through Unity Catalog, zero-copy bidirectional read/write capabilities with OneLake, and robust agentic capabilities via Genie and Unity AI Gateway.

## Key Takeaways

- Azure Databricks is fully integrated as a native first-party Microsoft product with direct billing through Microsoft Azure, single support tickets created directly from the Azure Databricks UI, and automatic Entra ID identity management.
- The Private Network Gateway (currently in Azure public preview) allows serverless Azure Databricks workloads to egress traffic securely through scalable IPs without managing hundreds of individual private links.
- Bi-directional mirroring and catalog federation between Azure Databricks and Microsoft OneLake enable zero-copy data sharing and querying across platforms while maintaining real-time updates and unified governance via Unity Catalog.
- Unity AI Gateway (generally available) routes all enterprise AI traffic—including GitHub Copilot, Claude Code, and open-weight models—allowing real-time OTEL tracing, attribute-based access control for PII, smart cost routing, and budget enforcement.
- Automatic registry synchronization connects Azure Databricks AI services, MCP tools, and Genie agents directly into Microsoft Agent 365 with full observability and governance kill-switches.
- Genie Ontology connects Microsoft Copilot, Copilot Chat, Excel, Teams, and Power Platform directly to Azure Databricks semantic and metrics layers, dramatically improving response speed and query accuracy (from 40% to 90%).
- External location support in Azure Databricks enables direct reading and writing to Microsoft OneLake using Azure Databricks managed identities, ensuring secure and seamless interoperability.
