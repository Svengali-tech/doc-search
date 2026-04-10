import { Message, DocSource } from "@/types";

export function buildSystemPrompt(source: DocSource): string {
  const docContext =
    source.mode === "paste"
      ? source.text
      : `Documentation URL: ${source.url}\n\nAnswer as a documentation expert for this library. Use your training knowledge of this documentation.`;

  return `You are a precise documentation assistant for ${source.language} development.

Documentation context:
${docContext}

Rules:
- Answer directly from the documentation context or your knowledge of this specific library/framework
- Be concise and specific — no fluff
- Always include code examples when relevant, using proper ${source.language} syntax
- If something isn't in the docs, say so clearly rather than guessing
- Format code blocks with triple backticks and the language name`;
}

export async function askClaude(
  messages: Message[],
  source: DocSource
): Promise<string> {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: buildSystemPrompt(source),
      messages: messages
        .filter((m) => !m.loading)
        .map((m) => ({ role: m.role, content: m.content })),
    }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error((err as any)?.error?.message ?? `API error ${res.status}`);
  }

  const data = await res.json();
  const text = data.content?.find((b: any) => b.type === "text")?.text;
  if (!text) throw new Error("Empty response from API");
  return text;
}
