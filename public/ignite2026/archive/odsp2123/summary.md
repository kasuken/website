## Short Summary

In session ODSP2123 at Microsoft Ignite 2026, Vasion CTO Corey Ercanbrack demonstrates how physical and scanned documents entering Multi-Function Printers (MFPs) represent a critical blind spot in traditional Zero Trust security strategies. He showcases Vasion's Intelligent Print Automation platform, highlighting a no-code drag-and-drop workflow triggered by an MFP badge scan that uses an AI agent to process invoices, detect hidden prompt injection fraud, and route results securely to OneDrive. The session emphasizes applying the five layers of Zero Trust—from Entra ID identity verification to granular RBAC and least-privilege agentic guardrails—to document processing pipelines.

## Key Takeaways

- Zero Trust blind spot in print and scan environments: With 60% of invoices arriving as paper or PDFs treated as paper, scanning documents at Multi-Function Printers (MFPs) into cloud storage without auditing subsequent software or manual touchpoints leaves a major Zero Trust vulnerability.
- Vasion's five layers of MFP security: Vasion secures a single MFP badge tap using Entra ID Direct Connect and SCIM provisioning, granular role-based access control (RBAC), rule-based deployment targeting, workflow builder permissions, and execution role validation.
- Intelligent Print Automation platform architecture: Vasion integrates six core capability modules—PrinterLogic for print modernization, Output for centralized ERP/EMR views, Agents, eSignature/eForms, Business Process Workflow, and Storage integrations (local and OneDrive/SharePoint).
- Natural language AI agent creation: Users can generate sophisticated document-processing agents using natural language prompts that automatically configure code interpreters, invoice-splitting skills, data extraction, and Excel report generation.
- Advanced AI prompt injection fraud detection: Modern attacks embed invisible fine-print text inside invoice documents instructing AI readers to auto-approve payments or alter account numbers; Vasion's workflow successfully detects and flags these hidden prompt injection threats.
- Deterministic workflow guardrails for AI agents: To prevent unauthorized actions, AI agents operate within deterministic workflow rails where their access is restricted strictly to assigned instructions, routing outputs safely into structured storage or human-in-the-loop approval processes.
