## Short Summary

In session ODSP2235 at Microsoft Ignite 2026, Daniel Arrizza demonstrated how to build a secure, enterprise-grade LLM platform for coding agents using open models hosted entirely within an Azure subscription. The session showcased deploying Qwen-3.6 (27B parameters, FP8 quantization) using vLLM and RayServe on Anyscale as an Azure native service backed by an AKS cluster, Entra workload identity, and Blob storage. The solution allows engineering organizations to keep prompts, files, and diffs completely within their own environment while gaining automated scaling, direct streaming, HAProxy routing, and comprehensive observability.

## Key Takeaways

- Ray is an open-source compute framework used for distributed AI across thousands of GPUs, with RayServe LLM combining Ray's routing and auto-scaling with the vLLM open-source inference engine.
- Anyscale integrates as an Azure-native service where the control plane handles scheduling and UI, while the data plane runs on an AKS cluster in the user's subscription and VNet with data staying in the local tenant.
- Security and infrastructure leverage Azure Blob storage for model weights, Entra workload identity for authentication, and managed Kubernetes node pools with A100 GPUs.
- Developers can use the Anyscale CLI to install skills (such as the LLM serving skill) to easily configure deployments, auto-scaling thresholds, tensor parallelism, and direct streaming without separate proxies.
- The deployed coding agent integration supported standard APIs (chat completions, responses, and messages) and successfully generated code using models like Qwen-3.6 (27B parameters, FP8).
- Anyscale provides deep observability and metrics under Ray Workloads/Serve, including P90 latency, replica counts, time to first token, inter-token latency, KV-cache utilization, and request batching statistics.
- Sizing rule of thumb: one A100 GPU can comfortably serve a few dozen developers and agent sessions, turning the GPU into a shared fixed cost rather than a per-token fee.
