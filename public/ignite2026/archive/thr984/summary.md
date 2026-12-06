## Short Summary

This Microsoft Ignite 2026 session presented five reusable architectural patterns for building agentic data platforms on Microsoft Fabric and Microsoft Foundry, illustrated through an e-commerce incident at Contoso Outdoors. The presentation demonstrated how combining trusted data contracts, shared semantic models, Fabric IQ ontologies, and specialist agents enables reliable, domain-specific AI workflows. Hannah Data emphasized establishing a solid data and context foundation before introducing agents, while enforcing human-in-the-loop governance for all critical control actions.

## Key Takeaways

- Establish trusted data foundations using data contracts with explicit owners, version history, and automated quality checks before deploying agents.
- Implement approved domain-specific measures in shared semantic models so that reports, copilots, and data agents all rely on consistent KPI definitions.
- Use Fabric IQ ontologies to model business context, defining business entities, natural language relationships, and data bindings to OneLake lakehouses.
- Orchestrate domain-specific specialist agents (such as business impact and operations data agents) centrally through Microsoft Foundry coordinators.
- Connect runbooks and policy constraint knowledge indexes to Foundry agents to ensure grounded, traceable, and evidence-backed troubleshooting.
- Publish coordinator agents directly to Microsoft Teams or Microsoft Copilot to provide business users with unified access to multi-agent workflows.
- Enforce human-in-the-loop governance and approvals (using Power Automate and Teams) to authorize and verify agent-proposed recovery actions before execution.
