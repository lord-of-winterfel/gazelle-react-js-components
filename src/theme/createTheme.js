import { defaultTheme } from "./defaultTheme.js";

function isPlainObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function deepMerge(base, override) {
  if (!override) return base;

  const out = { ...base };
  for (const key of Object.keys(override)) {
    const next = override[key];
    if (next === undefined) continue;

    const prev = base[key];
    if (isPlainObject(prev) && isPlainObject(next)) {
      out[key] = deepMerge(prev, next);
      continue;
    }

    out[key] = next;
  }
  return out;
}

export function createTheme(overrides) {
  return deepMerge(defaultTheme, overrides);
}

