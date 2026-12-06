import React, { useEffect, useState } from "react";
import {
  ArrowDownTrayIcon,
  ClipboardDocumentIcon,
  EnvelopeIcon,
} from "@heroicons/react/24/outline";
import { EMAIL, SOCIALS } from "../data/profile";
import { useLocale } from "../context/LocaleContext";
import { useCvDownload } from "../hooks/useCvDownload";
import { useCopyEmail } from "../hooks/useCopyEmail";

const ICON_CLASS =
  "inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-accent/10 hover:text-accent sm:h-11 sm:w-11";

/**
 * Floating quick-action dock. Appears once the hero scrolls away, so it never
 * competes with the hero CTA but is always one click from any other section.
 */
const HireDock = () => {
  const { t } = useLocale();
  const { download, downloading } = useCvDownload();
  const copyEmail = useCopyEmail();
  const [visible, setVisible] = useState(false);
  const linkedin = SOCIALS.find((social) => social.label === "LinkedIn");
  const whatsapp = SOCIALS.find((social) => social.label === "WhatsApp");

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.55);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`pointer-events-none fixed inset-x-0 bottom-0 z-[70] flex justify-end px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-[opacity,transform] duration-300 ease-expo sm:px-6 sm:pb-5 ${
        visible
          ? "visible translate-y-0 opacity-100"
          : "invisible translate-y-3 opacity-0"
      }`}
    >
      <div
        role="group"
        aria-label={t("dock.aria")}
        className="pointer-events-auto flex items-center gap-0.5 rounded-full border border-ink/10 bg-[color-mix(in_srgb,var(--color-surface-raised)_88%,transparent)] p-1 shadow-glass backdrop-blur-md"
      >
        <a
          href={`mailto:${EMAIL}`}
          aria-label={t("dock.email")}
          title={t("dock.email")}
          className={ICON_CLASS}
        >
          <EnvelopeIcon className="h-5 w-5" aria-hidden="true" />
        </a>

        <button
          type="button"
          onClick={copyEmail}
          aria-label={t("contact.copy")}
          title={t("contact.copy")}
          className={ICON_CLASS}
        >
          <ClipboardDocumentIcon className="h-5 w-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={download}
          aria-label={t("hero.downloadCv")}
          title={t("hero.downloadCv")}
          aria-busy={downloading}
          className={ICON_CLASS}
        >
          <ArrowDownTrayIcon className="h-5 w-5" aria-hidden="true" />
        </button>

        {linkedin ? (
          <a
            href={linkedin.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("hero.openProfile", { label: linkedin.label })}
            title={linkedin.label}
            className={ICON_CLASS}
          >
            <linkedin.Icon className="h-5 w-5" aria-hidden="true" />
          </a>
        ) : null}

        {whatsapp ? (
          <a
            href={whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("hero.openProfile", { label: whatsapp.label })}
            title={whatsapp.label}
            className={ICON_CLASS}
          >
            <whatsapp.Icon className="h-5 w-5" aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </div>
  );
};

export default HireDock;
