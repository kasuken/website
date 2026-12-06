## Short Summary

Microsoft Ignite 2026 session THR901 demonstrates how to use GitHub Copilot Modernization and Azure Container Apps to transform legacy .NET Framework applications into AI-native, cloud-native solutions. The speakers showcased an automated agentic modernization workflow taking an old .NET Framework 4.8 MVC app to .NET 10, generating Dockerfiles, Bicep infrastructure-as-code scripts, and deploying it to Azure Container Apps with serverless scale-to-zero capabilities and Application Insights observability.

## Key Takeaways

- 35% of application modernization projects stall due to lack of institutional knowledge, old repos, and complex configuration, which agentic AI can help overcome.
- Azure Catalyst (formerly Azure Migrate) features GitHub Copilot Modernization to assess legacy codebases, plan upgrades, modernize code (e.g., from .NET Framework 4.8 to .NET 10), and refactor local storage and Windows auth to Azure Blob storage and managed identities with Microsoft.data.
- GitHub Copilot Modernization automatically generates Dockerfiles and complete Bicep infrastructure-as-code templates for deployment to Azure Container Apps.
- Azure Container Apps supports modern cloud-native features such as scale-to-zero on per-second billing, HTTP-based autoscaling (e.g., scaling out replicas based on concurrent request thresholds), and OpenTelemetry observability via Application Insights.
- Azure Container Apps Express enables rapid app creation and deployment in under 30 seconds directly from the portal.
- The agentic modernization process runs within the developer's signed-in Visual Studio or VS Code environment, utilizing the credentials and token budget of the active developer.
