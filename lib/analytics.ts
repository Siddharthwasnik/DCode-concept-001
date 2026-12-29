export type JoinClickSource =
  | 'header'
  | 'footer'
  | 'story_sidebar'
  | 'story_bottom'
  | 'prashna_apply';

type AnalyticsPayload = Record<string, string | number | boolean>;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (
      command: 'event',
      eventName: string,
      params?: AnalyticsPayload
    ) => void;
    plausible?: (
      eventName: string,
      options?: { props?: AnalyticsPayload }
    ) => void;
  }
}

/**
 * Vendor-agnostic client-side analytics emitter.
 * Forwards events to GA4 (`gtag`), Plausible, GTM (`dataLayer`), and a DOM
 * CustomEvent (`dcg:analytics`) so any analytics provider can subscribe later
 * without hardcoding tracking IDs or loading third-party scripts prematurely.
 */
export function trackEvent(
  eventName: string,
  payload: AnalyticsPayload = {}
): void {
  if (typeof window === 'undefined') return;

  const detail: AnalyticsPayload & { event: string } = {
    event: eventName,
    ...payload,
  };

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, payload);
  }

  if (typeof window.plausible === 'function') {
    window.plausible(eventName, { props: payload });
  }

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push(detail);
  }

  window.dispatchEvent(new CustomEvent('dcg:analytics', { detail }));
}

export function trackJoinClick(source: JoinClickSource): void {
  if (typeof window === 'undefined') return;
  trackEvent('join_gurukul_click', {
    source,
    page_path: window.location.pathname,
  });
}
