/**
 * Analytics & Conversion Tracking Helper for Pharmac South
 * Supports GTM dataLayer and GA4 gtag when configured via environment variables.
 */

export function trackPageView(path: string, title: string) {
  if (typeof window === 'undefined') return;
  const w = window as unknown as {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  };

  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({
    event: 'virtual_page_view',
    page_path: path,
    page_title: title,
    page_location: window.location.href,
  });

  if (typeof w.gtag === 'function') {
    w.gtag('event', 'page_view', {
      page_path: path,
      page_title: title,
      page_location: window.location.href,
    });
  }
}

export function trackCtaClick(ctaName: string, location: string) {
  if (typeof window === 'undefined') return;
  const w = window as unknown as {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  };

  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({
    event: 'cta_click',
    cta_name: ctaName,
    cta_location: location,
  });

  if (typeof w.gtag === 'function') {
    w.gtag('event', 'select_content', {
      content_type: 'cta',
      item_id: ctaName,
      location,
    });
  }
}
