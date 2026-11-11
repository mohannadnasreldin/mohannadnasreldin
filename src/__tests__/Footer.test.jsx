import React from "react";
import { render, screen } from "@testing-library/react";
import { FluidScrollProvider } from "../context/FluidScrollContext";
import { LocaleProvider } from "../context/LocaleContext";
import Footer from "../components/Footer";

test("renders Footer with year", () => {
  render(
    <LocaleProvider>
      <FluidScrollProvider>
        <Footer year={2025} />
      </FluidScrollProvider>
    </LocaleProvider>
  );
  expect(screen.getByText(/2025/i)).toBeInTheDocument();
});
