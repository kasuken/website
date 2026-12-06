## Short Summary

In Microsoft Ignite 2026 session THRSP1151, Tim Tyler from Gravity explores why treating AI agents purely as software limits trust and control, proposing instead that we govern them like human employees using the Agent Accountability Framework. He outlines the framework's three core domains (Assign, Align, and Account) which establish agent identity and sponsorship, bound roles and authority, and provide machine-speed oversight and recourse. The session highlights statistics from their state of AI agent security survey and introduces open-source resources at agentaccountabilityframework.org.

## Key Takeaways

- 75% of enterprises plan to deploy more AI agents in the next 12 months, according to the state of AI agent security survey referenced in the talk.
- The primary blockers for production-quality agents are cost/ROI, 'anarchy' (unsanctioned shadow AI), and risk from shared credentials and critical system access.
- The Agent Accountability Framework consists of three core domains: Assign (identity and sponsorship), Align (scope and authorization), and Account (oversight and recourse).
- Assign: Every agent must have a unique identity in a known registry (e.g., Agent 409) and a single human sponsor (e.g., Sven) who answers for the agent, establishing a clear 'line of accountability'.
- Align: Agents need defined job descriptions (roles and system prompts) and least-privilege authority boundaries to separate overall purpose from task-level missions.
- Account: Machine-speed oversight (using model managers, context managers, and work product managers) must judge probabilistic intents and deterministic rules, triggering graduated recourse ranging from redaction to suspension.
- The framework is open-source and features 45 existing controls for self-auditing, available at agentaccountabilityframework.org.
