## Short Summary

Microsoft Ignite 2026 session THRSP1120 demonstrated how Microsoft Foundry and Twilio partner to deploy scalable, omnichannel AI agents that handle real-time communications across voice, SMS, WhatsApp, and chat. The session showcased the new Twilio Agent Connect (TAC) integration with Microsoft Foundry hosted agents, which uses Twilio Conversation Orchestrator and Conversation Memory to maintain continuous customer context across different communication channels and sessions.

## Key Takeaways

- Twilio Agent Connect (TAC) features a dedicated Microsoft Foundry package that seamlessly connects Foundry-built agents (utilizing the Microsoft Agent Framework) directly to the Twilio communications platform.
- Twilio Conversation Orchestrator unifies disparate interactions—such as texting an airline and later calling via phone—into a single continuous conversation thread and isolated agent session.
- Conversation Memory automatically preserves and surfaces customer preferences and historical observations (e.g., preferred window seats) across channels and over time, enabling proactive agent assistance.
- Twilio Conversation Relay handles speech-to-text and text-to-speech, allowing developers to build a single agent that functions natively across messaging channels and voice calls.
- The solution runs directly within Azure Hosted Agents (backed by Azure API Management for secure verification), eliminating the need for separate compute infrastructure.
- Deployment is streamlined via open-source reference implementations available via pip, complete with a single `make deploy` command that sets up Azure resources, configures secrets, and points Twilio to the newly created agent.
- Owl Airlines was used in the live demonstration to illustrate adding a checked bag via SMS and subsequently changing a seat via a voice call while retaining full context of the previous transaction.
