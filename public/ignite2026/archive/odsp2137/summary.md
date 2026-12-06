## Short Summary

In session ODSP2137 at Microsoft Ignite 2026, Conrad Murray from PowerSyncPro demonstrates how their automated solution streamlines directory synchronization and Windows workstation migrations during business transformations. The session highlights migrating an Active Directory and Entra-hybrid-joined device into a fully cloud-native Entra-joined device, preserving user profiles, applications, and identities. It showcases real-time directory configuration, scoping, safety controls, and a smooth 15-to-20-minute workstation migration experience.

## Key Takeaways

- PowerSyncPro Migration Server & Directory Synchronization: The console supports multi-directory environments including Active Directory, Microsoft Entra tenants, and Google Workspace, allowing automated imports via app registrations and client secrets.
- Advanced Scoping and Rule Mapping: Administrators can scope directory sync using OUs, attribute matching, exclusion filters, or complex expressions, alongside attribute rewriting (e.g., UPN domain rewrites, lowercase transformations, and surname capitalization).
- Safety & What-If Reporting: Changes to directory sync profiles require approval through what-if reports, allowing teams to preview object creation, updates, and target states before exporting.
- Cloud-Native Workstation Migration: PowerSyncPro enables seamless transitions from hybrid-joined Active Directory devices to cloud-native Entra-joined devices using bulk enrollment tokens and automatic Intune enrollment.
- Automated Re-permissioning & Profile Preservation: The migration agent runs as a local system service, handling device leave/join commands, BitLocker suspension, Windows Hello for Business reset, and complete profile re-permissioning via source-to-target SID translation tables.
- User Communication and Batch Control: Runbooks and batches provide granular scheduling, localized notification pop-ups (with countdown warnings from 60 down to 1 minute), and pre/post-migration scripts.
