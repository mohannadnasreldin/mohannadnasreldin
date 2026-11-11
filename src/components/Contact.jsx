import React from "react";
import PropTypes from "prop-types";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import EditorialReveal from "./EditorialReveal";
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

const Contact = ({ id = "contact" }) => {
  const { t } = useLocale();

  return (
    <section
      id={id}
      className="section-band-a relative z-10 px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-6xl">
        <EditorialReveal>
          <h2
            id="contact-heading"
            className="font-display text-3xl font-extrabold tracking-[-0.04em] text-ink sm:text-5xl"
          >
            {t("contact.title")}
          </h2>
          <p className="mt-4 max-w-xl text-base text-ink-muted sm:text-lg">
            {t("contact.lead")}
          </p>
          <p className="mt-4 max-w-xl text-base text-ink-muted sm:text-lg">
            {t("contact.body")}
          </p>
          <a
            href="mailto:mohannadnasr.20@gmail.com"
            className="mt-4 inline-block text-sm font-medium text-accent hover:underline"
          >
            mohannadnasr.20@gmail.com
          </a>

          <div className="mt-8 flex flex-wrap gap-4">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("contact.open", { label })}
                className="inline-flex h-11 w-11 items-center justify-center text-ink-muted transition-colors hover:text-accent"
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </a>
            ))}
          </div>

          <a
            href="mailto:mohannadnasr.20@gmail.com"
            className="mt-10 inline-flex text-[11px] font-semibold uppercase tracking-[0.18em] text-accent"
          >
            {t("contact.emailMe")}
          </a>
        </EditorialReveal>
      </div>
    </section>
  );
};

Contact.propTypes = {
  id: PropTypes.string,
};

export default Contact;
