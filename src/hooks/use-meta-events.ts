import { useCallback, useEffect, useMemo } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useRouter } from "@tanstack/react-router";
import {
  initMetaPixel,
  trackMetaEvent,
  trackMetaCustomEvent,
  getFbp,
  getFbc,
} from "@/lib/meta-pixel";
import { sendMetaEvent, type MetaCapEvent } from "@/lib/meta-capi.functions";

interface TrackPayload {
  eventName: string;
  value?: number | undefined;
  currency?: string | undefined;
  contentIds?: string[] | undefined;
  contentName?: string | undefined;
  contentType?: string | undefined;
  numItems?: number | undefined;
  extra?: Record<string, unknown> | undefined;
}

function useClientInfo() {
  return useMemo(() => {
    if (typeof window === "undefined") {
      return {
        eventSourceUrl: undefined,
        userAgent: undefined,
        fbp: undefined,
        fbc: undefined,
      };
    }
    return {
      eventSourceUrl: window.location.href,
      userAgent: navigator.userAgent,
      fbp: getFbp(),
      fbc: getFbc(),
    };
  }, []);
}

function buildEventId(eventName: string): string {
  return `${eventName}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * Initializes the Meta Pixel once per session and re-emits PageView on
 * TanStack Router navigations.
 */
export function useMetaPixel(): void {
  const router = useRouter();

  useEffect(() => {
    initMetaPixel();
  }, []);

  useEffect(() => {
    const unsubscribe = router.subscribe("onResolved", () => {
      trackMetaEvent("PageView");
    });
    return () => unsubscribe();
  }, [router]);
}

/**
 * Returns a function that sends an event to both the browser pixel and the
 * server-side Conversions API (deduplicated by event_id).
 */
export function useTrackMetaEvent() {
  const clientInfo = useClientInfo();
  const sendEvent = useServerFn(sendMetaEvent);

  return useCallback(
    async (payload: TrackPayload) => {
      const eventId = buildEventId(payload.eventName);

      const browserData: Record<string, unknown> = {
        ...(payload.value !== undefined && { value: payload.value }),
        ...(payload.currency && { currency: payload.currency }),
        ...(payload.contentIds && { content_ids: payload.contentIds }),
        ...(payload.contentName && { content_name: payload.contentName }),
        ...(payload.contentType && { content_type: payload.contentType }),
        ...(payload.numItems !== undefined && { num_items: payload.numItems }),
        event_id: eventId,
        ...payload.extra,
      };

      // Browser pixel event.
      trackMetaEvent(payload.eventName, browserData);

      // Server-side CAPI event.
      const serverEvent: MetaCapEvent = {
        event_name: payload.eventName,
        event_time: Math.floor(Date.now() / 1000),
        event_id: eventId,
        event_source_url: clientInfo.eventSourceUrl,
        action_source: "website",
        user_data: {
          client_user_agent: clientInfo.userAgent,
          fbp: clientInfo.fbp,
          fbc: clientInfo.fbc,
        },
        custom_data: {
          value: payload.value,
          currency: payload.currency,
          content_ids: payload.contentIds,
          content_name: payload.contentName,
          content_type: payload.contentType,
          num_items: payload.numItems,
        },
      };

      try {
        await sendEvent({ data: serverEvent });
      } catch (error) {
        // CAPI failures should never break the purchase flow.
        console.warn("[Meta CAPI] failed to send event", error);
      }
    },
    [clientInfo, sendEvent],
  );
}

/**
 * Sends a custom event (e.g. "Lead", "ScrollDepth") browser-side only.
 * Useful for lightweight signals that do not need CAPI backup.
 */
export function useTrackMetaCustomEvent() {
  return useCallback((eventName: string, data?: Record<string, unknown>) => {
    trackMetaCustomEvent(eventName, data);
  }, []);
}
