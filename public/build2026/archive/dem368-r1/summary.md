## Short Summary

In this repeat demo session, Prashant G Bhoyar demonstrates Microsoft Fabric's unified SaaS workflow for traditional machine learning and generative AI data Q&A. He explains why traditional ML remains vital for low latency, consistency, and compute efficiency, walks through training and comparing regression models with MLflow inside Fabric Notebooks, and shows how to build and expose a Fabric Data Agent across Microsoft 365 Copilot, Copilot Studio, Microsoft Foundry, and MCP.

## Key Takeaways

- Traditional ML models remain preferable over generative AI when workloads require consistent deterministic results, low latency, lower cost, and compute efficiency across classification, regression, clustering, and forecasting.
- Fabric unifies data engineering (Data Factory, OneLake, Lakehouse), Data Wrangler preparation, and Notebooks (supporting PySpark, Spark Scala, Spark SQL, Spark R, VS Code integration, and built-in Copilot assistance) in one SaaS platform without provisioning separate Azure ML infrastructure.
- Using a Microsoft public diabetes dataset from Azure Blob Storage, Bhoyar converts a Spark DataFrame to Pandas, splits it 70% train / 30% validation, and trains linear regression and decision tree regressor models tracked under `experiment-diabetes`.
- Comparing MLflow run metrics (including training score and mean squared error) showed the decision tree regressor outperforming linear regression, which he saved as a versioned model (`build2602`) with an endpoint for downstream consumption.
- Fabric Data Agents (currently read-only) let users query OneLake warehouse tables—such as a 4-table sales schema—or Azure AI Search sources in natural language, converting prompts into SQL queries guided by natural-language instructions.
- Once published, a Fabric Data Agent can be exposed as an MCP server endpoint, mentioned directly in Microsoft 365 Copilot, connected as an external agent in Copilot Studio, or added as knowledge (Fabric IQ) or a tool in Microsoft Foundry.
