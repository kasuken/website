## Short Summary

Nicole Enders walks through what happens behind the scenes in Microsoft Entra and Agent 365 when makers build and publish agents in Copilot Studio. Through a recorded demo, she builds the same employee-service scenario twice, once with the Copilot harness and once with the standard harness, and compares when each agent gets an Entra agent identity and which granted permissions become visible. The session closes with guidance on governing older agents that were created before agent identities existed: recreate, migrate or wait.

## Key Takeaways

- Every published agent is effectively a new principal in your tenant; admins need to know what it can reach, who sponsors it and which permissions it was granted.
- Standard-harness agents get an Entra agent identity as soon as they are created, while Copilot-harness agents only get one when they are published.
- All Copilot Studio agents share the same agent identity blueprint, so policies applied to the blueprint are inherited by every agent built with Copilot Studio.
- The agent's creator becomes its sponsor, and owners and sponsors can be managed in Entra for lifecycle governance.
- Granted permissions (connector scopes) currently appear for standard-harness agents but not for Copilot-harness agents; Microsoft 365 core actions collapse into a single entry, and custom connectors or MCP tools may not be shown at all.
- Conditional access can be applied to agent identities just as it is for employees, to block risky operations.
- Agent 365 in the Microsoft 365 admin center gives admins an inventory of agents with their knowledge, instructions, tools, API calls and Purview-based security insights, without opening Copilot Studio.
- Makers, Power Platform admins, identity and security teams and Microsoft 365 global admins all own different "doors" and need to work together to run agents safely.

## Demo Walkthrough

- **Onboarding buddy (Copilot harness):** built with a name, description, icon, Copilot and Teams channels, a Word document as knowledge, and the *Get my profile* and *Get calendar view of events* actions. No agent identity appeared in Entra until the agent was published.
- **Expense desk (standard harness):** configured with the same tools and a similar knowledge document. An agent identity appeared in Entra immediately, and after publishing it showed one granted-permission entry.
- **Entra:** the same agent identity, blueprint, sponsor, owner, granted-permission and activity views are available in both the Azure portal and the Entra admin center.
- **Agent 365:** both agents appear in the agent inventory with their Entra agent identity and details; at the time of recording, the standard-harness agent did not display its custom icon.

## Three Terms to Know

1. **Blueprint:** the template used to create agent identities; the best place to apply settings every Copilot Studio agent should inherit.
2. **Connector scopes:** the permissions shown under granted permissions, reflecting what an agent's actions are allowed to do.
3. **Conditional access:** the Entra rules engine used to block risky operations by agents.

## Agents Built Before Agent Identities

Older Copilot Studio agents appear in Entra only as enterprise applications, without a blueprint, sponsor, connector scopes or conditional access support. There are three options:

- **Recreate** the agent, which is a lot of work but useful for complex agents you would build differently today.
- **Migrate** it in place using the preview migration feature, falling back to recreation if something goes wrong.
- **Wait** for Microsoft to migrate it automatically, accepting that you do not control the timing.

New agent accounts, which let agents own mailboxes and Teams presence, make agent identities even more important.

## What to Do on Monday

- In Entra, review **Agents > Agent identities** and their granted permissions.
- Check how your data policies interact with your agents.
- Find enterprise applications tagged **agent created by Copilot Studio**, count them, and decide for each whether to recreate, migrate or wait.
