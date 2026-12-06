## Short Summary

VS Code Product Manager Julia Kasper explains to Seth Juarez what goes into shipping a new AI model in VS Code and Copilot Chat. She covers the coding harness, which must be tuned per model, working with model providers, and the offline evals and internal benchmark used before launch. She demos chat debug logs showing different system prompts and tools per model, and a model report card. The takeaway is that each model has its own "personality" and shipping is iterative, continuing after launch.

## Key Takeaways

- **Models Have Personalities**: Even within one family, such as GPT-5.4 to 5.5, behavior differs and the harness must be adjusted. Providers like Anthropic and OpenAI differ even more.
- **What a Harness Is**: The system around the LLM that handles editing files and running terminals. Four areas are tuned per model: the system prompt, built-in tools, context management, and the agent loop.
- **Chat Debug Logs**: VS Code's chat debug logs show every tool call and the system prompt. For example, the GPT family uses "apply patch" while Anthropic models use "insert file," and the system message differs between GPT-5.5 and Opus.
- **Prompt Tuning Example**: The GPT-5.5 prompt was tuned because it tends to run terminal commands immediately, so instructions make it explore first. This was done together with OpenAI.
- **Launch Process**: Providers often suggest starting with the prior model's prompts. The team runs offline eval benchmarks and internal dogfooding in parallel, shares results with the provider, then optimizes, and sometimes starts from scratch.
- **Benchmarks**: Public benchmarks are used as regression tests, since models are now very capable. The internal VSC Bench has 100-plus tasks run in VS Code Insiders in Azure Container Apps, across reasoning efforts, and ideally five runs each because of non-determinism.
- **Model Report Card**: Resolution rate is checked via assertion checklists. Kasper's demo showed 153 of 248 test cases resolved, used to compare models.
- **Advice**: Keep retrying new models and send feedback, since the harness keeps improving after launch. Offline evals are worth investing in if you build your own harness.
