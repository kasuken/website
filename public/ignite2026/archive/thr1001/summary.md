## Short Summary

Microsoft Ignite 2026 session THR1001 explores a production multi-domain agent architecture on Azure designed to secure agent sprawl through centralized governance. The session demonstrates how to unify domain agents using Microsoft Foundry hosted agents, Entra Agent IDs with least-privilege role assignments, Model Context Protocol (MCP) servers with content safety checks on tool calls, and Azure API Management (APIM) as a single governed AI gateway. Additionally, it highlights both manual GitHub reference implementations and a 1-hour marketplace shortcut solution (AI Universe by 42) to automate secure enterprise agent deployments and prevent security threats like blue phishing.

## Key Takeaways

- Azure API Management (APIM) acts as a single governed entry point and AI gateway for all model calls and tool calls across every domain agent.
- Entra Agent IDs and federated credentials provide strict, identity-per-agent governance with human sponsors, avoiding shared app registrations and hardcoded API keys.
- Model Context Protocol (MCP) servers broker tool access with content safety checks applied directly to tool-call arguments.
- Microsoft Foundry Control Plane and hosted agents (GA July 9, 2026) provide centralized fleet monitoring, open-telemetry traces, and application insights tracking.
- Conditional access policies and agent ID lifecycle policies help mitigate risks like "blue phishing" where malicious blueprints attempt to spawn unauthorized agent identities.
- The session reference architecture utilizes internal Azure Container Apps, Key Vault with private endpoints, and Log Analytics with KQL queries.
- A commercial shortcut ("AI Universe" by 42 available on the Azure Marketplace) enables administrators to deploy the entire multi-domain governed agent pattern in under an hour with built-in compliance, data classification, and shared "wisdom" skills.
