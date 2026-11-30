import { NextResponse } from 'next/server';
import { headers } from 'next/headers';
import { normalizeLang, type Lang } from '@/services/notification-i18n';
import { translateApiMessage } from '@/lib/api-messages';

/**
 * The language to answer in.
 *
 * The apps send their UI language as `X-App-Language` on every request. A
 * custom header rather than `Accept-Language` on purpose: the admin panel is
 * an English-only interface, and reading the browser's Accept-Language would
 * have started translating its messages into whatever language the staff
 * member's browser happens to prefer.
 *
 * `headers()` throws outside a request scope, so anything unexpected falls
 * back to English rather than failing the response.
 */
function viewerLang(): Lang {
  try {
    return normalizeLang(headers().get('x-app-language'));
  } catch {
    return 'en';
  }
}

export function successResponse(data: any, message = 'Success', statusCode = 200) {
  return NextResponse.json(
    {
      success: true,
      message: translateApiMessage(message, viewerLang()),
      data,
    },
    { status: statusCode }
  );
}

export function errorResponse(message: string, statusCode = 400, errors?: any) {
  return NextResponse.json(
    {
      success: false,
      message: translateApiMessage(message, viewerLang()),
      errors,
    },
    { status: statusCode }
  );
}

export function unauthorizedResponse(message = 'Unauthorized') {
  return errorResponse(message, 401);
}

export function forbiddenResponse(message = 'Forbidden') {
  return errorResponse(message, 403);
}

export function notFoundResponse(message = 'Not found') {
  return errorResponse(message, 404);
}
