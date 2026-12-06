## Short Summary

Microsoft Ignite session BRK250 introduced 'Agent Controls,' a new enterprise managed service and governance framework designed to enforce centralized policies across multi-framework and multi-cloud AI agents. The session showcased open-source building blocks including Agent Hooks, Agent Control Spec (ACS), and Assert, demonstrating how enterprises like Codeova Bank and HPE establish deterministic rules, LLM judges, and continuous compliance evaluation. These governance capabilities are integrated directly into Microsoft Foundry and Agent 365 to ensure scalable agent autonomy with enterprise control.

## Key Takeaways

- Agent Controls Service: Launched as a centralized enterprise managed service on Azure (backed by Azure content safety systems) providing a single policy decision point that returns verdicts (allow, deny, human escalation, or transform) across multi-cloud and multi-runtime agent ecosystems.
- Agent Hooks Open-Source Project: Standardizes intervention points throughout the agentic lifecycle—including user input, model calls, pre-tool calls, and final outputs—enabling universal integration across diverse agent frameworks.
- Agent Control Spec (ACS): A portable YAML-based contract allowing organizations to define centralized rules combining deterministic logic, safety filters, and non-deterministic rules evaluated via LLM judges.
- Assert Evaluation Tool: An open-source testing framework that translates natural language requirements into test suites and generates scorecards, demonstrated to drop policy violation rates from 37.5% to 0%.
- Microsoft Foundry & Agent 365 Integration: Agent controls are natively built into Microsoft Foundry for individual agents and Agent 365 for organization-wide agent fleets.
- Enterprise Validation (HPE & Codeova Bank): Hewlett Packard Enterprise (managing 400+ multi-agentic applications) and Codeova Bank validated the architecture for real-world scenarios such as preventing PII leaks, enforcing human-in-the-loop reviews for transfers over $10K, and detecting financial hardship advice.
- OpenTelemetry Audit Traces: The governance stack captures comprehensive OpenTelemetry traces recording every decision, intervention point, policy version, and evidence artifact to support rigorous auditing.
