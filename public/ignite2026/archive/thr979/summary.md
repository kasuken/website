## Short Summary

This Microsoft Ignite 2026 lightning talk by IT consultant Tony Pole demonstrates how to track and optimize the per-model usage costs of Azure AI Foundry deployments using Azure Monitor and application-level token tracking. The session covers tokenization economics, prompt caching, pricing APIs, and a practical .NET Azure function approach for granular administrative cost attribution and FinOps reporting.

## Key Takeaways

- Azure AI Foundry billing is token-based, where input tokens (prompts and embeddings) and output tokens (model calculations) have distinct pricing, with output tokens being significantly more expensive due to processing calculations.
- Developers can capture per-request token usage directly from model API responses (total, input, cached input, and output tokens) and programmatically calculate costs or store them in databases for user-facing transparency.
- Prompt caching dramatically reduces costs (cached token retail prices can be up to 10x cheaper than standard input tokens) and can be maximized by structuring prompts with stable content first.
- Azure Monitor can be queried programmatically via a C# application (granted 'monitor reader' rights on the Foundry project resource) to extract granular usage and cost metrics per individual model, going beyond standard Azure billing which only tracks resource groups or projects.
- Foundry toolboxes and aggressive RAG retrieval size/threshold controls help orchestrate tool calls efficiently and reduce unnecessary token overhead.
- Third-party model vendors (such as Anthropic) bill via Claude consumption units (CCUs) in the Azure Marketplace, though these remain eligible for Microsoft Azure consumption commitment (MACC) agreements.
- AI credits in ecosystems like GitHub Copilot and M365 Copilot convert directly from token usage (e.g., standard retail pricing of 1 cent per Copilot or GitHub AI credit) to help track developer tooling costs.
