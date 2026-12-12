import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { App } from "./App";
import { closedStartup, coffeeShop, mockApi, renderApp } from "./test/helpers";

const all = [coffeeShop, closedStartup];

function mockListings() {
  return mockApi((url) => {
    const type = url.searchParams.get("type");
    const q = url.searchParams.get("q")?.toLowerCase();
    return {
      body: all.filter(
        (listing) => (!type || listing.type === type) && (!q || listing.title.toLowerCase().includes(q)),
      ),
    };
  });
}

describe("catalogue", () => {
  it("filters by type and shows everything again after reset", async () => {
    const user = userEvent.setup();
    mockListings();
    renderApp(<App />, "/listings");
    expect(await screen.findByText(coffeeShop.title)).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText("Тип"), "startup");
    expect(await screen.findByText("Найдено объявлений: 1")).toBeInTheDocument();
    expect(screen.queryByText(coffeeShop.title)).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Сбросить фильтры" }));
    expect(await screen.findByText(coffeeShop.title)).toBeInTheDocument();
  });

  it("searches once typing stops and shows the empty state", async () => {
    const user = userEvent.setup();
    const fetchMock = mockListings();
    renderApp(<App />, "/listings");
    await screen.findByText(coffeeShop.title);

    await user.type(screen.getByLabelText("Поиск"), "самолёт");
    expect(await screen.findByText("Ничего не найдено")).toBeInTheDocument();
    const searches = fetchMock.mock.calls.filter(([url]) => url.includes("q="));
    expect(searches.length).toBeLessThan("самолёт".length);
  });

  it("applies filters from the address", async () => {
    mockListings();
    renderApp(<App />, "/listings?type=startup");
    expect(await screen.findByText(closedStartup.title)).toBeInTheDocument();
    expect(screen.getByLabelText("Тип")).toHaveValue("startup");
  });
});

describe("favourites", () => {
  it("keeps a listing added in the catalogue and removes it on the second click", async () => {
    const user = userEvent.setup();
    mockListings();
    renderApp(<App />, "/listings");
    await user.click(await screen.findByRole("button", { name: `Добавить в избранное: ${coffeeShop.title}` }));
    await user.click(screen.getByRole("link", { name: /Избранное/ }));
    // The catalogue stays on screen while the lazy page loads, so wait for the page itself.
    await screen.findByRole("heading", { level: 1, name: "Избранное" });

    await user.click(await screen.findByRole("button", { name: `Убрать из избранного: ${coffeeShop.title}` }));
    expect(await screen.findByText("В избранном пока пусто")).toBeInTheDocument();
  });
});

describe("inquiry form", () => {
  it("stays disabled while invalid, then sends and confirms", async () => {
    const user = userEvent.setup();
    const fetchMock = mockApi((_url, init) => ({ body: init?.method === "POST" ? {} : coffeeShop }));
    renderApp(<App />, "/listings/1");
    await user.click(await screen.findByRole("button", { name: "Написать продавцу" }));
    const dialog = within(screen.getByRole("dialog"));
    const send = dialog.getByRole("button", { name: "Отправить" });
    expect(send).toBeDisabled();

    await user.type(dialog.getByLabelText(/Ваше имя/), "Алия");
    await user.type(dialog.getByLabelText(/Email/), "wrong");
    await user.tab();
    expect(dialog.getByText(/Введите email/)).toBeInTheDocument();

    await user.clear(dialog.getByLabelText(/Email/));
    await user.type(dialog.getByLabelText(/Email/), "aliya@example.com");
    await user.type(dialog.getByLabelText(/Сообщение/), "Хочу узнать подробности");
    expect(dialog.queryByText(/Введите email/)).not.toBeInTheDocument();
    await user.click(send);

    expect(await dialog.findByText("Сообщение отправлено")).toBeInTheDocument();
    const [, init] = fetchMock.mock.calls.at(-1)!;
    expect(JSON.parse(String(init?.body))).toMatchObject({ listingId: 1, email: "aliya@example.com" });
  });
});

describe("settings and routes", () => {
  it("switches the theme and the language of the whole page", async () => {
    const user = userEvent.setup();
    mockListings();
    renderApp(<App />, "/about");
    await user.click(screen.getByRole("button", { name: "Включить тёмную тему" }));
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    await user.selectOptions(screen.getByLabelText("Язык"), "kk");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Сервис туралы");
  });

  it("shows the 404 page for an unknown address", () => {
    renderApp(<App />, "/nothing-here");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("404");
  });

  it("explains that a listing does not exist", async () => {
    mockApi(() => ({ status: 404, body: {} }));
    renderApp(<App />, "/listings/999");
    await waitFor(() => expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Объявление не найдено"));
  });
});
