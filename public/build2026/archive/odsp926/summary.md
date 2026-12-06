## Short Summary

Napster's Edo Segal and Chief Product Officer Ziv Navoth present the Napster Omniagent API, which lets developers embed real-time, video multimodal agents into applications. They emphasize low cost, Azure-native architecture and fast deployment, then walk through a create, deploy, monitor flow by building "Vera", a field service specialist, and testing her in a playground. The takeaway is that the service is available today on Azure and a quickstart gets a running agent in under 15 minutes.

## Key Takeaways

- **Cost**: The Omniagent API runs at one cent per render minute when you bring your own LLM, claimed to be roughly 20 times cheaper than alternatives; a five-minute call costs five cents and an agent running eight hours a day costs less than $5.
- **Azure-Native Stack**: Browser SDK connects over HTTPS and WebRTC through Azure Front Door; core pods run on auto-scaled Azure Kubernetes Service; rendering runs on dedicated Azure VM clusters streaming synchronized video over WebRTC; private endpoints are supported and it can use your own or Napster's Azure OpenAI deployment.
- **Enterprise Benefits**: Charges appear on the existing Azure invoice, existing Azure Policy, Defender and DDoS protection apply, and swapping LLM providers is a configuration change rather than a rewrite.
- **Agent Anatomy**: An agent is the Omniagent (face, voice, personality) plus knowledge (documents and data), FAQs (curated answers) and tools (actions such as get service history, look up part, order part, schedule inspection, escalate to engineering); developers can start from stock agents, create an Omniagent or a Digital Twin of a specific person.
- **Provisioning**: Create it from the Azure portal like any other resource, with a dashboard and a full REST API; the demo agent Vera was given a photo-based avatar, service knowledge, an FAQ and a customer lookup tool, then tested in a playground.
- **Multichannel Deployment**: The same agent runs on the web (WebRTC SDK mounted to any page element), in native apps (WebSocket voice), on the phone (inbound SIP and VoIP) and over text, with a memory option that carries context across channels.
- **Monitoring and Customers**: Every session is auditable with transcripts, tool calls, memory reads and writes and user identity, with outcome tracking; Siemens field service technicians are cited as a key deployment, and the same runtime serves customer service, sales onboarding and training.
