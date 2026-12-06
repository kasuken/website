## Short Summary

Microsoft Ignite 2026 session BRK374 explores how Sitecore scales its Content Hub platform on Azure Kubernetes Service using Azure Managed Redis for core entity data, relationship modeling, and priority-based background messaging queues. Presenters demonstrated how Azure Managed Redis complements relational databases like Azure SQL through practical caching patterns including cache aside, write-through, write-behind, reference data prefetching, and event-driven invalidation. The session also showcased major announcements such as Redis 8.2 integration, generally available key space notifications, and the public preview of the Azure Managed Redis Agent Kit.

## Key Takeaways

- Sitecore Content Hub stores core entity data and flexible relationships in Azure Managed Redis using native hashes and sets, while utilizing sorted sets for priority-based background work queues on Azure Kubernetes Service.
- Azure Managed Redis now supports Redis 8.2 with pre-built integrated modules (Redis Search, JSON, TimeSeries, and Bloom) and expanded vector search APIs for AI workloads.
- Key space notifications in Azure Managed Redis are now generally available, enabling real-time event-driven workflows and key-change monitoring via PubSub without polling.
- The Azure Managed Redis Agent Kit (in public preview) integrates AI-assisted development into environments like Visual Studio Code to provide infrastructure recommendations and catch client configuration risks.
- The session demonstrated five robust caching patterns: cache aside (with volatile LRU eviction and TTL jitter), reference data prefetching, write-through, write-behind (for batched asynchronous metrics), and event-driven cache invalidation using Azure SQL change tracking.
- Sitecore enhanced its security posture and operational efficiency by combining Microsoft Entra ID managed identities (removing stored passwords) with private endpoints and automated routine cluster management.
