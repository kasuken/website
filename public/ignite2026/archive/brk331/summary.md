## Short Summary

In Microsoft Ignite 2026 session BRK331, presenters from Microsoft Security introduced Microsoft Entra Conditional Access as a unified policy engine securing both human users and AI agents. They demonstrated how new features like conditional access policy plans help organizations scale controls without policy sprawl, while conditional access for AI agents and dynamic controls adapt access in real time based on changing runtime risk and context.

## Key Takeaways

- Microsoft Entra Conditional Access Policy Plans (Public Preview): A new framework that organizes access controls around objectives rather than flat lists, supporting up to 100 plans per tenant and 100 rules per plan with inheritance of shared conditions.
- Support for Both Assistive and Autonomous AI Agent Flows: Conditional access governs both agents acting on a user's behalf with delegated permissions (e.g., GitHub Copilot CLI, Claude Code) and autonomous agents operating independently with dedicated agent identities.
- Dynamic Agent Risk Model: A continuous risk assessment model combining runtime level, exposure level, and blast radius across identity, data, network, and endpoint signals.
- Conditional Access Dynamic Controls (Unlimited Preview): Extends policy enforcement from authentication time to action time, enabling graduated responses such as requiring human approval, restricting sensitive actions, or blocking entirely.
- Granular Action Categories and Global Secure Access Integration: Policies can target specific sensitive action categories (such as identity/access changes, credential actions, and sensitive data access) across Microsoft destinations and third-party apps via Global Secure Access.
- Real-Time Session Adaptation Demonstrated: A live demonstration showcased how an agent session automatically triggers human approval via Entitlement Management at low/moderate risk, restricts risky actions at medium risk, and blocks the agent session entirely at high risk without interrupting the user's manual sign-in.
