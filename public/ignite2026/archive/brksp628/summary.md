## Short Summary

In session BRKSP628 at Microsoft Ignite 2026, IBM Consulting leaders Rajiv Dhutia and Mihir Shah share how Chevron successfully scaled enterprise AI by applying IBM's internal "Client Zero" transformation methodology. Powered by Microsoft Copilot Studio, Microsoft Teams, and Azure, the initiative transformed high-volume HR operations—such as employment verification letters, personal profile updates, and training completions—into self-service agentic workflows. The session demonstrates how combining human-centered design with multi-agent orchestration and silent on-behalf-of authentication unlocks measurable business value and operational efficiency.

## Key Takeaways

- Applied IBM's internal "Client Zero" transformation approach (which delivered $4.5+ billion in savings) to Chevron's HR operations, scaling an agentic HR solution live to 13,000 employees in the US.
- Leveraged Microsoft Copilot Studio and Microsoft Teams as the primary user interaction layers, using a multi-agent architecture with a main orchestrator and domain-specific sub-agents (e.g., employee profiles, manager actions, time off) to ensure high performance and scalability.
- Overcame technical challenges with silent "on-behalf-of" (OBO) authentication using Microsoft authentication and Azure Functions to securely maintain user permissions in enterprise source systems like Workday, SuccessFactors, and ServiceNow without consent pop-ups.
- Redesigned business processes using the "eliminate, simplify, automate" methodology, cutting multi-day HR tasks (like generating an employment verification letter or changing cost centers) down to under a minute via direct API calls.
- Integrated out-of-the-box Microsoft features such as knowledge graph connectors, semantic search, native analytics, and reactions/feedback stored in Dataverse to continuously improve the agent experience.
- Prioritized use cases by analyzing historical ServiceNow ticket data to identify high-frequency requests, moving from a 20-transaction initial rollout to over 40 complex transactions and integrations.
- Established crucial governance and data privacy guardrails to handle PII and sensitive HR data securely, deciding to leave sensitive documents (like PDFs) accessible within source systems rather than shared directly in chat or OneDrive.
