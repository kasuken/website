## Short Summary

Microsoft Ignite 2026 session BRK367 explores how Azure Cosmos DB serves as the unified data layer for AI applications and multi-agent systems by handling operational data, conversation history, memory, and hybrid retrieval. The presenters demonstrated debugging and embedding generation using a managed MCP server and shared memory, and announced new features like Azure Backup for Cosmos DB (GA), the semantic reranker (GA), and a public preview of multimodal Microsoft Embedding One. Additionally, enterprise customer Willis Towers Watson presented how they use Cosmos DB's hybrid search and change feed to power their "Violet" benefits agent.

## Key Takeaways

- AgentKit provides over 130 Cosmos DB tips, tricks, and best practices to ensure correct setup and partitioning for AI agents.
- Managed MCP (Model Context Protocol) server enables read-only and Entra ID connections directly between agents and Azure Cosmos DB without complex deployment.
- Azure Backup for Azure Cosmos DB is now generally available (GA), supporting up to 10-year daily retention with cross-region and cross-subscription compliance capabilities.
- Hybrid search in Cosmos DB combines full-text search (for keyword precision) and vector search (for semantic similarity), merged using Reciprocal Rank Fusion (RRF).
- Semantic reranker and score projection for full text search are now generally available (GA), while the multimodal Microsoft Embedding One model is available in public preview.
- Willis Towers Watson uses Cosmos DB's change feed for reactive ingestion, automatically triggering Azure Functions to re-embed updated policy and knowledge documents asynchronously.
- Nick Blake from Willis Towers Watson highlighted key implementation lessons: nailing down vector and full-text policies early, monitoring RU consumption under hybrid search, testing under realistic concurrency, and watching for throttling (429 responses) and latency telemetry.
