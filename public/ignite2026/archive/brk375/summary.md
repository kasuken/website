## Short Summary

Microsoft Ignite 2026 session BRK375 explores how organizations can seamlessly migrate and modernize their existing MongoDB workloads using Azure DocumentDB, Microsoft's fully managed, enterprise-grade, and 40% cheaper drop-in replacement. The session highlights real-world migration stories from major enterprise customers like AB InBev and Abercrombie & Fitch, detailing significant cost reductions, improved performance, and zero application code changes. Furthermore, the session announces major new capabilities including near-instant cluster provisioning for AI agents, integrated full-text search, a new VS Code migration extension, granular RBAC, and distributed multi-node coordination.

## Key Takeaways

- Azure DocumentDB is a fully managed, native Azure first-party service providing complete MongoDB compatibility with SKU-for-SKU pricing that is 40% cheaper and overall TCO savings between 50% and 70%.
- The underlying database engine powering Azure DocumentDB is fully open-source and MIT-licensed, enabling teams to fork, run on-premises, or deploy anywhere without restrictions.
- AB InBev (the world's largest brewer with 140,000 employees) migrated hundreds of production clusters—ranging from 20TB to nearly 100TB—using parallelized long-running migrations with dual writes lasting up to four months, supported by deep visibility and telemetry.
- Abercrombie & Fitch migrated their Digital Product Hub (processing 900+ daily feeds) from Cosmos DB RU-based vCore to Azure DocumentDB, achieving a 75% reduction in annual QA/production costs, near-zero throttling errors, and a 20% performance boost with no application code changes.
- Microsoft announced a new VS Code migration extension that embeds migration workflows directly into the IDE, allowing developers to select source clusters, configure online migrations with change streams, and monitor progress.
- Session announcements included near-instant cluster provisioning (under 1 minute for sub-2-core clusters tailored for AI agents), integrated full-text search alongside DiskNN vector search, granular RBAC at database and collection levels, and a distributed coordinator architecture for multi-node clusters.
- A real-world 47TB on-premises MongoDB migration to Azure DocumentDB successfully completed end-to-end execution, handling retries and visibility, in under 48 hours using the updated migration tooling.
