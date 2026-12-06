## Short Summary

This session unpacks the 10-year co-engineering partnership between London Stock Exchange Group (LSEG) and Microsoft, focusing on how LSEG modernizes its massive financial data platform to deliver trusted, finance-native intelligence. Speakers detailed their data modernization journey using Microsoft Fabric, Horizon DB, and Cosmos DB, while ensuring multi-cloud distribution to AWS, Google, Snowflake, and Databricks. They also demonstrated how Model Context Protocol (MCP) and Microsoft 365 Copilot empower financial professionals to analyze complex market signals, verify Reuters news, and query proprietary financial estimates directly within their workflow.

## Key Takeaways

- Strategic 10-Year Co-Engineering Partnership: Formed in December 2022 with Microsoft EVP Scott Guthrie on LSEG's board, featuring deep day-to-day joint engineering across Microsoft product roadmaps.
- Unified Data Platform & Multi-Cloud Delivery: Modernized LSEG's complex data estate using Microsoft Fabric (OneLake) for analytics and Horizon DB/Cosmos DB for low-latency relational workloads, while natively supporting distribution to external CSPs like AWS, Google Cloud, Snowflake, and Databricks.
- MCP & M365 Copilot Workflow Integration: Demonstrated Microsoft 365 Copilot using Model Context Protocol (MCP) and LSEG plugins to synthesize Reuters coverage, chipmaker pricing, and risk exposure rankings directly inside the user's interface.
- Centralized Rigorous Evaluation (Evals) Frameworks: Highlighted that financial AI demands extreme precision (where minor timing or definition errors like fiscal vs. calendar year render answers useless), requiring centralized, durable eval harnesses tested by subject matter experts (SMEs).
- Hybrid Deterministic and Stochastic Logic: Leveraged deterministic calculations and natural language-to-SQL generation alongside LLMs to ensure calculation transparency, precise predicate filtering, and explainable outcomes.
- Automated Cell-to-Cell Data Lineage & Provenance: Instrumented Spark engines to automatically track lineage through complex SQL transformations, ensuring full auditability and regulatory compliance from raw source to client delivery.
