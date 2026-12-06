## Short Summary

Nikisha Reyes-Grange (Azure Data and AI) hosts Charles Feddersen (Postgres and MySQL on Azure) and Sachin Patney (App Development for Azure Data) to discuss two Build announcements. Azure HorizonDB is a new Postgres service now in public preview, and Rayfin is an open source SDK and CLI for defining and deploying app back ends on Microsoft Fabric. The speakers explain the motivation for each, how they differ from existing options, and Microsoft's investment in upstream Postgres.

## Key Takeaways

- **HorizonDB Is Postgres**: It is announced as public preview, and any app that runs on Postgres works on it. The difference is an entirely new storage engine for log and data, giving more performance, high availability across zones and larger scale than Postgres or Azure Database for Postgres.
- **AI Pipelines**: A new HorizonDB feature described as an asynchronous background task, for building in-database workflows for AI apps that call APIs and models.
- **AI Inside SQL**: AI functions call Microsoft Foundry models directly from SQL. Embedding and re-ranking models are registered automatically at provisioning, so no extra Azure wiring is needed.
- **Hybrid Search**: Supports full-text search fused with vector search in one query, with re-ranking. HNSW and IVFFlat pgvector indexes are available, along with native graph capabilities and a graph visualization in the VS Code extension.
- **Rayfin**: An open source SDK and CLI that defines the back end (database, functions, auth) in code alongside app logic. On deploy, the CLI translates these into Fabric services, giving a governed database and isolated functions at scale.
- **Prototype to Production**: Rayfin targets vibe-coded apps whose agents spin up local back ends like MySQL or file storage. It lets them move to production with governance and compliance inherited from Fabric, and it works with tools like GitHub Copilot CLI and Replit rather than replacing them.
- **Self-hosting Plans**: Parts of the Rayfin runtime will be open sourced so apps can be self-hosted outside Fabric, with community partners supporting other infrastructure.
- **Upstream Postgres**: Microsoft is one of the largest contributors to Postgres. Feddersen says Microsoft modified about 8% of changed lines in Postgres 19, and the VS Code Postgres extension works with any Postgres.
