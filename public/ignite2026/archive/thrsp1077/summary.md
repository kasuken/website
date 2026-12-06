## Short Summary

In session THRSP1077 from Microsoft Ignite 2026, Citrix and Microsoft leaders discuss their ongoing co-engineering partnership to advance enterprise virtual desktop infrastructure and cloud workspaces. They announce major innovations including doubling VM subscription scale to 10,000 VMs per region, cloud hibernation and bulk power actions, and support for Disconnected Azure Local environments. The session highlights how Citrix Platform Flex and Azure together solve complex enterprise challenges across scale, resiliency, identity, and security.

## Key Takeaways

- Citrix Platform Flex & Credit Model: Citrix introduced Platform Flex, a persona-based computing platform utilizing a credit-based consumption model that bundles infrastructure and allows flexible allocation across virtual apps, desktops, web, and SaaS applications.
- Doubled VM Scale to 10,000 VMs: Through control plane partition scaling improvements with Azure, single-region per-subscription VM capacity was doubled from 5,000 to 10,000 VMs, simplifying operations for large enterprises with 100,000+ users.
- Azure Resource Graph (ARG) Caching & Throttling Elimination: Offloading read paths and VM state polling to ARG's in-memory cached architecture eliminated control plane throttling during burst workloads.
- Cloud Hibernation & Bulk Actions: Fully supported cloud hibernation for Windows and Linux combined with asynchronous bulk actions (processing 100 VMs per request) achieved start times under 3 minutes for 1,000 VMs with 99.9%+ reliability.
- Disconnected Azure Local Support: Citrix built a new hosting connection for Disconnected Azure Local to deliver fully air-gapped, sovereign virtual desktop deployments for highly regulated and government customers.
- Citrix DAS Profiles Flex: Launched at the event, this fully managed profile management solution includes automated capacity monitoring and provides 5GB of user profile storage per DAS Flex persona.
- Zonal & Multi-VM Resiliency: Azure and Citrix co-engineered automated fallback mechanisms that detect zonal capacity constraints during VM power-on/resume and redirect placements across zones, alternative VM series (e.g., D-series to E-series), or regions.
