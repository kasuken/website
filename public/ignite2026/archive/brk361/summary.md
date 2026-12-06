## Short Summary

At Microsoft Ignite 2026, engineering and product leaders announced the general availability (GA) of Azure HorizonDB, a reimagined cloud-native PostgreSQL service built for massive scale, high performance, and AI agents. The session showcased its disaggregated compute and storage architecture, demonstrating 8x faster performance than self-hosted PostgreSQL and sub-millisecond commit latency across availability zones. Additionally, the London Stock Exchange Group (LSEG) shared how HorizonDB serves as a high-performance cornerstone for their petabyte-scale data distribution and API strategy.

## Key Takeaways

- Azure HorizonDB reached general availability, supporting massive scale configurations up to 3,072 vCores, 128 TB of storage, and clusters with up to 15 reader nodes across stateless compute pools.
- Decoupling compute from storage using a zone-resilient WAL service and a fleet of page servers with NVMe caches enables HorizonDB to deliver 8x faster performance than self-hosted PostgreSQL on TPC-C benchmarks (900K TPM vs 120K TPM on identical 64-core Intel Gen 6 hardware).
- A custom, Rust-based zone-resilient WAL storage service utilizes append-only writes over IO-uring with zero memory allocations to achieve sub-millisecond commit latency across availability zones in a single round trip.
- Write amplification is significantly reduced by moving full-page writes into the storage tier and utilizing delta write-ahead log updates, complemented by a multi-tier caching hierarchy across compute and page servers.
- Built-in AI model management integrates directly with Microsoft Foundry (providing default chat, embedding, and redacting models) and exposes SQL AI functions within standard PostgreSQL queries.
- Enterprise security is enforced by writing the storage stack entirely in Rust to eliminate memory safety vulnerabilities at compile time, and running page server WAL replay inside secure containers using Microsoft Hyperlight.
- London Stock Exchange Group (LSEG) validated HorizonDB during private preview, utilizing its elastic scaling and low latency to power high-frequency API distribution and enterprise data products over petabytes of data with billions of updates per hour.
