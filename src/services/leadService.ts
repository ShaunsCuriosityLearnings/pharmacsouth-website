import { getStoredAttribution } from '../utils/attribution';

export const HEARD_ABOUT_OPTIONS = [
  'Google Search',
  'Google Ads',
  'LinkedIn',
  'Instagram',
  'Facebook',
  'WhatsApp',
  'Email Newsletter',
  'The Hindu / Times of India',
  'PharmaBiz',
  'Colleagues / Industry Referral',
  'IDMA Member Communication',
  'Other',
];

export interface LeadSubmissionData {
  formType: 'exhibitor' | 'visitor' | 'sponsorship' | 'contact' | 'newsletter';
  source?: string;
  firstName: string;
  lastName: string;
  company?: string;
  designation?: string;
  mobile: string;
  email: string;
  city?: string;
  website?: string;
  stallSize?: string;
  stallType?: 'Shell Space' | 'Bare Space';
  productsOrProfile?: string;
  sponsorshipPackage?: string;
  heardFrom?: string;
  message?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  invitingExhibitor?: string;
  landingPage?: string;
  referrer?: string;
}

export interface LeadSubmissionResult {
  success: boolean;
  message?: string;
  error?: string;
}

function fireLeadAnalytics(
  data: LeadSubmissionData,
  payload: Record<string, unknown>
) {
  if (typeof window === 'undefined') return;
  const w = window as unknown as {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({
    event: 'generate_lead',
    form_type: data.formType,
    company_name: data.company || 'N/A',
    utm_source: payload.utmSource,
    utm_campaign: payload.utmCampaign,
  });
  if (typeof w.gtag === 'function') {
    w.gtag('event', 'generate_lead', {
      form_type: data.formType,
      source: payload.utmSource,
      campaign: payload.utmCampaign,
    });
  }
}

async function tryDirectGoogleSheetsFallback(payload: Record<string, unknown>): Promise<boolean> {
  const fallbackUrl = (import.meta as unknown as { env?: Record<string, string> }).env
    ?.VITE_GOOGLE_SHEETS_SCRIPT_URL;
  if (!fallbackUrl || !fallbackUrl.startsWith('http') || fallbackUrl.includes('YOUR_DEPLOYMENT_ID')) {
    return false;
  }
  await fetch(fallbackUrl, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return true;
}

/**
 * Dispatches real form submissions to /api/send-lead (which delivers via
 * Nodemailer + Google Sheets). Falls back to VITE_GOOGLE_SHEETS_SCRIPT_URL only
 * if configured and the backend endpoint is unavailable.
 */
export async function submitLead(data: LeadSubmissionData): Promise<LeadSubmissionResult> {
  const stored = getStoredAttribution();
  const payload = {
    ...data,
    utmSource: data.utmSource || stored.utmSource || 'Direct / Organic',
    utmMedium: data.utmMedium || stored.utmMedium || 'website',
    utmCampaign: data.utmCampaign || stored.utmCampaign || 'pharmacsouth2027',
    utmContent: data.utmContent || stored.utmContent || undefined,
    invitingExhibitor: data.invitingExhibitor || stored.invitingExhibitor || undefined,
    landingPage: data.landingPage || stored.landingPage || (typeof window !== 'undefined' ? window.location.pathname : undefined),
    referrer: data.referrer || stored.referrer || (typeof document !== 'undefined' ? document.referrer : undefined),
    submittedAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
  };

  try {
    const response = await fetch('/api/send-lead', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json().catch(() => ({}));

    if (!response.ok || !result.success) {
      if (await tryDirectGoogleSheetsFallback(payload)) {
        fireLeadAnalytics(data, payload);
        return {
          success: true,
          message: 'Your inquiry has been recorded in Google Sheets.',
        };
      }
      return {
        success: false,
        error:
          result.error ||
          'Lead submission service is not configured or temporarily unavailable. Please email info@orbitexhibitions.com.',
      };
    }

    fireLeadAnalytics(data, payload);

    return {
      success: true,
      message: result.message || 'Your inquiry has been submitted successfully.',
    };
  } catch (err: unknown) {
    try {
      if (await tryDirectGoogleSheetsFallback(payload)) {
        fireLeadAnalytics(data, payload);
        return {
          success: true,
          message: 'Your inquiry has been recorded in Google Sheets.',
        };
      }
    } catch {
      // Fall through to honest network error
    }
    const msg = err instanceof Error ? err.message : 'Network error';
    return {
      success: false,
      error: `Unable to reach the submission server (${msg}). Please contact info@orbitexhibitions.com.`,
    };
  }
}
