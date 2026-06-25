import { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { AlertTriangle, CheckCheck, Copy } from 'lucide-react';
import { cn } from '../lib/utils';

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
}

export function MessageBubble({ message }) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef(null);
  const isUser = message.role === 'user';
  const showAssistantActions = !isUser && !message.isError;

  useEffect(() => {
    return () => window.clearTimeout(timeoutRef.current);
  }, []);

  async function handleCopy() {
    await copyText(message.content);
    setCopied(true);
    window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className={cn('flex animate-fadeIn', isUser ? 'justify-end' : 'justify-start')}>
      <div
        className={cn(
          'flex flex-col',
          isUser ? 'ml-auto max-w-[70%] items-end text-right' : 'max-w-[88%] md:max-w-[78%]',
          isUser ? 'items-end text-right' : 'group relative items-start',
        )}
      >
        <div
          className={cn(
            'relative w-full text-[16px] leading-7',
            isUser && 'rounded-3xl bg-[var(--surface-2)] px-5 py-3 text-[var(--text-primary)]',
            showAssistantActions &&
              'rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4 text-[var(--text-primary)]',
            message.isError && 'rounded-2xl border border-red-500/20 bg-red-500/5 px-5 py-4 text-red-300',
          )}
        >
          {message.isError ? (
            <div className="flex items-start gap-2">
              <AlertTriangle className="mt-1 h-4 w-4 shrink-0 text-red-300" />
              <p>{message.content}</p>
            </div>
          ) : isUser ? (
            <p className="whitespace-pre-wrap">{message.content}</p>
          ) : (
            <ReactMarkdown
              components={{
                p: ({ children }) => <p className="my-2 first:mt-0 last:mb-0">{children}</p>,
                ul: ({ children }) => <ul className="my-2 list-disc space-y-1 pl-5">{children}</ul>,
                ol: ({ children }) => <ol className="my-2 list-decimal space-y-1 pl-5">{children}</ol>,
                li: ({ children }) => <li>{children}</li>,
                strong: ({ children }) => (
                  <strong className="font-semibold text-[var(--text-primary)]">{children}</strong>
                ),
                pre: ({ children }) => (
                  <pre className="my-3 overflow-x-auto rounded-xl bg-[var(--surface-2)] p-3 text-xs leading-5 text-[var(--text-primary)]">
                    {children}
                  </pre>
                ),
                code: ({ children, className }) => {
                  const isBlock = className?.startsWith('language-');
                  return isBlock ? (
                    <code className={className}>{children}</code>
                  ) : (
                    <code className="rounded-md bg-[var(--surface-2)] px-1.5 py-0.5 text-xs text-[var(--accent)]">
                      {children}
                    </code>
                  );
                },
                a: ({ children, href }) => (
                  <a
                    className="text-[var(--accent)] underline underline-offset-2"
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {children}
                  </a>
                ),
              }}
            >
              {message.content}
            </ReactMarkdown>
          )}

          {showAssistantActions && (
            <button
              type="button"
              onClick={handleCopy}
              className="absolute -bottom-3 right-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--surface-2)] text-[var(--text-muted)] opacity-0 shadow-sm transition hover:text-[var(--text-primary)] focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] group-hover:opacity-100"
              aria-label={copied ? 'Copied assistant message' : 'Copy assistant message'}
            >
              {copied ? (
                <CheckCheck className="h-3.5 w-3.5 text-[var(--accent)]" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </button>
          )}
        </div>

        {showAssistantActions && message.tokens != null && (
          <span className="ml-1 mt-2 block text-[12px] text-[var(--text-muted)]">↳ {message.tokens} tokens</span>
        )}
      </div>
    </div>
  );
}
