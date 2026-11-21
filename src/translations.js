import en from './locales/en.json';
import de from './locales/de.json';
import { haLanguage } from './format.js';

const LOCALES = { en, de };

export function t(hass, key) {
  const lang = haLanguage(hass);
  // "de-CH" and similar regional variants fall back to the base language.
  const locale = LOCALES[lang] || LOCALES[lang.split('-')[0]] || LOCALES.en;
  return locale[key] || LOCALES.en[key] || key;
}
