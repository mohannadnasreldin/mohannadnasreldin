import { useCallback, useEffect, useRef, useState } from "react";
import cv from "../assets/CV.pdf";

const FILE_NAME = "Mohannad_Nasreldin_CV.pdf";

/**
 * Triggers the CV download and keeps a short-lived "downloading" flag
 * so every entry point (hero, dock, command palette) can show feedback.
 */
export const useCvDownload = () => {
  const [downloading, setDownloading] = useState(false);
  const timer = useRef(0);

  useEffect(
    () => () => {
      window.clearTimeout(timer.current);
    },
    []
  );

  const download = useCallback(() => {
    const link = document.createElement("a");
    link.href = cv;
    link.setAttribute("download", FILE_NAME);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setDownloading(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setDownloading(false), 1200);
  }, []);

  return { downloading, download };
};
