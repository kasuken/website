## Short Summary

Microsoft Ignite 2026 session THR1028 introduces Project Optima, an AI infrastructure intelligence tool designed to solve GPU underutilization and rising costs by streamlining day-zero setup and continuous day-n optimization. The session demonstrates how Project Optima integrates with Azure Kubernetes Center and the Azure ARM Model Context Protocol (MCP) server to provide right-sized SKU recommendations, subscription-specific pricing, and benchmark data. Furthermore, it showcases automated runtime diagnostics using Managed Prometheus, vLLM, and DCGM metrics to resolve performance bottlenecks like KV cache preemption and drastically improve inference latency.

## Key Takeaways

- Project Optima was introduced in preview at Ignite as an AI infrastructure intelligence "brain" to eliminate guesswork and weeks of trial-and-error in cloud AI deployments.
- Azure Kubernetes Center and AKS AI Manager integrate Project Optima to let users deploy models (such as Microsoft Phi-4) while viewing subscription-specific pricing, enterprise discounts, time-to-first-token metrics, and tokens-per-second benchmarks.
- The Azure ARM Model Context Protocol (MCP) server enables developers to query Project Optima directly in coding assistants and chat interfaces like VS Code Copilot using natural language.
- Recommendations and auto-sizing are grounded in robust industry benchmarks including MLPerf, vLLM, and internal Microsoft Foundry managed model hosting best practices.
- When preferred SKUs or regions are constrained, users can inspect alternative SKUs and seamlessly request quota or capacity directly from the deployment workflow.
- Day-N optimization leverages Managed Prometheus, vLLM, and DCGM metrics to detect runtime issues like KV cache preemption pressure and configuration drifts.
- Project Optima provides ranked remediation options with expected impact and confidence ratings, proven in demos to drop mean time to first token from 14.9 to 2.2 minutes under heavy load.
