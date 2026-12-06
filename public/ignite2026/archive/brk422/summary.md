## Short Summary

This Microsoft Ignite 2026 session demonstrates how platform teams can run open-weight models, distributed post-training, and secure AI agents at scale using Azure Kubernetes Service (AKS). Presenters from Microsoft and customer Harvey AI showcased tools like AKS AI Manager, TauGrid with KubeRay, and hardware-isolated agent sandboxes.

## Key Takeaways

- AKS AI Manager (Public Preview) provides single-click model deployment from a curated catalog of open-weight models like Qwen 3.5 into secure production endpoints.
- Distributed Accelerator for Cloud Storage (DAX) creates node-local caches across cluster nodes to dramatically reduce pull and start times for massive open-weight models.
- TauGrid combines KubeRay and Queue scheduling into a managed extension with a CLI for efficient, distributed domain-specific continuous pre-training (CPT) and fine-tuning.
- Harvey AI runs its legal-tech platform entirely on AKS, utilizing ephemeral per-turn agent sandboxes, Temporal for durable workflows, and strict network isolation.
- AKS Agent Sandbox and Rust-based Kata V2 runtimes deliver 10x lower memory overhead and sub-second startup latencies (77ms with warm pools).
- Agent Gateway and Agent Grid enforce network-level security with explicit default-deny policies and Model Context Protocol (MCP) server filtering.
- Pod Snapshot and Restore allows agents to pause, checkpoint state, and restore from memory, enabling safe rollbacks after risky operations like schema changes.
