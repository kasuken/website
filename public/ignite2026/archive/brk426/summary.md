## Short Summary

This session at Microsoft Ignite 2026 explores the joint vision of Microsoft and Red Hat for unified hybrid cloud operations, featuring real-world modernization success from the Goethe-Institut using Azure Red Hat OpenShift (ARO). The presenters announced major architectural advancements, including Hosted Control Planes (HCP) for ARO, OpenShift 5 support, Lightwell integration for automated vulnerability remediation, and upcoming Direct Virtualization capabilities. Demonstrations highlighted live cluster creation with HCP, automated CI/CD remediation pipelines via Ansible, and performance benchmarking of virtualized workloads.

## Key Takeaways

- Goethe-Institut Case Study: Scaled from a single pilot to 50 production projects on Azure Red Hat OpenShift (ARO), utilizing Azure NetApp Files with the Trident operator for high-performance storage on Moodle workloads and GitOps/Kyverno for policy-as-code governance.
- Azure Red Hat OpenShift Hosted Control Planes (HCP): Decouples the control plane into a service subscription (flat fee, eliminating infrastructure compute costs for control planes) from worker nodes, enabling faster deployments (15-20 minutes), managed identity enforcement, and version flexibility between control planes and worker nodes.
- OpenShift 5 Integration: Announced support for OpenShift 5, bringing AI-powered operations, extended support lifecycles, and advanced virtualization enhancements.
- Lightwell Vulnerability Remediation: Introduced Lightwell on the Azure Marketplace, enabling automated, SLA-backed, and signed backported package fixes for vulnerabilities without forcing disruptive full library upgrades or recertifications.
- Advanced Virtualization & BGP Cloud Operator: Showcased Boosted KVM (generally available) and previewed Direct Virtualization for near-native Azure VM performance, supported by the BGP Cloud Operator (using FRR and Azure Route Server) to manage custom overlay subnets.
- Unified Multi-Vendor Support: Highlighted a single-line joint support model across Microsoft and Red Hat for any endorsed guest OS (including Windows and RHEL) running on ARO virtualization, eliminating multi-vendor finger-pointing.
- Automated MLOps & Security Pipelines: Demonstrated Ansible Automation Platform integration with Dependabot and RHEL runners to automatically ingest secure packages from Lightwell, test, and merge security updates into container and VM workloads.
