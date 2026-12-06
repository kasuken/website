## Short Summary

In session BRK366 from Microsoft Ignite 2026, Azure experts discuss how shifting application demands driven by AI, high transaction volumes, and low latency require a strategic, outcome-based approach to database selection. The session emphasizes adopting fit-for-purpose polyglot architectures instead of monolithic databases and showcases large-scale enterprise implementations by TCS, IBM, and Tech Mahindra. Finally, it highlights the external public release of the Azure database roadmap organized by quarter.

## Key Takeaways

- **Fit-for-Purpose Polyglot Architectures**: Modern cloud and AI applications increasingly utilize multiple specialized database engines tailored to specific workload requirements rather than a single monolithic database.
- **Mainframe Migration to Azure SQL Hyperscale**: TCS successfully migrated petabytes of sensitive banking records from mainframe DB2 to Azure SQL Database Hyperscale (utilizing up to 128TB per database and ADLS storage) with continuous hash reconciliation, reducing total cost of ownership (TCO) by 60%.
- **AWS-to-Azure SaaS Migration via CAF**: IBM migrated an AWS-hosted SaaS product to Azure by transitioning AWS RDS to Azure SQL Managed Instance and Amazon DynamoDB to Azure Database for PostgreSQL, leveraging Microsoft's Cloud Acceleration Factory (CAF) team for accelerated execution.
- **High-Scale Retail Polyglot Implementation**: Tech Mahindra deployed a multi-engine architecture for a Global Fortune 500 retailer combining Azure Cosmos DB, Azure Cosmos DB for Cassandra, Azure Cache for Redis, and Azure Database for PostgreSQL to handle 65 million daily API calls, slashing page load latency from 8-10 seconds down to 300ms–1s and reducing API calls by 29%.
- **Native AI and Vector Capabilities**: Operational databases on Azure now integrate native AI readiness features such as built-in vectorization, vector search near operational data, multimodal support (documents, audio, screen recordings), and contextual grounding for AI agents.
- **Public Azure Database Roadmap**: Microsoft announced the external release of its public database roadmap broken down by quarter, modeled after the Fabric roadmap, enabling customers and partners to transparently track upcoming features and timelines.
