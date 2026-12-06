import React from "react";
import PropTypes from "prop-types";
import {
  ClipboardDocumentIcon,
  ClockIcon,
  EnvelopeIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";
import EditorialReveal from "./EditorialReveal";
import SpotlightCard from "./ui/SpotlightCard";
import StatusBadge from "./ui/StatusBadge";
import { EMAIL, SOCIALS } from "../data/profile";
import { useLocale } from "../context/LocaleContext";
import { useCopyEmail } from "../hooks/useCopyEmail";

const Contact = ({ id = "contact" }) => {
  const { t } = useLocale();
  const copyEmail = useCopyEmail();

  return (
    <section
      id={id}
      className="section-band-a relative z-10 px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-6xl">
        <EditorialReveal>
          <SpotlightCard className="glass-panel-strong relative overflow-hidden rounded-[2rem] p-6 sm:p-10 lg:p-14">
            <div
              className="pointer-events-none absolute -end-24 -top-24 h-64 w-64 rounded-full bg-accent/20 blur-3xl"
              aria-hidden="true"
            />

            <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
              <div>
                <p className="label-mono text-ink-faint">{t("contact.kicker")}</p>
                <h2
                  id="contact-heading"
                  className="mt-4 font-display text-3xl font-extrabold tracking-[-0.04em] text-ink sm:text-5xl"
                >
                  {t("contact.title")}
                </h2>
                <p className="mt-4 max-w-xl text-base text-ink-muted sm:text-lg">
                  {t("contact.lead")}
                </p>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-ink-muted">
                  {t("contact.body")}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a href={`mailto:${EMAIL}`} className="glass-btn-primary">
                    <EnvelopeIcon className="h-5 w-5" aria-hidden="true" />
                    {EMAIL}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="glass-btn-ghost"
                    aria-label={t("contact.copy")}
                  >
                    <ClipboardDocumentIcon className="h-5 w-5" aria-hidden="true" />
                    {t("contact.copy")}
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-6 border-t border-ink/10 pt-8 lg:border-s lg:border-t-0 lg:pb-0 lg:ps-10 lg:pt-0">
                <div>
                  <StatusBadge label={t("contact.roles")} />
                  <dl className="mt-5 space-y-3 text-sm">
                    <div className="flex items-start gap-2.5">
                      <MapPinIcon
                        className="mt-0.5 h-4 w-4 shrink-0 text-ink-faint"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="sr-only">{t("contact.locationLabel")}</dt>
                        <dd className="text-ink-muted">{t("contact.location")}</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <ClockIcon
                        className="mt-0.5 h-4 w-4 shrink-0 text-ink-faint"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="sr-only">{t("contact.replyLabel")}</dt>
                        <dd className="text-ink-muted">{t("contact.reply")}</dd>
                      </div>
                    </div>
                  </dl>
                </div>

                <ul className="flex flex-wrap items-center gap-3" aria-label={t("contact.channels")}>
                  {SOCIALS.map(({ href, label, Icon }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={t("contact.open", { label })}
                        title={label}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-glass-border bg-glass-bg text-ink-muted transition-colors hover:border-accent/50 hover:text-accent hover:shadow-glow"
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </SpotlightCard>
        </EditorialReveal>
      </div>
    </section>
  );
};

Contact.propTypes = {
  id: PropTypes.string,
};

export default Contact;
