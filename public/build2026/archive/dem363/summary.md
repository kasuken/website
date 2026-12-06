## Short Summary

Freek Berson demonstrates how ISVs and partners can turn infrastructure-as-code templates into commercial Azure Application offers on the Microsoft Marketplace. The 25-minute walkthrough covers authoring resources in Bicep, transpiling to ARM JSON, designing and previewing the Azure portal deployment UI, validating packages locally, and configuring technical offer settings in Partner Center. It concludes by inspecting the deployed Azure Managed Application and its linked Managed Resource Group in a customer subscription.

## Key Takeaways

- An Azure Application offer deploys two connected resources in the customer's subscription per plan: an Azure Managed Application (for billing, metadata, and telemetry without extra cost) and a Managed Resource Group (MRG) containing the actual resources.
- Technically, an offer package is a ZIP file with two mandatory files (`mainTemplate.json` ARM template and `createUiDefinition.json` portal wizard definition) plus optional `viewDefinition.json` metadata and deployment scripts.
- Because the Marketplace requires ARM templates rather than native Bicep, Berson recommends authoring in Bicep with the VS Code Bicep extension (including its interactive Visual Designer) and transpiling via `az bicep build` or the VS Code right-click build action.
- Outputs defined in `createUiDefinition.json` must map one-to-one and case-sensitively to parameters in the Bicep/ARM template, and UI layouts can be tested beforehand in Microsoft's Create UI Definition Sandbox.
- Running the ARM Test Toolkit (ARM-TTK) locally—passing all 49 checks across both the ARM template and `createUiDefinition.json`—catches compliance and syntax issues before slow Partner Center validation cycles.
- In Partner Center's technical configuration, publishers should align the version number with the ZIP filename, choose between incremental and complete deployment modes carefully, configure a notification endpoint URL for purchase/upgrade/cancellation webhooks, and set publisher vs. customer permissions on the MRG.
