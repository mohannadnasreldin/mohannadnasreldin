import { useCallback } from "react";
import { EMAIL } from "../data/profile";
import { useToast } from "../context/ToastContext";
import { useLocale } from "../context/LocaleContext";

const copyText = async (text) => {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return true;
  }

  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.top = "-1000px";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  const copied = document.execCommand ? document.execCommand("copy") : false;
  document.body.removeChild(area);
  return copied;
};

/**
 * Copies the contact address and confirms it with a toast.
 * Falls back to a mailto hand-off when the clipboard is unavailable.
 */
export const useCopyEmail = () => {
  const { show } = useToast();
  const { t } = useLocale();

  return useCallback(async () => {
    try {
      const copied = await copyText(EMAIL);
      if (!copied) throw new Error("copy-failed");
      show(t("toast.copied"));
      return true;
    } catch {
      show(t("toast.copyFailed"));
      window.location.href = `mailto:${EMAIL}`;
      return false;
    }
  }, [show, t]);
};
