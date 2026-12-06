## Short Summary

Seth Juarez talks with Microsoft AI researchers Pengcheng He and Yang Liu about MAI Code 1 Flash, one of seven MAI models released at Build, which was built specifically for GitHub Copilot. They describe the multi-stage training that ends in reinforcement learning inside the real product harness, the mixture-of-experts design, and demos in VS Code. The model is rolling out gradually to the VS Code model picker, with larger models promised later.

## Key Takeaways

- **Built for Copilot From the Start**: The model was not a general model adapted for code. It was optimized from the beginning for repository context, tool use, user intent, targeted edits and quick responses in Copilot.
- **Training Stages**: Training begins with a "cold start" (supervised fine-tuning to follow instructions), then moves from simple to complex coding tasks. The final stage is reinforcement learning in real product-like environments, so training, evaluation and production share the same workflow.
- **Custom Benchmarks and A/B Tests**: Benchmarks use the same environment and harness as the product, and online A/B tests check task fulfillment and how often users cancel.
- **Model Size**: MAI Code 1 Flash is a mixture-of-experts model with about 137 billion total parameters but only about 5 billion active per token, balancing intelligence, speed and cost, with attention to token efficiency.
- **Behavior Tuning**: The researchers say the model avoids long thinking on simple questions and uses unit tests at appropriate times.
- **Limits**: It targets daily back-end and front-end tasks across languages, is comparable to larger frontier models on most, but may fall short on very challenging tasks. It is not optimized for creative writing such as poems.
- **Availability**: It is rolling out gradually and appears in the model picker once enabled. Feedback is requested, and more powerful models are teased.
- **Combined MAI Demo**: A voice-driven demo combined MAI transcribe, MAI voice and MAI Code Flash models to direct coding agents that started a dev server, changed a background gradient, and added unit tests.
