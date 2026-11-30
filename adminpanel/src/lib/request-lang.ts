import { headers } from 'next/headers';
import { normalizeLang, type Lang } from '@/services/notification-i18n';

/**
 * The language to render THIS request's text in.
 *
 * Prefers the `X-App-Language` header the apps send on every call, falling
 * back to the language stored on the user.
 *
 * The order matters. Switching language in the app saves the new choice with
 * a fire-and-forget POST, so a list reloaded immediately afterwards could
 * easily reach the server before that save landed -- and a route reading only
 * the stored value answered in the OLD language. That is why switching
 * language appeared to do nothing until the user pulled to refresh: by then
 * the save had caught up.
 *
 * The stored value is still what push notifications use, since the server
 * sends those with no request to read a header from.
 */
export function requestLang(storedLanguage?: unknown): Lang {
  try {
    const header = headers().get('x-app-language');
    if (header) return normalizeLang(header);
  } catch {
    // No request scope (or a static render): fall through to the stored value.
  }
  return normalizeLang(storedLanguage);
}
