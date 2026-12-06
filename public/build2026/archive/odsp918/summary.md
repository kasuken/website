## Short Summary

Ravish Patel, Solutions Engineer at PingCAP, explains why AI agent workloads break traditional multi-database memory stacks and demonstrates how to build persistent, scalable agent memory using TiDB and pure SQL. He details how agent traffic—characterized by burstiness, massive concurrency, and constant context recall—suffers from stale data, read-after-write lags, partial writes, and connection fan-out when teams stitch together separate relational, vector, and search engines. Through a live SQL demo and production customer examples, Patel shows how TiDB unifies transactional SQL, vector search, full-text search, automatic Azure OpenAI embeddings, and ACID transactions in one distributed MySQL-compatible database.

## Key Takeaways

- Running three separate stores (relational DB, vector DB, and search engine) plus ETL glue introduces stale vector indexes, read-after-write inconsistencies, non-atomic partial writes, and 3x connection fan-out (e.g., 30,000 connections for 10,000 agents).
- TiDB is a horizontally scalable, MySQL-compatible distributed SQL database with separated compute and storage, supporting scale-to-zero for idle agents, millisecond database branching per agent, per-workload resource control, and fast scale-out.
- In the live demo on a single `memories` table, Patel uses a generated 1,536-dimension vector column powered by TiDB's `embed_text` SQL function pointing to an Azure OpenAI deployment, automatically embedding inserted strings without Python ETL code.
- TiDB executes semantic vector search, multilingual full-text keyword search, and hybrid retrieval combining top-10 vector and keyword CTEs via Reciprocal Rank Fusion (RRF) on the same table in one SQL query.
- Multi-table distributed ACID transactions ensure multi-step agent state updates (such as inserting a memory row and incrementing aggregate counters in a `user_facts` table) commit or roll back atomically.
- Production deployments cited include Manus (spinning up isolated databases in milliseconds for 1.5M+ agents after migrating in two weeks), Dify (consolidating a 500,000-container backend onto TiDB), and Pinterest (consolidating six database systems onto TiDB at 1.3 million queries per second), with developer tooling via `pip install pytidb` and an MCP server/agent rules at `github.com/pingcap/agentrules` (spoken in transcript as `pinkapp/agentrules`).
