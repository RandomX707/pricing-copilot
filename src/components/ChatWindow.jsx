import { useEffect, useRef } from 'react';
import { MessageBubble } from './MessageBubble';
import { ScrollArea } from './ui/scroll-area';

const WELCOME_BY_MODE = {
  formula: {
    title: 'Formula Helper',
    description: 'Build concise Excel formulas for pricing analysis.',
    prompts: [
      'Write a VLOOKUP to find price by SKU',
      'Nested IF for 3 discount tiers',
      'SUMIFS to total revenue by region',
    ],
  },
  analyst: {
    title: 'Data Analyst',
    description: 'Inspect pasted pricing data for anomalies, gaps, and trends.',
    prompts: [
      'Paste your data here and ask for analysis',
      'Find anomalies in this SKU table',
      'Summarize this vendor quote data',
    ],
  },
  explainer: {
    title: 'Pricing Explainer',
    description: 'Clarify pricing strategy, math, and spreadsheet implementation.',
    prompts: [
      'Explain waterfall pricing with Excel structure',
      'Difference between margin and markup',
      'How to model price elasticity in Excel',
    ],
  },
  fileReader: {
    title: 'File Reader',
    description: 'Review uploaded XLSX or CSV files and summarize pricing structure.',
    prompts: ['Upload a file using the button below to get started'],
  },
};

function LoadingDots() {
  return (
    <div className="flex animate-fadeIn justify-start">
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 animate-dotPulse rounded-full bg-[var(--text-secondary)]" />
          <span className="h-2 w-2 animate-dotPulse rounded-full bg-[var(--text-secondary)] [animation-delay:120ms]" />
          <span className="h-2 w-2 animate-dotPulse rounded-full bg-[var(--text-secondary)] [animation-delay:240ms]" />
        </div>
      </div>
    </div>
  );
}

function WelcomeCard({ activeMode, sendPrompt }) {
  const welcome = WELCOME_BY_MODE[activeMode];
  const isFileReader = activeMode === 'fileReader';

  return (
    <div className="animate-fadeIn rounded-2xl bg-[var(--surface)] p-6">
      <div className="text-[26px] font-semibold text-[var(--text-primary)]">{welcome.title}</div>
      <div className="mt-1 max-w-2xl text-[14px] text-[var(--text-secondary)]">{welcome.description}</div>
      <div className="mt-5 flex flex-wrap gap-2">
        {welcome.prompts.map((prompt) =>
          isFileReader ? (
            <span
              key={prompt}
              className="rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-4 py-2 text-[13px] text-[var(--text-secondary)]"
            >
              {prompt}
            </span>
          ) : (
            <button
              key={prompt}
              type="button"
              onClick={() => sendPrompt(prompt)}
              className="rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-4 py-2 text-left text-[13px] font-medium text-[var(--text-secondary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              {prompt}
            </button>
          ),
        )}
      </div>
    </div>
  );
}

export function ChatWindow({ messages, isLoading, activeMode, sendPrompt }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isLoading]);

  return (
    <ScrollArea className="min-h-0 flex-1 overflow-y-auto bg-[var(--bg)] px-4 pb-6 pt-16 md:px-8">
      <div className="mx-auto flex w-full max-w-[760px] flex-col gap-5">
        {messages.length === 0 && <WelcomeCard activeMode={activeMode} sendPrompt={sendPrompt} />}

        {messages.map((message, index) => (
          <MessageBubble key={`${message.role}-${index}-${message.content.slice(0, 12)}`} message={message} />
        ))}

        {isLoading && <LoadingDots />}
        <div ref={bottomRef} />
      </div>
    </ScrollArea>
  );
}
