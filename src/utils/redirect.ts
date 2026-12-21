import { config } from '../config';

/**
 * Where sign-in may send people afterwards: this site and the apps it signs in to, by exact
 * origin. Anything else, including other *.eternivity.com hosts and `javascript:` links,
 * is ignored (audit H2).
 */
function allowedOrigins(): Set<string> {
  const origins = new Set<string>(['https://eternivity.com', 'https://www.eternivity.com']);
  if (typeof window !== 'undefined') origins.add(window.location.origin);
  for (const url of Object.values(config.services)) {
    try {
      origins.add(new URL(url).origin);
    } catch {
      // A malformed service URL in the build config adds nothing
    }
  }
  return origins;
}

export function isSafeRedirect(uri: string | null | undefined): uri is string {
  if (!uri) return false;
  let url: URL;
  try {
    url = new URL(uri);
  } catch {
    return false;
  }
  if (url.protocol !== 'https:' && !(import.meta.env.DEV && url.protocol === 'http:')) return false;
  if (url.username || url.password) return false;
  return allowedOrigins().has(url.origin);
}

/** A same-site path such as `/profile`, never `//other.site` or `/\other.site`. */
export function isSafeLocalPath(path: string | null | undefined): path is string {
  return !!path && path.startsWith('/') && !path.startsWith('//') && !path.startsWith('/\\');
}
