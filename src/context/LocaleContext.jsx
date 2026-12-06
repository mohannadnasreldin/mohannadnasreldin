import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import PropTypes from "prop-types";
import en from "../i18n/en";
import ar from "../i18n/ar";

const messages = { en, ar };

const LocaleContext = createContext({
  locale: "en",
  setLocale: () => {},
  t: (key) => key,
  isRtl: false,
});

export const useLocale = () => useContext(LocaleContext);

const readStored = () => {
  if (typeof window === "undefined") return "en";
  const param = new URLSearchParams(window.location.search).get("lang");
  if (param === "ar" || param === "en") return param;
  const saved = localStorage.getItem("locale");
  return saved === "ar" || saved === "en" ? saved : "en";
};

export const LocaleProvider = ({ children }) => {
  const [locale, setLocaleState] = useState(readStored);

  const setLocale = useCallback((next) => {
    if (next !== "en" && next !== "ar") return;
    setLocaleState(next);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = locale === "ar" ? "rtl" : "ltr";
    localStorage.setItem("locale", locale);
  }, [locale]);

  const t = useCallback(
    (key, vars) => {
      let value = messages[locale]?.[key] ?? messages.en[key] ?? key;
      if (vars) {
        Object.entries(vars).forEach(([name, raw]) => {
          value = value.replaceAll(`{${name}}`, String(raw));
        });
      }
      return value;
    },
    [locale]
  );

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      t,
      isRtl: locale === "ar",
    }),
    [locale, setLocale, t]
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
};

LocaleProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
