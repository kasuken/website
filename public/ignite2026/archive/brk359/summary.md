## Short Summary

In session BRK359 at Microsoft Ignite 2026, Microsoft announced the public preview of Microsoft Fabric HorizonDB, a fully serverless, managed PostgreSQL database designed for Fabric apps. Presenter Silvano Coriani demonstrated how HorizonDB unites operational transactions, OneLake-scale analytics, and AI capabilities through a single PostgreSQL endpoint without complex ETL. The session showcased real-time data mirroring, cross-engine querying via foreign data wrappers (FDW), reverse ETL patterns, and SQL-based integration with Microsoft Foundry AI models.

## Key Takeaways

- Announced public preview of Microsoft Fabric HorizonDB, a fully serverless managed PostgreSQL database featuring auto-pause after 5 minutes of idle time and automatic compute resume in seconds.
- Integrated natively with Microsoft Entra identity and Microsoft Fabric roles, while supporting familiar tools like Visual Studio Code with the Postgres extension.
- Comes with pre-installed extensions including Azure AI (for Microsoft Foundry integration), Vectors and PGDiskNN (for scalable vector search), PG text search, and PG Fabric FDW.
- Enables near-real-time data mirroring from operational Postgres tables into OneLake in column-store Delta table format optimized for large-scale analytical scans.
- Supports hybrid trans-analytical queries using the Fabric FDW extension to query and join Fabric data warehouses and lakehouses directly from the Postgres endpoint without data duplication.
- Provides a reverse ETL pattern using Fabric integrated copy jobs to load curated gold-layer medallion architecture data back into Postgres for low-latency, high-throughput applications like executive dashboards.
- Features built-in AI capabilities via the Azure AI extension, allowing developers to generate grounded LLM prompts and embeddings (e.g., using GPT models in Microsoft Foundry) entirely through SQL functions.
