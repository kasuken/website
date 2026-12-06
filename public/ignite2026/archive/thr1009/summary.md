## Short Summary

At Microsoft Ignite 2026 session THR1009, Danielle Cass from Microsoft's Responsible AI Engineering organization led an interactive discussion on building safer, more reliable agentic workflows in enterprise environments. Joined by tech leads from regulated sectors like banking and cybersecurity, the session addressed core challenges including governance, guardrails, and managing stakeholder expectations around agent autonomy. Speakers outlined practical strategies and architectural best practices—drawing on insights from Microsoft MVP Jonah Anderson—to help teams implement robust evaluation, permission scoping, and human-in-the-loop controls.

## Key Takeaways

- Rate every agent tool by risk and enforce explicit approval gates on risky tools, including code-level timeouts that default to 'no' when unverified.
- Strictly shrink what an agent can reach by assigning dedicated identities, specific tools, and explicit allowed lists rather than granting sweeping data access (such as all historical Teams meetings).
- Enable robust tracing and incorporate 20 to 50 real-world failure cases into automated testing within CI pipelines.
- Establish clear human-in-the-loop oversight boundaries to determine when an agent acts autonomously versus when a human decision-maker must intervene in regulated domains like banking and national cybersecurity.
- Address multi-layered governance across enterprise tools like Microsoft Foundry, Power Platform, and Copilot Studio to safely manage citizen developers and prevent shadow AI risks.
- Implement systematic evaluation frameworks to verify agent accuracy and reliability, preventing issues like model hallucination and uncritical 'meat proxy' human validation.
