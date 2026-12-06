## Short Summary

Jim Bennett, a Microsoft MVP, uses a slide-free demo of a roughly 11-line Microsoft Agent Framework procurement approval agent running on Microsoft Foundry to show how to open up the black box. He adds OpenInference tracing viewed in the open-source Phoenix backend, then writes an LLM-as-judge eval that reveals the agent was only grounded in tool evidence about half the time. Finally he shows that switching the model lifts the score to about 90%, and that a coding agent can run this loop to fix apps automatically.

## Key Takeaways

- **Agents Are Black Boxes**: An agent is an LLM, instructions and tools. With Agent Framework a single `agent.run` call returns only the output, while the LLM decides which tools to call and in what order, with no visibility unless instrumented.
- **OpenInference with OpenTelemetry**: OpenInference is an open standard extension for OpenTelemetry for AI semantic conventions, used while the official OpenTelemetry GenAI standard is still in committee. Bennett noted it underpins the new assert framework and agent control specification Microsoft discussed in the previous day's responsible AI session. A couple of lines of tracing code send data to a backend.
- **Phoenix Backend**: Phoenix, free and open source from Arize, shows the trace tree (agent run, LLM calls, system and user prompts, tool calls, token counts). Standard OpenTelemetry tricks apply, such as span processors to strip PII.
- **Evals Are Tests for AI**: Because LLM output is non-deterministic, you write an LLM-as-judge prompt that turns it into a deterministic score. Bennett argues AI judges beat bored, biased humans at scale.
- **Concrete Judge Prompt**: It audits the procurement evaluator, receiving the purchase request, tool evidence, agent decision and reason, plus a rubric (approve, reject, flag for review), and returns "supported" or "unsupported" depending on whether the decision is grounded in tool evidence.
- **Finding the Real Bug**: Scores came back as roughly half passes and half fails. In a failing case policy required VP review but the agent rejected, when it should have flagged for review. A risk noted was an empty policy tool result leading the agent to approve everything.
- **Model Selection Loop**: With the same inputs and evaluator, changing the model from GPT-4.1 to GPT-5.4 raised the score from about 50% to about 90% with no app change, which lets you test upgrades or cheaper models safely.
- **Self-Improving Loop**: Give GitHub Copilot CLI or Claude the code, inputs and evals so it can run the app in a sandbox, tweak the prompt, model or tool descriptions and converge over several cycles. Aim for about 90% rather than 100%. The code is in a GitHub repo shared at the end.
