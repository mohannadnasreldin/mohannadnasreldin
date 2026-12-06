import React, { useState } from "react";
import PropTypes from "prop-types";
import { PlusIcon } from "@heroicons/react/24/outline";
import EditorialReveal from "./EditorialReveal";
import { useLocale } from "../context/LocaleContext";

const itemKeys = [
  { q: "faq.q1", a: "faq.a1" },
  { q: "faq.q2", a: "faq.a2" },
  { q: "faq.q3", a: "faq.a3" },
  { q: "faq.q4", a: "faq.a4" },
];

const Faq = ({ id = "about" }) => {
  const [open, setOpen] = useState(0);
  const { t } = useLocale();

  return (
    <section
      id={id}
      className="section-band-b relative z-10 px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-6xl">
        <EditorialReveal>
          <p className="label-mono text-ink-faint">{t("faq.kicker")}</p>
          <h2
            id="faq-heading"
            className="mt-4 font-display text-3xl font-extrabold tracking-[-0.04em] text-ink sm:text-5xl"
          >
            {t("faq.title")}
          </h2>
        </EditorialReveal>

        <ul className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
          {itemKeys.map((item, index) => {
            const isOpen = open === index;
            return (
              <li key={item.q}>
                <button
                  type="button"
                  className="group flex w-full items-center justify-between gap-4 py-5 text-start"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : index)}
                >
                  <span className="text-base font-semibold text-ink transition-colors group-hover:text-accent sm:text-lg">
                    {t(item.q)}
                  </span>
                  <span
                    className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ease-expo ${
                      isOpen
                        ? "border-accent/50 bg-accent/10 text-accent"
                        : "border-ink/20 text-ink-faint group-hover:border-accent/40 group-hover:text-accent"
                    }`}
                    aria-hidden="true"
                  >
                    <PlusIcon
                      className={`h-3.5 w-3.5 transition-transform duration-300 ease-expo ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                  </span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-expo ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 text-sm leading-relaxed text-ink-muted sm:text-base">
                      {t(item.a)}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

Faq.propTypes = {
  id: PropTypes.string,
};

export default Faq;
