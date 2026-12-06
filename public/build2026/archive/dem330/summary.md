## Short Summary

Henk Boelman, a principal developer advocate at Microsoft, builds a voice agent with a conversational avatar ("Hank's travel agency") that finds flights and hotels by voice. The demo uses the Voice Live API in Microsoft Foundry with a Foundry prompt agent that calls a travel MCP server. He shows how to pick a prebuilt neural voice, clone his own voice with Personal Voice, and train a photo avatar from a single picture. The same agent is then run again with his own voice and face, showing that you build the agent once and personalize it afterwards.

## Key Takeaways

- **Voice Live API**: A single unified API for real-time speech-to-speech agents that bundles speech-to-text, model reasoning and text-to-speech behind one connection. It handles listening, turn taking and interruptions, and the demo runs over WebRTC directly in the browser.
- **New Build Features Used**: The demo used the Neural HD v3 voice "Serena", the Maya Transcribe 1 integration for multilingual speech input, and the new full-body standard avatar "Selena".
- **Agent Types and Availability**: Voice Live connects to Foundry agents out of the box. Prompt agents are generally available, and Voice Live for prompt agents is GA as of Build. Hosted agents are in preview.
- **Building the Agent in Foundry**: Go to Build, then Agent, then New agent. Pick a model, write instructions, and add the Contoso Travel MCP server with MCP calls set to auto-approve. For a voice agent, instruct it to keep answers short and conversational with no markdown or emojis.
- **Voice Options**: Voice Live ships with hundreds of prebuilt neural voices across a dozen languages. Neural HD v3 voices are more context aware, adjusting tone, pacing and emphasis. A newer multilingual, more expressive speech model, MyVoice 2, was also mentioned.
- **Personal Voice**: In a Foundry project, use fine-tuning, pick Azure Speech text-to-speech, and set the type to Personal Voice. You record a consent statement in your own voice, then a short sample, and submit. Training takes a short while and the voice then appears in the text-to-speech playground.
- **Photo Avatar**: Powered by a Microsoft Research VASA-1 model, it turns a single photo into an expressive talking head with no video shoot. Creating it needs a data source and a short talent consent video, and the result appears in the text-to-speech avatar playground beside stock avatars.
- **Reusable Pattern and Resources**: Build the agent once, then swap in a custom voice and face without changing agent behavior. The session materials are at aka.ms/build26/demo330.
