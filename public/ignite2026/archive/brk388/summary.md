## Short Summary

Microsoft Ignite 2026 session BRK388 highlights Windows ML as a generally available, unified high-performance local AI inferencing framework that streamlines the deployment of custom and open-source models across CPU, GPU, and NPU hardware from AMD, Intel, NVIDIA, and Qualcomm. The speakers demonstrated production-ready enterprise workflows using the Windows ML CLI and ONNX Runtime, and previewed powerful experimental features including Windows Native Inferencing APIs powered by MLIR and DirectX Compute Graph Compiler (DXCGC), as well as GGUF/Llama CPP task APIs with OpenAI-compatible local endpoints. Guest demonstrations from Napster, Sightful (SpaceTop), and Fabrikam enterprise scenarios showcased real-world cross-device deployment and local agent capabilities.

## Key Takeaways

- Windows ML is generally available as a unified local AI inferencing framework abstracting hardware specifics across AMD, Intel, NVIDIA, and Qualcomm CPUs, GPUs, and NPUs within Microsoft Foundry on Windows.
- The Windows ML CLI provides a one-stop toolchain and agent skills for developers to prep, quantize, compile, and benchmark models (like BGE base embeddings) and evaluate KPIs in minutes.
- New experimental Windows ML Runtime APIs leverage MLIR and the DirectX Compute Graph Compiler (DXCGC) to deliver portable IR, multi-model custom pipelines, GPU shader fallbacks, and unified resource management.
- New experimental task APIs support GGUF/Hugging Face artifacts via Llama CPP and DXCGC, providing OpenAI-compatible local endpoints and native APIs for text generation, Whisper speech recognition, and decision models with content watermarking.
- Napster demonstrated lifelike local omni-agents built with Windows ML for lower latency and zero cloud inferencing costs.
- Sightful showcased SpaceTop AR spatial computing travel mode running via Windows ML on Surface laptops powered by Intel Panther Lake to maintain anchored screens during movement.
- Fabrikam enterprise demos showed offline local coding workflows and customer support apps running Qwen 3.8B and embedding models locally on Qualcomm NPUs and NVIDIA RTX GPUs without cloud connectivity.
