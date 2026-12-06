## Short Summary

In session THRSP1093 at Microsoft Ignite 2026, Senzing and Fiserv demonstrated how real-time entity resolution on Azure tackles massive data fragmentation, successfully transforming billions of disconnected records into true customer identities. The speakers showcased how this identity intelligence engine uncovers sophisticated fraud patterns, such as synthetic identity rings and large-scale card testing attacks, while providing transparent auditability and establishing a robust data foundation for agentic AI initiatives.

## Key Takeaways

- Senzing provides an entity intelligence and entity resolution engine running on Azure that transforms scattered records (e.g., variations in names, addresses, emails, and devices) into unified composite entities in real time.
- Fiserv implemented Senzing on Azure in production (live since December 2024), scaling the platform to ingest 94 billion records with PII, connecting 366 million unique consumers across banking, issuing, and merchant acquiring systems.
- The system enabled Fiserv to detect complex card testing fraud rings—such as a single entity generating 24,762 card numbers across 240 issuer banks and attempting nearly 400,000 zero-dollar verification transactions.
- Fiserv classifies fraudulent entities into behavioral profiles based on transaction signatures: verification bots ($0 attempts), minions (<$5), sharks ($500-$1000), and whales (>$100 per transaction).
- Close collaboration between Fiserv, Senzing, and Azure resolved performance bottlenecks on a 20-terabyte database, leading to Senzing v4.3 which delivered a 30% performance boost through more efficient candidate set reading.
- Fiserv's architecture leverages real-time Kafka streams from mainframes, Oracle, and batch files, processing PII data through Azure Container Services or Spark, with data sitting in Azure Hyperscale SQL Server alongside Yugabyte NoSQL secondary indexes.
- Fiserv's current platform processes about 100 million records per day with a goal to reach 300 million per day, while expanding integration into authorization channels, call center case management systems, and agentic AI workflows.
