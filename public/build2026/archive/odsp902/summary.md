## Short Summary

Vishnu Menon, Senior Product Manager at Syncfusion, shows why AI-generated .NET MAUI interfaces are fast but not production-ready, and how combining a design system with AI skills fixes that. He first prompts an AI for a basic employee dashboard, which shows color and alignment issues, then repeats the task with Syncfusion MAUI control skills and a design-system skill. His conclusion is that you are not asking AI to design the UI but teaching it how you design UI.

## Key Takeaways

- **Why AI UIs Fall Short**: Without the app's design context (spacing rules, component patterns, standards) and with limited knowledge of control APIs, AI produces guess-based UIs; the baseline dashboard had color problems and misaligned icons in a collection view that developers would have to rework.
- **Design System in MAUI**: A design system covers colors, typography, spacing, reusable components and layout patterns; in a default MAUI project, `Resources/Styles/Styles.xaml` and `Colors.xaml` already act as one, for example a button style that fixes the font across platforms, reducing hard-coding and repeated UI decisions.
- **What a Skill Is**: A skill (a `skills.md` file under `.agents/skills`, with extra files such as troubleshooting) tells the agent when and how to use a control or follow rules; the speaker says skills do not render UI, they constrain the AI's decisions.
- **Division of Roles**: The design system defines what good UI looks like, skills define how the AI should behave, and design-system skills guide the AI to follow the former.
- **Demo Setup**: Syncfusion MAUI control skills were installed from skills.sh with a single terminal command, plus a custom "design-system" skill; the AI then generated employee models, design tokens and the dashboard page.
- **Result**: The run using skills and Syncfusion controls looked consistent and followed the design system, and a QR code provides the demo sample.
