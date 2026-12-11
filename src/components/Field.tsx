import { useId, type ComponentProps, type ReactNode } from "react";
import { useSettings } from "../context/SettingsContext";
import type { MessageKey } from "../i18n/messages";

interface FieldProps {
  label: string;
  name: string;
  value: string;
  error?: MessageKey;
  required?: boolean;
  as?: "input" | "select" | "textarea";
  inputMode?: ComponentProps<"input">["inputMode"];
  type?: ComponentProps<"input">["type"];
  autoComplete?: string;
  maxLength?: number;
  placeholder?: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  /** Options of a select. */
  children?: ReactNode;
}

/** Controlled input, select or textarea with a label and an inline error. */
export function Field({ label, error, required, as: Control = "input", onChange, children, ...rest }: FieldProps) {
  const { t } = useSettings();
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className="field">
      <label htmlFor={id}>
        {label}
        {required && <span aria-hidden> *</span>}
      </label>
      <Control
        {...rest}
        id={id}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        onChange={(event: { target: { value: string } }) => onChange(event.target.value)}
      >
        {children}
      </Control>
      {error && (
        <p id={errorId} className="field__error">
          {t(error)}
        </p>
      )}
    </div>
  );
}
