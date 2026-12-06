## Short Summary

Microsoft Ignite 2026 session THR980, presented by Martina Grom, explores the critical governance challenges of managing AI agents across Microsoft clouds, focusing on Microsoft Foundry agents connected to Work IQ and Microsoft 365. The session demonstrates how agents handle delegated permissions, surface sensitive data through execution traces or shared project sites, and require robust oversight. Furthermore, it showcases administrative control and discovery tools like Agent 365 and Microsoft Entra for managing ownership, identity objects, and agent lifecycles.

## Key Takeaways

- Four Governance Pillars: Production agents require strict enforcement of four controls—Ownership, Identity, Data Boundary, and Lifecycle management.
- Delegated Permissions via Work IQ: Foundry agents connected to Work IQ rely on delegated user permissions, ensuring agents only return data the signed-in user can access.
- Application Insights Trace Protection: Agent execution traces stored in Azure can expose sensitive content, requiring dedicated table registration in App Insights (currently in preview) to secure trace data.
- Multi-Object Architecture: A Foundry agent comprises six distinct objects across multiple platforms, including four Microsoft Entra objects (agent identity, blueprint, Work IQ principal, app registration/secret) and two Foundry project objects.
- Defined Governance Roles: Agents require a business sponsor for accountability (auto-created upon creation, supporting up to 100 sponsors) and an optional technical owner for configuration and operational control.
- Agent 365 Discovery and Enforcement: IT administrators can use Agent 365 to discover unmanaged agents, inspect their metadata, and block or disable them, though complete retirement requires cleaning up underlying Entra identities.
