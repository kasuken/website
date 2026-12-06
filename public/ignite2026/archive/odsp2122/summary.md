## Short Summary

This Microsoft Ignite 2026 session demystifies migrating Oracle AI databases to Azure by outlining a guided four-phase migration framework and detailing robust migration tools such as Oracle Database Migration Service (DMS) and Zero Downtime Migration (ZDM). The speaker, Vishal Mehra, demonstrated that migrations can be performed via physical, logical, or hybrid strategies in either offline or online modes without requiring application rewrites or retraining. The session also highlighted built-in features such as bring-your-own-license support and included GoldenGate licensing for smooth data movement.

## Key Takeaways

- Oracle recommends a guided four-phase migration lifecycle: Planning, Prepare, Execute, and Validate.
- Estate Explorer, Cloud Migration Advisor, and DB Services Explorer serve as planning tools to catalog databases, recommend migration approaches, and provide TCO estimates.
- CPAT (Cloud Premigration Advisor Tool) compares source and target environments to identify version/OS mismatches and generate remediation plans.
- Oracle Database Migration Service (DMS) provides a rich graphical interface hosted on OCI supporting various sources (11g through 26 AI) and Azure targets (Autonomous Database, Exadata, BaseDB) using ZDM, Data Pump, and GoldenGate.
- Zero Downtime Migration (ZDM) supports physical (RMAN, Data Guard, PDB cloning/refreshable clones), logical (Data Pump, GoldenGate), and hybrid migration workflows across on-prem and multi-cloud environments.
- ZDM can run on a compute instance (in Azure or on-premises) or inside any Docker-compliant container, utilizing NFS storage to push data securely.
- Migrations require no application rewrites or retraining—only simple connection string or DNS updates—while supporting Bring Your Own License (BYOL) or license-included models.
