import React, { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { AnimatePresence, motion } from "framer-motion";
import { Bars3Icon, MoonIcon, SunIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { useTheme } from "../context/ThemeContext";
import { useLocale } from "../context/LocaleContext";
import { useFluidScroll } from "../context/FluidScrollContext";
import logo from "../assets/LetterM.webp";

const NAV = [
  { id: "projects", key: "nav.work" },
  { id: "services", key: "nav.services" },
  { id: "experience", key: "nav.experience" },
  { id: "about", key: "nav.about" },
];

const Header = ({ onNavigate }) => {
  const [open, setOpen] = useState(false);
  const { isDarkMode, toggleDarkMode } = useTheme();
  const { locale, setLocale, t } = useLocale();
  const { scrollTo } = useFluidScroll();
  const navRef = useRef(null);

  const go = (event, sectionId) => {
    event.preventDefault();
    setOpen(false);
    if (onNavigate) onNavigate(sectionId);
    else scrollTo(sectionId);
  };

  useEffect(() => {
    if (!open) return undefined;
    const onOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    document.body.classList.add("overflow-hidden");
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.body.classList.remove("overflow-hidden");
    };
  }, [open]);

  const linkClass =
    "rounded-sm px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted transition-colors hover:text-accent";

  const toggleLocale = () => setLocale(locale === "ar" ? "en" : "ar");

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/8 bg-[color-mix(in_srgb,var(--color-band-a)_78%,transparent)] shadow-[0_1px_0_color-mix(in_srgb,var(--color-ink)_4%,transparent)] backdrop-blur-md supports-[backdrop-filter]:bg-[color-mix(in_srgb,var(--color-band-a)_62%,transparent)]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={(e) => go(e, "home")}
          className="flex items-center gap-2.5 text-start text-[11px] font-semibold uppercase tracking-[0.16em] text-ink"
          aria-label={t("header.home")}
        >
          <img
            src={logo}
            alt=""
            className={`h-7 w-auto shrink-0 ${isDarkMode ? "invert" : ""}`}
            width={28}
            height={28}
            decoding="async"
          />
          <span className="hidden sm:inline">{t("header.brand")}</span>
        </button>

        <nav className="hidden items-center gap-5 md:flex" aria-label={t("nav.main")}>
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => go(e, item.id)}
              className={linkClass}
            >
              {t(item.key)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleLocale}
            className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted transition-colors hover:text-accent"
            aria-label={t("header.langSwitch")}
          >
            {locale === "ar" ? t("header.langEn") : t("header.langAr")}
          </button>

          <button
            type="button"
            onClick={toggleDarkMode}
            className="inline-flex h-9 w-9 items-center justify-center text-ink transition-colors hover:text-accent"
            aria-label={isDarkMode ? t("header.light") : t("header.dark")}
          >
            {isDarkMode ? (
              <SunIcon className="h-5 w-5" aria-hidden="true" />
            ) : (
              <MoonIcon className="h-5 w-5" aria-hidden="true" />
            )}
          </button>

          <a
            href="#contact"
            onClick={(e) => go(e, "contact")}
            className="hidden text-[11px] font-semibold uppercase tracking-[0.18em] text-accent md:inline"
          >
            {t("header.contact")}
          </a>

          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center text-ink md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t("header.closeMenu") : t("header.openMenu")}
            aria-expanded={open}
          >
            {open ? (
              <XMarkIcon className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Bars3Icon className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            ref={navRef}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="border-t border-ink/10 bg-surface px-4 py-4 md:hidden"
            aria-label={t("nav.mobile")}
          >
            {NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => go(e, item.id)}
                className="block py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink"
              >
                {t(item.key)}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => go(e, "contact")}
              className="mt-2 block py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent"
            >
              {t("header.contact")}
            </a>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
};

Header.propTypes = {
  onNavigate: PropTypes.func,
};

export default Header;
