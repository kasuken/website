## Short Summary

Aditya Ramnathkar, Beth Pan and Nikola Metulev from the Windows Platform Team walk through developer features announced at Build. They demo a one-command developer setup with winget configuration, Linux-style core utilities in Terminal, WSL containers with WSLC, and agent skills and the WinApp CLI for building Windows apps with AI. They also cover the experimental Intelligent Terminal and the Surface RTX Spark Dev Box. The theme is a developer-first, distraction-free Windows 11 built from developer feedback.

## Key Takeaways

- **One-Command Setup**: A winget configuration file, published in a public GitHub repo and generally available, installs tools such as Git, Python, Node and PowerToys and applies settings like dark mode and File Explorer options. Developer Mode no longer needs to be turned on, and it is forkable. It is the default on new devices.
- **Core Utilities in Terminal**: Linux-style commands such as grep now work natively in Terminal, so Unix scripts from places like Stack Overflow or GitHub run without translating to PowerShell.
- **WSL Containers**: WSLC is a binary shipped with the standard WSL update that creates and runs Linux containers on Windows without third-party tools, for example `wslc container ls`. It also has an API for embedding containers in native apps, and new enterprise controls for visibility.
- **Windows Agent Skills**: A `winui` plugin gives GitHub Copilot or Claude Code skills and agents for packaging, code review and design, backed by tools. Metulev says it saved over 70% of measured tokens.
- **WinApp CLI**: Install with winget. It can package a folder as MSIX and `winapp run` an app with package identity, including a Rust console app, without Visual Studio. New `dotnet new` WinUI templates are available, and UI tooling lets agents inspect a running app's visual tree and take screenshots. Start at aka.ms/winuiskills.
- **Intelligent Terminal**: An experimental fork of Windows Terminal with built-in agents. It analyzes failed commands, suggests fixes, and has context across tabs. It has Copilot built in, can connect to Claude or other agents, and is permission-based. It installs side by side.
- **Hardware**: The Surface RTX Spark Dev Box has the NVIDIA RTX Spark with up to 1 petaflop of AI compute and 128 GB of unified memory, with developer tools preconfigured.
