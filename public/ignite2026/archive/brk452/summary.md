## Short Summary

In session BRK452 at Microsoft Ignite 2026, Mark Russinovich and Azure resiliency experts explored how organizations can engineer modern workloads for failure using AI and advanced platform capabilities. The session highlighted the three core pillars of resiliency—infrastructure, data, and cyber—and demonstrated AI-driven tools like the Resiliency Agent and Azure Infrastructure Resiliency Manager to automate boundary detection, configuration, and recovery. Real-world validation was showcased through customer experiences from Banco Santander implementing multi-regional disaster recovery and advanced backup strategies.

## Key Takeaways

- Azure Infrastructure Resiliency Manager became generally available at Ignite, providing high-impact reliability risk assessments, cost-saving analysis, and ITSM integrations with ServiceNow and Jira.
- The AI-powered Resiliency Agent (integrated via Azure Copilot) can ingest architecture diagrams, generate Infrastructure-as-Code templates (Bicep, Terraform, ARM) with default zonal/regional resiliency, and evaluate cost-downtime tradeoffs.
- Service Groups enable resource grouping across subscriptions, utilizing AI on Azure Resource Graph to automatically detect application boundaries, interdependencies, and single points of failure.
- Region of choice support for Azure Backup allows organizations to select secondary backup regions independently of traditional paired regions (e.g., storing backups in Sweden Central for UAE North workloads) to meet sovereignty and multi-regional DR goals.
- Advanced cyber recovery features include logically air-gapped vaults, vault- and storage-level immutability, soft delete, multi-user authentication, threat detection, and cross-tenant restore capabilities.
- Azure enforces standardized service level indicators (SLIs) and objectives (SLOs) across all services, powering automated machine learning systems like 'Brain' to detect drift and raise incidents.
- Banco Santander (Global Azure Architecture Lead Enrique Gonzalez Bejarano) shared production practices including multi-availability zones, native Azure Data Lake backups retaining data up to 10 years, region of choice pilots, and testing application resiliency via Chaos Studio drills.
