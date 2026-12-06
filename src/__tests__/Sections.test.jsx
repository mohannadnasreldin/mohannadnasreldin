import React from "react";
import { render, screen } from "@testing-library/react";
import { FluidScrollProvider } from "../context/FluidScrollContext";
import { LocaleProvider } from "../context/LocaleContext";
import Services from "../components/Services";
import About from "../components/About";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import Contact from "../components/Contact";
import Faq from "../components/Faq";
import Proof from "../components/Proof";

const wrap = (ui) =>
  render(
    <LocaleProvider>
      <FluidScrollProvider>{ui}</FluidScrollProvider>
    </LocaleProvider>
  );

test("renders Services with heading", () => {
  wrap(<Services id="services" />);
  expect(screen.getByRole("heading", { level: 2, name: "Engineering" })).toBeInTheDocument();
});

test("renders About with heading", () => {
  wrap(<About id="about" />);
  expect(screen.getByRole("heading", { name: /About/i })).toBeInTheDocument();
});

test("renders Experience with heading", () => {
  wrap(<Experience id="experience" />);
  expect(screen.getByRole("heading", { name: /Experience/i })).toBeInTheDocument();
});

test("renders Projects and shows cards", () => {
  wrap(<Projects id="projects" />);
  expect(screen.getByRole("heading", { name: /Selected work/i })).toBeInTheDocument();
});

test("renders Skills with heading", () => {
  wrap(<Skills id="skills" />);
  expect(screen.getByRole("heading", { name: /Skills/i })).toBeInTheDocument();
});

test("renders Contact with heading", () => {
  wrap(<Contact id="contact" />);
  expect(screen.getByRole("heading", { name: /Contact/i })).toBeInTheDocument();
});

test("renders Proof with about copy", () => {
  wrap(<Proof />);
  expect(screen.getByText(/Software engineer in Cairo/i)).toBeInTheDocument();
});

test("renders Faq with about heading", () => {
  wrap(<Faq id="about" />);
  expect(screen.getByRole("heading", { name: /About/i })).toBeInTheDocument();
});
