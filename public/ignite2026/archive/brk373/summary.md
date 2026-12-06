## Short Summary

In Microsoft Ignite 2026 session BRK373, Yolei from the Microsoft SQL team demonstrated how to build AI-ready applications entirely within VS Code using GitHub Copilot and the MSSQL extension. The session walked through prototyping locally with the newly released Azure SQL Database container, designing database schemas using Microsoft SQL Agent Skills and PRD context, generating REST APIs via Data API Builder, and implementing Retrieval-Augmented Generation (RAG) with native vector support. Finally, it showed how to seamlessly deploy the local database container to a free-tier Azure SQL Database in the cloud.

## Key Takeaways

- Azure SQL Database Local Container: Publicly released in public preview this week, running on the exact same engine as Azure SQL Database in the cloud and supporting native vector types and external models for free local development.
- MSSQL Extension for VS Code (v1.48+): Provides schema-aware GitHub Copilot integration via built-in agent tools, enabling natural language schema creation, visual schema design, and local container orchestration.
- Microsoft SQL Agent Skills: Markdown playbooks (over 44 packaged as plugins) that provide Copilot with expert guidance on schema design, vector search, performance tuning, and cloud migration.
- Data API Builder: Generates REST, GraphQL, or agent endpoints directly from database schemas with configurable security roles (such as anonymous read-only access) without writing custom backend code.
- Native Vector Support & T-SQL AI Functions: Allows generating embeddings and performing semantic search directly in T-SQL using functions like CREATE EXTERNAL MODEL and vector distance calculations on 768-dimensional vectors.
- RAG-Powered Customer Support & Grounding: Combines customer case embeddings with knowledge base articles via cosine distance, prompting the LLM to ground replies with citations (e.g., KB3) and explicitly avoid hallucinations when relevant data is missing.
- Local-to-Cloud Deployment Wizard: A new feature in the MSSQL extension that runs compatibility checks and publishes local Azure SQL containers directly to a free-tier Azure SQL Database in the cloud with seamless connection string updates.
