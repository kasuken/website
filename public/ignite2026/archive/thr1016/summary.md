## Short Summary

This session from Microsoft Ignite 2026 explores the shift toward an integrated SOC (ISOC) combining Microsoft Sentinel and Defender into a unified, AI-enabled experience. Speakers Javon (Microsoft) and Micah Heaton (BlueVoyant) discuss how ISOC bridges the gap between deep XDR protection and wide SIEM ingestion while significantly lowering costs and introducing 90 days of free log retention. They also demonstrate practical deployment approaches, migration tooling, and advanced capabilities like federated data connectors and Data Lake integration.

## Key Takeaways

- ISOC merges Microsoft Sentinel (going wide with 500+ connectors) and Microsoft Defender (going deep with native XDR and autonomous defense) into a unified workspace experience.
- First-party Microsoft XDR data is retained for free in the ISOC workspace for 90 days, eliminating historical log ingestion costs for baseline telemetry.
- An integrated Data Lake built into the ISOC platform allows long-term storage (up to 12 years) for compliance and deep threat hunting at much lower ingestion and query pricing (5-15 cents for ingestion, 10 cents for hunting).
- Federated Data Connectors enable security teams to query and hunt across external data stores (like AWS S3 buckets, GCP SecOps, and Azure Data Lakes) without having to ingest or duplicate the data into Sentinel.
- Microsoft provides a one-click migration wizard to transition legacy Sentinel analytics rules, workbooks, and detection content into the new Defender ISOC workspace.
- Legacy Azure Sentinel portals (portal.azure.com) will be retired in March, making ISOC the default and future standard for cloud-native SIEM operations.
- Micah Heaton built `integratedsock.com` as a practical architectural guide and readiness tool to help organizations understand licensing building blocks, run-through guided fictional investigations, and download architecture views.
