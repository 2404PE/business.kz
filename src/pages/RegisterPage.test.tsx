import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { App } from "../App";
import { mockApi, renderApp } from "../test/helpers";
import { validateLogin, validateRegistration } from "../utils/validation";

describe("auth validation and flows", () => {
  it("validates registration fields", () => {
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

  it("validates login fields", () => {
    const errors = validateLogin({ email: "bad", password: "123" });
    expect(errors).toEqual({
      email: "errorEmail",
      password: "errorPassword",
    });
  });

  it("registers a new user and rejects duplicate email", async () => {
    const user = userEvent.setup();
    const users: Array<{ id: number; name: string; email: string; password: string }> = [];

    mockApi((url, init) => {
      if (url.pathname === "/api/users" && (!init?.method || init.method === "GET")) {
        const email = url.searchParams.get("email");
        return { body: users.filter((item) => item.email === email) };
      }
      if (url.pathname === "/api/users" && init?.method === "POST") {
        const body = JSON.parse(String(init.body)) as { name: string; email: string; password: string };
        const created = { id: users.length + 1, ...body };
        users.push(created);
        return { status: 201, body: created };
      }
      return { body: [] };
    });

    renderApp(<App />, "/register");

    const submit = await screen.findByRole("button", { name: "Зарегистрироваться" });
    expect(submit).toBeDisabled();

    await user.type(screen.getByLabelText(/Ваше имя/), "Диас");
    await user.type(screen.getByLabelText(/Email/), "Dias@Example.com");
    await user.type(screen.getByLabelText(/^Пароль/), "secret123");
    await user.type(screen.getByLabelText(/Подтвердите пароль/), "secret123");

    expect(submit).toBeEnabled();
    await user.click(submit);

    expect(await screen.findByText("Вы успешно зарегистрировались, Диас!")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Выйти/ }));

    await user.type(screen.getByLabelText(/Ваше имя/), "Другой");
    await user.type(screen.getByLabelText(/Email/), "dias@example.com");
    await user.type(screen.getByLabelText(/^Пароль/), "secret123");
    await user.type(screen.getByLabelText(/Подтвердите пароль/), "secret123");
    await user.click(screen.getByRole("button", { name: "Зарегистрироваться" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("Пользователь с таким email уже зарегистрирован");
  });

  it("rejects wrong password and logs in with valid credentials", async () => {
    const user = userEvent.setup();
    const users = [{ id: 1, name: "Диас", email: "dias@example.com", password: "secret123" }];

    mockApi((url, init) => {
      if (url.pathname === "/api/users" && (!init?.method || init.method === "GET")) {
        const email = url.searchParams.get("email");
        return { body: users.filter((item) => item.email === email) };
      }
      return { body: [] };
    });

    renderApp(<App />, "/login");

    const submit = await screen.findByRole("button", { name: "Войти" });
    expect(submit).toBeDisabled();

    await user.type(screen.getByLabelText(/Email/), "dias@example.com");
    await user.type(screen.getByLabelText(/^Пароль/), "wrongpass");
    await user.click(submit);

    expect(await screen.findByRole("alert")).toHaveTextContent("Неверный email или пароль");

    const passwordInput = screen.getByLabelText(/^Пароль/);
    await user.clear(passwordInput);
    await user.type(passwordInput, "secret123");
    await user.click(submit);

    expect(await screen.findByText("С возвращением, Диас!")).toBeInTheDocument();
  });
});
