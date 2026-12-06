## Short Summary

In Microsoft Ignite 2026 session ODSP2158, EfficientIP customer solutions architect Bret Pleines demonstrated how organizations can overcome hybrid cloud fragmentation by overlaying Microsoft Windows Server DNS, DHCP, and Azure services into a single unified control plane using the SOLIDserver product. The session showcased how combining DDI management, IPAM, device discovery, and Microsoft Active Directory user context creates a trusted network source of truth that drives automated security and operational workflows. A live demonstration specifically proved how creating an A record and a CNAME alias in SOLIDserver automatically synchronizes across multi-vendor DNS environments and pushes changes directly to Windows Server AD-integrated DNS zones.

## Key Takeaways

- SOLIDserver provides a unified control plane and overlay visibility across Microsoft Windows Server DNS and DHCP, Azure DNS, and other third-party DNS/DHCP services without requiring large migration projects.
- According to IDC data cited in the session, 90% of organizations run hybrid cloud environments and 84% utilize two or more public cloud providers.
- The EfficientIP architecture combines IPAM (intended state), discovery (actual deployed physical, virtual, and Azure assets), reconciliation (drift detection and remediation), and APIs.
- Integration with Microsoft Active Directory adds user context—connecting IP addresses, DHCP leases, DNS records, and network locations to users, domains, and sessions for enhanced incident pivots.
- Automated workflows can use SOLIDserver as the network source of truth to allocate IP addresses, update DNS, pass context to Microsoft Azure, and maintain alignment during VM lifecycle changes.
- The multi-primary smart architecture allows servers to plug and play into templates while keeping zones synchronized across distributed platforms.
- Live demonstration showed creating an A record and CNAME alias (`company.corp`) in SOLIDserver and successfully validating automatic propagation to Windows Server AD-integrated DNS zones via the Microsoft DNS console.
