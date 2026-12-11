import { ButtonLink } from "../components/Button";
import { useSettings } from "../context/SettingsContext";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export function AboutPage() {
  const { t } = useSettings();
  useDocumentTitle(t("aboutTitle"));
  return (
    <>
      <h1>{t("aboutTitle")}</h1>
      <p>{t("aboutText")}</p>
      <h2>{t("aboutHow")}</h2>
      <ol>
        <li>{t("aboutStep1")}</li>
        <li>{t("aboutStep2")}</li>
        <li>{t("aboutStep3")}</li>
      </ol>
      <ButtonLink to="/listings">{t("heroCta")}</ButtonLink>
    </>
  );
}
