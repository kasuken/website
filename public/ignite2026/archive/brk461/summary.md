## Short Summary

This Microsoft Ignite 2026 session explores how healthcare organizations can break down data silos and transition from being data-rich and information-poor to trusted insights and AI-powered intelligence using Microsoft Fabric. Kevin Horlock from Microsoft and Evan Lyons from Peterborough Regional Health Centre (PRHC) present real-world implementation strategies and live product demonstrations highlighting OneLake, Spark, semantic models, ontologies, and real-time intelligence. The session demonstrates how to unify EHR, operational, and unstructured clinical data to power secure agentic workflows and clinical command centers while maintaining strict governance.

## Key Takeaways

- Peterborough Regional Health Centre (PRHC) built its enterprise data platform ('Peregrine') on Microsoft Fabric in eight months, leveraging an existing Microsoft stack to unify fragmented systems like Epic, Workday, and UKG across seven hospital sites on two-week agile release cycles.
- Microsoft Fabric's OneLake unifies multi-source healthcare data—including direct-connect EHR shortcuts (Epic/Cerner), operational logs, IoT feeds, and unstructured clinical notes—through bronze, silver, and gold medallion architecture tiers.
- Fabric notebooks utilize Python-based AI functions to automatically enrich unstructured clinical notes by extracting diagnoses and medications, classifying medical specialties, and performing sentiment analysis.
- Fabric ontology layers establish business context and relationships across patient dimensions and encounters, powering data agents that support natural language queries and integrate with M365 Copilot via Fabric IQ and Work IQ.
- Security and data governance are enforced technically through external tenant data sharing controls, row- and column-level security filtering, Microsoft Purview integration, and Compliance Manager AI assessment models.
- Agentic operational command centers predict patient admissions 48–96 hours in advance, optimize staffing skill mixes via ERP data (Workday), track physical asset locations, and guide decision-making using staged agent autonomy with mandatory human-in-the-loop validation.
