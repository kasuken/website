## Short Summary

Microsoft Ignite 2026 session THR871 demonstrates how Fabric IQ allows teams to build governed business context once via ontologies and reuse it across analytics, copilots, and custom agents. The session illustrates both data-first approaches (combining Power BI semantic models, lakehouses, and real-time event houses) and model-first approaches (importing industry-standard RDF/OWL ontologies like oil and gas OSTU). Additionally, it showcases how ontologies expose Model Context Protocol (MCP) endpoints and integrate with Microsoft 365 Copilot to bridge structured enterprise data with unstructured Office context.

## Key Takeaways

- Three-Layer Context Architecture: Fabric IQ structures enterprise context using OneLake (storage/governance), Power BI semantic models (metrics/measures), and operational intelligence ontologies (business concepts, rules, and actions).
- Flexible Creation Pathways: Teams can use a data-first approach with ontology agents to build contexts from semantic models, lakehouses, and real-time event houses (e.g., shipment telemetry), or a model-first approach importing RDF/OWL industry ontologies like the 2,500+ type oil and gas OSTU model.
- Live Data Binding & Property Constraints: Ontologies are live-bound to underlying data sources and support natural language property constraints and business rules that govern and guide AI agent reasoning.
- Model Context Protocol (MCP) Support: Every Fabric IQ ontology exposes an MCP endpoint with an ask-ontology tool, enabling custom agents (such as custom Foundry agents) to query enterprise context with full telemetry and tracing.
- Microsoft 365 Copilot Integration: Fabric IQ ontologies are automatically indexed as first-class searchable items in M365 Copilot, allowing users to query structured ontology data alongside unstructured Office sources like emails, SharePoint, and OneDrive.
- Human-in-the-Loop Governance & Reusable Skills: AI-inferred ontology structures undergo human review and approval before deployment, and can be packaged as reusable agent skills available through the skills-for-fabric repository.
