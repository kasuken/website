## Short Summary

In this Microsoft Ignite 2026 session, Microsoft MVP Tiffany Songvale presents a practical framework for governing Copilot agents across various risk tiers instead of applying a uniform policy. The presentation details how organizations can leverage Microsoft Purview, Copilot Studio, Agent 365, and Data Loss Prevention (DLP) controls to prevent agent sprawl, protect sensitive data, and scale securely. Attendees received actionable guidance on establishing environment strategies, mandatory agent ownership, and measuring success against real business outcomes rather than vanity usage metrics.

## Key Takeaways

- Categorized Governance Zones: Agents span from low-risk personal quick-assist tools (Zone 1) and citizen developer low-code agents (Zone 2.1) to IT-connected business process agents (Zone 2.2) and high-risk autonomous pro-code strategic agents (Zone 3), each requiring tailored governance.
- Environment Strategy and DLP Controls: Organizations must avoid building agents in the default environment, establishing dedicated dev, test, and production environments alongside Data Loss Prevention (DLP) policies to manage connector access.
- Mandatory Ownership and Inventory: Every deployed agent must have a designated, accountable owner and be tracked in an enterprise inventory (such as Agent 365), with the Center of Excellence (CoE) possessing direct administrative access.
- Data Structure Limitations: Agent Builder cannot traverse more than two levels deep within SharePoint or data hierarchies, requiring centralized context management and rigorous data hygiene with sensitivity labels.
- Business Outcome-Driven Analytics: Organizations should discard superficial productivity metrics (like 15 minutes saved daily) and instead evaluate agents against tangible business objectives, such as lowering employee attrition through onboarding agents.
- Rigorous Production Readiness and SDLC: Scaling enterprise agents requires treating them like software products, ensuring formal sign-off from named owners, re-evaluating instructions and knowledge source security, and conducting thorough cross-environment testing.
