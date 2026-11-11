import React from "react";
import PropTypes from "prop-types";
import EditorialReveal from "./EditorialReveal";
import { useLocale } from "../context/LocaleContext";

const services = [
  { titleKey: "services.product.title", descKey: "services.product.desc" },
  { titleKey: "services.apis.title", descKey: "services.apis.desc" },
  { titleKey: "services.prod.title", descKey: "services.prod.desc" },
  { titleKey: "services.ml.title", descKey: "services.ml.desc" },
];

const Services = ({ id = "services" }) => {
  const { t } = useLocale();

  return (
    <section
      id={id}
      className="section-band-b relative z-10 px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-6xl">
        <EditorialReveal>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-faint">
            {t("services.kicker")}
          </p>
          <h2
            id="services-heading"
            className="mt-4 font-display text-3xl font-extrabold tracking-[-0.04em] text-ink sm:text-5xl"
          >
            {t("services.title")}
          </h2>
        </EditorialReveal>

        <ul className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
          {services.map((service, index) => (
            <li key={service.titleKey}>
              <EditorialReveal delay={index * 70}>
                <article className="grid gap-3 py-8 md:grid-cols-[4rem_1fr] md:gap-8">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-faint">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">
                      {t(service.titleKey)}
                    </h3>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
                      {t(service.descKey)}
                    </p>
                  </div>
                </article>
              </EditorialReveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

Services.propTypes = {
  id: PropTypes.string,
};

export default Services;
