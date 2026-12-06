## Short Summary

In this demo-first Microsoft Ignite 2026 session, Microsoft and Informatica demonstrated how to transform enterprise AI agents into domain experts by equipping them with trusted business context. Presenters showcased an end-to-end Copilot scenario where Model Context Protocol (MCP) servers bridge Azure AI Foundry, Copilot Studio, and Microsoft Fabric with Informatica's governance, lineage, and master data management tools. The session highlighted how exposing Informatica services via MCPs allows agents to securely query high-quality, governed data across hybrid multi-cloud environments without exposing raw database credentials.

## Key Takeaways

- Informatica exposes approximately 20 specialized Model Context Protocol (MCP) servers—covering data governance, data quality, lineage, and master data management—that integrate natively with Azure AI Foundry, Microsoft 365 Copilot, and Copilot Studio.
- By leveraging Informatica's semantic and catalog layers, AI agents interpret enterprise-specific business context correctly (such as defining fiscal quarters like Microsoft's Q2 versus standard calendar months) before performing actions.
- The architecture utilizes Informatica Master Data Management (MDM) to supply single golden records for entities like customers and vendors, ensuring agents query deduplicated, high-quality data.
- Informatica's secure agent wraps over 380 enterprise data connectors behind a single credential and kill-switch layer, protecting underlying database credentials from being exposed directly to AI agents.
- The session demonstrated seamless cross-platform workflows, moving data from Snowflake into Microsoft Fabric and generating Power BI reports backed by Informatica's deep Fabric integration and design partnership.
- AI agents can programmatically inspect data quality scorecards, request data previews (e.g., top 20 records to optimize token consumption), and trace complete data lineage to ensure results are trustworthy.
