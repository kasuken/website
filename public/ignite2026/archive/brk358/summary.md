## Short Summary

Microsoft Ignite 2026 session BRK358 explores how to achieve optimal price performance for Apache Spark workloads on Microsoft Fabric. The session covers comprehensive production strategies across setup (such as autoscale billing, high concurrency mode, and OneLake security), tuning (highlighting Spark Runtime 2.0 with the Gluten/Velox native execution engine), monitoring (via Spark history server for skew and spills), and testing/deployment (using release channels and auto-update profiles).

## Key Takeaways

- **Autoscale Serverless Billing**: Allows users to start with an F0 capacity and pay for Spark usage as-is, helping contain costs and mirroring the Synapse billing model.
- **High Concurrency Mode**: Enables up to 50 concurrent Spark applications/sessions to share a single driver and cluster, significantly reducing startup costs and saving resources for small jobs.
- **OneLake Security & Isolation**: Provides fine-grained access control (row and column level security) on Fabric lake house tables, along with outbound access protection and managed private endpoints for network isolation.
- **Spark Runtime 2.0 & Native Execution Engine**: Integrates Gluten and Velox to run Spark stack components on C/C++ native code rather than the JVM, delivering 2x to 4x performance gains at no extra premium charge.
- **Adaptive Query Execution (AQE) & Optimizations**: Encourages keeping AQE enabled by default and leveraging features like Z-order, liquid clustering, and broadcast joins to eliminate unnecessary shuffles and long-tail bottlenecks.
- **Release Channels & Early Access**: Features two release channels (Default for production and Early Access for staging/testing nightly builds) to proactively catch issues before they hit production.
- **Auto-Update Profiles**: Allows staging and test environments to opt into automatic tuning updates so customers can continuously benefit from new performance improvements without risking production stability.
