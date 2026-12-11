import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { closedStartup, coffeeShop, renderApp } from "../test/helpers";
import { Field } from "./Field";
import { ListingCard } from "./ListingCard";
import { ErrorState } from "./StatusMessage";
import { Tabs } from "./Tabs";

describe("ListingCard", () => {
  it("shows the price and payback and links to the listing", () => {
    renderApp(<ListingCard listing={coffeeShop} isFavorite={false} onToggleFavorite={() => {}} />);
    expect(screen.getByText(/12\s000\s000\s₸/)).toBeInTheDocument();
    expect(screen.getByText(/12 мес/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: coffeeShop.title })).toHaveAttribute("href", "/listings/1");
  });

  it("hides payback when there is no profit", () => {
    renderApp(<ListingCard listing={closedStartup} isFavorite={false} onToggleFavorite={() => {}} />);
    expect(screen.queryByText(/Окупаемость/)).not.toBeInTheDocument();
  });
});

describe("ErrorState", () => {
  it("announces the error and offers a retry", async () => {
    const onRetry = vi.fn();
    renderApp(<ErrorState onRetry={onRetry} />);
    expect(screen.getByRole("alert")).toHaveTextContent("Не удалось загрузить данные");
    await userEvent.click(screen.getByRole("button", { name: "Повторить" }));
    expect(onRetry).toHaveBeenCalledOnce();
  });
});

describe("Field", () => {
  it("connects the label and the error with the input", () => {
    renderApp(<Field label="Email" name="email" value="" error="errorEmail" onChange={() => {}} />);
    const input = screen.getByRole("textbox", { name: "Email" });
    expect(input).toBeInvalid();
    expect(input).toHaveAccessibleDescription(/name@example.com/);
  });
});

describe("Tabs", () => {
  it("switches panels with the arrow keys and wraps around", async () => {
    const user = userEvent.setup();
    renderApp(
      <Tabs defaultValue="one">
        <Tabs.List label="Вкладки">
          <Tabs.Tab value="one">Первая</Tabs.Tab>
          <Tabs.Tab value="two">Вторая</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="one">Текст один</Tabs.Panel>
        <Tabs.Panel value="two">Текст два</Tabs.Panel>
      </Tabs>,
    );
    await user.tab();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("tabpanel", { name: "Вторая" })).toHaveTextContent("Текст два");
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Первая" })).toHaveFocus();
  });
});
