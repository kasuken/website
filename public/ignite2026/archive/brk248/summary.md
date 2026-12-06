## Short Summary

In session BRK248 from Microsoft Ignite 2026, Sarah Bird and Natasha Crampton discuss how Microsoft approaches AI governance, safety, and security amidst rapid accelerations in software development and agentic AI systems. They share practical insights into risk-based governance, rebaselined internal standards, and automated evaluation tools. Major announcements and capabilities highlighted include the `ASSERT` eval-generation tool, GitHub prompt injection code inspection, and the multi-organization AI Transparency Initiative.

## Key Takeaways

- Rebaselined Responsible AI Standard: Microsoft updated its internal rule book to clearly separate developer versus deployer obligations across model, platform, and application layers, including specific rules for autonomous agents while shielding engineering teams from navigating individual global laws directly.
- Automated Eval Generation via ASSERT: To overcome human bottlenecks in generating evaluation datasets, Microsoft introduced ASSERT (open-sourced earlier in the year), which leverages AI calibrated by human experts and Microsoft Research frameworks to scale high-quality evals.
- GitHub Code Inspection for Prompt Injection: Released at GitHub Universe, new code inspection capabilities directly analyze source code prior to deployment to detect AI-specific risks like prompt injection vulnerabilities.
- AI Transparency Initiative: Announced by Satya Nadella with over 40 initial organizations, this initiative establishes standardized telemetry and evidence streams across different models and providers to ensure deep operational observability.
- Foundry Platform & PyRIT Red Teaming: Microsoft provides enterprise customers with built-in controls on the Foundry platform, featuring the AI Red Teaming Agent and its open-source equivalent PyRIT for rigorous safety testing.
- Agentic Governance & Engineered Controls: Governing agents requires managing identity, autonomy, tool/memory affordances, and deployment contexts through engineered controls embedded in platforms like Foundry and Agent 365 rather than relying solely on abstract PDF policies.
- Centralized Real-Time Guardrails: Microsoft implements centralized core primitives and real-time guardrail systems that allow the company to patch risks and adopt new regulatory requirements in a single place, instantly benefiting all integrated products.
