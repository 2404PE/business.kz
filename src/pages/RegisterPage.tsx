import { registerUser } from "../api/client";
import { Button, ButtonLink } from "../components/Button";
import { Field } from "../components/Field";
import { FormSubmit } from "../components/FormSubmit";
import { StatusMessage } from "../components/StatusMessage";
import { useAuth } from "../context/AuthContext";
import { useSettings } from "../context/SettingsContext";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useForm } from "../hooks/useForm";
import { validateRegistration, type RegisterValues } from "../utils/validation";

const EMPTY: RegisterValues = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

export default function RegisterPage() {
  const { t } = useSettings();
  const { user, login, logout } = useAuth();
  const form = useForm({
    initial: EMPTY,
    validate: (values) => validateRegistration(values),
    onSubmit: async (values) => {
      const created = await registerUser({
        name: values.name.trim(),
        email: values.email.trim(),
        password: values.password,
      });
      login({ id: created.id, name: created.name, email: created.email });
    },
  });
  useDocumentTitle(t("registerTitle"));

  if (form.status === "sent" && user) {
    return (
      <>
        <h1>{t("registerTitle")}</h1>
        <StatusMessage title={t("registerDone", { name: user.name })} role="status">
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
        <h1>{t("registerTitle")}</h1>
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
      <h1>{t("registerTitle")}</h1>
      <p>{t("registerIntro")}</p>
      <form className="form form--page" noValidate onSubmit={form.handleSubmit}>
        <Field label={t("fieldName")} required autoComplete="name" maxLength={80} {...form.fieldProps("name")} />
        <Field label={t("fieldEmail")} type="email" required autoComplete="email" maxLength={120} {...form.fieldProps("email")} />
        <Field label={t("fieldPassword")} type="password" required autoComplete="new-password" maxLength={100} {...form.fieldProps("password")} />
        <Field label={t("fieldConfirmPassword")} type="password" required autoComplete="new-password" maxLength={100} {...form.fieldProps("confirmPassword")} />
        <FormSubmit label={t("registerSubmit")} isValid={form.isValid} status={form.status} />
      </form>
    </>
  );
}
