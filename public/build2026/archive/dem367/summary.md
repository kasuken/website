## Short Summary

Michel Hubert demonstrates how AI coding agents can transform developer onboarding from months of solitary code reading into a structured first-day workflow. Using the 2,000+ file open-source PostHog repository (spanning Python, React, .NET, and SQL with a 14-month-stale README) as a realistic scenario, he walks through four onboarding acts using GitHub Copilot and `@github` context with Claude Sonnet 4.6 to map the architecture, uncover historical decisions, identify module owners, and ship a convention-compliant first PR.

## Key Takeaways

- Hubert frames onboarding as a developer experience challenge backed by three metrics: it takes 3–9 months for a new developer to reach full autonomy, 40% of week one is spent reading code, and 1 in 3 questions never get asked out loud.
- In Act 1 (Understand the codebase), querying `@workspace` analyzes imports, commits, and module boundaries across 2,000+ files in ~3 minutes to map frontend/backend entry points, Kafka data flows, active vs. legacy folders, and a generated class diagram.
- In Act 2 (Surface hidden context), adding `@github` lets the agent inspect PR descriptions, commit messages, and issue threads—reconstructing why `funnel.py` evolved and why PostHog migrated analytics queries from PostgreSQL to ClickHouse—plus extracting unwritten team conventions (such as `structlog` over standard `logging` and error-handling patterns).
- In Act 3 (Identify critical files and people), the agent ranks the top 5 must-read files and mines commit/PR history to identify core module contributors (occasionally returning a git command to execute rather than a direct list).
- In Act 4 (Ship the first PR), the agent reads a real PostHog issue (`58757`), proposes an editable implementation plan across backend, database, and serializer before writing code, implements the fix, runs/debugs tests, and drafts a PR description matching team templates.
- Key principle: treat AI during onboarding as a "context engine, not a code generator"—making readable code and good comments more valuable than static wiki pages—and measure onboarding ROI via time-to-first-PR.
