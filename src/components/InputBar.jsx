import { useEffect, useRef, useState } from 'react';
import { Plus, Send } from 'lucide-react';
import { parseFile } from '../lib/parseFile';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { FileUpload } from './FileUpload';

export function InputBar({ activeMode, onSend, onError, isLoading }) {
  const [text, setText] = useState('');
  const [file, setFile] = useState(null);
  const [isParsing, setIsParsing] = useState(false);
  const textareaRef = useRef(null);
  const showFileUpload = activeMode === 'fileReader';
  const disabled = isLoading || isParsing;

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) {
      return;
    }

    textarea.style.height = 'auto';
    textarea.style.height = `${Math.min(textarea.scrollHeight, 140)}px`;
  }, [text]);

  async function handleSubmit() {
    if (disabled) {
      return;
    }

    const trimmed = text.trim();
    if (!trimmed && !file) {
      return;
    }

    let fileContent = null;
    if (showFileUpload && file) {
      try {
        setIsParsing(true);
        fileContent = await parseFile(file);
      } catch {
        onError("Couldn't read this file. Try saving it as .csv from Excel first.");
        setIsParsing(false);
        return;
      }
      setIsParsing(false);
    }

    await onSend(trimmed, fileContent);
    setText('');
    setFile(null);
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSubmit();
    }
  }

  return (
    <div className="mx-auto mb-5 w-full max-w-[760px] px-4">
      <div className="flex items-end gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] px-2 py-2 shadow-[0_12px_36px_rgba(0,0,0,0.18)] transition-all duration-200 focus-within:border-[var(--accent)] focus-within:shadow-[0_0_0_1px_color-mix(in_srgb,var(--accent)_20%,transparent),0_16px_40px_rgba(0,0,0,0.20)]">
        <div className="flex min-w-0 shrink-0 items-center">
          {showFileUpload ? (
            <FileUpload file={file} onFileChange={setFile} onClear={() => setFile(null)} disabled={disabled} />
          ) : (
            <button
              type="button"
              disabled
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--text-muted)] opacity-45"
              aria-label="File upload available in File Reader mode"
            >
              <Plus className="h-[18px] w-[18px]" />
            </button>
          )}
        </div>

        <Textarea
          ref={textareaRef}
          value={text}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={handleKeyDown}
          rows={1}
          placeholder={showFileUpload ? 'Ask what to inspect in the uploaded file...' : 'Ask PricingCopilot...'}
          disabled={disabled}
          className="max-h-[140px] min-h-10 flex-1 border-none bg-transparent px-2 py-2 text-[16px] shadow-none outline-none ring-0 focus:border-transparent focus:outline-none focus:ring-0"
        />

        <Button
          type="button"
          size="icon"
          onClick={handleSubmit}
          disabled={disabled || (!text.trim() && !file)}
          aria-label="Send message"
          className="h-10 w-10 shrink-0 rounded-full bg-[color:color-mix(in_srgb,var(--accent)_14%,transparent)] text-[var(--accent)] hover:bg-[color:color-mix(in_srgb,var(--accent)_24%,transparent)] disabled:bg-transparent disabled:text-[var(--text-muted)] disabled:opacity-60"
        >
          <Send className="h-[18px] w-[18px]" />
        </Button>
      </div>
    </div>
  );
}
