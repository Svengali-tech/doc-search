# doc-search

Ask questions about any documentation using Claude as the backend.

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

No `.env` needed — the Anthropic API key is handled by the artifact runtime when running inside Claude.ai. If you run this outside of Claude.ai, add your own key:

1. Create `.env.local`:
   ```
   ANTHROPIC_API_KEY=sk-ant-...
   ```
2. Update `lib/claude.ts` to pass the key in the `x-api-key` header:
   ```ts
   headers: {
     "Content-Type": "application/json",
     "x-api-key": process.env.ANTHROPIC_API_KEY!,
     "anthropic-version": "2023-06-01",
   }
   ```

## Project structure

```
├── app/
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Entry point — switches between loader and chat
│   └── globals.css      # Tailwind directives
├── components/
│   ├── DocLoader.tsx    # URL/paste input form
│   ├── ChatView.tsx     # Main chat container
│   ├── ChatMessage.tsx  # Individual message with code highlighting
│   ├── ChatInput.tsx    # Textarea + submit button
│   └── DocHeader.tsx    # Doc label + reset button
├── lib/
│   ├── claude.ts        # API call + system prompt builder
│   └── constants.ts     # Language list + popular doc shortcuts
└── types/
    └── index.ts         # Shared TypeScript types
```

## How it works

- **URL mode**: passes the URL into Claude's system prompt. Claude answers from its training knowledge of that library.
- **Paste mode**: injects the raw text as context. Claude answers strictly from what you pasted — better for accuracy on niche or private docs.
- Full conversation history is sent on each turn so follow-up questions work naturally.
