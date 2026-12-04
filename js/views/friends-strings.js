/* Friend streak text comes from the i18n tables (keys fr_*), so this view
   reads in English or Japanese. Easy Nihongo keeps the same keys in its own
   friends-strings.js, so views/friends.js is identical in both apps. */
import { t, locale } from '../i18n/index.js';

/** Page title as this app's router expects it: an i18n key. */
export const TITLE = 'fr_title';

export const L = t;

export function dayInitial(day) {
  return new Intl.DateTimeFormat(locale(), { weekday: 'narrow', timeZone: 'UTC' }).format(new Date(`${day}T00:00:00Z`));
}
