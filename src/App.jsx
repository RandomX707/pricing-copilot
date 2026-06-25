import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { ChatWindow } from './components/ChatWindow';
import { InputBar } from './components/InputBar';
import { ModeSelector } from './components/ModeSelector';
import { Button } from './components/ui/button';
import { useChat } from './hooks/useChat';

export default function App() {
  const [isConfirmingClear, setIsConfirmingClear] = useState(false);
  const [showApiKeyBanner, setShowApiKeyBanner] = useState(() => !import.meta.env.VITE_GROQ_API_KEY);
  const clearTimerRef = useRef(null);
  const { messages, activeMode, setActiveMode, clearMessages, sendMessage, addErrorMessage, isLoading } = useChat();

  useEffect(() => {
    return () => window.clearTimeout(clearTimerRef.current);
  }, []);

  function handleClearClick() {
    if (isConfirmingClear) {
      clearMessages();
      setIsConfirmingClear(false);
      window.clearTimeout(clearTimerRef.current);
      return;
    }

    setIsConfirmingClear(true);
    window.clearTimeout(clearTimerRef.current);
    clearTimerRef.current = window.setTimeout(() => setIsConfirmingClear(false), 2000);
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[var(--bg)] text-[var(--text-primary)] md:flex-row">
      <ModeSelector activeMode={activeMode} onChange={setActiveMode} clearMessages={clearMessages} />
      <main className="relative flex min-h-0 flex-1 flex-col bg-[var(--bg)] md:h-screen">
        <Button
          type="button"
          variant={isConfirmingClear ? 'danger' : 'outline'}
          size="sm"
          onClick={handleClearClick}
          className="absolute right-4 top-4 z-10 h-auto rounded-full px-3 py-1.5 text-xs"
        >
          {isConfirmingClear ? 'Confirm clear' : 'Clear chat'}
        </Button>
        {showApiKeyBanner && (
          <div className="relative z-0 mx-4 mr-32 mt-4 rounded-2xl border border-yellow-500/30 bg-yellow-500/10 px-4 py-3 pr-12 text-sm text-yellow-300 md:mx-8 md:mr-36">
            <span>
              ⚠️ No API key found. Add VITE_GROQ_API_KEY in Vercel project settings → Environment Variables.
            </span>
            <button
              type="button"
              onClick={() => setShowApiKeyBanner(false)}
              className="absolute right-3 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-yellow-300 transition hover:bg-yellow-500/10 hover:text-yellow-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300"
              aria-label="Dismiss API key warning"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}
        <ChatWindow messages={messages} isLoading={isLoading} activeMode={activeMode} sendPrompt={sendMessage} />
        <InputBar activeMode={activeMode} onSend={sendMessage} onError={addErrorMessage} isLoading={isLoading} />
      </main>
    </div>
  );
}
