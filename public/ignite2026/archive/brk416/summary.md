## Short Summary

Session BRK416 at Microsoft Ignite 2026 explored modern observability in the agentic era, demonstrating how Azure Monitor unites telemetry across applications, infrastructure, and AI agents. Presenters showcased end-to-end trace analytics, AI-driven troubleshooting via the Observability Agent, and business data correlation using Microsoft Fabric. Key announcements included general availability of Azure Monitor health models, the new Azure Monitor Skills plugin for GitHub Copilot, mirrored logs in Fabric OneLake, and VM support for the Azure Monitor pipeline.

## Key Takeaways

- Unified Agent Observability: Integrates Agent 365 and Azure Foundry to connect agent build-time evaluation metrics with production reliability and multi-persona workflows for builders, SREs, IT admins, and business owners.
- Trace Analytics & Diagnostics: Provides a newly redesigned trace experience and trace analytics that process thousands of spans instantly to pinpoint bottlenecks, tool call failures, and latency spikes across multi-agent chains (such as Foundry, AKS, and Azure Functions).
- Observability Agent & Skills Plugin: The Generally Available Observability Agent enables natural language telemetry queries and deep root-cause analysis, complemented by the new preview Azure Monitor Skills plugin for GitHub Copilot to automate detection, investigation, remediation, and validation.
- Azure Monitor Health Models (GA): Empowers teams to define service boundaries, nested health states, and SLIs/SLOs to filter out low-value alert noise and focus on real service degradation, as successfully utilized by customers like Ecolab.
- Microsoft Fabric Mirrored Logs: Exposes Azure Monitor telemetry into Fabric OneLake via free shortcuts, allowing users to write KQL queries, correlate CRM/business data, and use Copilot to generate automated business impact reports and quantify financial risk.
- Azure Monitor Pipeline & Cost Optimization: Expands telemetry collection capabilities by supporting Azure Monitor pipeline deployment on virtual machines (VMs) alongside Kubernetes, while adding built-in PII obfuscation and tokenization.
- Real-World Efficiency: Demonstrated customer success stories including KPMG reclaiming engineering hours through automated troubleshooting and Ecolab reducing incident noise.
