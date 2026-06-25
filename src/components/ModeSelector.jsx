import { useEffect, useState } from 'react';
import { BarChart3, FileSpreadsheet, FunctionSquare, Lightbulb, Moon, Sun } from 'lucide-react';
import { Button } from './ui/button';
import { cn } from '../lib/utils';

const MODES = [
  {
    id: 'formula',
    label: 'Formula Helper',
    description: 'Excel formula support',
    icon: FunctionSquare,
  },
  {
    id: 'analyst',
    label: 'Data Analyst',
    description: 'Tabular data review',
    icon: BarChart3,
  },
  {
    id: 'explainer',
    label: 'Pricing Explainer',
    description: 'Strategy and math',
    icon: Lightbulb,
  },
  {
    id: 'fileReader',
    label: 'File Reader',
    description: 'XLSX and CSV intake',
    icon: FileSpreadsheet,
  },
];

export function ModeSelector({ activeMode, onChange, clearMessages }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('pricing-copilot-theme') || 'dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('pricing-copilot-theme', theme);
  }, [theme]);

  function handleModeClick(modeId) {
    clearMessages();
    onChange(modeId);
  }

  function toggleTheme() {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  }

  const ThemeIcon = theme === 'dark' ? Sun : Moon;
  const themeLabel = theme === 'dark' ? 'Light mode' : 'Dark mode';

  return (
    <aside className="flex w-full shrink-0 flex-col overflow-hidden bg-[var(--surface)] p-4 shadow-[0_1px_0_var(--border)] md:h-screen md:w-72 md:shadow-[1px_0_0_var(--border)]">
      <div className="pb-4">
        <div className="text-[17px] font-semibold tracking-tight text-[var(--text-primary)]">PricingCopilot</div>
      </div>

      <div className="border-t pt-3" style={{ borderColor: 'color-mix(in srgb, var(--border) 40%, transparent)' }}>
        <div className="space-y-1">
          {MODES.map((mode) => {
            const Icon = mode.icon;
            const isActive = activeMode === mode.id;

            return (
              <Button
                key={mode.id}
                type="button"
                variant="ghost"
                onClick={() => handleModeClick(mode.id)}
                className={cn(
                  'h-10 w-full justify-start rounded-xl px-3 text-left text-[14px] font-medium',
                  isActive &&
                    'bg-[var(--surface-2)] text-[var(--text-primary)] hover:bg-[var(--surface-2)] hover:text-[var(--text-primary)]',
                )}
                aria-pressed={isActive}
              >
                <Icon
                  className={cn('h-4 w-4 shrink-0', isActive ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]')}
                />
                <span className="min-w-0">
                  <span
                    className={cn(
                      'block truncate',
                      isActive ? 'text-[var(--text-primary)]' : 'text-[var(--text-muted)]',
                    )}
                  >
                    {mode.label}
                  </span>
                </span>
              </Button>
            );
          })}
        </div>
      </div>

      <div className="mt-auto pt-4">
        <button
          type="button"
          onClick={toggleTheme}
          className="flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left transition hover:bg-[var(--surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          aria-label={themeLabel}
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--surface-2)] text-[var(--text-muted)]">
            <ThemeIcon className="h-4 w-4" />
          </span>
          <span className="text-[13px] font-medium text-[var(--text-muted)]">{themeLabel}</span>
        </button>
      </div>
    </aside>
  );
}
