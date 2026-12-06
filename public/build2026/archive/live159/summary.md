## Short Summary

Nitya Narasimhan interviews Vivek Bhadauria and Filisha Shah of the Microsoft Foundry team about the observe, evaluate and optimize flow for the agent DevOps lifecycle. They explain why agents are hard to test, how evaluators and the new eval rubrics work, and how production traces feed the Foundry Agent Optimizer. The goal described is agents that keep improving the more sessions they run.

## Key Takeaways

- **Why Agents Are Hard to Test**: Agents are stateful, long-horizon, plan and course-correct, and use tools. Because agent and environment state drive behavior, they are hard to reproduce, unlike regular software.
- **Evaluators as New TDD**: Shah likens evaluators to test-driven development for non-deterministic systems, using an LLM to compare agent output to expected answers. They run in the inner loop on datasets and the outer loop on live production traces.
- **Eval Rubrics**: A new Foundry evaluator type giving multi-dimensional, weighted evaluation specific to your agent, which drew strong interest at Build.
- **Regression Testing**: Maintain "golden datasets" and test changes against evaluators Foundry recommends before moving to production. Foundry skills provide guided flows.
- **Agent Optimizer**: Production traces provide representative tasks, rubrics define what good is, and the optimizer proposes and assesses changes. It is in GitHub preview, with public preview expected by the end of the month, and was demoed in breakout BRK252.
- **Multi-turn and Simulation**: Evaluation covers single-turn and multi-turn conversations, plus user simulations. Trace Replay lets you quickly find the representative query behind a bad trace.
