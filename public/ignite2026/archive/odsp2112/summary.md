## Short Summary

In session ODSP2112 at Microsoft Ignite 2026, Surabhi from Meta introduces Muse Spark Open, an open-weight mixture-of-experts multimodal model designed for coding and long-horizon agentic work. The session demonstrates deploying the model through the Hugging Face collection in Microsoft Foundry Models and illustrates its usage in an agentic workflow for incident triage. Developers gain insight into combining a 1M-token context window, multimodal inputs, and tool calling within Azure-managed infrastructure.

## Key Takeaways

- Muse Spark Open Architecture: Meta's open-weight mixture-of-experts model features 816 billion total parameters with 42 billion active per token, built for coding and long-horizon agentic work.
- 1M-Token Context Window: Provides extensive room for code, dependencies, and full task history to support complex reasoning tasks.
- Multimodal Understanding: Supports text, images, audio, and video inputs with text output, allowing the model to interpret documents, screenshots, and recordings alongside code.
- Microsoft Foundry & Hugging Face Integration: Available through the Hugging Face collection in Microsoft Foundry Models, with Microsoft managing hosting and runtime in Azure.
- Deployment Process: Developers select the model from the catalog in a Microsoft Foundry project, review the model card (such as the nvfp4 version), configure managed compute, check quota and cost, and deploy.
- Agentic Triage Workflow: Demonstrated using the model within Microsoft Foundry agents to handle incident triage, successfully reasoning through deployment changes, service dependencies, and database migrations.
- Open-Weight Customization: Released under the Muse model license, giving developers choice, control, and the ability to tune the model against their own workloads.
