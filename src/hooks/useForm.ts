import { useState, type FormEvent } from "react";
import type { Errors } from "../utils/validation";

type Status = "editing" | "sending" | "failed" | "sent";

interface Options<T> {
  initial: T;
  validate: (values: T) => Errors<T>;
  onSubmit: (values: T) => Promise<void>;
}

/** State of a controlled form: values, validation, and the submit life cycle. */
export function useForm<T extends Record<string, string>>({ initial, validate, onSubmit }: Options<T>) {
  const [values, setValues] = useState(initial);
  const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({});
  const [status, setStatus] = useState<Status>("editing");

  const errors = validate(values);
  const isValid = Object.keys(errors).length === 0;

  /** Everything a Field needs for one value. An error appears only after the field was left. */
  function fieldProps(name: keyof T & string) {
    return {
      name,
      value: values[name],
      error: touched[name] ? errors[name] : undefined,
      onChange: (value: string) => setValues((current) => ({ ...current, [name]: value })),
      onBlur: () => setTouched((current) => ({ ...current, [name]: true })),
    };
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!isValid || status === "sending") return;
    setStatus("sending");
    try {
      await onSubmit(values);
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  function reset() {
    setValues(initial);
    setTouched({});
    setStatus("editing");
  }

  return { fieldProps, handleSubmit, isValid, reset, status };
}
