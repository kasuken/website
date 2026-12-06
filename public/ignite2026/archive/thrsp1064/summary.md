## Short Summary

This Microsoft Ignite 2026 session (THRSP1064) demonstrated a partnership between Microsoft Fabric/OneLake and Eon to build a zero-ETL, AI-ready data foundation for enterprise agents. The session showcased how Eon ingests and backs up operational data across clouds and engines into Apache Iceberg format while performing automated data classification (such as PII detection), which directly feeds into OneLake security roles and Fabric IQ ontologies for secure, reliable text-to-SQL agent workflows.

## Key Takeaways

- Microsoft OneLake uses Apache Iceberg REST APIs and shortcuts for zero-copy catalog federation across multiple cloud providers (including AWS Glue and Google Lakehouse catalogs) and storage systems.
- Eon Yukon powers data backup and ingestion from diverse sources (such as Azure SQL, Postgres, Kafka, Event Hubs, and Blob storage), storing data in open Apache Iceberg format.
- Eon automatically performs data classification during backup ingestion (detecting PII, PHI, and sensitive data), which dynamically establishes fine-grained access control and security roles in OneLake without administrative overhead.
- Fabric IQ ontologies add business-level context and conceptual abstractions (like transactions, users, and supply chain tasks) on top of technical table relationships and Power BI semantic models (which boast over 30 million models already built).
- Fabric Data Agents and Copilot leverage unified OneLake data, semantic models, and ontologies to perform reliable text-to-SQL cross-system queries (e.g., correlating Azure SQL shipment data with AWS returns) without hallucinations or duplicate pipelines.
- The architecture eliminates the need for separate data copy pipelines, compute, or storage duplication by querying live operational backups and moving only relevant files on demand or caching locally.
