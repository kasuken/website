## Short Summary

Samantha Song, a Windows platform product manager, demonstrates an open-source Copilot skill that lets an agent personalize Windows from natural-language prompts, from per-key keyboard lighting to full themes. The skill is a repo with a `skill.md` contract that exposes C# and Python tooling against real Windows APIs. She closes by asking developers to clone the repo, build and share their own skills, and crowdsource personalization together.

## Key Takeaways

- **Intent as System Input**: A single sentence such as "Zen coding theme" replaces many settings pages and scripts, with the agent coordinating wallpaper, accent color, dark mode and RGB lighting in one pass.
- **Skill Contract**: The skill is a repo with a `skill.md` at its root that declares available tools, commands and parameters; no SDK to integrate or API service to design, and agents spend fewer tokens guessing how to accomplish the task.
- **Dynamic Lighting via LampArray**: A C# driver discovers all LampArray devices and agent-generated Python effect scripts implement a `render frame` function mapping time to per-lamp colors; demos included a koi fish pond across the keyboard's 87 LEDs and a campfire effect on keyboard and lamp.
- **Theme Module**: Goes beyond RGB by downloading themed wallpapers, writing accent colors to the Explorer accent registry path, and shipping a library of real Microsoft MSIX theme packages (Zen coding, cherry blossom, ocean examples).
- **Productivity Use Case**: A notification watcher monitors Windows toast events and flashes the keyboard red when a message arrives, helping users who work with sound off; the skill also includes screen-color sync and Spotify sync.
- **Built with Copilot**: The speaker described her vision to GitHub Copilot CLI, which scaffolded the .NET driver, effect scripts and theme engine.
- **Call to Action**: Clone github.com/samanthamsong/windows personalization skill and run setup, build and share your own skills (ideas included focus mode, weather-reactive and meeting-aware themes), and submit PRs; enterprise ideas such as a secure finance mode that aligns apps and access boundaries were floated as future possibilities.
