## Short Summary

In session ODSP2161 at Microsoft Ignite 2026, Tom Bamert from Akkadian Labs demonstrated the Akkadian Collaboration Lifecycle Automation Platform for migrating from Cisco Communications Manager (CUCM) to Microsoft Teams Phone. The session showcased an offline assessment tool running over 160 compatibility rules, flexible site and migration profile configurations (such as mapping device pools and converting shared lines to delegations), and governed batch execution with validation, tracking, and rollback capabilities. Additionally, the presentation highlighted extended Day 2 operations features like directory number management, automated onboarding/offboarding, and drift detection.

## Key Takeaways

- **Offline Readiness Assessment**: The Akkadian platform evaluates CUCM environments using offline data exports without requiring direct on-premise connectivity, running over 160 compatibility rules to detect blockers, warnings, and informational items.
- **Rule Suppression & Exportable Reports**: Administrators can review compatibility rules, suppress specific inapplicable rules with documented reasoning, and export clean reports to share with stakeholders.
- **Site Profiles & Policy Mapping**: Site profiles enable mapping CUCM device pools and locations to Microsoft Teams policies, ensuring correct assignment of voice calling policies, dial plans, and E911 emergency calling policies.
- **Shared Line Redesign**: The platform identifies CUCM shared lines and allows converting or mapping them into Microsoft Teams as delegations, call queues, or resource accounts.
- **Migration Profiles & License Assignment**: Migration profiles provide fine-grained control over migrating settings such as call forwarding, call forward busy/no answer, caller ID, and call groups, while supporting automatic license assignment during migration.
- **Batch Execution & Rollback**: Migrations can be organized into targeted batches (e.g., by location/site), validated under strict or permissive modes, executed in waves with detailed skipped-item tracking, and fully rolled back if issues occur.
- **Day 2 Collaboration Operations**: Beyond initial migration, the platform supports ongoing lifecycle management, including directory number management, onboarding and offboarding automation, event-driven orchestration, and drift detection to maintain auditable control.
