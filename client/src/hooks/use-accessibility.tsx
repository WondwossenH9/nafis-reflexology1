import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";

interface AccessibilityState {
  largeFont: boolean;
  highContrast: boolean;
  toggleLargeFont: () => void;
  toggleHighContrast: () => void;
}

const AccessibilityContext = createContext<AccessibilityState | undefined>(undefined);

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [largeFont, setLargeFont] = useState<boolean>(localStorage.getItem("a11y_largeFont") === "1");
  const [highContrast, setHighContrast] = useState<boolean>(localStorage.getItem("a11y_highContrast") === "1");

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("text-[110%]", largeFont);
    localStorage.setItem("a11y_largeFont", largeFont ? "1" : "0");
  }, [largeFont]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("contrast-125", highContrast);
    root.classList.toggle("saturate-150", highContrast);
    localStorage.setItem("a11y_highContrast", highContrast ? "1" : "0");
  }, [highContrast]);

  const value = useMemo(() => ({
    largeFont,
    highContrast,
    toggleLargeFont: () => setLargeFont(v => !v),
    toggleHighContrast: () => setHighContrast(v => !v),
  }), [largeFont, highContrast]);

  return <AccessibilityContext.Provider value={value}>{children}</AccessibilityContext.Provider>;
}

export function useAccessibility() {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) throw new Error("useAccessibility must be used within AccessibilityProvider");
  return ctx;
} 