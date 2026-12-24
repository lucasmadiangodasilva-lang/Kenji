export const CHECKOUT_URL =
  'https://pay.zukanipay.com/pilates-na-parede-fernanda-martins';

const QUERY_STORAGE_KEY = 'rrj_query_v1';

/**
 * Saves incoming query string (UTMs, fbclid, etc.) for the current session
 * so tracking parameters are forwarded to the checkout URL.
 */
export function captureIncomingQuery(): void {
  try {
    if (typeof window === 'undefined') return;
    const raw = window.location.search;
    if (raw && raw.length > 1) {
      window.sessionStorage.setItem(QUERY_STORAGE_KEY, raw.replace(/^\?/, ''));
    }
  } catch {
    // Ignore storage restrictions
  }
}

function resolveCheckoutBase(base: string): string {
  if (base === '__CHECKOUT_MAIN__' || base === '__CHECKOUT_BACK__') {
    return CHECKOUT_URL;
  }
  return base;
}

/**
 * Merges the page query string into the checkout URL without overwriting
 * query keys that already exist on the destination link.
 */
export function buildCheckoutHref(base: string): string {
  const resolved = resolveCheckoutBase(base);
  try {
    if (typeof window === 'undefined') return resolved;
    const liveSearch = window.location.search.length > 1 ? window.location.search : '';
    const savedSearch = window.sessionStorage.getItem(QUERY_STORAGE_KEY) || '';
    const sourceQuery = liveSearch || savedSearch;
    if (!sourceQuery) return resolved;

    const current = new URLSearchParams(sourceQuery);
    const target = new URL(resolved, window.location.href);
    if (!/^https?:$/i.test(target.protocol)) return resolved;

    current.forEach((value, key) => {
      if (!target.searchParams.has(key)) {
        target.searchParams.append(key, value);
      }
    });

    return target.toString();
  } catch {
    return resolved;
  }
}
