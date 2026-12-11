import { useId } from "react";
import { useSettings } from "../context/SettingsContext";
import { Button } from "./Button";

interface FormSubmitProps {
  label: string;
  isValid: boolean;
  status: "editing" | "sending" | "failed" | "sent";
}

/** Submit button with the reason it is disabled and the error of the last attempt. */
export function FormSubmit({ label, isValid, status }: FormSubmitProps) {
  const { t } = useSettings();
  const hintId = useId();
  const isSending = status === "sending";

  return (
    <div className="form__submit">
      {status === "failed" && (
        <p role="alert" className="field__error">
          {t("sendFailed")}
        </p>
      )}
      <Button type="submit" disabled={!isValid || isSending} aria-describedby={isValid ? undefined : hintId}>
        {isSending ? t("sending") : label}
      </Button>
      {!isValid && <p id={hintId}>{t("formHint")}</p>}
    </div>
  );
}
