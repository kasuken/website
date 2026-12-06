## Short Summary

This Microsoft Ignite 2026 session (THR970) explores how Microsoft Fabric IQ bridges the gap between unified data and AI agent understanding by introducing an enterprise ontology layer. It demonstrated using a coffee chain scenario (4th Coffee) how ontologies encode business concepts, entity relationships, synonyms, and natural-language rules so that data agents and MCP-enabled clients can accurately answer complex operational questions.

## Key Takeaways

- Microsoft Fabric IQ provides a shared ontology layer built on top of OneLake and semantic models to define business entities, relationships, data bindings, and operational rules for AI agents.
- Unified data (stored across Azure SQL, Cosmos DB, lake houses, and Azure Horizon DB) is not the same as understood data; ontologies give raw rows and columns meaningful business context.
- Ontologies support explicit business rule encoding in natural language linked directly to specific entity types, properties, and relationships.
- Ontologies can be consumed by multiple AI agents and MCP (Model Context Protocol) clients, including Copilot Studio agents published to M365 Copilot and GitHub Copilot.
- Fabric IQ includes an ontology agent that enables users to describe and build ontologies using natural language alongside the visual canvas.
- Best practice for getting started with Fabric IQ (currently in public preview) is to pick a single business question crossing two systems rather than trying to model the entire enterprise at once.
