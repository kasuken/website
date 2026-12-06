## Short Summary

This Microsoft Ignite 2026 session demonstrates the new AKS AI Manager for Microsoft Foundry, which bridges Foundry managed services with Azure Kubernetes Service (AKS) to deploy, fine-tune, and run open-weight models and AI agents. Presenters Brendan Burns and George Palma showcased how enterprises can leverage AKS infrastructure for scalable, governed AI workloads—highlighting features like FlexNodes for edge inferencing, isolated sandbox micro-VMs for hosted agents, and Agent Grid for granular network policy and MCP control. Using a fictional pharmaceutical manufacturing scenario at Caldova Pharmaceuticals, they illustrated seamless migration from cloud-hosted AKS to on-premises edge clusters.

## Key Takeaways

- AKS AI Manager for Microsoft Foundry provides a unified control plane connecting Microsoft Foundry workflows directly to AKS, enabling deployment of open-weight models (such as Llama 3.3 70B) and agents on user-managed GPU clusters.
- FlexNodes allow bringing any machine from anywhere—including edge devices, NVIDIA Jetson AGX, and plant hardware—into an AKS cluster, enabling local image-to-text inferencing (e.g., Qwen vision model) to keep sensitive camera data on-premises.
- Hosted agents on AKS execute inside secure, isolated sandboxes using micro-VMs and Kata containers, providing robust security isolation for autonomous agent workflows.
- Agent Grid serves as the network traffic control and policy engine for agents, enforcing least-privilege FQDN filtering and restricting unauthorized remote URLs or Model Context Protocol (MCP) calls to prevent data exfiltration.
- Built-in observability and cost management tools integrate OpenTelemetry, GPU utilization metrics, and granular resource-level cost tracking across system, GPU, training, and edge node pools.
- Enterprise workloads can effortlessly transition between cloud-hosted AKS clusters and full on-premises edge clusters at manufacturing plants using standard Kubernetes manifests and GitOps synchronization.
- Caldova Pharmaceuticals was featured as a demonstration case study illustrating how AI troubleshooting agents reduced production line recovery time from over 40 hours to just 4 minutes.
