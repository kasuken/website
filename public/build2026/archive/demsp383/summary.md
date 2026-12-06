## Short Summary

Vignesh Sridhar from Fireworks AI's applied AI team introduces Fireworks' high-performance open-source model inference as a first-party Azure integration on Microsoft Foundry. In a live demo he finds Fireworks models in the Foundry catalog, compares two models for a code review agent, saves one as an agent, runs an evaluation, and publishes it for use in code. He also explains how to deploy custom fine-tuned weights through the Fireworks serving stack.

## Key Takeaways

- **Fireworks AI Profile**: A founding team from PyTorch at Meta and Vertex at GCP, day-0 support for major open models (from Kimi to GLM 5.1), about 30 trillion tokens per day and 180,000 requests per second.
- **Serving Stack**: Workload-aware optimization including adaptive caching, quantization, its own inference engine (called FireAttention) and hardware selection for low latency or high throughput, exposed as an endpoint.
- **Deployment Options in Foundry**: In Discover then Models, search for Fireworks and deploy a model such as Kimi K2.6. Data Zone Standard is a multi-tenant serverless endpoint with tokens-per-minute limits for testing and evals, while Global or Data Zone Provisioned Throughput is a dedicated single-tenant deployment.
- **PTU Calculator**: The provisioned throughput option includes a calculator for input and output tokens and request rate. The demo example (80,000 input tokens, 500 output tokens, high request rate) showed a requirement of 61,500 PTUs.
- **Model Comparison**: The playground has a compare models view. For a code review prompt (catching SQL injection and hard-coded secrets), the MiniMax model answered quickly while Kimi K2.6 gave a more detailed, thinking-heavy answer. Pick based on latency, quality and token use, then use Save as agent.
- **Agent-Level Evaluation**: Use the metrics configurator to evaluate the whole agent harness (system prompt and tool calls), not just the model. The demo used a 50-row code review dataset with ground truth, a GPT mini judge model and metrics such as relevance, groundedness and coherence, with a previous run showing about 90% task completion. Iterate on agent versions until the benchmark is met.
- **Publishing**: A web app preview is available, and a call-agent tab gives code snippets using the project endpoint and API key for Python workflows outside the Foundry UI.
- **Bring Your Own Weights**: After post-training (SFT or RFT with any framework, including Fireworks' own), register the custom model in Foundry, create a deployment, and requests are served by the Fireworks stack.
