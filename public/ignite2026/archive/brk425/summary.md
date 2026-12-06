## Short Summary

Microsoft Ignite 2026 session BRK425 announced the general availability of Azure AI Gateway, a centralized enterprise runtime layer that mediates and secures interactions between AI clients (such as agents, harnesses, and chatbots) and diverse backends including Microsoft Foundry, AWS Bedrock, Google Vertex, and Model Context Protocol (MCP) servers. The session demonstrated how platform teams and developers can leverage automated scaling, Microsoft Entra authentication, federated MCP servers, advanced model routing with auto model selection, and Agent 365 tool threat protection to govern workloads at enterprise scale. Real-world customer Komatsu shared how they utilize the gateway to solve fragmentation, streamline AI onboarding, and enforce cost transparency and chargeback.

## Key Takeaways

- Azure AI Gateway is generally available (GA) across 16 Azure regions with automated scaling and full private connectivity support (VNet integration and private inbound).
- Supports integration with Microsoft Entra ID for secure authentication (data/control plane permissions, managed identity, and OAuth on-behalf-of flows for tools).
- Features advanced model routing capabilities including aliases, session affinity, failover rules, priorities and weights, and preview auto model selection powered by the Microsoft Foundry router.
- Provides comprehensive policy enforcement such as token/cost consumption limits, content safety, and Agent 365 tool threat protection integration with Microsoft Defender and Purview to prevent secret and PII leaks.
- Supports federated Model Context Protocol (MCP) servers, allowing organizations to combine multiple backends under custom namespaces and select fine-grained tools for agent consumption.
- Offers robust FinOps and cost management features, including token consumption attribution by team/key/model, dashboards via Application Insights, and OpenTelemetry support.
- Komatsu shared a real-world case study using Azure AI Gateway as a shared enterprise AI platform to establish a single governed path, eliminate key chaos, and manage cost chargebacks across global operations.
