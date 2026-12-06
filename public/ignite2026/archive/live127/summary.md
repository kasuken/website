## Short Summary

In session LIVE127 at Microsoft Ignite 2026, Charles Feddersen announced the general availability of Azure HorizonDB, Microsoft's flagship enterprise-scale PostgreSQL offering, along with its public preview in Microsoft Fabric. The session detailed HorizonDB's cloud-native, shared-storage architecture designed for enterprise security, scalability, and AI workloads. A live HammerDB benchmark demonstration showcased HorizonDB delivering over 8x the performance of self-managed PostgreSQL on identical infrastructure without requiring any application code rewrites.

## Key Takeaways

- Azure HorizonDB achieved general availability as Microsoft's flagship Postgres offering in Azure, alongside a public preview in Microsoft Fabric.
- Built on a cloud-native shared-storage architecture featuring zone-resilient storage, page servers, and two tiers of local compute caching that automatically manage data movement across tiers.
- Leverages workload-optimized hardware, deploying distinct compute SKUs for compute nodes versus storage layers optimized for high IOPS and large data volumes.
- Achieves sub-millisecond multi-zone commit latency by reducing traditional multi-step PostgreSQL high-availability commits down to a single step.
- A 9-terabyte HammerDB benchmark test on identical PostgreSQL 17.11 infrastructure demonstrated HorizonDB reaching over 900,000 transactions per minute (delivering over 8x the performance of self-managed PostgreSQL).
- Provides pure PostgreSQL compatibility, allowing existing applications to drop onto HorizonDB and work immediately with zero code rewrites.
- Highlighted key enterprise and AI customers including London Stock Exchange (LSE) running the platform at scale and Pediatric Assert Associates building AI scenarios.
