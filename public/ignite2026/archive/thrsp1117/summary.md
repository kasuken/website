## Short Summary

Microsoft Ignite 2026 session THRSP1117, presented by Andrea from Coreview, highlights that Microsoft 365 Copilot readiness is not a one-time milestone but a running condition subject to constant configuration and identity drift. The speaker shared that an average tenant with 30,000 users experiences over 100 configuration changes and 300 identity changes daily, leading to broken security baselines and oversharing risks. Coreview demonstrated its configuration and identity resilience solutions along with a newly announced free 'Tenant Observer' tool that provides over 100 security checks, severity scoring, configuration history, and drift detection.

## Key Takeaways

- Copilot and agents retrieve data from Microsoft Graph while respecting existing permissions, settings, and policies, making the tenant's current posture critical for secure AI adoption.
- An average tenant of 30,000 users undergoes immense daily churn—experiencing over 100 configuration changes and more than 300 identity/group changes every day.
- Compliance posture decays rapidly: within just a six-month period between April and October, tens of thousands of configuration and identity modifications accumulate, invalidating the initial Copilot readiness sign-off.
- The three golden rules of maintaining resilience are: holding a known good state, observing and tracking every change with granular who/what/when details, and being able to restore individual configurations or objects.
- Coreview's solution centers on two core modules—Configuration Resilience (with CIS baseline alignment and drift restoration) and Identity Resilience (tracking access paths and group memberships).
- With the rise of agentic AI workflows, administrators will approve a higher volume of agent-prompted changes, increasing the urgency for automated detection and rollback capabilities to maintain confidence.
- Coreview announced the launch of Tenant Observer, a free, read-only, self-serve tool offering over 100 security checks, posture scoring by severity, drift detection against a starting point, and configuration history.
