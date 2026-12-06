## Short Summary

In session THR924 at Microsoft Ignite 2026, presenters Anna and Bob showcased upcoming SQL innovations through live demonstrations, covering new cloud capabilities, AI integration, and developer tooling. Key highlights included cross-database querying in Azure SQL Database Hyperscale, ultra-fast vector search using DiskANN indexes, free local Azure SQL containers, and Database Hub in Microsoft Fabric for centralized monitoring and AI-driven troubleshooting. The session also introduced the new public SQL roadmap and developer tools like SSMS GitHub Copilot integration and the VS Code query performance dashboard.

## Key Takeaways

- Public SQL Roadmap: Microsoft introduced a public roadmap at aka.ms/SQLRoadmap detailing upcoming quarters and recent releases for Azure SQL Data.
- Cross-Database Querying in Hyperscale: Azure SQL Database Hyperscale now supports cross-database querying in preview, enabling queries to join across multiple databases in a pool.
- High-Performance Vector Search: Hyperscale achieved billion-vector searches in milliseconds (e.g., 6 ms) using DiskANN indexes and cosine distance.
- Database Hub & AI Agents in Fabric: Microsoft Fabric introduced Database Hub (free, no Fabric capacity required) to monitor Azure SQL, SQL Server via Azure Arc, and Horizon DB, paired with AI database agents that diagnose issues like blocking and high CPU using Query Store.
- Azure SQL Local Container: A free, versionless Azure SQL engine container runs locally on Windows and macOS without meters/accounts, featuring regex dynamic data masking, approximate vector search, and local-to-cloud deployment.
- SSMS GitHub Copilot & Local AI: SSMS integrates GitHub Copilot via SQL MCP servers to analyze default system health sessions and deadlocks (generating graphical XDL views), supporting offline bring-your-own-model workflows (e.g., Llama).
- VS Code MSSQL Extension & SQL SIM Tools: The VS Code MSSQL extension features a query performance dashboard using Query Store for query plan comparisons, alongside SQL SIM Tools (aka.ms/SQLSIMTools) for concurrent workload simulation and A/B analysis.
