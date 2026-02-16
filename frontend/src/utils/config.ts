/**
 * Runtime configuration for the frontend.
 * Values are injected by nginx at runtime via a script tag in index.html.
 */

declare global {
  interface Window {
    __ROMM_CONFIG__?: {
      URL_SUBPATH?: string;
    };
  }
}

/**
 * Get the URL subpath from runtime configuration.
 * This is set by nginx when the container starts.
 *
 * @returns The URL subpath (e.g., "/romm") or empty string for root path
 */
export function getUrlSubpath(): string {
  return window.__ROMM_CONFIG__?.URL_SUBPATH || "";
}

/**
 * Get the base URL for API calls.
 *
 * @returns The API base URL (e.g., "/romm/api" or "/api")
 */
export function getApiBaseUrl(): string {
  const subpath = getUrlSubpath();
  return subpath ? `${subpath}/api` : "/api";
}

/**
 * Get the WebSocket path for socket.io.
 *
 * @returns The WebSocket path (e.g., "/romm/ws/socket.io/" or "/ws/socket.io/")
 */
export function getWebSocketPath(): string {
  const subpath = getUrlSubpath();
  return subpath ? `${subpath}/ws/socket.io/` : "/ws/socket.io/";
}

/**
 * Get the full path for a static asset.
 * Prepends the URL subpath if configured.
 *
 * @param path The asset path (e.g., "/assets/logo.png")
 * @returns The full asset path (e.g., "/romm/assets/logo.png" or "/assets/logo.png")
 */
export function getAssetPath(path: string): string {
  const subpath = getUrlSubpath();
  if (!subpath) return path;
  // Avoid double slashes if path already starts with /
  if (path.startsWith("/")) {
    return `${subpath}${path}`;
  }
  return `${subpath}/${path}`;
}
