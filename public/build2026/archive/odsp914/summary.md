## Short Summary

In this session, Anyscale Product Marketing Manager Katarina Stanley and Field Engineer Daniel Arrizza explain why enterprises move from renting model APIs toward owning their AI stack and how Anyscale on Azure simplifies scaling distributed AI workloads on Ray and Azure Kubernetes Service (AKS). Stanley outlines the drivers for model ownership—control, proprietary data boundaries, and unit economics—and introduces Anyscale's unified runtime, priority-aware scheduler, and Azure-native integration. Arrizza then walks through provisioning an Anyscale cloud in the Azure portal and demonstrates an end-to-end multimodal e-commerce recommendation engine using Workspaces, Ray Train, Ray Data, Ray Serve, and Anyscale CLI agent skills.

## Key Takeaways

- Ray has over 12 million weekly downloads and serves as the distributed compute engine underlying Anyscale on Azure, running on AKS inside a customer's own Azure subscription with Microsoft Entra ID RBAC and Azure Container Registry integration.
- Anyscale organizes workloads into three primitives: Workspaces for interactive development (including VS Code Desktop SSH and dependency container freezing), Jobs for scheduled or background batch runs that shut down clusters upon completion, and Services for always-on model serving.
- In the live demo, Daniel Arrizza builds a multimodal e-commerce product recommender (handling text descriptions and product images for a catalog scale of ~1 million products with 10% weekly churn) using PyTorch wrapped in Ray Train's `TorchTrainer`, which adds fault-tolerant mid-epoch checkpointing with ~10% extra code.
- Ray Data streams data continuously to GPUs while independently scaling CPU worker nodes so GPUs avoid sitting at 20–30% utilization due to CPU data-loading bottlenecks.
- After generating batch embeddings to validate tighter product clustering compared to the base open-source model, Arrizza chains an image-to-text model and the fine-tuned recommender model behind a single JSON endpoint using Ray Serve and `anyscale service deploy` with zero-downtime rollouts, independent scaling, and prefix-aware caching.
- The Anyscale CLI includes `anyscale skills` for AI coding assistants to author and optimize Ray Data, Ray Train, Ray Serve, and RL post-training workloads while leveraging built-in Day-1 and Day-2 cluster and Ray workload observability metrics.
