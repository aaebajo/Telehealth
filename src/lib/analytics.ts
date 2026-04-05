// Analytics abstraction layer
// Replace FB_PIXEL_ID and GA_MEASUREMENT_ID env vars with real values

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export type AnalyticsEvent =
  | "quiz_start"
  | "quiz_complete"
  | "booking_start"
  | "booking_complete"
  | "pricing_view"
  | "cta_click"
  | "lead_capture";

export function trackEvent(
  event: AnalyticsEvent,
  params?: Record<string, unknown>
) {
  if (typeof window === "undefined") return;

  // Facebook Pixel
  if (window.fbq) {
    window.fbq("track", event, params);
  }

  // Google Analytics 4
  if (window.gtag) {
    window.gtag("event", event, params);
  }

  // Dev logging
  if (process.env.NODE_ENV === "development") {
    console.log(`[Analytics] ${event}`, params);
  }
}

export function trackPageView(url: string) {
  if (typeof window === "undefined") return;

  if (window.gtag) {
    window.gtag("config", process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "", {
      page_path: url,
    });
  }
}
