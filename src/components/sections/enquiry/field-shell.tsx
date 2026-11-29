import type { ReactNode } from 'react';
import { AlertCircle } from 'lucide-react';

interface FieldShellProps {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  headerRight?: ReactNode;
  children: ReactNode;
}

export function getFieldDescribedBy(
  id: string,
  options: { hasHint?: boolean; hasError?: boolean },
): string | undefined {
  const ids: string[] = [];
  if (options.hasError) {
    ids.push(`${id}-error`);
  }
  if (options.hasHint) {
    ids.push(`${id}-hint`);
  }
  return ids.length > 0 ? ids.join(' ') : undefined;
}

export function FieldShell({
  id,
  label,
  required = false,
  hint,
  error,
  headerRight,
  children,
}: FieldShellProps) {
  return (
    <div className="flex flex-col">
      <div className="flex items-baseline justify-between gap-3">
        <label
          htmlFor={id}
          className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-2"
        >
          {label}
          {required ? (
            <span className="ml-1 text-brass-deep" aria-hidden="true">
              *
            </span>
          ) : null}
        </label>
        {headerRight}
      </div>

      <div className="mt-2">{children}</div>

      {hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-xs leading-relaxed text-ink-3">
          {hint}
        </p>
      ) : null}

      {error ? (
        <p
          id={`${id}-error`}
          className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-error"
        >
          <AlertCircle className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}