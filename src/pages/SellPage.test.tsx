import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { mockApi, renderApp } from "../test/helpers";
import SellPage from "./SellPage";

async function fillForm(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText(/Название/), "Пекарня в центре");
  await user.selectOptions(screen.getByLabelText(/Тип/), "business");
  await user.selectOptions(screen.getByLabelText(/Категория/), "food");
  await user.selectOptions(screen.getByLabelText(/Город/), "astana");
  await user.type(screen.getByLabelText(/Цена/), "5000000");
  await user.type(screen.getByLabelText(/Год/), "2020");
  await user.type(screen.getByLabelText(/Описание/), "Пекарня с оборудованием и постоянными покупателями");
}

it("publishes a valid listing and links to it", async () => {
  const user = userEvent.setup();
  const fetchMock = mockApi(() => ({ status: 201, body: { id: 25 } }));
  renderApp(<SellPage />);
  expect(screen.getByRole("button", { name: "Опубликовать" })).toBeDisabled();
  await fillForm(user);
  await user.click(screen.getByRole("button", { name: "Опубликовать" }));

  expect(await screen.findByRole("link", { name: "Открыть объявление" })).toHaveAttribute("href", "/listings/25");
  const [, init] = fetchMock.mock.calls[0];
  expect(JSON.parse(String(init?.body))).toMatchObject({ price: 5000000, monthlyProfit: 0, city: "astana" });
});

it("keeps the entered text when sending fails", async () => {
  const user = userEvent.setup();
  mockApi(() => ({ status: 500, body: {} }));
  renderApp(<SellPage />);
  await fillForm(user);
  await user.click(screen.getByRole("button", { name: "Опубликовать" }));

  expect(await screen.findByRole("alert")).toHaveTextContent("Не удалось отправить");
  expect(screen.getByLabelText(/Название/)).toHaveValue("Пекарня в центре");
});
