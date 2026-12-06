## Short Summary

Session ODSP2205 explores how AI agents, human oversight, and business infrastructure integrate within an accountable workflow using the AGENTIC STAR 3.0 platform. The session demonstrates a multi-stage customer inquiry process—moving from an AI inquiry analyst gathering evidence and identifying gaps, through a mandatory human review point, to an AI response drafter generating a transparent draft. Additionally, it details how Azure services such as Azure Kubernetes Service, Azure Database for PostgreSQL, Azure OpenAI, and Azure Monitor support the application's secure execution, data persistence, and operational visibility.

## Key Takeaways

- The AGENTIC STAR 3.0 platform workflow connects discrete agent assignments with structured human review points to ensure business accountability.
- In the demonstrated customer inquiry for North Star Services, the inquiry analyst agent successfully synthesized account and policy records while explicitly surfacing critical gaps like missing pricing and commercial approvals.
- Human reviewer gates control workflow progression between stages, allowing teams to verify business judgment and handle unresolved items before generating final communications.
- The response drafter agent produces clearly marked drafts that combine request details, referenced account/policy sources, and explicit open items for human verification.
- Azure Kubernetes Service (AKS) hosts application components and isolated conversation working environments for agent tasks.
- Platform data storage and security rely on Azure Database for PostgreSQL, blob storage, managed identities, and workload identities.
- Azure Monitor and Log Analytics provide infrastructure diagnostics, while AGENTIC STAR execution records track task assignments, returns, and process states.
