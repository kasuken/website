## Short Summary

In session BRK276, presenters Patrick Nikoletic and Steve introduce Microsoft Copilot SDK 2.0 (rebranded from the GitHub Copilot SDK) and its powerful underlying Copilot runtime and harness. Using a live demo simulating the launch of a downhill mountain biking game store, they demonstrate new SDK 2.0 architectures including shared multi-tenant high-density hosting, persistent cross-session memory, multi-model inference, dynamic sandboxing, and automated software factory pipelines.

## Key Takeaways

- Microsoft Copilot SDK 2.0 GA: Unifies developer surfaces and provides a portable runtime/harness already powering apps across Microsoft's portfolio, supporting custom tools, skills, and pluggable memory providers.
- Shared Multi-Tenant Architecture: Enables high-density hosting where multiple concurrent, untrusted users share a single runtime instance safely and cost-effectively without per-user container sandboxes.
- Persistent Cross-Session Memory: Features built-in memory storage (backed by disk, databases, or Cosmos DB) integrated with secret redaction, allowing systems to learn and improve across sessions.
- Multi-Model Inference Combination: Allows mixing different inference providers (GitHub inference, Foundry, local, or third-party) and model types within a single application, pairing models like Claude Haiku with fast, cheap decision models (e.g., Ms. Decision One).
- Dynamic Sandboxing & Brain-Hands Split: Separates the cheap shared runtime "brain" from isolated container "hands," allowing agents to dynamically spin up sandboxes on-demand when arbitrary code execution or tool usage is required.
- Software Factory & AHP Integration: Demonstrates end-to-end automated agentic pipelines (planning, building, reviewing, and releasing) with Human-in-the-Loop deployment approval gates and standard Agent Host Protocol (AHP) connectivity via Copilot CLI.
- Local-to-Cloud with .NET Aspire: Showcases local end-to-end development of distributed agent systems using .NET Aspire, with paved pathways for cloud deployment to Azure and managed hosting offerings.
