## Short Summary

Session THRSP1065 at Microsoft Ignite 2026, presented by Ajay Mangara, explores how combining local compute with cloud intelligence via agentic routing optimizes performance and costs. The presenter demonstrated these concepts by using 59 agents to generate 38,000 lines of code for the presentation itself, saving 40% in costs. Furthermore, the session highlighted a strategic collaboration between Intel and Microsoft across AI PCs, Azure Local, and Intel Xeon processors to enable secure, sovereign, and cost-effective agentic workflows.

## Key Takeaways

- The Token Paradox: While individual token costs dropped 280% year-over-year, total enterprise token spending surged by 1,000% due to increased agentic workflow usage, making cost optimization critical.
- CPU-Driven Agent Workflows: Approximately 60% to 70% of agentic workflow tasks (such as orchestration, sandboxes, and file processing) run efficiently on standard CPUs like Intel Xeon servers, eliminating the need for expensive frontier models for every step.
- Escalation Routing for Cost Savings: By starting tasks on smaller open-weight models and escalating to frontier models only when stuck, workloads achieved up to 40%–50% token cost savings with less than 1% loss in accuracy.
- Four Core Routing Techniques: The session experimented with Complexity routing, Semantic routing (using tools like VLLM), Elastic routing (for batch processing and compute load management), and Escalation routing.
- Intel and Microsoft Collaboration Stack: The partnership introduces 'Foundry Local' on Windows AI PCs, Azure Local on Intel Xeon server CPUs, Azure VMs via MCP agents, and confidential VMs secured with Intel TDX for data-in-use privacy.
- Open-Standard Inference Infrastructure: Inference scaling across CPUs and GPUs is standardized using OpenAI-compatible API endpoints, Ollama, VLLM, and SGLang.
- Developer Resources & Tools: Developers can explore blueprints and software at software.catalog.intel.com, with an upcoming 'Tokenomics Calculator' designed to help enterprises evaluate routing, memory compression, and concurrency cost savings.
