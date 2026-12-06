## Short Summary

Microsoft Ignite 2026 session BRK311 introduced Web IQ, Microsoft's enterprise-grade web grounding service designed to connect AI agents to real-time public web information with high performance and security controls. Brian King (General Manager of AI and search platform for WebIQ) and Lou Barone (Principal Architect at National Grid) demonstrated Web IQ's architecture, low-latency search processing, content token reduction via passages, domain scopes, zero query logging (ZQL), and practical implementation using MCP servers, REST APIs, and PowerShell.

## Key Takeaways

- Web IQ is Microsoft's new enterprise-grade web grounding layer generally available at Ignite 2026, providing specialized endpoints (web, news, images, videos, places, weather, commerce) and an automated orchestration mode ('auto' in fast or advanced mode).
- Web IQ achieved an internal fresh search evaluation score of 87.5 and an industry-leading average P95 search processing latency of 154 milliseconds across 8 global regions (roughly twice as fast as competing engines).
- The content format 'passages' feature extracts only the relevant text segment of a web page (reducing context tokens by about 94%, e.g., from 12,000 to 750 tokens), significantly lowering LLM inference costs at enterprise scale.
- Scopes allow developers to programmatically include or exclude up to 10,000 domains, site URLs, or path-level sources, ensuring grounding data is restricted to official documentation or trusted partners.
- Zero Query Logging (ZQL) support suppresses user queries in service logs to meet enterprise data governance and privacy requirements.
- National Grid successfully integrated Web IQ via Model Context Protocol (MCP) servers and REST APIs into existing productivity and automation processes, enriching lightweight models (like GPT-4.1 nano) with real-time external intelligence.
- Microsoft IQ serves as the broader enterprise umbrella combining Work IQ, Fabric IQ, Foundry IQ, and Web IQ to unify internal organizational data, work context, and live web grounding.
