import React from "react";
import { vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { ThemeProvider } from "../context/ThemeContext";
import { LocaleProvider } from "../context/LocaleContext";
import { ToastProvider } from "../context/ToastContext";
import { FluidScrollProvider } from "../context/FluidScrollContext";
import CommandPalette from "../components/CommandPalette";
import { EMAIL } from "../data/profile";

const wrap = (ui) =>
  render(
    <ThemeProvider>
      <LocaleProvider>
        <ToastProvider>
          <FluidScrollProvider>{ui}</FluidScrollProvider>
        </ToastProvider>
      </LocaleProvider>
    </ThemeProvider>
  );

test("lists quick actions and filters them by query", () => {
  wrap(<CommandPalette open onOpenChange={() => {}} />);

  expect(screen.getByRole("dialog")).toBeInTheDocument();
  expect(screen.getByText("Download CV")).toBeInTheDocument();

  fireEvent.change(screen.getByRole("combobox"), {
    target: { value: "linkedin" },
  });

  expect(screen.queryByText("Download CV")).not.toBeInTheDocument();
  expect(screen.getByText(/LinkedIn profile/i)).toBeInTheDocument();
});

test("escape closes the palette", () => {
  const onOpenChange = vi.fn();
  wrap(<CommandPalette open onOpenChange={onOpenChange} />);

  fireEvent.keyDown(screen.getByRole("combobox"), { key: "Escape" });

  expect(onOpenChange).toHaveBeenCalledWith(false);
});

test("copy email action writes the address to the clipboard", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined);
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText },
    configurable: true,
  });

  wrap(<CommandPalette open onOpenChange={() => {}} />);
  fireEvent.click(screen.getByText("Copy email address"));

  await waitFor(() => expect(writeText).toHaveBeenCalledWith(EMAIL));
});
