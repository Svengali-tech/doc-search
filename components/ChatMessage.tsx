"use client";

import { Message } from "@/types";

interface Props {
  message: Message;
}

export function ChatMessage({ message }: Props) {
  const isUser = message.role === "user";

  return (
    <div className="flex gap-3 py-4 border-b border-zinc-100 dark:border-zinc-800 last:border-0">
      <div
        className={`
          w-7 h-7 rounded-full shrink-0 flex items-center justify-center
          text-xs font-medium mt-0.5
          ${isUser
            ? "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300"
            : "bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400"
          }
        `}
      >
        {isUser ? "You" : "AI"}
      </div>

      <div className="flex-1 min-w-0">
        {message.loading ? (
          <div className="flex items-center gap-1.5 h-6">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-zinc-300 dark:bg-zinc-600 animate-bounce"
                style={{ animationDelay: `${i * 120}ms` }}
              />
            ))}
          </div>
        ) : (
          <div className="prose prose-sm dark:prose-invert max-w-none prose-pre:bg-zinc-900 prose-pre:text-zinc-100 prose-code:text-indigo-600 dark:prose-code:text-indigo-400 prose-p:leading-relaxed prose-p:my-1">
            <FormattedContent content={message.content} />
          </div>
        )}
      </div>
    </div>
  );
}

function FormattedContent({ content }: { content: string }) {
  const parts = content.split(/(```[\s\S]*?```)/g);

  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("```")) {
          const firstNewline = part.indexOf("\n");
          const lang = part.slice(3, firstNewline).trim();
          const code = part.slice(firstNewline + 1, -3).trim();
          return (
            <pre key={i} className="relative rounded-lg overflow-x-auto bg-zinc-900 p-4 my-3">
              {lang && (
                <span className="absolute top-2 right-3 text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                  {lang}
                </span>
              )}
              <code className="text-zinc-100 text-[13px] font-mono leading-relaxed">
                {code}
              </code>
            </pre>
          );
        }

        return (
          <p key={i} className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed whitespace-pre-wrap my-1">
            {part}
          </p>
        );
      })}
    </>
  );
}
