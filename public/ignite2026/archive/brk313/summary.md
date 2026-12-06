## Short Summary

Microsoft Ignite 2026 session BRK313 introduced WebIQ, a powerful grounding and search service that connects AI agents to real-time web data with cited sources. Presented by Microsoft leaders and Toyota, the session highlighted WebIQ's multi-part query orchestration (Auto), token-saving passage extraction, specialized endpoints for places, weather, and commerce, and trusted source controls (Scopes). Toyota also demonstrated a live technical validation of an in-car AI agent leveraging Azure Foundry and WebIQ for real-time driving assistance.

## Key Takeaways

- WebIQ is generally available to Azure customers starting at $7 per 1,000 queries and $1 for browse, delivering fresh, grounded, and cited web data.
- WebIQ Auto acts as the default orchestrator that breaks down complex, multi-faceted queries and retrieves all necessary evidence in a single API call.
- The `content_format=passage` feature extracts only relevant text sections from web pages, reducing LLM input token consumption by up to 94% without latency penalties.
- WebIQ features six specialized endpoints including web, news, images, places (207M+ businesses across 200 markets), weather (Microsoft's award-winning forecast intelligence), and commerce (private preview, 40B+ product offers).
- Scopes allow developers to include or exclude up to 10,000 domains, sites, URLs, or paths to establish trusted source boundaries for enterprise applications.
- WebIQ respects publisher page-level controls and provides zero query logging to meet strict enterprise privacy and data sovereignty requirements.
- Toyota showcased a technical validation of their AI agent built on Azure Foundry Agent Service, combining vehicle telemetry, driver preferences (Public IQ), and WebIQ to deliver fast, trusted in-car answers.
