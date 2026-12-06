## Short Summary

Prashant G Bhoyar walks through Microsoft Fabric's end-to-end data science and AI capabilities in a 25-minute demo session. He explains why traditional machine learning remains essential alongside generative AI, then demonstrates running MLflow-tracked regression experiments in Fabric Notebooks and registering/deploying the best model. In the second half, he showcases Fabric Data Agents for natural-language SQL querying over warehouse data and publishing them to Microsoft 365 Copilot, Copilot Studio, Microsoft Foundry, and MCP endpoints.

## Key Takeaways

- Traditional ML remains critical for consistent, reproducible, low-latency, edge-capable predictions and feature attribution without the heavy compute requirements of LLMs.
- Microsoft Fabric unifies data engineering, real-time intelligence, OneLake, Lakehouse, and data science workloads across PySpark Python, Spark Scala, Spark SQL, and Spark R notebooks.
- In the healthcare demo (predicting diabetes progression), Bhoyar ingests public Azure Blob Storage data into a Spark DataFrame, converts it to Pandas for scikit-learn, splits 70% training / 30% validation, and logs linear regression and decision tree regressor runs via MLflow.
- Fabric tracks experiment runs (`experiment_diabetes`, `diabetes_classification`, `diabetes_regression`), visualizes run comparisons, and lets users save a winning run as a versioned model (`build26_model01`) with a consumable endpoint.
- Fabric Data Agents let users query OneLake/warehouse tables (and preview Operational Agents or Azure AI Search / Foundry IQ sources) using natural language, automatically translating prompts into SQL queries guided by markdown agent instructions and showing step-by-step SQL execution details.
- Published Fabric Data Agents can be consumed directly in Microsoft 365 Copilot (`@mention`), added as child agents in Copilot Studio, connected as knowledge sources in Microsoft Foundry, or invoked via a custom MCP server endpoint.
