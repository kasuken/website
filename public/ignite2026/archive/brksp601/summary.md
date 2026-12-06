## Short Summary

This Microsoft Ignite 2026 session explores how organizations can discover, secure, and manage ungoverned "shadow AI agents" across custom Python applications, low-code platforms, and external clouds using Microsoft's Agents 365 governance suite. Presenters Rafsan Husainov and Matthew Devaney demonstrated how to bring an unmanaged Python-based agent under enterprise control using the Agents 365 SDK, assigning it a unique Microsoft Entra Agent ID, blueprint, owner, and sponsor. The session showcased end-to-end integration across familiar administrative tools—including Microsoft Entra for conditional access and access packages, Purview for data loss prevention (DLP) policies, Defender for runtime telemetry, and M365 Admin Center for centralized visibility.

## Key Takeaways

- Agents 365 Control Plane: Provides centralized observability, governance, and security across agents built in Copilot Studio, Microsoft Foundry, SharePoint, external platforms (AWS Bedrock and Snowflake AI), and custom code.
- Microsoft Entra Agent ID & Blueprints: Assigns every agent a unique identity linked to a shared blueprint, enabling centralized credential and permission management while tracking technical owners and business sponsors.
- External Agent Onboarding via SDK: Custom Python agents (e.g., running in Azure Container Apps) can be registered and governed using the Agents 365 SDK and VS Code GitHub Copilot skills.
- Microsoft Purview DLP Policies: Enforces data loss prevention rules targeted at specific agent identities to block sensitive data leaks (such as credit card or bank account details) in real time.
- Conditional Access & Access Packages: Applies enterprise security controls to agents, including risk-based conditional access policies, MCP tool invocation blocks, and time-bound access packages with approval workflows.
- Automated Lifecycle Workflows: Automatically reassigns agent ownership to a sponsor's manager when an agent builder or sponsor leaves the organization, preventing orphaned, ownerless agents.
- Centralized Telemetry in Defender: Gives security and compliance teams full visibility into agent runtime activity, inference calls, and MCP server tool invocations via Microsoft Defender and the M365 Admin Center.
