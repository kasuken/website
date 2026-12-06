## Short Summary

Lee Stott, a Principal Cloud Advocate, interviews Jeff Hollan, Partner Director for Foundry Agents, about Hosted Agents in Microsoft Foundry, which are in preview. Hosted Agents let developers bring their own agent code or harness and have Foundry run it at scale with models, tools and observability. They discuss the prototype-to-production gap, Entra agent identity and roles, and the advice to experiment with strong harnesses and try the Foundry quickstarts.

## Key Takeaways

- **What Hosted Agents Are**: Unlike prompt-based agents where the model decides how to execute, you bring your own code or harness (LangGraph, Microsoft Agent Framework, Anthropic Agent SDK, GitHub Copilot SDK), test locally, and Foundry hosts it and connects models, tools and observability.
- **Prototype to Production Gap**: Prototypes can be built in an hour or two with coding agents. The gap lies in quality (evaluations and observability), scale and reliability to thousands or millions of users, and versioning and lifecycle management. Hollan says classic DevOps patterns still apply.
- **Entra Agent Identity**: Supports managed identity or service principal access, on-behalf-of identity with user consent, and standalone agent identity, with telemetry to tell whether the agent or the user acted. Any Foundry agent gets an agent identity out of the box.
- **Roles and Guardrails**: Foundry has new roles such as Foundry User, Contributor and observability roles for least privilege. Work is underway on restricting agents to specific tools, for example allowing only three of an MCP server's tools.
- **Underestimated Potential**: Hollan says people underestimate how much value an agent can add when you get out of its way, citing OpenClaw, Hermes Agent and Copilot CLI, while balancing this with governance.
- **Next Step**: Try one of the three quickstarts in the Microsoft Foundry documentation, plus the labs and blogs, and test what agents can and cannot do.
