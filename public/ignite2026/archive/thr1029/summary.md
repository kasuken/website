## Short Summary

In this session, Alan Jones from the Azure Incubations team introduces Drasi, an open-source, Microsoft-backed CNCF Sandbox project designed for change-driven applications and real-time observability. The talk highlights how Drasi replaces traditional polling and stream processing by using continuous graph queries to evaluate system state and trigger declarative reactions. A live demo demonstrated Drasi integrating OpenTelemetry metrics, Postgres configuration, and Rego-based policies to detect SLO violations, manage AI workloads across regions, and drive automated incident workflows in Mattermost.

## Key Takeaways

- Drasi is an open-source, domain-agnostic platform for change-driven engineering that was open-sourced by Microsoft in October 2024 and became a CNCF Sandbox project in January 2025.
- Drasi relies on three configuration-based concepts: Sources (OpenTelemetry, Postgres, Kubernetes), Continuous Queries (using graph query languages like OpenCypher and GQL), and Reactions (sending diffs to Prometheus, Slack, Mattermost, etc.).
- Drasi features built-in non-event detection capabilities that allow continuous queries to reevaluate records later and trigger notifications when expected events do not happen (e.g., unresolved support calls exceeding 15 seconds).
- Experimental continuous policy and planning features integrate Rego-based policy evaluation and Rust-based optimization crates to perform automated what-if analysis and resource readiness planning.
- The demonstration showcased Drasi combining OpenTelemetry data, configuration records, and compliance policies to generate actionable Mattermost incident cards that keep humans in the loop for workload migration decisions.
- Drasi is fully extensible via plugins and can be deployed as a library (with Rust, Node.js, Python, and .NET wrappers), a standalone process/container server, or a scalable Kubernetes service.
