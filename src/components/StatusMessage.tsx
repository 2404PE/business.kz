import type { ReactNode } from "react";
import { useSettings } from "../context/SettingsContext";
import { Button } from "./Button";

interface StatusMessageProps {
  title: string;
  hint?: string;
  role?: "status" | "alert";
  children?: ReactNode;
}

/** Shared look of the loading, error, empty and success states. */
export function StatusMessage({ title, hint, role, children }: StatusMessageProps) {
  return (
    <div className="status-message" role={role}>
      <p className="status-message__title">{title}</p>
      {hint && <p>{hint}</p>}
      {children}
    </div>
  );
}

export function LoadingState() {
  const { t } = useSettings();
  return <StatusMessage title={t("loading")} role="status" />;
}

export function ErrorState({ onRetry }: { onRetry: () => void }) {
  const { t } = useSettings();
  return (
    <StatusMessage title={t("errorLoad")} hint={t("errorLoadHint")} role="alert">
      <Button onClick={onRetry}>{t("retry")}</Button>
    </StatusMessage>
  );
}
