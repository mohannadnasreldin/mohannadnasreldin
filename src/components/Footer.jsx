import React from "react";
import PropTypes from "prop-types";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { useFluidScroll } from "../context/FluidScrollContext";
import { useLocale } from "../context/LocaleContext";

const socials = [
  { href: "https://github.com/mohannadnasreldin", label: "GitHub", Icon: FaGithub },
  {
    href: "https://www.linkedin.com/in/mohannad-nasreldin/",
    label: "LinkedIn",
    Icon: FaLinkedin,
  },
  { href: "https://wa.me/201287941698", label: "WhatsApp", Icon: FaWhatsapp },
];

const Footer = ({ year = new Date().getFullYear() }) => {
  const { scrollTo } = useFluidScroll();
  const { t } = useLocale();

  return (
    <footer className="section-band-b relative z-10 border-t border-ink/10 px-4 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <p className="text-sm text-ink-muted">
          &copy; {year} Mohannad Nasreldin · {t("footer.tag")}
        </p>
        <div className="flex items-center gap-4">
          {socials.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-ink-faint transition-colors hover:text-accent"
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </a>
          ))}
          <button
            type="button"
            className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted transition-colors hover:text-accent"
            onClick={() => scrollTo("contact")}
          >
            {t("footer.contact")}
          </button>
        </div>
      </div>
    </footer>
  );
};

Footer.propTypes = {
  year: PropTypes.number,
};

export default Footer;
