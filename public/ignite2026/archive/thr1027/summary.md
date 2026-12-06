## Short Summary

At Microsoft Ignite 2026 session THR1027, Barry Lopez and Akshat from Azure Networking presented secure networking architectures and best practices for running AI and agentic workloads at scale in Azure. The speakers detailed strategies for network isolation, private PaaS extensions, routing optimizations, and robust traffic management using Azure Load Balancers and Standard V2 NAT Gateways. Key platform announcements included public previews of IPv6 support for private endpoints and platform-level DDoS protection for Standard V2 NAT gateway IPs.

## Key Takeaways

- Mandatory Network Isolation: Placing AI and agentic workloads in private environments (VNets) without direct public endpoints to mitigate data exfiltration risks and secure internal agentic loops.
- Private Endpoints in IPv6 (Public Preview): Extending private endpoint support to IPv6 across over 100 Azure and third-party services to address IPv4 exhaustion and modern workload connectivity demands.
- Standard Service Endpoints: Utilizing predictable public network identifications and Network Security Perimeters (NSPs) to securely trace and authorize cross-subscription traffic for third-party service providers.
- VNet Routing & Scale Limit Increases: Adopting prefix summarization (advertising fewer than 1,000 prefixes back on-premises) and peering route disablement to streamline User Defined Routes (UDRs) in large hub-and-spoke topologies, alongside doubled platform limits for NSGs and UDRs.
- Standard Load Balancer Best Practices: Leveraging multiple frontend IPs (WIPs) on a single Azure standard load balancer to distribute traffic, enforce least-privilege port access, isolate traffic patterns, and apply individual per-WIP DDoS protection.
- Elimination of Default Outbound Access: Actively auditing and migrating legacy VMs away from insecure legacy default outbound access (which auto-assigned dynamic public IPs) toward explicit egress methods.
- Standard V2 NAT Gateway Enhancements: Using Standard V2 NAT gateways for secure outbound egress—delivering up to 100 Gbps throughput, on-demand SNAT port allocation, audit flow logs, and newly announced platform-level DDoS protection for V2 IPs.
