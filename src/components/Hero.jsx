import React, { useState } from "react";
import PropTypes from "prop-types";
import { ArrowDownTrayIcon } from "@heroicons/react/24/outline";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { useFluidScroll } from "../context/FluidScrollContext";
import { useLocale } from "../context/LocaleContext";
import EditorialReveal from "./EditorialReveal";
import profilePic from "../assets/profilepic.png";
import cv from "../assets/CV.pdf";

export const socials = [
  { href: "https://github.com/mohannadnasreldin", label: "GitHub", Icon: FaGithub },
  { href: "https://www.linkedin.com/in/mohannad-nasreldin/", label: "LinkedIn", Icon: FaLinkedin },
  { href: "https://wa.me/201287941698", label: "WhatsApp", Icon: FaWhatsapp },
];

export const PROOF = ["EGYPTAIR", "IFIN Services", "Aydn Labs", "Flextock"];

const Hero = ({ id = "home" }) => {
  const [downloading, setDownloading] = useState(false);
  const { scrollTo } = useFluidScroll();
  const { t } = useLocale();

  const downloadCv = () => {
    setDownloading(true);
    const link = document.createElement("a");
    link.href = cv;
    link.setAttribute("download", "Mohannad_Nasreldin_CV.pdf");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setDownloading(false);
  };

  return (
    <section
      id={id}
      aria-labelledby="hero-heading"
      className="section-band-a relative z-10 px-4 pb-20 pt-28 sm:px-6 sm:pb-28 sm:pt-32 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <EditorialReveal>
          <div className="relative mt-2 min-h-[18rem] sm:min-h-[22rem] lg:min-h-[26rem]">
            <div className="pointer-events-none absolute end-0 top-0 z-20 h-48 w-48 overflow-hidden rounded-3xl border-2 border-accent sm:h-64 sm:w-64 lg:h-[22rem] lg:w-[22rem]">
              <img
                src={profilePic}
                alt={t("hero.alt")}
                className="h-full w-full object-cover object-[center_0%]"
                width={352}
                height={352}
                decoding="async"
              />
            </div>

            <div className="relative z-10 max-w-3xl pe-16 sm:pe-24">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-muted">
                {t("hero.eyebrow")}
              </p>
              <h1
                id="hero-heading"
                className="mt-8 font-display font-extrabold tracking-[-0.08em] text-ink"
                style={{
                  fontSize: "clamp(3.25rem, 8vw, 6rem)",
                  lineHeight: 0.95,
                  fontWeight: 800,
                }}
              >
                {t("hero.first")}
                <br />
                <span className="text-gradient">{t("hero.last")}</span>
              </h1>
              <p className="mt-5 max-w-md text-xl font-medium text-ink-muted sm:text-2xl">
                {t("hero.role")}
              </p>
              <p className="mt-5 max-w-md text-base leading-relaxed text-ink-muted sm:text-lg">
                {t("hero.body")}
              </p>
            </div>
          </div>

          <ul className="mt-10 space-y-3" aria-label={t("hero.primaryLinks")}>
            <li>
              <button
                type="button"
                className="text-start text-sm font-semibold tracking-wide text-ink transition-colors hover:text-accent"
                onClick={() => scrollTo("projects")}
              >
                {t("hero.linkWork")}
              </button>
            </li>
            <li>
              <button
                type="button"
                className="text-start text-sm font-semibold tracking-wide text-ink transition-colors hover:text-accent"
                onClick={() => scrollTo("contact")}
              >
                {t("hero.linkContact")}
              </button>
            </li>
          </ul>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("hero.openProfile", { label })}
                className="inline-flex h-10 w-10 items-center justify-center text-ink-muted transition-colors hover:text-accent"
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </a>
            ))}
            <button
              type="button"
              className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted transition-colors hover:text-accent disabled:opacity-60"
              onClick={downloadCv}
              disabled={downloading}
              aria-label={t("hero.downloadCv")}
            >
              <ArrowDownTrayIcon className="h-4 w-4" aria-hidden="true" />
              {downloading ? t("hero.downloading") : t("hero.cv")}
            </button>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
};

Hero.propTypes = {
  id: PropTypes.string,
};

export default Hero;
