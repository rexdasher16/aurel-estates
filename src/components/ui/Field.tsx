import type { ReactNode } from "react";

/** Label + control + error message. `id` must match the control's id. */
export default function Field({ id, label, error, optional, hint, children }: { id: string; label: string; error?: string; optional?: boolean; hint?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label} {optional ? <span className="muted font-normal">(optional)</span> : null}
      </label>
      {children}
      {hint && !error ? <p className="muted mt-1.5 text-xs">{hint}</p> : null}
      {error ? (
        <p id={`${id}-error`} role="alert" className="field-error mt-1.5 text-sm">
          {error}
        </p>
      ) : null}
    </div>
  );
}
