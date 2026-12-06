## Short Summary

Presented by MVP Martina Grom at Microsoft Ignite 2026, session THR1803 explores the security and governance challenges of AI agents, equating them to more dangerous service principals due to their complex reach across tools, data, and delegated permissions. The session demonstrated how an AI agent with seemingly zero direct permissions could still access sensitive HR and payroll data via an overarching Azure project managed identity attached to its storage resource. Martina emphasized a comprehensive governance framework covering agent blueprints, Entra ID agent identities, Purview, Defender, and Agent 365 to manage identity, lifecycle, ownership, and effective reach.

## Key Takeaways

- Agent identities do not hold credentials directly; instead, credentials and access control live within the agent's blueprint, allowing multiple agent instances to inherit permissions as a parent-child relationship.
- Effective reach for agents spans multiple layers—identity, permissions, delegation, tools, and data—meaning securing just the agent's direct Entra ID permissions is insufficient if underlying resource-level managed identities (such as project managed identities on Azure Blob Storage) have broader access.
- Effective agent governance requires combining Microsoft Entra ID (for agent identities, owners, and sponsors), Microsoft Purview (for data access visibility), Microsoft Defender (for behavior monitoring and risk response), and Agent 365 to avoid fragmented governance silos.
- Disabling or blocking an agent in Entra admin center or Agent 365 only removes it from Copilot or Teams and stops sign-ins, but the agent and its blueprint still exist in platforms like Microsoft Foundry, requiring a proper retirement and cleanup process.
- Every agent identity should have both a business sponsor (responsible for business intent and accountability) and a technical owner from IT to properly manage the lifecycle and governance rules, akin to Microsoft Teams and Microsoft 365 groups.
- Conditional Access can block high-risk agents based on behavior via Defender, but blocking or disabling an agent is equivalent to disabling a user account and does not automatically delete or retire the workload from underlying development platforms like Microsoft Foundry.
