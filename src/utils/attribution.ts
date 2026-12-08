import { VERIFIED_EXHIBITORS_FOR_INVITES, ExhibitorRecord } from '../data/pharmacData';

export interface AttributionData {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  utmTerm?: string;
  invitingExhibitor?: string;
  invitingExhibitorSlug?: string;
  landingPage?: string;
  referrer?: string;
}

const STORAGE_KEY = 'pharmac_south_attribution';

export function captureAttribution(): AttributionData {
  if (typeof window === 'undefined') return {};
  const params = new URLSearchParams(window.location.search);
  const pathParts = window.location.pathname.split('/').filter(Boolean);
  const slugFromPath = pathParts[0] === 'visit' && pathParts[1] ? pathParts[1] : undefined;

  const querySource = slugFromPath || params.get('utm_source') || params.get('exhibitor') || undefined;
  const matchedExhibitor = querySource ? findExhibitorByQuery(querySource) : undefined;

  const data: AttributionData = {
    utmSource: params.get('utm_source') || matchedExhibitor?.slug || undefined,
    utmMedium: params.get('utm_medium') || (matchedExhibitor ? 'exhibitor_invite' : undefined),
    utmCampaign: params.get('utm_campaign') || (matchedExhibitor ? 'pharmacsouth2027' : undefined),
    utmContent: params.get('utm_content') || undefined,
    utmTerm: params.get('utm_term') || undefined,
    invitingExhibitor: matchedExhibitor?.name || undefined,
    invitingExhibitorSlug: matchedExhibitor?.slug || slugFromPath || undefined,
    landingPage: window.location.pathname + window.location.search,
    referrer: document.referrer || undefined,
  };

  if (data.utmSource || data.invitingExhibitor) {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }
  return getStoredAttribution();
}

export function getStoredAttribution(): AttributionData {
  if (typeof window === 'undefined') return {};
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function findExhibitorByQuery(query: string | null | undefined): ExhibitorRecord | undefined {
  if (!query) return undefined;
  const clean = query.trim().toLowerCase();
  return VERIFIED_EXHIBITORS_FOR_INVITES.find(
    (e) =>
      e.slug.toLowerCase() === clean ||
      e.id.toLowerCase() === clean ||
      e.name.toLowerCase().includes(clean)
  );
}

export function buildTrackingUrl(opts: {
  source: string;
  medium: string;
  campaign: string;
  content?: string;
  baseUrl?: string;
}): string {
  const base = opts.baseUrl || (typeof window !== 'undefined' ? `${window.location.origin}/visit` : 'https://pharmacsouth.com/visit');
  const params = new URLSearchParams({
    utm_source: opts.source,
    utm_medium: opts.medium,
    utm_campaign: opts.campaign,
  });
  if (opts.content) params.set('utm_content', opts.content);
  return `${base}?${params.toString()}`;
}
