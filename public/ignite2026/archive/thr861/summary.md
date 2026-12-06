## Short Summary

In session THR861 at Microsoft Ignite 2026, Microsoft and Fireworks highlighted how "Fireworks on Foundry" brings frontier open models to enterprise production with optimized inference and Azure governance. The session covered new scaling capabilities such as low-threshold provisioned throughput (starting at 5 PTUs), upcoming PTU spillover policies, and native API pass-through for low-latency agentic workflows. A live demonstration featuring a multi-agent customer support bot (Ava) illustrated how models like DeepSeek V4.1 Flash, Kimi K3.1 Pro, and GLM 5.3 Flash can be combined in real-world applications.

## Key Takeaways

- First-party integration allows customers to use Azure MAC credits directly within the Foundry portal while benefiting from Azure governance and enterprise reliability.
- Day-zero access to 15 new state-of-the-art open models since GA, including DeepSeek V4.1 Flash, Kimi K3.1 Pro, GLM 5.3 & GLM 5.3 Flash, Minimax M3, Qwen 3.8, and Nvidia Nimtron Ultra/Lightning.
- Low-threshold provisioned throughput (PTU) starting at just 5 PTUs with 1 PTU incremental scaling for popular models like DeepSeek V4.1 Flash, Kimi K3, and GLM 5.3.
- Upcoming PTU spillover routing policy that serves steady baseline demand via PTUs and automatically overflows traffic surges to compatible pay-as-you-go deployments on a single endpoint.
- Fireworks native responses API pass-through eliminates extra request-path processing to optimize performance for latency-sensitive agent workloads.
- Real-world customer validation: Genspark achieved 12% better quality and 50% lower cost via fine-tuning and optimization, while UiPath powered autopilot and computer-use cases efficiently.
- Demonstrated multi-agent customer support architecture (Ava) using Azure AI VoiceLive to orchestrate specialized dock and web agents powered by GLM 5.3 Flash over 1-million-token context windows.
