## Short Summary

Presented by Leslie Welch and Kevin Pereira from SHI at Microsoft Ignite 2026, this session demonstrates how data engineers and Power BI practitioners can leverage GitHub Copilot in Visual Studio Code to accelerate Microsoft Fabric development workflows. Speakers covered essential licensing and AI credit budgets, established key guardrails and safety nets using Git version control and custom instructions, and showcased live demos involving medallion architecture data pipelines, T-SQL queries, PySpark notebooks, and Power BI semantic model enhancements.

## Key Takeaways

- Licensing and AI Credit Budgets: Standard autocomplete is included with individual GitHub Copilot seats, but agent/autopilot mode actions consume AI credits, requiring administrators to set user or group budgets to avoid unexpected billing spikes.
- Git Version Control & Safety Nets: Robust source control workflows—featuring protected main branches, local feature branches, and mandatory human pull request reviews—provide an essential safety net before syncing changes back into Fabric workspaces.
- Custom Instructions Configuration: Using `copilot-instructions.md` files allows teams to define architecture specifics (such as medallion bronze/silver/gold layers) and language-specific standards so the agent automatically adheres to team patterns.
- Model Context Protocol (MCP) Servers: Integrating MCP servers like Microsoft Learn Docs, GitHub, and Fabric/Power BI supply agents with live, up-to-date documentation and workspace context.
- Data Engineering Automation: Demonstrations proved Copilot's effectiveness in generating T-SQL quarantine analysis queries, automated stored procedures, and PySpark data quality validation notebooks within Fabric Lakehouses and Warehouses.
- Power BI Semantic Model & Layout Management: Copilot can automate populating table and field descriptions (or leverage the newly previewed Fabric IQ ontology integration) and generate clean star-schema layout views.
- Core Best Practices & Anti-Patterns: Developers should maintain small, targeted prompts, reference local files using `@` shortcuts, avoid prompting against production environments, and never expose sensitive secrets.
