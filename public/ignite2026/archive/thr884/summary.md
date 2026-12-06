## Short Summary

Microsoft Ignite 2026 session THR884 presented the architecture decision framework between two fully managed PostgreSQL services on Azure: Azure Database for PostgreSQL Flexible Server and the newly announced generally available Azure Horizon DB. The session compared their foundational capabilities, storage architectures, scaling limits, AI integration, and pricing models to help architects choose the right service based on workload signals. Key demonstrations highlighted Azure Horizon DB's disaggregated compute and storage architecture, sub-second transaction commit latencies, multi-modal engines, and built-in AI pipelines.

## Key Takeaways

- Azure Horizon DB achieved general availability this week (announced at Microsoft Ignite 2026) as a premium tier-one mission-critical database service built on a disaggregated compute and storage architecture.
- Azure Database for PostgreSQL Flexible Server remains the most compatible open-source Postgres service with day-zero community version support (currently supporting Postgres 17 and 18) and lower single-node entry pricing.
- Azure Horizon DB supports horizontal scale-out for storage up to 128 terabytes (and expandable further) with transaction write commit latencies under one millisecond and failovers under 5 seconds.
- Azure Horizon DB offers built-in AI capabilities including automated model provisioning via Microsoft Foundry check-boxes, native vector index caching enhancements (KNN), and durable in-database AI pipelines for RAG pattern data preparation.
- Azure Horizon DB features a multi-modal engine supporting relational data, full-text search, graph search, and document models within a single database service.
- Azure Horizon DB enables up to 8x write throughput gains by storing a single redundant copy of data while supporting multiple read replicas that share the same underlying storage.
- Azure Horizon DB is recommended for large Oracle to Exodus/Oracle migrations scaling up to 3,000 cores per cluster (192 cores per node) and up to 15 read replicas, as well as unpredictable bursty workloads where users do not want to pre-provision IOPS.
