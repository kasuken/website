## Short Summary

In Microsoft Ignite 2026 session THR925, presenters demonstrated how to go from a natural-language prompt to a fully deployed application in Microsoft Fabric using Rayfin as the application framework and Fabric Apps as the hosting environment. The session showcased building two applications live using coding agent harnesses—including the open-source Fabricator tool powered by GitHub Copilot—that integrated with semantic models and database layers. Attendees learned how Rayfin balances developer velocity with enterprise governance through statically defined service contracts and built-in Fabric single sign-on.

## Key Takeaways

- Rayfin serves as the framework and SDK (analogous to ASP.NET) for building application code, while Fabric Apps provides the hosting platform running directly inside Fabric workspaces and capacity.
- Fabric apps support flexible funding and hosting options, including standard Fabric capacities, Power BI Pro license workspaces, and Copilot Credit workspaces.
- Rayfin applications utilize statically defined service contracts modeled via TypeScript types, ensuring that coding agents cannot connect to unauthorized services and enabling rigorous CISO and engineering review.
- The Rayfin data layer integrates a database with a GraphQL layer powered by Data API Builder, alongside robust connectors such as semantic models to seamlessly surface Power BI reports and datasets.
- Demonstrated 'Fabricator', an open-source harness powered by the GitHub Copilot CLI SDK (and compatible with other agents like Claude or Replit), which automates schema extraction, DAX query generation, and UI templating.
- The Rayfin CLI supports a hybrid development workflow via 'rafin dev', allowing developers to iterate locally on code while deploying stateful schema changes and data to remote Fabric instances.
- Rayfin automatically manages code-first database schema migrations (preserving existing data when properties are added) and features built-in Rayfin DevTools for local and remote debugging and architecture inspection.
