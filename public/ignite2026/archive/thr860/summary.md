## Short Summary

In session THR860 at Microsoft Ignite 2026, Vivek and Bhuwan demonstrated how Microsoft Foundry provides a continuous optimization loop for AI agents. They showcased moving past fragile prompt engineering by leveraging traces, automated AI insights, evolutionary agent optimization, and production telemetry/human feedback to systematically improve agent quality, token usage, and latency.

## Key Takeaways

- Microsoft Foundry provides a managed Copilot harness that comes out-of-the-box with capabilities like file system operations, tool calling, and knowledge integration (such as Foundry IQ), eliminating custom hosting overhead.
- Agent insights analyze mass production or test traces to automatically cluster patterns and identify failures, moving developers away from manual trace debugging.
- The Agent Optimizer operates like an evolutionary algorithm, taking a dataset of queries and iteratively generating candidates that refine prompts, tool descriptions, or model selection to improve quality or reduce cost.
- Production A/B testing allows developers to route a specific percentage of traffic (e.g., 10%) to a newly optimized agent candidate before rolling it out 100%.
- Human annotations and production feedback can be ingested back into the optimization loop, allowing Foundry to automatically synthesize new skills (such as a UK ETA policy skill) from past user interactions.
- Every optimization job in Foundry explicitly calculates and displays estimated costs and token usage, keeping cost baked into the development and testing cycle.
- The speakers emphasized shifting away from endless prompt tweaking ("begging" or "shouting matches" with prompts) toward establishing a robust, data-driven optimization loop of tracing, insights, evaluations, and continuous learning.
