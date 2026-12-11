import { sendInquiry } from "../api/client";
import { useSettings } from "../context/SettingsContext";
import { useForm } from "../hooks/useForm";
import { validateInquiry } from "../utils/validation";
import { Field } from "./Field";
import { FormSubmit } from "./FormSubmit";
import { StatusMessage } from "./StatusMessage";

export function InquiryForm({ listingId }: { listingId: number }) {
  const { t } = useSettings();
  const form = useForm({
    initial: { name: "", email: "", message: "" },
    validate: validateInquiry,
    onSubmit: async (values) => {
      await sendInquiry({ listingId, ...values });
    },
  });

  if (form.status === "sent") return <StatusMessage title={t("inquiryDone")} role="status" />;

  return (
    <form className="form" noValidate onSubmit={form.handleSubmit}>
      <Field label={t("fieldName")} required autoComplete="name" maxLength={80} {...form.fieldProps("name")} />
      <Field label={t("fieldEmail")} type="email" required autoComplete="email" maxLength={120} {...form.fieldProps("email")} />
      <Field as="textarea" label={t("fieldMessage")} required maxLength={1000} {...form.fieldProps("message")} />
      <FormSubmit label={t("send")} isValid={form.isValid} status={form.status} />
    </form>
  );
}
