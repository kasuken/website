## Short Summary

Microsoft Ignite 2026 session BRK255 introduces Foundry Local, a cross-platform runtime for building private, unmetered, on-device AI applications and agents across Windows, macOS, Linux, and edge scenarios. The presenters demonstrated how embedded runtimes power features like GitHub Copilot voice dictation and high-performance local coding agents, alongside diverse customer deployments such as Care to Translate, Lucy, and Foxit PDF Editor.

## Key Takeaways

- Foundry Local provides a self-contained embedded runtime (approximately 10 MB compressed) that ships directly within applications like GitHub Copilot, eliminating the need for end users to install external tools or third-party CLIs.
- The Foundry Local SDK wraps a C ABI built on the battle-tested ONNX Runtime, automatically loading hardware-accelerated execution providers (NVIDIA CUDA, Qualcomm QNN, AMD Vitus, Intel OpenVINO) at runtime based on available device hardware.
- For demanding coding agent workloads, Foundry Local delivers roughly 2.5x faster decode performance than Llama CPP through D-Flash speculative decoding, prefill caching, KV cache quantization, kernel fusions, and request-aware scheduling for concurrent workloads.
- The platform features a curated catalog of optimized models (including Qwen 3.8, Nemotron Bolt, and MAI Code Flash) with hardware-aware memory checking that enables automatic CPU/GPU partitioning and offloading for larger models on constrained devices.
- Foundry Local supports multiple modalities beyond chat, including embeddings for RAG, live audio transcription, ranking models, and structured typed decision models that evaluate context, secrets, and reasoning complexity to route tasks locally or to the cloud.
- Real-world customer applications showcased include Care to Translate (HIPAA-compliant offline medical translation), Lucy (agent context layer), Foxit PDF Editor (offline confidential document analysis), Restoration Sequencing Advisor (grid outage resilient RAG), and AirGap AI Transcribe.
