## Short Summary

Microsoft Ignite 2026 session BRK284 explores how Azure AI Landing Zones provide a proven architectural foundation to take enterprise AI agents from rapid proofs-of-concept to secure, scalable production environments using Microsoft Foundry. Speakers demonstrated an end-to-end implementation for a pharmaceutical company using centralized AI gateways, agent landing zone spokes, Microsoft Foundry hosted agents, and Foundry IQ knowledge bases. The session highlighted best practices for model sprawl control, private networking, cost attribution, and content safety enforcement.

## Key Takeaways

- Azure AI Landing Zones bridge the gap between rapid AI proofs-of-concept and enterprise production by extending existing platform landing zones with prescriptive governance and security checklists.
- Implements a hub-and-spoke architecture consisting of a central AI Gateway Hub (leveraging API Management for shared model routing and rate limiting) and decentralized Agent Landing Zone spokes per business unit or workload.
- Utilizes Microsoft Foundry hosted agents running on frameworks like LangGraph, Semantic Kernel, or the Agent Framework within managed secure containers with isolated sessions and managed identities.
- Integrates Foundry IQ knowledge bases backed by Azure AI Search, carrying user identity through queries to ensure retrieval-augmented generation (RAG) strictly adheres to source-level permissions.
- Enforces rigorous gateway policies via XML configurations in API Management, including Entra ID token validation, token/request rate limits, and content safety checks against prompt injection across all four safety categories.
- Provides automated provisioning and deployment using the Azure Developer CLI (azd) alongside modular Bicep and Terraform templates supporting network isolation and private endpoints.
- Supports end-to-end operational monitoring and quality assessment via Application Insights, Log Analytics, and automated Foundry evaluation pipelines tracking accuracy, grounding, governance, and instruction following.
