import type { MessageKey } from "../i18n/messages";

export type Errors<T> = Partial<Record<keyof T, MessageKey>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WHOLE_NUMBER = /^\d{1,12}$/;

function dropEmpty<T>(errors: Errors<T>): Errors<T> {
  return Object.fromEntries(Object.entries(errors).filter(([, error]) => error)) as Errors<T>;
}

function minLength(value: string, min: number, error: MessageKey): MessageKey | undefined {
  return value.trim().length < min ? error : undefined;
}

export type InquiryValues = { name: string; email: string; message: string };

export function validateInquiry(values: InquiryValues): Errors<InquiryValues> {
  return dropEmpty<InquiryValues>({
    name: minLength(values.name, 2, "errorName"),
    email: EMAIL.test(values.email.trim()) ? undefined : "errorEmail",
    message: minLength(values.message, 10, "errorMessage"),
  });
}

export type ListingValues = {
  title: string;
  type: string;
  category: string;
  city: string;
  price: string;
  monthlyProfit: string;
  foundedYear: string;
  description: string;
};

export function validateListing(
  values: ListingValues,
  currentYear = new Date().getFullYear(),
): Errors<ListingValues> {
  const year = Number(values.foundedYear);
  const yearIsValid = /^\d{4}$/.test(values.foundedYear) && year >= 1991 && year <= currentYear;
  const priceIsValid = WHOLE_NUMBER.test(values.price) && Number(values.price) > 0;
  const profitIsValid = values.monthlyProfit === "" || WHOLE_NUMBER.test(values.monthlyProfit);
  return dropEmpty<ListingValues>({
    title: minLength(values.title, 5, "errorTitle"),
    type: values.type ? undefined : "errorChoose",
    category: values.category ? undefined : "errorChoose",
    city: values.city ? undefined : "errorChoose",
    price: priceIsValid ? undefined : "errorPrice",
    monthlyProfit: profitIsValid ? undefined : "errorProfit",
    foundedYear: yearIsValid ? undefined : "errorYear",
    description: minLength(values.description, 30, "errorDescription"),
  });
}

export type RegisterValues = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export function validateRegistration(values: RegisterValues): Errors<RegisterValues> {
  return dropEmpty<RegisterValues>({
    name: minLength(values.name, 2, "errorName"),
    email: EMAIL.test(values.email.trim()) ? undefined : "errorEmail",
    password: values.password.length >= 6 ? undefined : "errorPassword",
    confirmPassword: values.confirmPassword === values.password && values.confirmPassword.length > 0 ? undefined : "errorPasswordMatch",
  });
}

export type LoginValues = {
  email: string;
  password: string;
};

export function validateLogin(values: LoginValues): Errors<LoginValues> {
  return dropEmpty<LoginValues>({
    email: EMAIL.test(values.email.trim()) ? undefined : "errorEmail",
    password: values.password.length >= 6 ? undefined : "errorPassword",
  });
}
