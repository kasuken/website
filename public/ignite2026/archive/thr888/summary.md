## Short Summary

In session THR888 at Microsoft Ignite 2026, presenters from the Windows AI APIs team demonstrated how developers can build unmetered, low-latency, and privacy-preserving local AI experiences using Microsoft Foundry on Windows. The session showcased key platform additions including the new 'Ion Instruct' small language model, guaranteed JSON schema output via structured output APIs, LoRa fine-tuning adapters, and advanced Video Super Resolution (VSR) capabilities. Real-world partner integrations from Microsoft Education, Flux Inc., WhatsApp, and TeamViewer highlighted practical applications across text generation, structured data intake, and video enhancement.

## Key Takeaways

- Microsoft Foundry on Windows powers over 500 million PCs with local, unmetered, privacy-preserving, and offline-capable AI APIs bundled within the Windows App SDK.
- Ion Instruct is a state-of-the-art 2.3 billion parameter small language model releasing in public preview in early December, offering a 3.4x smaller memory footprint, 32K token context length, and 2x faster responses compared to Phi Silica.
- Structured output APIs utilize constraint sampling to guarantee exact JSON schema compliance, preventing downstream application errors during free-form text extraction.
- LoRa fine-tuning adapters (~50MB per language) enable lightweight domain adaptation without costly full model retraining, helping Microsoft Education reduce broken exercises by two-thirds.
- Video Super Resolution (VSR) now expands beyond talking-head video calls (as used in WhatsApp) to support text quality enhancement, camera shake stabilization, and in-game detail boosting on NPU and CPU platforms.
- Flux Inc. combines Windows ML handwriting translation with Ion Instruct for local, millisecond-level next-word prediction in note-taking apps, while TeamViewer AssistAR integrates VSR for clear remote support.
- The AI Dev Gallery is available as a free, open-source application on the Microsoft Store, offering interactive API explorations, documentation, and ready-to-use code snippets.
