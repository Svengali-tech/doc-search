"use client";

import { DocSource } from "@/types";

interface Props {
  source: DocSource;
  onReset: () => void;
}

export function DocHeader({ source, onReset }: Props) {
  const label =
    source.label.length > 60 ? source.label.slice(0, 57) + "..." : source.label;

  return (
    <div className="flex items-center justify-between py-3 border-b border-zinc-100 dark:border-zinc-800 mb-2">
      <div className="flex items-center gap-2 min-w-0">
        <span className="text-xs px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800 font-medium shrink-0">
          {source.language}
        </span>
        <span className="text-xs text-zinc-400 dark:text-zinc-500 truncate">{label}</span>
      </div>
      <button
        onClick={onReset}
        className="text-xs text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors shrink-0 ml-4"
      >
        Change docs
      </button>
    </div>
  );
}
