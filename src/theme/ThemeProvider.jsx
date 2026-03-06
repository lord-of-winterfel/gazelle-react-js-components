import { createContext, useLayoutEffect } from "react";

import { defaultTheme } from "./defaultTheme.js";

export const ThemeContext = createContext(defaultTheme);

function camelToKebab(input) {
  return input.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
}

function toCssVars(theme) {
  const vars = {};

  const visit = (path, value) => {
    if (value && typeof value === "object" && !Array.isArray(value)) {
      for (const [k, v] of Object.entries(value)) visit([...path, k], v);
      return;
    }
    const [group, ...rest] = path;
    if (!group) return;
    const name = rest.map(camelToKebab).join("-");
    vars[`--ui-${camelToKebab(group)}-${name}`] = String(value);
  };

  for (const [k, v] of Object.entries(theme)) visit([k], v);

  return vars;
}

/**
 * Injects theme CSS variables into the document :root.
 * Theme switching is controlled by the consuming application (pass the theme prop).
 */
export function ThemeProvider({ theme, children }) {
  useLayoutEffect(() => {
    const root = document.documentElement;
    const vars = toCssVars(theme);
    const keys = [];

    for (const [key, value] of Object.entries(vars)) {
      keys.push(key);
      root.style.setProperty(key, value);
    }

    return () => {
      for (const key of keys) {
        root.style.removeProperty(key);
      }
    };
  }, [theme]);

  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

