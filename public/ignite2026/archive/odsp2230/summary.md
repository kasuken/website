## Short Summary

In this Microsoft Ignite 2026 session, Cecil Phillip from Temporal demonstrates how Temporal's open-source durable execution platform helps developers build reliable AI applications and microservices using standard application code. The session explores how Temporal simplifies state management, automatic retries, timeouts, and failure recovery across multi-step workflows while preserving progress through failures. Through practical demos using Python and Azure Container Apps integrated with Stripe and Azure Foundry, it shows how engineering teams can successfully scale agentic workflows and migrate from prototype to production.

## Key Takeaways

- Temporal provides a durable execution model that automatically captures application state and handles retries, durable timeouts, and scheduling, allowing developers to code the happy path without complex plumbing.
- Dust scaled its AI assistant platform to over 10 million actions a day using Temporal to manage versioning and long-running agentic workflows.
- ZoomInfo reduced costs and sped up development of ZoomInfo Copilot by treating AI systems as distributed systems coordinated through Temporal.
- Temporal offers open-source self-hosted deployment options (with Kubernetes Helm charts and an open-source worker controller for versioning and autoscaling) as well as Temporal Cloud with enterprise features like SSO, 24/7 on-call support, and multi-region disaster recovery.
- Temporal integrates with popular AI frameworks and tools such as OpenAI Agents SDK, Pydantic AI, CrewAI, and provides plugins, coding agent skills (for Codex and Claude Code), and an MCP server for documentation.
- The gift shop demo showcased an end-to-end AI virtual assistant running on Temporal Cloud, using Azure Container Apps, SQL Server, Redis, Azure Key Vault, and Azure Foundry to access models from OpenAI, Anthropic, and Mistral, while processing payments via Stripe.
- Temporal sample projects and the gift shop demo are publicly available for exploration at github.com/temporalcommunity.
