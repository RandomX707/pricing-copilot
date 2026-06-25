import { Plus, X } from 'lucide-react';
import { Button } from './ui/button';

export function FileUpload({ file, onFileChange, onClear, disabled }) {
  return (
    <div className="flex min-w-0 items-center gap-2">
      <label className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[var(--text-muted)] transition hover:bg-[var(--surface)] hover:text-[var(--text-primary)]">
        <Plus className="h-[18px] w-[18px]" />
        <span className="sr-only">Upload spreadsheet</span>
        <input
          type="file"
          accept=".xlsx,.csv"
          className="sr-only"
          disabled={disabled}
          onChange={(event) => onFileChange(event.target.files?.[0] || null)}
        />
      </label>

      {file && (
        <div className="flex min-w-0 items-center gap-2 rounded-full bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--text-secondary)]">
          <span className="max-w-40 truncate">{file.name}</span>
          <Button type="button" variant="ghost" size="icon" className="h-5 w-5" onClick={onClear} disabled={disabled}>
            <X className="h-3.5 w-3.5" />
            <span className="sr-only">Clear selected file</span>
          </Button>
        </div>
      )}
    </div>
  );
}
