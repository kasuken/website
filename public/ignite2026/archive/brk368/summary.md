## Short Summary

This Microsoft Ignite 2026 session (BRK368) explores how organizations modernize mission-critical PostgreSQL workloads using Azure Database for PostgreSQL Flexible Server. It features real-world architectural insights from Wolters Kluwer's migration to Azure Postgres Elastic Clusters, alongside major product announcements including PostgreSQL 19 support, Cobalt 200 ARM-based SKUs, Ultra Disk storage, immutable backups, and Fabric Database Hub integrations.

## Key Takeaways

- Wolters Kluwer successfully migrated multi-terabyte tax accounting workloads from self-managed VMs to Azure Database for PostgreSQL Elastic Clusters using Citus sharding and pg_partman partitioning, lowering average statement times below 20 milliseconds and resolving single-node bottlenecks.
- Azure announced day-one general availability of PostgreSQL 19 on Flexible Server, supported by extensive upstream engineering contributions (roughly 16% of Postgres 19 commits) from Microsoft developers.
- New compute options were introduced, including Burstable V2 (AMD EPYC-based), Cobalt 200 (ARM-based RISC architecture delivering high price-performance for memory-bound workloads), and confidential compute support on AMD/Intel V6.
- New high-performance storage options include Ultra Disk supporting up to 400K IOPS and 10 GB/s throughput, alongside SSDv2 enhancements and storage auto-grow capabilities.
- Enterprise security and compliance features include immutable backups in public preview (isolated in separate subscriptions to prevent ransomware deletion and satisfy DORA compliance) and LTR V2 supporting physical snapshot-based incremental backups.
- Database Hub in Fabric reached general availability for unified fleet monitoring across PostgreSQL, Azure SQL, and Cosmos DB, complemented by preview Database Agents and CLI skills that integrate with Visual Studio and GitHub Copilot to automate fixes.
- Additional elastic cluster capabilities include preview Elastic Cluster CDC for logical replication of horizontal shards, Oracle support as a data source in DMS, and streamlined VNet-to-private-endpoint migrations.
