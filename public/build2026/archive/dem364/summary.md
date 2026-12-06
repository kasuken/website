## Short Summary

Maxim Lukiyanov introduces Azure HorizonDB—Microsoft's newly announced public-preview cloud-native PostgreSQL database—and demonstrates how its built-in AI features simplify agentic application development. Using the Zava Room Designer demo app and the VS Code PostgreSQL extension, he shows how to provision HorizonDB with pre-wired models, automate chunking and embedding generation inside the database, run hybrid search with semantic reranking, and query a style knowledge graph without external orchestration pipelines.

## Key Takeaways

- Announced in public preview at Build 2026, Azure HorizonDB pairs the open-source PostgreSQL engine with a cloud-optimized scalable storage backend, delivering 3x higher transaction throughput, 3x faster vector search, and up to 15 read-only replicas.
- Through the VS Code PostgreSQL extension, provisioning HorizonDB includes a single checkbox to enable model management, `pgvector`, and DiskANN vector search, automatically bundling managed chat completion, text embedding, and Cohere semantic ranker models (while also supporting bring-your-own-model).
- Database-native AI pipelines can chunk source tables (e.g., splitting 60 product catalog rows into 116 chunks) and call Microsoft Foundry embedding models asynchronously via triggers so inserts remain non-blocking and embeddings stay incrementally updated.
- Hybrid search combines full-text search via the new `pg_fts` extension (Lucene-style capability) and DiskANN vector search in parallel, merging results with Reciprocal Rank Fusion (RRF).
- Enabling `do_reranking = true` on the simplified search function passes top candidates (e.g., 30) to the semantic ranker model before returning the top 10, while the extension's query plan visualizer reveals each execution stage.
- Using the Apache AGE PostgreSQL extension, the demo stores a furniture style knowledge graph and executes Cypher queries (including `SIMILAR_TO` relationships such as mid-century modern to bohemian) directly inside PostgreSQL.
