## Short Summary

Microsoft Ignite 2026 session BRK370 demonstrates how Azure HorizonDB unifies PostgreSQL operational data with built-in AI capabilities, including AI model management, durable AI pipelines, vector and hybrid search, and knowledge graphs. Jonathan and guest speaker Dylan Addington from Pediatric Associates showcase how storing atomic business skills and relationship graphs inside HorizonDB enables intent-driven enterprise AI applications without fragmented data stacks or constant UI retraining.

## Key Takeaways

- Introduced the public preview of AI model management in HorizonDB, allowing single-switch access to chat completion, embedding, and cross-encoder models directly in SQL without manual endpoint registration or key management.
- Showcased database-native AI pipelines built on the pgDurable extension, providing checkpointing, automatic retries for failed model calls, and trigger-like execution on data changes for asynchronous background enrichment.
- Highlighted DiskANN enhancements featuring spherical quantization, which delivers 1.7x higher throughput and cuts latency in half compared to HNSW, alongside BM25 full-text search fused via Reciprocal Rank Fusion (RRF) and cross-encoder re-ranking.
- Demonstrated knowledge graphs for AI pipelines utilizing Apache Age, featuring a 190x performance improvement in graph merges and an 83% reduction in peak memory usage.
- Showcased entity normalization primitives like AI.NormalizeEntity to automatically clean, trim, and deduplicate extracted entities before graph ingestion.
- Highlighted a real-world enterprise example from Pediatric Associates, where HorizonDB stores a discoverable catalog of atomic business skills and dependency graphs to enable agents to orchestrate workflows with human-in-the-loop governance.
- Advocated for an intent-driven architecture where employees describe their goals in plain language rather than navigating complex, frequently changing software interfaces (such as EMRs) and manual form fields.
