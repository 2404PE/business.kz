import type { ComponentProps } from "react";
import { Link } from "react-router";

type Variant = "primary" | "secondary";

export function Button({ variant = "primary", type = "button", ...props }: ComponentProps<"button"> & { variant?: Variant }) {
  return <button {...props} type={type} className={`button button--${variant}`} />;
}

export function ButtonLink({ variant = "primary", ...props }: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link {...props} className={`button button--${variant}`} />;
}
