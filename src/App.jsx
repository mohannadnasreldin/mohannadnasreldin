import React, { useState } from "react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Analytics } from "@vercel/analytics/react";
import { ThemeProvider } from "./context/ThemeContext";
import { LocaleProvider } from "./context/LocaleContext";
import { ToastProvider } from "./context/ToastContext";
import { FluidScrollProvider } from "./context/FluidScrollContext";
import Intro from "./components/Intro";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Proof from "./components/Proof";
import Projects from "./components/Projects";
import Services from "./components/Services";
import Experience from "./components/Experience";
import Faq from "./components/Faq";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import HireDock from "./components/HireDock";
import CommandPalette from "./components/CommandPalette";
import SkipLink from "./components/ui/SkipLink";

function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);

  return (
    <ThemeProvider>
      <LocaleProvider>
        <ToastProvider>
          <FluidScrollProvider>
            <div className="section-band-a relative flex min-h-screen flex-col text-ink">
              <SpeedInsights />
              <Analytics />
              <ScrollProgress />
              <SkipLink />
              <Intro />
              <Header onOpenCommand={() => setPaletteOpen(true)} />
              <main id="main" className="relative z-10 flex-grow">
                <Hero id="home" />
                <Proof />
                <Projects id="projects" />
                <Services id="services" />
                <Experience id="experience" />
                <Faq id="about" />
                <Contact id="contact" />
              </main>
              <Footer />
              <HireDock />
              <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
            </div>
          </FluidScrollProvider>
        </ToastProvider>
      </LocaleProvider>
    </ThemeProvider>
  );
}

export default App;
