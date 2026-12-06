## Short Summary

In Microsoft Ignite 2026 session BRKSP606, Anthropic Product Manager Julia Bodea presented how organizations can deploy Claude models within Microsoft Foundry to combine frontier AI capabilities with enterprise-grade trust, governance, and security. The session demonstrated native integration with Azure infrastructure, Entra ID identity management, and Azure consumption commitments, alongside real-world workflows such as automated bank dispute resolution and nuclear engineering documentation generation via Everstar's Gordian platform.

## Key Takeaways

- Seamless Procurement and Billing: Claude in Microsoft Foundry operates under existing Microsoft enterprise agreements and draws down Microsoft Azure consumption (MAC) commitments without requiring new procurement.
- Native Enterprise Identity and Tooling: Agents utilize Microsoft Entra ID for identity management, allowing developers to work within familiar Azure SDKs and Foundry tools.
- Flexible Model Selection: Teams can mix and match models based on use-case requirements, utilizing Opus for deep reasoning and long-running agents, Sonnet for balanced capability and speed, and Haiku for high-volume routine tasks.
- Strong Data Privacy Guarantees: By default, Anthropic personnel cannot access enterprise data, and Anthropic does not train models on enterprise data without explicit permission.
- Boundary Enforcement and Observability: Foundry Agent Service connects Claude to tools via the Model Context Protocol (MCP) on day one, while Entra ID and Azure Monitor enforce and trace strict operational boundaries.
- Customer Impact (Everstar): Everstar uses Claude in Microsoft Foundry for its Gordian platform under strict US nuclear export rules, producing a 208-page reactor safety analysis document in one day instead of four to six weeks.
