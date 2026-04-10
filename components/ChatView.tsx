"use client";

import { useState, useRef, useEffect } from "react";
import { Message, DocSource } from "@/types";
import { askClaude } from "@/lib/claude";
import { ChatMessage } from "./ChatMessage";
import { ChatInput } from "./ChatInput";
import { DocHeader } from "./DocHeader";

interface Props {
  source: DocSource;
  onReset: () => void;
}

export function ChatView({ source, onReset }: Props) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: `Ready. Ask me anything about ${source.mode === "url" ? source.url : "the documentation you pasted"}.`,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = async () => {
    const q = input.trim();
    if (!q || loading) return;
    setInput("");

    const userMessage: Message = { role: "user", content: q };
    const loadingMessage: Message = { role: "assistant", content: "", loading: true };
    const next = [...messages, userMessage, loadingMessage];
    setMessages(next);
    setLoading(true);

    try {
      const answer = await askClaude([...messages, userMessage], source);
      setMessages((prev) => [
        ...prev.slice(0, -1),
        { role: "assistant", content: answer },
      ]);
    } catch (err: any) {
      setMessages((prev) => [
        ...prev.slice(0, -1),
        { role: "assistant", content: `Error: ${err.message}` },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-6 flex flex-col min-h-screen">
      <DocHeader source={source} onReset={onReset} />

      <div className="flex-1 overflow-y-auto">
        {messages.map((m, i) => (
          <ChatMessage key={i} message={m} />
        ))}
        <div ref={bottomRef} />
      </div>

      <ChatInput
        value={input}
        onChange={setInput}
        onSubmit={handleSubmit}
        loading={loading}
      />
    </div>
  );
}
