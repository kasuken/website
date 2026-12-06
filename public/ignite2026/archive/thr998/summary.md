## Short Summary

This Microsoft Ignite 2026 session details a real-world case study of migrating 12,000 users from a complex, multi-vendor EUC environment (featuring Citrix and Azure Virtual Desktop) to Windows 365 over a tight six-month deadline. The speaker shares the strategic drivers behind the transition—such as commercial pressure and operational resilience—alongside practical technical hurdles, architectural simplifications, and key lessons learned. Ultimately, the project successfully consolidated infrastructure onto a single-vendor Microsoft solution on time and within budget.

## Key Takeaways

- Migrated approximately 12,000 users (9,000 AVD multi-session workloads and 3,000 existing Windows 365 cloud PCs) across 90 third-party partner organizations and 400 applications within a fixed six-month deadline.
- Replaced a complex Citrix stack (including Citrix Gateway, DAS brokering, Machine Creation Services, workspace environment management, and Director) to eliminate multi-vendor finger-pointing and mitigate private-equity commercial pressures.
- Resolved significant call center audio lag and synchronization issues for 2,000 users in South Africa and India by implementing the Multimedia Redirection (MMR) plugin to take audio entirely outside the RDP protocol.
- Adopted single sign-on (SSO) to the Windows app and Cloud PCs to improve user experience, while addressing legacy application authentication failures by ensuring proper Kerberos line-of-sight since cached credentials were no longer available.
- Configured private networking/fixed-port RDP shortpath over MPLS ExpressRoute connections to comply with strict Indian telecommunication regulations for offshore users.
- Identified post-migration optimization plans to reduce costs and latency by shifting occasional users from Enterprise licenses to flexible/pooled models and moving away from Azure Network Connections (ANC) to Microsoft-hosted networks.
- Recommended critical implementation best practices: conducting thorough upfront discovery and persona mapping, testing end-to-end user journeys rather than isolated components, and demanding strict configuration evidence from external suppliers.
