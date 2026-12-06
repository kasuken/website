## Short Summary

Microsoft Ignite 2026 session BRK421 explores how Azure Kubernetes Service (AKS) simplifies managing distributed Kubernetes estates across multi-region, edge, and sovereign environments. Product managers Shuman and Simon Waite demonstrated Azure Kubernetes Fleet Manager for consistent management, cross-cluster networking, multi-cluster upgrades, and safe workload rollouts using Flux. They also introduced AKS Flex Nodes in public preview, enabling organizations to bring their own on-prem or partner GPU/CPU compute (such as NVIDIA Jetson devices) into AKS with new disconnect tolerance capabilities for resilient edge operations.

## Key Takeaways

- Azure Kubernetes Fleet Manager supports managing up to 1,000 Kubernetes clusters of any type (AKS, edge offerings like AKS on Azure Local/Bare Metal, or Arc-enabled clusters) within a single fleet.
- Cross-Cluster Networking (Announced Generally Available at Ignite) provides high-performance east-west pod-to-pod connectivity across up to 255 member clusters using Cilium and eBPF.
- AKS Identity Binding (Announced in Preview at Ignite) simplifies at-scale management of user-assigned managed identities and allowed subjects across targeted clusters using member labels.
- Microsoft Managed Flux extension integration on Fleet Manager allows teams to control the rollout of GitOps and Helm releases (such as the AKS store demo app) across clusters with staged, policy-driven update strategies.
- AKS Flex Nodes (In Public Preview) allows teams to extend individual AKS clusters by onboarding arbitrary on-premises or partner CPU/GPU compute (like NVIDIA Jetson store devices) into managed worker node pools while keeping the control plane in Azure.
- Disconnect Tolerance for Flex Nodes ensures high resiliency at edge locations by preventing pod eviction and maintaining application continuity during network disconnections, management service restarts, and node reboots.
- Customer case study (JetBlue) highlights the transition from monolithic VMs to containerized workloads across smaller, purposeful AKS clusters using Azure CNI overlay, KEDA, and Fleet Manager to overcome IP scaling limits and unify operations.
