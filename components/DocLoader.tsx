"use client";

import { useState } from "react";
import { InputMode, DocSource } from "@/types";
import { LANGUAGES, POPULAR_DOCS } from "@/lib/constants";

interface Props {
  onLoad: (source: DocSource) => void;
}

export function DocLoader({ onLoad }: Props) {
  const [mode, setMode] = useState<InputMode>("url");
  const [url, setUrl] = useState("");
  const [text, setText] = useState("");
  const [language, setLanguage] = useState("JavaScript");

  const canSubmit = mode === "url" ? url.trim().length > 0 : text.trim().length > 0;

  const handleLoad = () => {
    if (!canSubmit) return;
    onLoad({
      mode,
      url,
      text,
      language,
      label: mode === "url" ? url : "pasted documentation",
    });
  };

  return (
    <div className="w-full max-w-2xl mx-auto pt-10 pb-6 px-4">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 tracking-tight mb-1">
          Doc search
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Ask questions about any documentation — paste it or point to a URL.
        </p>
      </div>

      <div className="space-y-5">
        <div className="flex gap-2">
          {(["url", "paste"] as InputMode[]).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`
                px-4 py-1.5 text-sm rounded-lg border transition-colors
                ${mode === m
                  ? "border-zinc-300 bg-zinc-100 text-zinc-900 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
                  : "border-zinc-200 text-zinc-500 hover:text-zinc-700 dark:border-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-300"
                }
              `}
            >
              {m === "url" ? "Doc URL" : "Paste content"}
            </button>
          ))}
        </div>

        <div>
          <label className="block text-xs text-zinc-500 dark:text-zinc-400 mb-1.5 font-medium uppercase tracking-wide">
            Language / framework
          </label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full text-sm rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
          >
            {LANGUAGES.map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
        </div>

        {mode === "url" ? (
          <div>
            <label className="block text-xs text-zinc-500 dark:text-zinc-400 mb-1.5 font-medium uppercase tracking-wide">
              Documentation URL
            </label>
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleLoad()}
              placeholder="https://docs.example.com"
              className="w-full text-sm rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            />
            <div className="flex flex-wrap gap-2 mt-3">
              {POPULAR_DOCS.map((d) => (
                <button
                  key={d.name}
                  onClick={() => setUrl(d.url)}
                  className="text-xs px-3 py-1 rounded-md border border-zinc-200 dark:border-zinc-700 text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 hover:border-zinc-300 dark:hover:border-zinc-600 transition-colors"
                >
                  {d.name}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div>
            <label className="block text-xs text-zinc-500 dark:text-zinc-400 mb-1.5 font-medium uppercase tracking-wide">
              Paste documentation
            </label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste any README, API reference, or documentation content here..."
              rows={8}
              className="w-full text-sm font-mono rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-y"
            />
          </div>
        )}

        <button
          onClick={handleLoad}
          disabled={!canSubmit}
          className="px-5 py-2 text-sm font-medium rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Load docs
        </button>
      </div>
    </div>
  );
}
