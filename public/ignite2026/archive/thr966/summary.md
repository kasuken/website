## Short Summary

This Microsoft Ignite 2026 session translates foundational IT infrastructure concepts into their Kubernetes equivalents for IT and operations administrators. Presenter Vinicius demonstrates how virtual machines map to pods, load balancers to Kubernetes Services, and disks to PersistentVolumes, while showcasing automated scaling using AKS and horizontal pod autoscalers.

## Key Takeaways

- Kubernetes can be fundamentally understood by IT ops professionals as a resource scheduler that automates failover clustering and network load balancing.
- Instead of managing long-lived VMs and dealing with configuration drift, container workloads use a versioned desired state approach defined via YAML specifications.
- Virtual machine deployment steps map directly to Dockerfiles, bundling the operating system, dependencies, and application into a preconfigured container image stored in a centralized repository (such as Azure Container Registry).
- Kubernetes Services act as virtual IP load balancers in front of pods, ensuring continuous traffic routing even as backend containers scale up and down.
- Horizontal Pod Autoscalers (HPA) automatically scale pods based on resource utilization metrics like CPU thresholds (e.g., scaling from 1 to 50 pods when CPU exceeds 60%).
- Container monitoring in Azure Kubernetes Service (AKS) relies on tools like Azure Monitor Log Analytics and Container Insights, alongside open-source Prometheus for metrics and Grafana for visualization.
- Security shifts to include supply chain validation (ensuring container images from external sources are signed and approved) while retaining core infrastructure security principles for cluster nodes.
