## Short Summary

Napster's Edo Segal, joined by Microsoft's partner contact and two Napster engineers, shows how to add a human-like video agent to an existing website using the Napster Omni Agent API, a coding-agent prompt and Microsoft Foundry. The agent has persistent memory and works across video, audio, text, WhatsApp, phone and kiosk. A key technique is an "Edge MCP" server generated from the site's source and embedded in its JavaScript, so the agent can act on and see the page without a vision model. Segal also announces the public preview of Napster on Azure via Azure Native Integrations.

## Key Takeaways

- **Omni Agent API**: A single API for a multimodal agent (video, audio, text, WhatsApp, phone call, kiosk) that remembers users across channels, framed as moving from interfaces to relationships.
- **Azure announcement**: Public preview of Napster on Azure through Azure Native Integrations, with unified billing via marketplace, provisioning in the Azure portal and single sign-on into the Napster portal. Napster is the experience layer; the Foundry agent is the intelligence layer.
- **One-day build**: Give a coding harness (the talk mentions Claude Code and Visual Studio, any harness works) an API key and the provided prompt; it studies the site's code in git and creates the agent without involving multiple teams for knowledge, tools and MCP setup.
- **Edge MCP (agent bridge)**: Two skills (identify and agent) generate an MCP server in the site's JavaScript that exposes capabilities (the agent's "hands") and state providers (its "eyes"). Because the learning happens once at authoring time, it avoids slow, costly screenshot analysis by a vision model.
- **Foundry integration**: The agent skill deploys an agent into Azure AI Foundry; existing Foundry agents (memory, knowledge, tools) can be reused as the "brain" with Napster as the "face". Access needs only two Entra ID roles: Cognitive Services User and Azure AI Foundry User.
- **Cost claim**: Napster says video avatars are offered at one cent per minute versus about $0.20 per minute for other video-agent providers, a roughly 20x difference.
- **Model dependency**: The team said this was not possible three months earlier and relies on frontier models such as the newest OpenAI models and Opus 4.8 to read a codebase and predict user actions.
- **Demo**: In a store demo, a user asked for "OLED TVs under $2000" and the agent drove the site live, with capability calls and state updates visible in a debug window. A hackathon with over $2,000 in prizes was announced.
