"use client";

import { useState } from "react";
import { DocSource } from "@/types";
import { DocLoader } from "@/components/DocLoader";
import { ChatView } from "@/components/ChatView";

export default function Home() {
  const [source, setSource] = useState<DocSource | null>(null);

  return (
    <main className="min-h-screen bg-white dark:bg-zinc-950">
      {source ? (
        <ChatView source={source} onReset={() => setSource(null)} />
      ) : (
        <DocLoader onLoad={setSource} />
      )}
    </main>
  );
}
