import { useState } from "react";
import { createListing } from "../api/client";
import { Button, ButtonLink } from "../components/Button";
import { Field } from "../components/Field";
import { FormSubmit } from "../components/FormSubmit";
import { StatusMessage } from "../components/StatusMessage";
import { useSettings } from "../context/SettingsContext";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useForm } from "../hooks/useForm";
import { CATEGORIES, CITIES, LISTING_TYPES, type Category, type City, type ListingType } from "../types";
import { validateListing, type ListingValues } from "../utils/validation";

const EMPTY: ListingValues = {
  title: "",
  type: "",
  category: "",
  city: "",
  price: "",
  monthlyProfit: "",
  foundedYear: "",
  description: "",
};

export default function SellPage() {
  const { t } = useSettings();
  const [createdId, setCreatedId] = useState<number | null>(null);
  const form = useForm({
    initial: EMPTY,
    validate: (values) => validateListing(values),
    onSubmit: async (values) => {
      const description = values.description.trim();
      const created = await createListing({
        title: values.title.trim(),
        // Validation lets through only non-empty values, and the selects offer only known ones.
        type: values.type as ListingType,
        category: values.category as Category,
        city: values.city as City,
        summary: description.slice(0, 90),
        description,
        price: Number(values.price),
        monthlyProfit: Number(values.monthlyProfit),
        foundedYear: Number(values.foundedYear),
        assets: [],
        createdAt: new Date().toISOString().slice(0, 10),
      });
      setCreatedId(created.id);
    },
  });
  useDocumentTitle(t("sellTitle"));

  if (form.status === "sent") {
    return (
      <>
        <h1>{t("sellTitle")}</h1>
        <StatusMessage title={t("sellDone")} role="status">
          <div className="actions">
            <ButtonLink to={`/listings/${createdId}`}>{t("sellOpen")}</ButtonLink>
            <Button variant="secondary" onClick={form.reset}>{t("sellMore")}</Button>
          </div>
        </StatusMessage>
      </>
    );
  }

  return (
    <>
      <h1>{t("sellTitle")}</h1>
      <p>{t("sellIntro")}</p>
      <form className="form form--page" noValidate onSubmit={form.handleSubmit}>
        <Field label={t("fieldTitle")} required maxLength={80} {...form.fieldProps("title")} />
        <Field as="select" label={t("type")} required {...form.fieldProps("type")}>
          <option value="">{t("choose")}</option>
          {LISTING_TYPES.map((type) => (
            <option key={type} value={type}>{t(`type_${type}`)}</option>
          ))}
        </Field>
        <Field as="select" label={t("category")} required {...form.fieldProps("category")}>
          <option value="">{t("choose")}</option>
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>{t(`category_${category}`)}</option>
          ))}
        </Field>
        <Field as="select" label={t("city")} required {...form.fieldProps("city")}>
          <option value="">{t("choose")}</option>
          {CITIES.map((city) => (
            <option key={city} value={city}>{t(`city_${city}`)}</option>
          ))}
        </Field>
        <Field label={t("fieldPrice")} required inputMode="numeric" maxLength={12} {...form.fieldProps("price")} />
        <Field label={t("fieldProfit")} inputMode="numeric" maxLength={12} {...form.fieldProps("monthlyProfit")} />
        <Field label={t("founded")} required inputMode="numeric" maxLength={4} {...form.fieldProps("foundedYear")} />
        <Field as="textarea" label={t("fieldDescription")} required maxLength={1000} {...form.fieldProps("description")} />
        <FormSubmit label={t("publish")} isValid={form.isValid} status={form.status} />
      </form>
    </>
  );
}
