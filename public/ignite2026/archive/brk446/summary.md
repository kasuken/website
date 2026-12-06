## Short Summary

Microsoft Ignite 2026 session BRK446 introduces 'Adaptive Apps,' an architectural design pattern that separates application intent from platform-specific infrastructure to ensure portability across Azure, on-premises, and multi-cloud environments. Designed to address data residency, sovereignty, and business continuity needs, the session demonstrated multi-tier applications and agentic AI systems running seamlessly across cloud and edge. Demonstrations highlighted resilient local operations using open-source tools like Radius, Keycloak, Project Kaito, and grant-based agent governance.

## Key Takeaways

- Adaptive Apps Pattern: A decoupled architectural design pattern rather than a strict framework, enabling organizations to maintain business continuity, comply with data residency and sovereignty requirements, and migrate workloads off Azure if necessary.
- Radius Open-Source Abstractions: Leverages Radius (from Azure CTO's innovation office) to provide platform-agnostic abstract resource definitions that map via environment-specific 'recipes' to native platform infrastructure like Azure Front Door or Kubernetes pods.
- Local Authentication via Keycloak & Entra Federation: Uses application-local OIDC identity providers like Keycloak federated with Microsoft Entra ID to maintain continuous authentication during internet disconnections or air-gapped scenarios.
- Edge AI & Model Management with Project Kaito: Incorporates Project Kaito on Kubernetes for native local language model management, MQTT for decoupled messaging, and AI gateways (such as LiteLLM) for intelligent request routing between large cloud models and local models.
- Portable Agent Memory Synchronization: Implements memory portability using synchronized databases (such as PostgreSQL) with one-way commit constraints between cloud and edge to maintain conversation context continuity during failovers without complex two-way synchronization conflicts.
- Grant-Based Enterprise Agent Governance: Introduces grant-based consumption models (specifying hourly quotas or dollar limits) allowing disconnected or unstable local agents to operate safely within pre-authorized encrypted grants recorded via immutable ledgers.
