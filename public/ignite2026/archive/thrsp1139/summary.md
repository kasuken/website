## Short Summary

In session THRSP1139 at Microsoft Ignite 2026, MongoDB Solutions Architect Javin demonstrates how MongoDB Atlas serves as a live data foundation for AI agents, eliminating separate vector stores, embedding pipelines, and complex plumbing. Through a live audience exercise, the session highlights how operational data in MongoDB integrates seamlessly with Microsoft intelligence layers—including Foundry IQ, Fabric IQ, and Work IQ—to provide real-time semantic search, multi-source knowledge retrieval, analytics, and organizational context. The presentation showcases how developers can build smarter AI applications without custom integration plumbing by leveraging MongoDB's native capabilities and integrations within the Azure ecosystem.

## Key Takeaways

- MongoDB Atlas acts as a unified operational database and vector store, eliminating four moving parts: separate operational databases, search engines, vector databases, and external embedding pipelines.
- Auto embedding capabilities in MongoDB Atlas automatically translate raw inserted documents into vector embeddings, simplifying semantic search and similarity matching.
- Foundry IQ enables agents to perform multi-source knowledge retrieval by combining live MongoDB operational data (accessed via the MongoDB Atlas MCP server) with local document indexes like SharePoint files.
- Real-time operational data flows from MongoDB into Microsoft Fabric (Real-Time Intelligence) via a Change Data Capture (CDC) connector, enabling long-term analytics powered by Fabric data agents and custom ontologies.
- Ontologies in Fabric IQ assign clear business meaning to raw database fields and distinguish between record creation timestamps and CDC event transfer times, preventing agent hallucinations.
- Microsoft 365 Copilot, powered by Work IQ and a federated connector using the MongoDB Atlas MCP server, seamlessly merges real-time operational database records with daily work context from Microsoft Teams chats and Outlook calendar meetings via the Graph API.
- MongoDB Atlas is available natively on the Azure Marketplace, allowing developers to provision databases and unify billing within their existing Azure subscriptions.
