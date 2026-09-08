/**
 * Meta Pixel (browser-side) helpers.
 *
 * This module is intentionally client-only: it reads URL params/cookies and
 * mutates `window.fbq`. Never import it in a server-only module.
 */

export const META_PIXEL_ID = "1624835922549809";

type EventData = Record<string, unknown>;

type FbqCommand =
  | ["track", string, EventData]
  | ["trackCustom", string, EventData]
  | ["init", string, EventData];

interface MetaPixelApi {
  (...args: FbqCommand): void;
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[];
  loaded?: boolean;
  version?: string;
  push?: (args: FbqCommand) => void;
}

interface MetaPixelWindow extends Window {
  fbq?: MetaPixelApi;
  _fbq?: MetaPixelApi;
}

function isBrowser() {
  return typeof window !== "undefined";
}

function getWindow(): MetaPixelWindow | undefined {
  return isBrowser() ? (window as MetaPixelWindow) : undefined;
}

/**
 * Extracts the `_fbp` browser cookie value set by Meta.
 */
export function getFbp(): string | undefined {
  if (!isBrowser()) return undefined;
  const match = document.cookie.match(/_fbp=([^;]+)/);
  return match?.[1];
}

/**
 * Extracts the `fbclid` click identifier from the URL.
 */
export function getFbc(): string | undefined {
  if (!isBrowser()) return undefined;
  const fbclid = new URLSearchParams(window.location.search).get("fbclid");
  if (!fbclid) return undefined;
  const domain = window.location.hostname.replace(/^www\./, "");
  return `fb.1.${Date.now()}.${fbclid}`;
}

/**
 * Injects the Meta Pixel base script and initializes the pixel.
 * Safe to call multiple times: subsequent calls are no-ops.
 */
export function initMetaPixel(): void {
  const w = getWindow();
  if (!w || w.fbq) {
    return;
  }

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";

  const firstScript = document.getElementsByTagName("script")[0];
  firstScript?.parentNode?.insertBefore(script, firstScript);

  // Bootstrap fbq queue exactly as Meta's snippet does.
  const fbq = function (...args: FbqCommand) {
    if (fbq.callMethod) {
      fbq.callMethod.apply(fbq, args as unknown[]);
    } else {
      fbq.queue?.push(args);
    }
  } as MetaPixelApi;

  fbq.queue = [];
  fbq.loaded = true;
  fbq.version = "2.0";

  w.fbq = fbq;
  if (!w._fbq) w._fbq = fbq;

  fbq("init", META_PIXEL_ID, {
    external_id: generateExternalId(),
  });
  fbq("track", "PageView", {});
}

/**
 * Sends a standard Meta Pixel event from the browser.
 */
export function trackMetaEvent(
  eventName: string,
  data?: Record<string, unknown>,
): void {
  const w = getWindow();
  if (!w) return;
  if (!w.fbq) {
    initMetaPixel();
  }
  w.fbq?.("track", eventName, data ?? {});
}

/**
 * Sends a custom Meta Pixel event from the browser.
 */
export function trackMetaCustomEvent(
  eventName: string,
  data?: Record<string, unknown>,
): void {
  const w = getWindow();
  if (!w) return;
  if (!w.fbq) {
    initMetaPixel();
  }
  w.fbq?.("trackCustom", eventName, data ?? {});
}

function generateExternalId(): string {
  if (!isBrowser()) return "ssr";
  try {
    const stored = sessionStorage.getItem("meta_external_id");
    if (stored) return stored;
    const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    sessionStorage.setItem("meta_external_id", id);
    return id;
  } catch {
    return `fallback-${Date.now()}`;
  }
}
