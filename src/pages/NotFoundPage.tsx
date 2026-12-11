import { ButtonLink } from "../components/Button";
import { StatusMessage } from "../components/StatusMessage";
import { useSettings } from "../context/SettingsContext";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export function NotFoundPage() {
  const { t } = useSettings();
  useDocumentTitle(t("notFoundTitle"));
  return (
    <>
      <h1>404. {t("notFoundTitle")}</h1>
      <StatusMessage title={t("notFoundHint")}>
        <ButtonLink to="/">{t("toHome")}</ButtonLink>
      </StatusMessage>
    </>
  );
}
