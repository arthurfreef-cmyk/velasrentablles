import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

/**
 * Server-side Meta Conversions API (CAPI) sender.
 *
 * The access token lives in `process.env['META_ACCESS_TOKEN']` and is never
 * exposed to the browser.
 */

const META_PIXEL_ID = "1624835922549809";
const GRAPH_API_VERSION = "v18.0";

const userDataSchema = z.object({
  em: z.string().email().optional(),
  ph: z.string().optional(),
  fn: z.string().optional(),
  ln: z.string().optional(),
  ct: z.string().optional(),
  st: z.string().optional(),
  country: z.string().optional(),
  zp: z.string().optional(),
  fbp: z.string().optional(),
  fbc: z.string().optional(),
  client_ip_address: z.string().optional(),
  client_user_agent: z.string().optional(),
  external_id: z.string().optional(),
});

const customDataSchema = z.object({
  value: z.number().optional(),
  currency: z.string().optional(),
  content_ids: z.array(z.string()).optional(),
  content_name: z.string().optional(),
  content_type: z.string().optional(),
  num_items: z.number().optional(),
});

const eventSchema = z.object({
  event_name: z.string(),
  event_time: z.number().int().positive().default(() => Math.floor(Date.now() / 1000)),
  event_id: z.string(),
  event_source_url: z.string().optional(),
  action_source: z.enum(["website", "app", "chat", "email", "other"]).default("website"),
  user_data: userDataSchema.default({}),
  custom_data: customDataSchema.default({}),
});

export type MetaCapEvent = z.infer<typeof eventSchema>;

const responseSchema = z.object({
  success: z.boolean(),
  error: z.string().optional(),
});

export type MetaCapiResponse = z.infer<typeof responseSchema>;

export const sendMetaEvent = createServerFn({ method: "POST" })
  .inputValidator((data) => eventSchema.parse(data))
  .handler(async ({ data }): Promise<MetaCapiResponse> => {
    const accessToken = process.env["META_ACCESS_TOKEN"];
    if (!accessToken) {
      // Log silently so the app keeps working while the token is not configured.
      console.warn("[Meta CAPI] META_ACCESS_TOKEN is not set; event discarded.");
      return { success: false, error: "missing_access_token" };
    }

    const url = `https://graph.facebook.com/${GRAPH_API_VERSION}/${META_PIXEL_ID}/events?access_token=${accessToken}`;

    const payload: Record<string, unknown> = {
      data: [data],
    };

    const testCode = process.env["META_TEST_EVENT_CODE"];
    if (testCode) {
      payload["test_event_code"] = testCode;
    }

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as { error?: { message?: string } };

      if (!response.ok) {
        console.warn("[Meta CAPI] Graph API error:", result);
        return { success: false, error: result.error?.message ?? "graph_api_error" };
      }

      return { success: true };
    } catch (error) {
      console.error("[Meta CAPI] Network error:", error);
      return { success: false, error: "network_error" };
    }
  });
