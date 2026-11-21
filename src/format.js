// Helpers shared by the charger and the BattAir card. No JSON imports here,
// so the module also loads in plain node.

/** Escape a string for use in innerHTML text and attribute values. */
export const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[c]);

/** The user's Home Assistant language ("de", "en-GB", …). */
export function haLanguage(hass) {
  return hass?.locale?.language || hass?.language || "en";
}

// Same mapping as the Home Assistant frontend (numberFormatToLocale).
function numberLocale(hass) {
  switch (hass?.locale?.number_format) {
    case "comma_decimal": return ["en-US", "en"];
    case "decimal_comma": return ["de", "es", "it"];
    case "space_comma": return ["fr", "sv", "cs"];
    case "quote_decimal": return ["de-CH"];
    case "system": return undefined;
    default: return haLanguage(hass);
  }
}

const formatters = new Map();

/**
 * Format a number with a fixed number of decimals in the user's number
 * format, e.g. 3.85 → "3,85" for German.
 */
export function formatNumber(hass, value, digits = 0) {
  const n = Number(value);
  if (!Number.isFinite(n)) return String(value ?? "");
  const none = hass?.locale?.number_format === "none";
  const locale = none ? "en-US" : numberLocale(hass);
  const key = JSON.stringify([locale, digits, none]);
  let f = formatters.get(key);
  if (!f) {
    try {
      f = new Intl.NumberFormat(locale, {
        minimumFractionDigits: digits,
        maximumFractionDigits: digits,
        ...(none ? { useGrouping: false } : {}),
      });
    } catch (e) {
      f = { format: (x) => x.toFixed(digits) };
    }
    formatters.set(key, f);
  }
  return f.format(n);
}

/**
 * The hass object for config editors: getConfigForm() is static and gets no
 * hass, so take it from the Home Assistant root element.
 */
export function editorHass() {
  const hass = document.querySelector("home-assistant")?.hass;
  if (hass) return hass;
  return { language: document.documentElement.lang || "en" };
}
