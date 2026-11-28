import { resolveModelConfig } from "@mastra/core/llm";

// 1. Registry provider (nebius)
try {
  const m = await resolveModelConfig("nebius/MiniMaxAI/MiniMax-M3");
  console.log("nebius OK:", m?.provider ?? m?.constructor?.name ?? typeof m, m?.modelId ?? "");
} catch (e) { console.log("nebius FAIL:", e.message.slice(0, 140)); }

// 2. anthropic without @ai-sdk/anthropic installed
try {
  const m = await resolveModelConfig("anthropic/claude-sonnet-4-5");
  console.log("anthropic OK:", m?.provider ?? typeof m, m?.modelId ?? "");
} catch (e) { console.log("anthropic FAIL:", e.message.slice(0, 140)); }

// 3. google
try {
  const m = await resolveModelConfig("google/gemini-2.5-flash");
  console.log("google OK:", m?.provider ?? typeof m, m?.modelId ?? "");
} catch (e) { console.log("google FAIL:", e.message.slice(0, 140)); }

// 4. OpenAICompatibleConfig object (local ollama-style)
try {
  const m = await resolveModelConfig({ id: "local/qwen3:8b", url: "http://127.0.0.1:11434/v1", apiKey: "ollama" });
  console.log("openai-compatible-config OK:", m?.provider ?? typeof m, m?.modelId ?? "");
} catch (e) { console.log("openai-compatible-config FAIL:", e.message.slice(0, 140)); }

// 5. openai
try {
  const m = await resolveModelConfig("openai/gpt-4o-mini");
  console.log("openai OK:", m?.provider ?? typeof m, m?.modelId ?? "");
} catch (e) { console.log("openai FAIL:", e.message.slice(0, 140)); }
