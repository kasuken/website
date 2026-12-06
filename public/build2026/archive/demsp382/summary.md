## Short Summary

Partha Srinivasan and Rajya Laxmi Yellajosyula (Oracle AI Database@Azure team) show how the Oracle MCP server, the Microsoft Fabric MCP server and GitHub Copilot can orchestrate end-to-end data and ML workflows through natural language. Demo 1 provisions and populates an Oracle autonomous database in Azure and moves the data to Fabric. Demo 2 builds a medallion pipeline, ML forecast, semantic model, Power BI dashboard and data agent in Fabric, all from prompts in VS Code. The message is that developers can focus on outcomes instead of integration and setup.

## Key Takeaways

- **Oracle Database@Azure**: Oracle AI Database runs in Azure data centers as a native service via the Azure marketplace, with autonomous AI database as the demo option and offerings including Base DB, Exadata and Exascale.
- **MCP Servers Available Now**: Oracle MCP servers are available through the OCI portal and the Microsoft AI Catalog (with a blog published that day), and the Fabric MCP server is a VS Code extension. GitHub Copilot ties them together, and the Oracle MCP uses SQLcl to translate natural language into SQL.
- **Demo 1, Fraud Detection Setup**: Copilot connected to both MCP servers, created two tables with synthetic data of 2,100 rows each in the Oracle database, validated row counts and samples, ran the optimizer for statistics and checked indices and constraints. Doing this by hand normally takes days.
- **Moving Data to Fabric**: The demo uploaded the data as CSV to a Fabric lakehouse and used the Fabric MCP server to verify it landed, noting Oracle GoldenGate as the enterprise replication option and Fabric mirroring as an alternative for near-real-time Oracle data.
- **Demo 2, Data Estate and Pipelines**: Prompts listed accessible workspaces, described the data estate (including an entity relationship model with keys), and generated five to-dos: PySpark notebooks to move bronze to gold, a validation notebook, deployment to Fabric, and a data pipeline stitching the notebooks. The gold table appeared as a fifth table in the lakehouse.
- **ML and Business Layer**: One prompt created a Prophet-based ML experiment with one run per channel and a forecast viewership Delta table. Further prompts created a semantic model, a Power BI dashboard and a data agent, which can be published, converted to an MCP server or secured with role-based access control.
- **Unified IQ Message**: Combined with Fabric IQ, Foundry IQ and Work IQ, Oracle transactional data becomes more actionable alongside emails, chats and calendars.
- **Resources**: More demos at the booth, and a detailed on-demand session in the Build catalog.
