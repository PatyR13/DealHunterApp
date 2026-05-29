import { createContext, useContext, useEffect, useState } from "react";

function setCookie(name, value, days = 365) {
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/`;
}

function getCookie(name) {
  return document.cookie.split("; ").reduce((r, v) => {
    const parts = v.split("=");
    return parts[0] === name ? decodeURIComponent(parts[1]) : r;
  }, "");
}

const FONT_CLASSES = ["font-normal", "font-bigger", "font-biggest"];

const WcagContext = createContext(null);

export function WcagProvider({ children }) {
  const [fontSize, setFontSize] = useState("");
  const [contrast, setContrast] = useState(false);

  useEffect(() => {
    const savedFont = getCookie("fontSize");
    if (savedFont) setFontSize(savedFont);
    if (getCookie("contrast") === "color-contrast") setContrast(true);
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    FONT_CLASSES.forEach((c) => html.classList.remove(c));
    if (fontSize) html.classList.add(fontSize);
    setCookie("fontSize", fontSize);
  }, [fontSize]);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle("color-contrast", contrast);
    setCookie("contrast", contrast ? "color-contrast" : "color-normal");
  }, [contrast]);

  const value = {
    fontSize,
    contrast,
    setFontSize,
    resetFontSize: () => setFontSize(""),
    toggleContrast: () => setContrast((c) => !c),
  };

  return <WcagContext.Provider value={value}>{children}</WcagContext.Provider>;
}

export function useWcag() {
  const ctx = useContext(WcagContext);
  if (!ctx) throw new Error("useWcag must be used within a WcagProvider");
  return ctx;
}
