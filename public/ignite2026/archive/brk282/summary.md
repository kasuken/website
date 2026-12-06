## Short Summary

At Microsoft Ignite 2026 session BRK282, GitHub leaders Eric Tooley and Leonardo Luquimbaya demonstrated how GitHub Advanced Security integrates AI and deterministic tools to provide always-on code security across code generation, pull requests, and backlogs. The session showcased push and branch repository rule sets for governance, AI-powered code scanning extending static analysis to legacy languages like COBOL, and Agentic Autofix where GitHub Copilot autonomously resolves batches of alerts with verified pull requests. Additionally, a private preview of Deep Scan—powered by Microsoft's Em-dash technology—was introduced for deep repository and business logic analysis.

## Key Takeaways

- GitHub Advanced Security (GHAS) combines deterministic static analysis (CodeQL) with AI-powered scanning to cover legacy languages (such as COBOL and shell scripts) alongside mainstream languages (Java, JavaScript, TypeScript, Python, Go, etc.).
- Agentic Autofix enables developers to assign up to 25 open security alerts simultaneously to GitHub Copilot, which explores the codebase, tests resolutions, verifies fixes with security scans, and generates ready-to-merge pull requests.
- Repository Rule Sets provide centralized governance via Push Rule Sets (restricting forbidden file types like binaries or confidential documents and file sizes) and Branch Rule Sets (requiring code scanning, secret scanning resolution, quality checks, and license compliance before merging).
- AI-powered security scans check generated code from tools like Copilot, Claude, and Codex proactively for vulnerabilities, leaked secrets, and hallucinated dependencies before developers even see them.
- Deep Scan (currently in private preview) leverages Microsoft's 'Em-dash' AI technology to run up to 30-minute deep architectural and business logic vulnerability scans on crown jewel repositories within GitHub.
- Security campaigns enable organizations to group vulnerabilities (such as MITRE Top 10 KEVs) into targeted remediation timelines with automated observation and tracking.
- CodeQL deterministic scanning provides precise source-to-sink data flow and taint tracking, identifying whether sanitizers or validators exist between data entry and exit points in supported languages.
