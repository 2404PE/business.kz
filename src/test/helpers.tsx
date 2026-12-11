import { render } from "@testing-library/react";
import type { ReactNode } from "react";
import { MemoryRouter } from "react-router";
import { vi } from "vitest";
import { FavoritesProvider } from "../context/FavoritesContext";
import { SettingsProvider } from "../context/SettingsContext";
import type { Listing } from "../types";

export const coffeeShop: Listing = {
  id: 1,
  type: "business",
  category: "food",
  city: "almaty",
  title: "Кофейня у метро",
  summary: "Кофейня с гостями",
  description: "Подробное описание кофейни",
  price: 12000000,
  monthlyProfit: 1000000,
  foundedYear: 2020,
  assets: ["Оборудование"],
  createdAt: "2026-12-01",
};

export const closedStartup: Listing = {
  ...coffeeShop,
  id: 2,
  type: "startup",
  category: "it",
  title: "Сервис аренды",
  monthlyProfit: 0,
};

export function renderApp(ui: ReactNode, path = "/") {
  return render(
    <SettingsProvider>
      <FavoritesProvider>
        <MemoryRouter initialEntries={[path]}>{ui}</MemoryRouter>
      </FavoritesProvider>
    </SettingsProvider>,
  );
}

type Handler = (url: URL, init?: RequestInit) => { status?: number; body: unknown };

/** Replaces the network. The handler sees the same address the mock API would. */
export function mockApi(handler: Handler) {
  const fetchMock = vi.fn(async (input: string, init?: RequestInit) => {
    const { status = 200, body } = handler(new URL(input, "http://localhost"), init);
    return new Response(JSON.stringify(body), { status });
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}
