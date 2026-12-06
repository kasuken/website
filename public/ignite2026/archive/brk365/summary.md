## Short Summary

This Microsoft Ignite 2026 session demonstrates how to build and operate self-optimizing multi-agent AI applications using Azure Cosmos DB and Microsoft Fabric. Presenters showcased the Cosmos Voyager travel planner and highlighted real-world production patterns from Kinectify's anti-money laundering KYC platform. New private preview announcements included Cosmos DB mirroring support for the Mongo API and TTL data retention policies.

## Key Takeaways

- Azure Cosmos DB serves as a unified datastore holding app data, vector embeddings via native disk ANN search, LangGraph execution checkpointing state, and long-term user memories.
- Dynamic optimization policies stored in Cosmos DB containers allow multi-agent apps to route prompts to different model tiers based on complexity without code redeployments.
- Microsoft Fabric mirroring replicates Cosmos DB containers into OneLake in open Delta Parquet format with zero ETL pipelines and free replication compute.
- Fabric Spark notebooks process mirrored telemetry data using an LLM analyst to detect inefficiencies and write optimization suggestions back to Cosmos DB via the Spark Connector.
- Kinectify runs a 15+ agent KYC platform on Semantic Kernel, emphasizing complete logging without sampling across Cosmos DB, Blob Storage, and Application Insights.
- Kinectify uses scheduled Fabric Copilot tasks to generate hourly optimization recommendations for data scientists while maintaining a human-in-the-loop review process.
- Microsoft announced private preview availability for Cosmos DB for Mongo API mirroring and mirroring TTL (Time-to-Live) data retention policies in Fabric.
