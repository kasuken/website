## Short Summary

This session details Microsoft Ignite 2026 announcements and playbooks for accelerating database migrations to PostgreSQL (specifically targeting Azure Horizon DB), covering both homogeneous PostgreSQL migrations and heterogeneous Oracle-to-Postgres migrations. It demonstrates AI-assisted schema and application conversion via VS Code extensions powered by Microsoft Foundry and GitHub Copilot CLI, alongside data movement using Azure Database Migration Service (DMS). Guest speaker Vikas Nair from First Advantage shares real-world customer success in migrating international business workloads from Oracle to Azure PostgreSQL.

## Key Takeaways

- Announced the public preview of PostgreSQL migration to Azure Horizon DB via Azure Database Migration Service (Azure DMS), supporting both online and offline migration modes with public and private endpoint networking (ExpressRoute, IPSec VPN).
- Demonstrated AI-assisted schema and application conversion for Oracle-to-PostgreSQL migrations using the PostgreSQL extension in Visual Studio Code, leveraging Microsoft Foundry to extract, convert, validate, and deploy DDLs and PL/pgSQL code.
- Showcased application layer migration using a specialized GitHub Copilot CLI skill (`1 SSN convert command`) that analyzes and converts application code interacting with Oracle drivers, queries, and ORM frameworks (like Hibernate) to target Azure Horizon DB.
- Detailed Azure DMS support for Oracle data migration (supporting Oracle 19c or later in offline mode with table-level metrics for rows and bytes copied) alongside online/offline capabilities for homogeneous Postgres migrations with change data capture (CDC) for near-zero downtime cutovers.
- Highlighted First Advantage's real-world migration journey as the world's largest background screening company (holding 25% global market share and 1 billion+ records), achieving a 12% reduction in overall Oracle license costs for an international platform and cutting migration timelines from multiple quarters down to a single quarter.
- Explained Azure Horizon DB's core architectural advantages for demanding transactional and AI applications, including low-latency commits with cross-zone data protection, multi-zone read/write replicas, automatic storage scaling, and built-in vector search capabilities.
