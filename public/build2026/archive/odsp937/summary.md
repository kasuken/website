## Short Summary

Jesse Hall, Developer Advocate at LiveKit, explains why real-time voice agents are harder than text agents and how LiveKit's open-source WebRTC media layer and Agents SDK handle the infrastructure around the models. He describes the cascaded voice pipeline (VAD, speech-to-text, LLM, text-to-speech) and shows how Azure STT, an OpenAI model on Azure and Azure TTS plug in. He then builds a working Microsoft Build voice assistant from LiveKit templates in a few steps and has it correctly answer a question about the event dates.

## Key Takeaways

- **Latency Is the Challenge**: Unlike text agents, real-time agents must carry audio from microphone to models and back within a few hundred milliseconds over uncontrolled networks, while handling echo and noise cancellation, turn detection, interruptions (ignoring coughs and "hmm" back-channeling) and scaling to tens or hundreds of thousands of concurrent users.
- **LiveKit Stack**: LiveKit is an open-source real-time layer on WebRTC for voice, video and data (self-hosted or LiveKit Cloud), with an Agents SDK in Python and TypeScript to run the same agent on phones, laptops, SIP telephony, embedded devices, cars, wearables and robotics; it is stated to be the transport behind ChatGPT's voice mode.
- **Cascaded Pipeline**: Voice activity detection avoids paying to process silence, then speech-to-text, the LLM, and text-to-speech; the server handles transport, jitter buffering, codecs, SIP and fan-out while the Agents SDK hosts your tools, MCP servers and business logic.
- **Model Agnostic with Azure**: LiveKit ships no models; you mix any STT, LLM and TTS and swapping is one line of code, and Azure can fill all three (Azure STT, OpenAI via Azure, Azure TTS).
- **Use the LiveKit MCP Docs Server or Skill**: Because LiveKit ships features almost weekly, he recommends giving the coding agent the MCP docs server (his preference) or skill so it has up-to-date context.
- **Quick Build**: Use `lk app create` with the AgentStarterPython template and the ReactStarter front-end template; a single `agent.py` holds the Azure LLM, instructions, an `on_enter` greeting, Silero VAD and Azure STT/TTS; set LiveKit Cloud (free) and Azure environment variables, run `uv sync`, `uv run agent.py download-files`, `uv run` in dev mode and `pnpm install` / `pnpm dev` for the front end.
- **Result**: The agent greeted the user at Microsoft Build and correctly said Build 2026 runs June 2nd and 3rd in San Francisco at Fort Mason, with an online experience as well.
