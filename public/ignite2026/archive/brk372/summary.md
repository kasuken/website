## Short Summary

In session BRK372 at Microsoft Ignite 2026, Anna Hoffman and Uniwise CTO Lumir demonstrated how SQL Database in Microsoft Fabric unites operational transactions, analytics, and AI agent development. The session highlighted Fabric Apps powered by Raven, automatic near-real-time mirroring to OneLake, and natural-language-driven planning agents. Key announcements included the general availability of Database Hub, point-in-time restore for deleted databases, workspace-level private links, and configurable smaller max vCore limits for serverless scaling.

## Key Takeaways

- SQL Database in Fabric runs on the Microsoft SQL engine as a serverless SaaS offering (scaling between 0 and 32 vCores by default), with newly GA-supported smaller max vCore limits to control costs for predictable workloads like metadata-driven pipelines.
- Fabric databases feature built-in near-real-time mirroring to OneLake in Delta Parquet format by default, allowing users to create shortcuts and run analytics without data movement.
- Fabric Apps (generally available at Ignite) enable rapid app development via prompts and AI tools like GitHub Copilot and Raven, automatically provisioning an underlying SQL database or PostgreSQL.
- Developers can expose data agents using Model Context Protocol (MCP) servers, Microsoft Fabric plugins, and Fabric IQ ontologies to power natural language forecasting and planning workflows.
- Native Git integration with GitHub and Azure DevOps (ADO) allows two-way synchronization of database code and schema changes using SQL projects, DAC packs, SSMS, and VS Code extensions.
- Recent security and enterprise readiness enhancements include general availability for database auditing and point-in-time restore for deleted databases, plus public preview for workspace-level private links.
- Uniwise successfully consolidated 10 disparate Azure services into a single Fabric capacity for their 'Targety' financial planning platform, using SQL Database in Fabric for transactions and stored procedure business logic while mirroring selected tables to OneLake for semantic reporting models.
