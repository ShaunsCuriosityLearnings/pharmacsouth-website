import nodemailer from 'nodemailer';

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function processLeadEmail(payload) {
  const {
    formType = 'contact',
    firstName = '',
    lastName = '',
    mobile = '',
    email = '',
    company = '',
    designation = '',
    city = '',
    stallSize = '',
    stallType = '',
    sponsorshipPackage = '',
    heardFrom = '',
    message = '',
    utmSource = '',
    utmMedium = '',
    utmCampaign = '',
    utmContent = '',
    landingPage = '',
    invitingExhibitor = '',
    utm_source = '',
    utm_medium = '',
    utm_campaign = '',
    utm_content = '',
    landing_url = '',
  } = payload || {};

  const finalUtmSource = utmSource || utm_source;
  const finalUtmMedium = utmMedium || utm_medium;
  const finalUtmCampaign = utmCampaign || utm_campaign;
  const finalUtmContent = utmContent || utm_content;
  const finalLandingUrl = landingPage || landing_url;

  if (!email || !firstName) {
    return { success: false, error: 'Missing required lead fields (firstName, email).' };
  }

  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = Number(process.env.SMTP_PORT || 587);
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const recipient = process.env.LEAD_RECIPIENT_EMAIL || 'info@orbitexhibitions.com';
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;

  let dispatchedAtLeastOne = false;
  const errors = [];

  // 1. SMTP Email Dispatch (requires real credentials)
  if (smtpHost && smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: { user: smtpUser, pass: smtpPass },
      });

      const fullName = `${firstName} ${lastName}`.trim();
      const subject = `[PHARMAC SOUTH 2027] New ${formType.toUpperCase()} Lead — ${fullName}${
        company ? ` (${company})` : ''
      }`;

      const rows = [
        ['Form Type', formType],
        ['Name', fullName],
        ['Mobile', mobile],
        ['Email', email],
        ['Company', company],
        ['Designation', designation],
        ['City', city],
        ['Stall Size', stallSize],
        ['Stall Type', stallType],
        ['Sponsorship Package', sponsorshipPackage],
        ['Source', heardFrom],
        ['Message', message],
        ['Inviting Exhibitor', invitingExhibitor],
        ['UTM Source / Medium / Campaign', `${finalUtmSource} / ${finalUtmMedium} / ${finalUtmCampaign}`],
        ['UTM Content', finalUtmContent],
        ['Landing URL', finalLandingUrl],
      ].filter(([, val]) => Boolean(val && String(val).trim() !== '/ /'));

      const htmlBody = `
        <div style="font-family: Arial, sans-serif; color: #0B1F3A; max-width: 640px;">
          <h2 style="margin-bottom: 12px;">PHARMAC SOUTH 2027 — New ${escapeHtml(formType)} Submission</h2>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            ${rows
              .map(
                ([k, v]) => `
              <tr>
                <td style="padding: 8px; border: 1px solid #E2E8F0; font-weight: bold; width: 35%; background: #F4F7FA;">${escapeHtml(k)}</td>
                <td style="padding: 8px; border: 1px solid #E2E8F0;">${escapeHtml(v)}</td>
              </tr>`
              )
              .join('')}
          </table>
        </div>
      `;

      await transporter.sendMail({
        from: `"PHARMAC SOUTH Web" <${smtpUser}>`,
        to: recipient,
        replyTo: email,
        subject,
        html: htmlBody,
      });

      dispatchedAtLeastOne = true;
    } catch (err) {
      errors.push(`SMTP error: ${err?.message || 'Failed to send email'}`);
    }
  }

  // 2. Optional Google Sheets / CRM Webhook
  if (webhookUrl) {
    try {
      const hookResp = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, submittedAt: new Date().toISOString() }),
      });
      if (hookResp.ok) {
        dispatchedAtLeastOne = true;
      } else {
        errors.push(`Webhook returned HTTP ${hookResp.status}`);
      }
    } catch (err) {
      errors.push(`Webhook error: ${err?.message || 'Failed to post webhook'}`);
    }
  }

  if (!dispatchedAtLeastOne) {
    return {
      success: false,
      error:
        errors.length > 0
          ? errors.join('; ')
          : 'Lead backend is not yet configured (missing SMTP or Webhook credentials in .env). Please contact info@orbitexhibitions.com or +91 9322037955 directly.',
    };
  }

  return { success: true };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ success: false, error: 'Method Not Allowed' });
    return;
  }
  const result = await processLeadEmail(req.body);
  res.status(result.success ? 200 : 500).json(result);
}
