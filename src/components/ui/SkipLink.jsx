import React from "react";
import { useLocale } from "../../context/LocaleContext";

/**
 * Keyboard-only escape hatch past the fixed navigation.
 * Hidden until it receives focus.
 */
const SkipLink = () => {
  const { t } = useLocale();

  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[120] focus:inline-flex focus:rounded-full focus:border focus:border-accent/40 focus:bg-surface-raised focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink focus:shadow-glass"
    >
      {t("a11y.skip")}
    </a>
  );
};

export default SkipLink;
