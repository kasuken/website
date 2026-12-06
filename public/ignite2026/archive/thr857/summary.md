## Short Summary

Microsoft Ignite 2026 session THR857 showcases Microsoft Agent 365, a centralized solution designed to discover, secure, govern, and scale AI agents across enterprise estates. The session demonstrated live workflows combining the Entra Agent ID, dynamic risk scoring across runtime, exposure, and blast radius, and cost/value tracking. It also featured partner integrations with Cyera (for data discovery and AI governance via Agent Guardian) and Darktrace (for behavioral anomaly detection and policy enforcement), alongside scaling mechanisms for ingesting thousands of agents via SDKs, Copilot Studio, and connected platforms like Anthropic Claude.

## Key Takeaways

- Entra Agent ID serves as a foundational identity construct analogous to a user email or ID, enabling federated access and granular security and governance controls across multiple agent instances.
- Agent 365 calculates a dynamic agent risk score evaluating three key pillars: Runtime risk (active threats/tool invocations), Exposure risk (data exfiltration, indirect prompt injection, privilege escalation), and Blast radius risk.
- Cyera's Agent Guardian integrates with Agent 365, utilizing data discovery, classification, and context enrichment with a 96% precision rate to feed threat signals into Microsoft Sentinel.
- Darktrace Secure AI integrates behavioral monitoring and free-text policy parsing into Agent 365, detecting risks when an agent stays within its permission boundaries yet exhibits abnormal behavior.
- Agent 365 provides granular business governance by tracking exact session costs, model insights, and value per use case, complete with a 'similar agents' redundancy check and an 11-point agent assessment.
- Organizations can scale agent onboarding through three methods: automatic population of Copilot Studio first-party agents, an SDK for mission-critical custom agents, and one-click connected platform ingestion for multi-vendor agent fleets (e.g., Anthropic Claude).
- Enterprise environments are projected to scale significantly, anticipating roughly 150,000 agents per Fortune 500 company by the end of 2027, shifting industry focus from pure observability to governance, security, and business value.
