import { useState } from "react";
import { Link } from "react-router";
import { ApiError, loginUser } from "../api/client";
import { Button, ButtonLink } from "../components/Button";
import { Field } from "../components/Field";
import { FormSubmit } from "../components/FormSubmit";
import { StatusMessage } from "../components/StatusMessage";
import { useAuth } from "../context/AuthContext";
import { useSettings } from "../context/SettingsContext";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useForm } from "../hooks/useForm";
import { validateLogin, type LoginValues } from "../utils/validation";

const EMPTY: LoginValues = {
  email: "",
  password: "",
};

export default function LoginPage() {
  const { t } = useSettings();
  const { user, login, logout } = useAuth();
  const [serverError, setServerError] = useState<string | null>(null);
  const form = useForm({
    initial: EMPTY,
    validate: (values) => validateLogin(values),
    onSubmit: async (values) => {
      setServerError(null);
      try {
        const loggedIn = await loginUser({
          email: values.email.trim(),
          password: values.password,
        });
        login(loggedIn);
      } catch (error) {
        if (error instanceof ApiError && error.status === 401) {
          setServerError(t("errorInvalidCredentials"));
        }
        throw error;
      }
    },
  });
  useDocumentTitle(t("loginTitle"));

  if (form.status === "sent" && user) {
    return (
      <>
        <h1>{t("loginTitle")}</h1>
        <StatusMessage title={t("loginDone", { name: user.name })} role="status">
          <div className="actions">
            <ButtonLink to="/listings">{t("heroCta")}</ButtonLink>
            <ButtonLink to="/sell" variant="secondary">{t("heroSell")}</ButtonLink>
          </div>
        </StatusMessage>
      </>
    );
  }

  if (user) {
    return (
      <>
        <h1>{t("loginTitle")}</h1>
        <StatusMessage title={t("registerAlready", { name: user.name, email: user.email })} role="status">
          <div className="actions">
            <ButtonLink to="/listings">{t("heroCta")}</ButtonLink>
            <Button variant="secondary" onClick={logout}>{t("logout")}</Button>
          </div>
        </StatusMessage>
      </>
    );
  }

  return (
    <>
      <h1>{t("loginTitle")}</h1>
      <p>{t("loginIntro")}</p>
      <form className="form form--page" noValidate onSubmit={form.handleSubmit}>
        <Field label={t("fieldEmail")} type="email" required autoComplete="email" maxLength={120} {...form.fieldProps("email")} />
        <Field label={t("fieldPassword")} type="password" required autoComplete="current-password" maxLength={100} {...form.fieldProps("password")} />
        {serverError && <p className="field__error" role="alert">{serverError}</p>}
        <FormSubmit
          label={t("loginSubmit")}
          isValid={form.isValid}
          status={serverError ? "idle" : form.status}
        />
      </form>
      <p>
        {t("loginNoAccount")} <Link to="/register">{t("navRegister")}</Link>
      </p>
    </>
  );
}
