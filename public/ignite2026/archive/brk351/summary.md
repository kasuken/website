## Short Summary

Microsoft Ignite 2026 session BRK351 highlights Microsoft OneLake as the foundational open multi-cloud data lake for enterprise AI, unifying data with zero ETL and zero copy. Presenters Dipti Borkar, Josh Kaplan, and Roy showcased new data storage optimizations, governance extensions, open table format writes via credential vending, and deep integrations with AI agents, Azure Databricks, Snowflake, and Salesforce.

## Key Takeaways

- OneLake supports 40,000+ Fabric customers generating 110 billion interactions a day, 15 million active shortcuts, and 4 million active storage accounts.
- New 'Govern skills' bring Fabric governance directly into Copilot, agents, and automation workflows to check governance health and automatically recommend domain assignments.
- Atlan was announced as a preferred partner for advanced data governance and metadata management over Iceberg shortcuts.
- New lifecycle management and storage tiering policies automatically move cold raw (bronze layer) data to cheaper storage tiers (hot, cool, cold).
- Fabric IQ data sharing now supports sharing both data and ontologies (such as TomTom's road network ontologies) with partners and across tenants without data duplication.
- OneLake now supports opening write access via Apache Iceberg-based table APIs and Unity catalog APIs using credential vending, allowing external platforms like Snowflake, ClickHouse, and DuckDB to write securely to OneLake.
- Azure Databricks can now be configured to use OneLake as its default storage location, enabling direct writing into OneLake while opening access for Power BI, Microsoft IQ, and Copilot.
- Semantic views based on the open Apache OSI incubating YAML format allow defining metrics once in open standards for reuse across Power BI, reports, and AI agents.
