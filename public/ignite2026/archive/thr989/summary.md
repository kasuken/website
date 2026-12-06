## Short Summary

In session THR989 at Microsoft Ignite 2026, Gaston Cruz (Slalom) discusses the practical realities of Microsoft Fabric Mirroring and addresses the question of whether it truly means "no more ETL." The session demonstrates that while mirroring automates extraction and loading (EL), a transformation and business logic layer (T) is still required via semantic models and lakehouses. Key topics include capacity units (zero cost for mirroring), storage grants (1 TB free per capacity), lanes of mirroring (database, metadata, and open mirroring), and common pitfalls encountered during migration.

## Key Takeaways

- Fabric mirroring consumes 0 capacity units and provides 1 TB of free mirroring storage data per capacity (e.g., up to 64 TB on a Fabric 64 capacity).
- Three main lanes of mirroring are available: database mirroring (Azure SQL, Cosmos DB, Snowflake), metadata mirroring (Azure Databricks Unity Catalog, Snowflake metadata / Iceberg), and open mirroring.
- Feature statuses differ (e.g., Azure SQL, Cosmos DB, Snowflake, and Databricks Unity Catalog are Generally Available, while MySQL and Dremio are in public preview), so production environments should only use GA features.
- Mirroring handles full and incremental data replication, but a distinct transformation layer (the "T" in ETL) must still be built using Spark notebooks, SQL endpoints, or lakehouses to implement business logic.
- Day-one mistakes/lessons learned included understanding full overwrite behaviors vs. incremental appends, the necessity of setting up proper reporting refresh configurations for Direct Lake connections, and managing the default one-day data retention setting.
- Migration sequencing best practices recommend running a parallel track between legacy pipelines and mirroring, verifying row counts, switching the gold layer to the mirrored semantic model, and finally disabling pipelines while keeping a rollback window.
- Source system performance impact and latency vary by source (e.g., Azure SQL achieves millisecond latency), and administrators can deploy Fabric monitoring frameworks to track latency across sources like Snowflake, Cosmos DB, and Azure SQL.
