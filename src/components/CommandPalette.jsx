import React, {
  Fragment,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import PropTypes from "prop-types";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownTrayIcon,
  ArrowRightIcon,
  ClipboardDocumentIcon,
  EnvelopeIcon,
  LanguageIcon,
  MagnifyingGlassIcon,
  MoonIcon,
  SunIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { useLocale } from "../context/LocaleContext";
import { useTheme } from "../context/ThemeContext";
import { useFluidScroll } from "../context/FluidScrollContext";
import { useCvDownload } from "../hooks/useCvDownload";
import { useCopyEmail } from "../hooks/useCopyEmail";
import { EMAIL, SOCIALS } from "../data/profile";

const SECTIONS = [
  { id: "projects", labelKey: "nav.work", keywords: "work projects portfolio case" },
  { id: "services", labelKey: "nav.services", keywords: "services capabilities engineering" },
  { id: "experience", labelKey: "nav.experience", keywords: "experience career jobs history" },
  { id: "about", labelKey: "nav.about", keywords: "about faq bio questions" },
  { id: "contact", labelKey: "header.contact", keywords: "contact email hire" },
];

const EASE = [0.16, 1, 0.3, 1];

/**
 * Command palette (⌘K / Ctrl+K): jump to a section or run a hiring action
 * without hunting through the page. Mirrors the ForgeUI / shadcn command menu.
 */
const CommandPalette = ({ open, onOpenChange }) => {
  const { t, locale, setLocale } = useLocale();
  const { isDarkMode, toggleDarkMode } = useTheme();
  const { scrollTo, skipMotion } = useFluidScroll();
  const { download } = useCvDownload();
  const copyEmail = useCopyEmail();

  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const restoreRef = useRef(null);

  const close = useCallback(() => onOpenChange(false), [onOpenChange]);

  useEffect(() => {
    const onShortcut = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", onShortcut);
    return () => window.removeEventListener("keydown", onShortcut);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (!open) return undefined;

    restoreRef.current = document.activeElement;
    setQuery("");
    setActiveIndex(0);

    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 40);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      if (restoreRef.current instanceof HTMLElement) restoreRef.current.focus?.();
    };
  }, [open]);

  const commands = useMemo(() => {
    const sections = SECTIONS.map(({ id, labelKey, keywords }) => ({
      id: `section-${id}`,
      group: "sections",
      label: t(labelKey),
      keywords: `${keywords} ${t(labelKey)}`,
      Icon: ArrowRightIcon,
      run: () => scrollTo(id),
    }));

    const actions = [
      {
        id: "cv",
        label: t("cmd.downloadCv"),
        keywords: "cv resume download pdf",
        Icon: ArrowDownTrayIcon,
        run: download,
      },
      {
        id: "copy-email",
        label: t("cmd.copyEmail"),
        keywords: "copy email mail clipboard",
        Icon: ClipboardDocumentIcon,
        run: copyEmail,
      },
      {
        id: "email",
        label: t("cmd.emailMe"),
        keywords: "email mail write send",
        Icon: EnvelopeIcon,
        run: () => {
          window.location.href = `mailto:${EMAIL}`;
        },
      },
      {
        id: "theme",
        label: t("cmd.toggleTheme"),
        keywords: "theme dark light appearance mode",
        Icon: isDarkMode ? SunIcon : MoonIcon,
        run: toggleDarkMode,
      },
      {
        id: "locale",
        label: t("cmd.toggleLang"),
        keywords: "language arabic english locale",
        Icon: LanguageIcon,
        run: () => setLocale(locale === "ar" ? "en" : "ar"),
      },
      ...SOCIALS.map(({ label, href, Icon }) => ({
        id: `social-${label}`,
        label: t("hero.openProfile", { label }),
        keywords: `${label} social profile open`,
        Icon,
        run: () => window.open(href, "_blank", "noopener,noreferrer"),
      })),
    ].map((action) => ({ ...action, group: "actions" }));

    return [...sections, ...actions];
  }, [t, scrollTo, download, copyEmail, isDarkMode, toggleDarkMode, locale, setLocale]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return commands;
    return commands.filter((command) =>
      `${command.label} ${command.keywords}`.toLowerCase().includes(needle)
    );
  }, [commands, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const node = listRef.current?.querySelector('[data-active="true"]');
    node?.scrollIntoView?.({ block: "nearest" });
  }, [activeIndex, open, query]);

  const execute = useCallback(
    (command) => {
      close();
      command.run();
    },
    [close]
  );

  const onKeyDown = (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) =>
        filtered.length ? (index + 1) % filtered.length : 0
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) =>
        filtered.length ? (index - 1 + filtered.length) % filtered.length : 0
      );
    } else if (event.key === "Enter") {
      const command = filtered[activeIndex];
      if (command) {
        event.preventDefault();
        execute(command);
      }
    } else if (event.key === "Escape") {
      event.preventDefault();
      close();
    }
  };

  const duration = skipMotion ? 0 : 0.2;

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="command-palette"
          className="fixed inset-0 z-[95] flex items-start justify-center px-4 pt-[10vh] sm:pt-[14vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: skipMotion ? 0 : 0.16 }}
        >
          <div
            className="absolute inset-0 bg-surface-deep/70 backdrop-blur-sm"
            aria-hidden="true"
            onClick={close}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="command-palette-title"
            initial={skipMotion ? false : { opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={skipMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.99 }}
            transition={{ duration, ease: EASE }}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-ink/10 bg-surface shadow-glass-lg"
          >
            <h2 id="command-palette-title" className="sr-only">
              {t("cmd.title")}
            </h2>

            <div className="flex items-center gap-3 border-b border-ink/10 px-4 py-3">
              <MagnifyingGlassIcon
                className="h-4 w-4 shrink-0 text-ink-faint"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="text"
                role="combobox"
                aria-expanded="true"
                aria-controls="command-palette-list"
                aria-activedescendant={
                  filtered[activeIndex]
                    ? `command-${filtered[activeIndex].id}`
                    : undefined
                }
                aria-label={t("cmd.title")}
                autoComplete="off"
                spellCheck="false"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={onKeyDown}
                placeholder={t("cmd.placeholder")}
                className="w-full bg-transparent text-base text-ink placeholder:text-ink-faint focus:outline-none"
              />
              <button
                type="button"
                onClick={close}
                aria-label={t("cmd.close")}
                className="rounded-md p-1 text-ink-faint transition-colors hover:text-ink"
              >
                <XMarkIcon className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <ul
              ref={listRef}
              id="command-palette-list"
              role="listbox"
              aria-label={t("cmd.title")}
              className="max-h-[52vh] overflow-y-auto p-2"
            >
              {filtered.length === 0 ? (
                <li className="px-3 py-8 text-center text-sm text-ink-muted">
                  {t("cmd.empty", { query })}
                </li>
              ) : null}

              {filtered.map((command, index) => {
                const previous = filtered[index - 1];
                const startsGroup = !previous || previous.group !== command.group;
                const isActive = index === activeIndex;
                const Icon = command.Icon;

                return (
                  <Fragment key={command.id}>
                    {startsGroup ? (
                      <li
                        role="presentation"
                        className="label-mono px-3 pb-1 pt-3 text-ink-faint"
                      >
                        {t(`cmd.${command.group}`)}
                      </li>
                    ) : null}
                    <li
                      id={`command-${command.id}`}
                      role="option"
                      aria-selected={isActive}
                      data-active={isActive ? "true" : "false"}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => execute(command)}
                      className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                        isActive
                          ? "bg-accent/10 text-ink"
                          : "text-ink-muted hover:bg-ink/5"
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          isActive ? "text-accent" : "text-ink-faint"
                        }`}
                        aria-hidden="true"
                      />
                      <span className="truncate">{command.label}</span>
                      {isActive ? (
                        <span className="label-mono ms-auto text-ink-faint" aria-hidden="true">
                          ↵
                        </span>
                      ) : null}
                    </li>
                  </Fragment>
                );
              })}
            </ul>

            <div className="flex items-center gap-4 border-t border-ink/10 px-4 py-2.5 text-[11px] text-ink-faint">
              <span className="inline-flex items-center gap-1">
                <kbd className="kbd">↑</kbd>
                <kbd className="kbd">↓</kbd>
                <span className="ms-1">{t("cmd.navigate")}</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <kbd className="kbd">↵</kbd>
                <span className="ms-1">{t("cmd.select")}</span>
              </span>
              <span className="ms-auto inline-flex items-center gap-1">
                <kbd className="kbd">esc</kbd>
                <span className="ms-1">{t("cmd.dismiss")}</span>
              </span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};

CommandPalette.propTypes = {
  open: PropTypes.bool.isRequired,
  onOpenChange: PropTypes.func.isRequired,
};

export default CommandPalette;
