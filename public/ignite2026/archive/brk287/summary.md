## Short Summary

In session BRK287 at Microsoft Ignite 2026, GitHub leaders presented GitHub Code Quality, a native platform capability designed to balance development velocity with code health without choosing between speed and control. The session demonstrated how combining CodeQL deterministic rules with LLM-based AI findings detects maintainability, reliability, and test coverage issues across both new pull requests and legacy repositories. It also showcased Agentic Autofix via GitHub Copilot, strict merge quality gates, and organizational trend dashboards that systematically reduce tech debt backlogs.

## Key Takeaways

- GitHub Code Quality reached general availability in July, integrating natively into GitHub Advanced Security to eliminate disconnected plugins, separate dashboards, and context switching.
- It combines rule-based CodeQL (for deterministic checks like dead code and reliability) with LLM-based AI scans (for context-aware issues like misleading variable names or bad error messages across unsupported languages).
- Agentic Autofix empowers GitHub Copilot to run autonomous remediation loops—identifying, implementing, and verifying fixes to generate ready-to-review pull requests that drive a reported 50% average reduction in repo backlogs within six months.
- Repository rule sets and pull request quality gates enforce governance by automatically blocking merges when warning-level or higher quality issues are detected.
- Provides built-in test coverage tracking, automated test harness generation (supporting frameworks like Jococo), and organizational-level health dashboards with 14- and 30-day trend analytics.
- Supports custom CodeQL query packs and planned compliance reporting for heavily regulated industries such as automotive (MISRA and AUTOSAR standards), alongside upcoming metrics like cyclomatic complexity.
- Priced at $10 per committer plus a consumption-based AI component drawing from the shared Copilot AI credit pool, aligning tightly with the GitHub Advanced Security suite.
