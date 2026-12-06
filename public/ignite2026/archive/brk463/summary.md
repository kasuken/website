## Short Summary

In session BRK463 at Microsoft Ignite 2026, Microsoft and Intermountain Health demonstrated how agentic AI and workflow orchestration transform patient safety from a retrospective reaction into proactive prevention. The speakers showcased 'Ignis,' an AI-assisted safety event triage and analysis solution built using Microsoft Foundry and the Microsoft Agent Framework that automates event categorization, clusters low-harm near-misses across dozens of hospitals, and generates root-cause action plans. The session highlighted how embedding Forward Deployed Engineers (FDEs) and leveraging Microsoft 365, Copilot harnesses, and Epic EHR integrations enable healthcare organizations to scale safety operations securely.

## Key Takeaways

- Intermountain Health deployed an AI-assisted safety event triage agent named 'Ignis' using the Microsoft Agent Framework to process 300-350 daily safety reports, utilizing an assurance agent to verify inferred fields and reduce manual triage burden.
- The solution enables risk analysts to cluster low-harm near-miss events across 30+ hospitals and 500+ clinics (such as point-of-care glucometer patient ID errors) to uncover system-wide risks, generate root-cause summaries, and build automated corrective action plans.
- The technical architecture utilizes Microsoft Foundry, the Microsoft Agent Framework, and the Copilot harness to manage context across work IQ, fabric IQ, web IQ, and enterprise identity systems.
- Implementation leverages Model Context Protocol (MCP) endpoints, markdown-based skill definitions, and secure integration with Electronic Health Records (EHR) like Epic using standard security scopes and tokens.
- Agentic decisions and document citations from SharePoint or OneNote are transparently governed and observable via a single governance plane in Agent 365.
- Microsoft utilized a Forward Deployed Engineer (FDE) model, embedding engineers directly within Intermountain Health to build shared semantic models and deliver capabilities through iterative vertical slices.
- The framework extends beyond safety reporting into multidisciplinary clinical workflows such as tumor boards and transplant committees, streamlining patient evidence preparation, meeting transcription, and EHR updates.
