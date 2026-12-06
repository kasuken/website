## Short Summary

In session THR898 at Microsoft Ignite 2026, product managers Nikhil and Abhi introduced new resilience validation features in Azure Chaos Studio, highlighted by the rollout of Azure Chaos Studio Workspaces and new AKS testing extensions. The presenters demonstrated live how to inject 100% packet loss between an AKS ticketing application and Cosmos DB using natural language prompts via Copilot and easy chaos APIs. They emphasized moving from reactive firefighting to proactive validation before major launches, code changes, or as part of scheduled CI/CD build pipelines.

## Key Takeaways

- Introduced Azure Chaos Studio Workspaces as a new all-encompassing experience to simplify scoping and experiment creation across service groups, resource groups, and subscriptions.
- Showcased a new AKS testing extension offering specific faults like pod deletion, CPU and memory pressure, and network packet loss injection.
- Demonstrated natural language scenario creation using Copilot, alongside an open-source Model Context Protocol (MCP) server and easy chaos APIs.
- Conducted a live demo breaking a Contoso ticketing app on AKS with Cosmos DB via network disruption, contrasted against a resilient setup with automated database failover.
- Highlighted a broad fault injection library covering compute zone outages, DNS failures, Microsoft Entra ID disruptions, Azure Key Vault blocks, and Azure Service Bus misbehavior.
- Advocated for proactive validation best practices: running experiments pre-launch, mitigating risks from AI/agent-generated code, and gating CI/CD build pipelines on scheduled chaos tests.
