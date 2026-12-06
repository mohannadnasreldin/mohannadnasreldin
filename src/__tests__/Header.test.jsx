import React from "react";
import { vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ThemeProvider } from "../context/ThemeContext";
import { LocaleProvider } from "../context/LocaleContext";
import { FluidScrollProvider } from "../context/FluidScrollContext";
import Header from "../components/Header";

vi.mock("@heroicons/react/24/outline", () => ({
  Bars3Icon: () => <span>Menu</span>,
  XMarkIcon: () => <span>X</span>,
  SunIcon: () => <span>Sun</span>,
  MoonIcon: () => <span>Moon</span>,
  MagnifyingGlassIcon: () => <span>Search</span>,
}));

const wrap = (ui) =>
  render(
    <ThemeProvider>
      <LocaleProvider>
        <FluidScrollProvider>{ui}</FluidScrollProvider>
      </LocaleProvider>
    </ThemeProvider>
  );

test("renders Header and toggles theme", () => {
  localStorage.setItem("theme", "light");
  wrap(<Header />);
  expect(document.documentElement.classList.contains("light")).toBe(true);
  const toggle = screen.getAllByRole("button", { name: /mode/i })[0];
  fireEvent.click(toggle);
  expect(document.documentElement.classList.contains("light")).toBe(false);
});

test("navigates to sections via onNavigate", () => {
  const handler = vi.fn();
  wrap(<Header onNavigate={handler} />);
  const link = screen.getByRole("link", { name: /^Work$/i });
  fireEvent.click(link);
  expect(handler).toHaveBeenCalledWith("projects");
});

test("switches locale to Arabic", () => {
  localStorage.setItem("locale", "en");
  wrap(<Header />);
  const lang = screen.getByRole("button", { name: /switch language/i });
  fireEvent.click(lang);
  expect(document.documentElement.lang).toBe("ar");
  expect(document.documentElement.dir).toBe("rtl");
});
