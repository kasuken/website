## Short Summary

Microsoft Ignite 2026 session BRK246 explored Microsoft Foundry Managed Compute for scaling open-weight models at enterprise level. The session demonstrated how managed compute simplifies deployment, scaling, security patching, and multi-LoRa adapter hosting, while highlighting AT&T's production use case achieving 50% cost savings processing 45 billion tokens daily.

## Key Takeaways

- Microsoft Foundry Managed Compute provides a GPU platform-as-a-service offering that abstracts infrastructure management (scaling, security patching, GPU topology, and load balancing) to deploy open-weight models in minutes.
- AT&T shared their experience running open source models at massive scale, processing 45 billion tokens daily across Kubernetes/AKS (using Helm, K-Native, K-Serve, vLLM, Triton, and LiteLLM) and scaling up to 530 GPU instances on Microsoft Foundry Managed Compute.
- Microsoft Foundry integrates stateless chat completions with the Foundry Agent Service, enabling server-side tool calling (e.g., web search) and session/conversation history management over open models like Gemma and Qwen.
- Multi-LoRa adapter support allows up to 8 fine-tuned task-specific adapters (such as financial or legal workloads) to share a single base model GPU deployment efficiently.
- Microsoft Foundry Managed Compute supports zero-click observability out-of-the-box via Azure Monitor, tracking total tokens, rate-limiting (429 errors), time-to-first-token, and tokens per second split by deployment.
- Security hardening via Microsoft's built-in image building and vulnerability scanning (leveraging Ubuntu Pro ESM) achieves 90% fewer vulnerability findings compared to raw Docker Hub images.
- AT&T deployed Gemma 4 E4B models on AMD MI300 accelerators via Microsoft Foundry Managed Compute to handle customer care call transcript summarization and intent classification at 130-180 requests per second (650K requests/hour), saving nearly 50% in costs compared to proprietary frontier models.
