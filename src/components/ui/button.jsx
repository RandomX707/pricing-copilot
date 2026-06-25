import React from 'react';
import { cn } from '../../lib/utils';

export function Button({ className, variant = 'default', size = 'default', ...props }) {
  const variants = {
    default:
      'bg-[color:color-mix(in_srgb,var(--accent)_12%,transparent)] text-[var(--accent)] hover:bg-[color:color-mix(in_srgb,var(--accent)_20%,transparent)]',
    ghost:
      'bg-transparent text-[var(--text-muted)] hover:bg-[color:color-mix(in_srgb,var(--surface-2)_65%,transparent)] hover:text-[var(--text-primary)]',
    outline: 'bg-[var(--surface-2)] text-[var(--text-muted)] hover:text-[var(--text-primary)]',
    danger: 'bg-red-500/10 text-red-400 hover:bg-red-500/15',
  };

  const sizes = {
    default: 'h-10 px-4 py-2',
    icon: 'h-10 w-10',
    sm: 'h-9 px-3',
  };

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] disabled:pointer-events-none disabled:opacity-50',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  );
}
