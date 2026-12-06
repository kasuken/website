## Short Summary

Microsoft Ignite 2026 session ODSP2166 demonstrates how Palo Alto Networks Software Firewalls and Strata Cloud Manager provide unified visibility, automation, and enforcement for AI applications, virtual machines, and containerized Kubernetes environments on Azure. The session showcased onboarding cloud accounts, auto-executing firewall deployments, enforcing namespace- and tag-based zero-trust security policies via CNI plugins, and inspecting east-west/intra-subnet traffic at a granular micro-segmentation level.

## Key Takeaways

- Strata Cloud Manager (SCM) acts as the unified hub for onboarding, logging, visibility, and automated management across Azure environments.
- Azure cloud accounts can be onboarded into SCM by entering tenant and subscription IDs, providing storage account details, and deploying generated Terraform templates.
- SCM features auto-execute deployment options for generating and orchestrating infrastructure updates, route tables, and VNET peering directly.
- Containerized AKS workloads can be isolated across namespaces (e.g., dev, QA, prod, staging, release) using CNI plugin enforcement, enabling inspection even when pods reside on the same node and subnet.
- Dynamic address groups driven by IP tags follow ephemeral workload addresses as pods scale, streamlining security configuration across Kubernetes, AI applications, and VMs.
- Lightweight redirection modules steer intra-subnet and intra-VLAN east-west traffic that typically bypasses perimeter defenses through software firewalls for deep packet inspection and threat prevention.
- Granular log viewers in SCM allow real-time analysis of filtered traffic, verifying whether intra-subnet traffic (such as between web servers or web and database servers) is allowed or blocked according to defined policies.
