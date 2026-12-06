## Short Summary

In session BRK301 at Microsoft Ignite 2026, presenters Ayca Bas and Marco Kessel demonstrated how the Microsoft IQ platform—comprising Web IQ, Foundry IQ, Fabric IQ, and Work IQ—enables developers to build context-aware AI agents. Using a live hotel management scenario, they showcased how Foundry-hosted agents leverage Model Context Protocol (MCP) and Agent 365 to reason across unstructured knowledge, live web data, structured business semantics, and enterprise workplace communications. The session highlighted advanced capabilities including independent agent identities, automated ontology generation, and ad-hoc multi-agent collaboration over standard communication channels.

## Key Takeaways

- Web IQ provides grounding APIs and MCP server integration (via Azure and webiq.microsoft.ai) that allow agents to browse real-world external data, including newly announced verticals like 'places' and live weather information.
- Foundry IQ introduces advanced unstructured knowledge grounding powered by the new 'Microsoft Retriever 1' model, knowledge graphs, custom retrieval/answer instructions, and enterprise synthesis via GPT-5.4 mini.
- Fabric IQ enables structured data access by translating semantic database models into business-entity ontologies (where relationships act as business verbs) and supporting standalone Fabric data agents that function as agentic microservices.
- Work IQ acts as a headless API layer for Microsoft 365 (Outlook, Teams, SharePoint), allowing agents to query organizational communications and execute actions via MCP, REST, and A2A protocols.
- Agent 365 allows agents to be provisioned with dedicated Entra ID identities, email addresses, M365 subscriptions, and custom security contexts (such as read-only file permissions) to enforce the principle of least privilege and limit blast radius.
- Ad-hoc multi-agent collaboration empowers autonomous agents with distinct identities to coordinate organically over standard enterprise communication channels (Teams and email) without relying on rigid container orchestration frameworks.
