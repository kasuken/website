## Short Summary

Microsoft Ignite 2026 session BRK369, presented by Bob Ward and Anna Hoffman, explores how Azure SQL Hyperscale provides a mission-critical, cloud-native database foundation for AI workloads and intelligent agents. The session showcased major new features—including Hyperscale serverless auto-pause, cross-database querying, automatic index compaction, and sub-second vector search over billions of rows—alongside a real-world case study from CDW.

## Key Takeaways

- Separation of Compute and Storage Architecture: Azure SQL Hyperscale decouples compute from storage, utilizing dedicated log and page servers to remove primary compute bottlenecks like traditional checkpoints and lazy writes while supporting instant scaling.
- Serverless Auto-Pause and Elastic Pools: Hyperscale Serverless now includes auto-pause capabilities (stopping compute charges during idle periods) and newly announced support for cross-database querying and elastic pools across multiple databases.
- Billions-Row Vector Search & Named Replicas: Hyperscale enables high-performance vector search running in milliseconds even at a scale of a billion rows, leveraging up to 30 named read-scale replicas to offload reporting and vector workloads without impacting primary compute.
- Automatic Index Compaction: A new database-level setting called automatic index compaction maintains index fill-factor density in the background without blocking application writes, preventing sparse index degradation and stabilizing query performance.
- Advanced T-SQL and Streaming Features: The engine incorporates native JSON support (up to 4GB per row), Regex in T-SQL, hybrid search combining vector search with BM25 full-text search via reciprocal rank fusion, and change event streaming directly to Azure Event Hubs with zero engine IO overhead.
- CDW Enterprise Architecture Success Story: Fortune 500 company CDW used GitHub Copilot and Azure SQL Hyperscale to build, deploy, and migrate an enterprise architecture and AI governance tool in just six weeks, supporting up to 10,000 employees with vector embeddings, JSON, and graph data structures.
