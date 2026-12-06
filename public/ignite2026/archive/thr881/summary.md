## Short Summary

Microsoft Fabric HorizonDB is a new fully managed, serverless PostgreSQL workload natively integrated into Microsoft Fabric that unifies transactional and analytical workloads through a single PostgreSQL endpoint. Presented at Microsoft Ignite 2026 by Silvano, the session demonstrated how HorizonDB combines operational storage with Fabric's analytical artifacts (like data warehouses and lakehouses), provides serverless compute with auto-pause after 5 minutes of inactivity, supports up to 72 pre-installed extensions (including Azure AI for Microsoft Foundry model integration), and enables massive performance boosts (cutting heavy analytical query execution from 40 seconds down to 3.8 seconds using OneLake mirroring and federation).

## Key Takeaways

- Microsoft Fabric HorizonDB is a brand new Fabric-native, fully managed serverless PostgreSQL engine that spins up in approximately 5 seconds and supports database sizes up to 4 terabytes in public preview.
- It features a serverless compute layer that automatically pauses after 5 minutes of query inactivity so users only pay for storage during idle periods, significantly reducing compute costs compared to always-running Azure HorizonDB instances.
- Provides automatic and transparent data mirroring of operational Postgres data into OneLake in a synchronous manner, inheriting Delta Parquet compression and column store capabilities.
- Features a dedicated PostgreSQL extension called `PG Fabric FDW` that creates a federation with OneLake analytical endpoints (such as SQL data warehouse and lakehouse), allowing queries across both stores using standard PostgreSQL syntax and connections.
- Comes pre-configured and pre-installed with up to 72 PostgreSQL extensions, prominently including the `Azure AI` extension to connect natively to Microsoft Foundry LLM models via SQL commands and functions for RAG and semantic search.
- Demonstrated a massive performance improvement on a 100-million-row orders table query by shifting heavy aggregation down to the Fabric DW analytical engine via mirrored schemas, reducing query time from 40 seconds to 3.8 seconds.
- Allows custom applications to specify the PostgreSQL dialect as an alternative to the MS SQL dialect when creating Fabric apps backed by Fabric HorizonDB.
