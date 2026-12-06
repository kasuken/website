## Short Summary

Microsoft Ignite 2026 session BRK362, presented by Shireesh Thota and team, explores how Microsoft databases provide a robust data foundation for modern applications, AI, and autonomous agents. The session showcased key architectural innovations across relational and NoSQL platforms—such as Azure Horizon DB (GA), native PostgreSQL and Cosmos DB integration in Microsoft Fabric, Azure SQL Database Container, and AI-driven Database Agents for proactive management. Demonstrations highlighted real-time operational-analytical (transatlytical) querying, agentic memory management, and AI-assisted performance optimization.

## Key Takeaways

- Azure Horizon DB (the cloud-native version of PostgreSQL) is now Generally Available (GA), offering disaggregated compute and storage, 128 TB of storage, up to 192 vCores per replica, 8X faster performance than self-hosted Postgres, and native AI/graph pipeline capabilities.
- Microsoft Fabric now integrates PostgreSQL and Horizon DB natively, enabling automatic mirroring from row stores to columnar formats and unified transatlytical queries via a single connection endpoint without complex ETL pipelines.
- Raven, an open-source SDK and CLI tool, allows coding agents and developers to build secure, enterprise-governed Fabric apps code-first while optimizing token usage.
- Azure SQL Database Container is now in public preview, allowing local development with enterprise features like secure enclaves, ledgers, and vector search before seamless cloud deployment.
- Azure Cosmos DB introduced Microsoft Embedding One (optimized for multimodal content and topping the Vidora 3 benchmark), a GA semantic re-ranker, and the Agent Memory Toolkit (reducing token usage by over 30% compared to Mem0), supporting massive scale as used by OpenAI.
- Azure Catalyst is a newly announced public preview experience that unifies discovery, assessment, planning, and execution across apps, data, and infrastructure to accelerate cloud modernization.
- Database Hub in Fabric introduces autonomous Database Agents that continuously monitor database health, diagnose bottlenecks, and automatically generate or recommend optimized query rewrites and indexes.
