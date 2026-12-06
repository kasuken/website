## Short Summary

Adrian Macias from AMD's developer acceleration team presents AMD's open-source "Playbooks" and the Lemonade local-inference stack for building and running AI apps on Ryzen AI PCs and Radeon GPUs. He frames developer choice along quality, locality (CPU/GPU/NPU, client vs cloud), device role and modality, and demos an agentic coding flow that plans locally on a Strix Halo laptop and can shift to a cloud model when debugging does not converge. He also shows Lemonade's omni-modal routing (image generation, editing, narration) and policy-based routing that keeps PII local. He ends with the upcoming Halo box and AMD developer program resources.

## Key Takeaways

- **Four dimensions of choice**: Quality (model size/cost), locality (CPU, GPU, NPU, or split client/cloud), device role (foreground laptop vs always-on background node), and modality (omni, speech, vision, image models).
- **Hybrid agentic coding**: Use a large cloud model for architecture, and local models for small iterations, debugging and feature tweaks. In the demo a weather dashboard took about 15 minutes and roughly 50,000 tokens locally on the Strix Halo GPU with Wi-Fi silent; if debugging does not converge, flip to a cloud model.
- **Lemonade as abstraction layer**: An embeddable, open-source layer that hides ROCm/HIP/GPU/NPU/CPU details; GGUF models run on the GPU, Vitis/FastFlow models on the NPU, and everything else falls back to CPU. A new launch feature starts Codex, Claude, Gaia or OpenClaw against local models.
- **OpenAI-compatible API**: Lemonade standardizes on the OpenAI inference endpoint API, so work can be routed to a local PC as easily as to a cloud endpoint; backends include ROCm, Vulkan, llama.cpp, Vitis, Stable Diffusion, Whisper.cpp and Kokoro.
- **Omni-modal routing**: Lemonade collects models and routes by context ("draw me..." goes to image gen, edit requests use a ControlNet layer, "narrate" goes to speech); the demo drew a mountain scene, edited it, and narrated a story about it.
- **Policy-based routing**: Semantic rules can route by privacy or cost, for example a message containing a Social Security number stays on the local GPU/NPU, and trivial questions are handled locally to reduce enterprise cloud cost. VLLM router or OpenRouter can plug in for heavier needs.
- **Playbooks**: Open-source, full-stack recipes (kernels, ComfyUI, Lemonade integration, coding agents, a coming clustering playbook for 200-300B models) at the AMD developer portal (developer.amd.com), which also offers credits for Instinct cloud compute.
- **Halo box**: A headless always-on appliance with the same processor as the laptops, aimed at overnight agent teams; ordering launches in June.
