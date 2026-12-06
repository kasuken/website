## Short Summary

This session from Microsoft Ignite 2026 presented CoreStory, a persistent, code-grounded intelligence platform that helps humans and AI coding agents understand complex codebases via the Model Context Protocol (MCP). Ray Ploski demonstrated how CoreStory builds an intelligence model across architecture, behavior, and intent from source code, enabling tools like GitHub Copilot to accurately trace impacts and respect business rules before making changes. Benchmarks shared during the session showed that connecting GitHub Copilot to CoreStory improved task success rates on difficult SWE tasks from 62% to 78%.

## Key Takeaways

- CoreStory builds persistent, code-grounded intelligence models across three layers: architecture (how the system is put together), behavior (what the code actually does), and intent (requirements and constraints).
- CoreStory exposes governed system context to AI coding agents and developers via the Model Context Protocol (MCP), CLI, and a web application.
- In benchmarks across 45 difficult SWE tasks, GitHub Copilot's task success rate increased from 62% to 78% when using CoreStory context, primarily by choosing the correct implementation path at the start.
- CoreStory's ingestion process parses source code, establishes stable identities, refines domain concepts and business rules, and strictly grounds every claim back to specific files and line ranges.
- The session emphasized an 'expert first, then navigator' workflow: agents and developers must learn constraints and understand system behavior before deciding which files to touch.
- CoreStory generates standard specifications automatically during ingestion, including executive summaries, user stories, data models, API specs, and integration points.
- For system modernization, CoreStory acts as an expert during pre-migration assessment, guides work packages with delta specs during migration, and serves as a verifier to prove functional equivalence rule-by-rule before legacy retirement.
