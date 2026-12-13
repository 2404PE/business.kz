import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { App } from "../App";
import { mockApi, renderApp } from "../test/helpers";
import { validateRegistration } from "../utils/validation";

describe("registration", () => {
  it("validates name, email, password and confirmation", () => {
    const errors = validateRegistration({
      name: "A",
      email: "bad",
      password: "123",
      confirmPassword: "456",
    });
    expect(errors).toEqual({
      name: "errorName",
      email: "errorEmail",
      password: "errorPassword",
      confirmPassword: "errorPasswordMatch",
    });
  });

  it("registers a user and shows confirmation", async () => {
    const user = userEvent.setup();
    mockApi((url, init) => {
      if (url.pathname === "/api/users" && init?.method === "POST") {
        const body = JSON.parse(String(init.body)) as { name: string; email: string };
        return { status: 201, body: { id: 1, name: body.name, email: body.email } };
      }
      return { body: [] };
    });

    renderApp(<App />, "/register");

    const submit = await screen.findByRole("button", { name: "Зарегистрироваться" });
    expect(submit).toBeDisabled();

    await user.type(screen.getByLabelText(/Ваше имя/), "Диас");
    await user.type(screen.getByLabelText(/Email/), "dias@example.com");
    await user.type(screen.getByLabelText(/^Пароль/), "secret123");
    await user.type(screen.getByLabelText(/Подтвердите пароль/), "secret123");

    expect(submit).toBeEnabled();
    await user.click(submit);

    expect(await screen.findByText("Вы успешно зарегистрировались, Диас!")).toBeInTheDocument();
  });
});
