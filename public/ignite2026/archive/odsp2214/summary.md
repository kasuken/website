## Short Summary

In Microsoft Ignite 2026 session ODSP2214, Stephen Weinrich presented the 'Zero Legacy Agent Squad'—a Slalom accelerator featuring 17 language-specific AI agent specialists designed to analyze legacy codebases and produce traceable modernization inventories. The session demonstrated how the agent squad runs a rigorous nine-phase methodology either via a guided desktop workflow or directly inside GitHub Copilot Chat using slash commands. The demo successfully assessed 82,000 lines of legacy .NET Framework Web Forms code in minutes for $0.59, delivering markdown findings and a branded HTML executive portal.

## Key Takeaways

- Zero Legacy Agent Squad Accelerator by Slalom featuring 17 language specialists (including COBOL, Classic ASP, Delphi, Fortran, FoxPro, Java, .NET Framework/Core C#, SQL Server, Oracle PL/SQL, PHP, and VB.NET) equipped with era-specific knowledge, dead-code detection, and dependency resolution.
- Rigorous Nine-Phase Methodology moving across three arcs: orientation (structure, config, decomposition), analysis (dead code, static analysis, call stacks), and translation (business logic in plain English, technical debt across 8 severity categories, and modernization readiness).
- Dual Execution Gears consisting of a high-level scan (single pass for breadth and first-week assessment) and a deep-level analysis (sequential phases 1 through 9 for granular risk deep dives).
- Guided Desktop Workflow providing a 6-step process with real-time token and cost metering (e.g., assessing 82,000 lines of legacy C# code in minutes for $0.59).
- GitHub Copilot Chat Integration allowing engineers to run identical agents and skills directly inside their editor via repository-portable files in `.github/agents` and slash commands like `/language-identifier`, `/high-level-scan`, `/create-html-visualization`, and `/create-language-agent`.
- Traceable Dual Deliverables generating source-traceable markdown documents for engineers and a 13-file Slalom-branded HTML executive portal with severity triage and clear migration recommendations (such as UI rewrites and characterization testing prerequisites).
- Privacy and Extensibility supporting local source acquisition to keep sensitive code under client control, alongside easy extensibility to new languages using `/create-language-agent`.
