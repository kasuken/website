## Short Summary

Session THR1026 at Microsoft Ignite 2026 explores day-two operations and modernization benefits for existing applications running on Azure Container Apps without requiring Kubernetes expertise or application rewrites. Presenters demonstrated production-ready capabilities such as automatic scale-to-zero economics, safe traffic-splitting across multiple app revisions, and troubleshooting via an embedded ephemeral SRE agent. Attendees saw how cloud-native PaaS platforms simplify infrastructure management while empowering operations teams to diagnose and resolve complex production issues efficiently.

## Key Takeaways

- Azure Container Apps (ACA) eliminates the infrastructure overhead, manual capacity planning, and maintenance windows for modernized applications (such as a .NET 10 MVC music store app).
- Automatic scaling and scale-to-zero economics allow ACA to spin up new replicas dynamically based on HTTP scaling rules (e.g., one replica per 5 concurrent requests) and scale back down when idle to save costs.
- Multi-revision traffic splitting enables controlled, zero-downtime deployments by routing specific percentages of traffic between versions (e.g., 90% V1 and 10% V2) with instant rollback capabilities.
- The new 'Debug with SRE Agent' feature in Azure Container Apps provides an embedded, ephemeral, read-only diagnostic service that analyzes logs, metrics, and connectivity issues like SQL firewall blocks.
- Strict security and human-in-the-loop control ensure the SRE agent runs inside Azure Container App sandboxes with a 30-minute session limit, requiring user permission before reading resource data or executing scripts.
- Built-in Azure Monitor integration supplies out-of-the-box live views, replica counts, and error tracking without requiring custom application instrumentation.
