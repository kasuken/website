## Short Summary

In this five-minute live demo session, Carlos Camacho from Red Hat demonstrates how to deploy an Azure MCP server from the Red Hat OpenShift AI (ARO) MCP catalog and integrate it into an open-source multi-agent support resolution system. He walks through the layered architecture—combining a PatternFly web chat UI, a security/audit layer, an intent-detecting routing agent communicating over A2A, and specialized agents built with ADK—before testing both authorized and unauthorized user flows.

## Key Takeaways

- The Agentic Partners Integration AI quickstart uses a multi-layer architecture: a PatternFly web UI for user chat, an orchestration and security layer handling authentication/authorization/auditing, a routing agent for intent detection, A2A for inter-agent communication, and ADK for building the agents.
- Through the OpenShift AI MCP catalog, administrators deploy the Azure MCP server directly onto a Red Hat OpenShift cluster by specifying deployment name, project, and Azure tenant configuration, with containerd image management and managed identity authentication handled automatically without custom glue code.
- In the live demo, a logged-in user with access to three of four agents queries the system about the Well-Architected Framework for AKS and best practices for Azure web applications; the routing agent delegates to the Azure support agent wrapping the Azure MCP server and surfaces both the Markdown response and executed MCP tools.
- All security events and tool executions are captured via OpenTelemetry into an Audit Trail showing user group memberships and whether requests were accepted or denied.
- Logging in as an unprivileged user ("Josh") who belongs to no department and has access to zero agents causes the routing agent to deny the request and record the denial in the OpenTelemetry audit log.
