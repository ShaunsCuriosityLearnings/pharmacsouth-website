import nodemailer from 'nodemailer';

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getSmtpConfig() {
  const host = process.env.SMTP_HOST || '';
  const port = Number(process.env.SMTP_PORT || 465);
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === 'true'
      : port === 465;
  const user = process.env.SMTP_USER || '';
  const pass = process.env.SMTP_PASS || '';
  const from = process.env.SMTP_FROM || (user ? `"Pharmac South 2027" <${user}>` : '');
  const recipient =
    process.env.LEAD_RECIPIENT_EMAIL ||
    process.env.RECEIVER_EMAIL ||
    'info@orbitexhibitions.com';

  return { host, port, secure, user, pass, from, recipient };
}

function createTransporter(smtp) {
  return nodemailer.createTransport({
    host: smtp.host,
    port: smtp.port,
    secure: smtp.secure,
    auth: { user: smtp.user, pass: smtp.pass },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000,
    tls: { rejectUnauthorized: false },
  });
}

async function sendAdminLeadEmail(payload, smtp) {
  const {
    formType = 'contact',
    source = 'Website Form',
    firstName = '',
    lastName = '',
    mobile = '',
    email = '',
    company = '',
    designation = '',
    city = '',
    website = '',
    stallSize = '',
    stallType = '',
    productsOrProfile = '',
    sponsorshipPackage = '',
    heardFrom = '',
    message = '',
    utmSource = '',
    utmMedium = '',
    utmCampaign = '',
    utmContent = '',
    landingPage = '',
    referrer = '',
    invitingExhibitor = '',
    submittedAt = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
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

  const transporter = createTransporter(smtp);
  const fullName = `${firstName} ${lastName}`.trim();

  let badgeLabel = String(formType).toUpperCase();
  let badgeColor = '#176B87';
  let subject = `[PHARMAC SOUTH 2027] New ${badgeLabel} Lead — ${fullName}${
    company ? ` (${company})` : ''
  }`;

  if (formType === 'exhibitor') {
    badgeLabel = stallSize ? `Exhibitor (${stallSize})` : 'Exhibitor Enquiry';
    badgeColor = '#0B1F3A';
    subject = `[PHARMAC SOUTH 2027 Exhibitor] ${company || fullName}${
      stallSize ? ` — ${stallSize}` : ''
    }`;
  } else if (formType === 'visitor') {
    badgeLabel = 'Visitor Registration';
    badgeColor = '#059669';
    subject = `[PHARMAC SOUTH 2027 Visitor] ${fullName}${company ? ` — ${company}` : ''}`;
  } else if (formType === 'sponsorship') {
    badgeLabel = sponsorshipPackage ? `Sponsorship (${sponsorshipPackage})` : 'Sponsorship';
    badgeColor = '#7C3AED';
    subject = `[PHARMAC SOUTH 2027 Sponsorship] ${company || fullName}${
      sponsorshipPackage ? ` — ${sponsorshipPackage}` : ''
    }`;
  } else if (formType === 'newsletter') {
    badgeLabel = 'Updates Subscription';
    badgeColor = '#1E40AF';
    subject = `[PHARMAC SOUTH 2027 Updates] New Subscriber — ${email}`;
  }

  const rows = [
    ['Form Type', badgeLabel],
    ['Source / Origin', source],
    ['Name', fullName],
    ['Mobile', mobile],
    ['Email', email],
    ['Company', company],
    ['Designation', designation],
    ['City', city],
    ['Website', website],
    ['Stall Size', stallSize],
    ['Stall Type', stallType],
    ['Sponsorship / Add-on', sponsorshipPackage],
    ['Products / Profile', productsOrProfile],
    ['Heard About Us', heardFrom],
    ['Inviting Exhibitor', invitingExhibitor],
    [
      'UTM Attribution',
      [finalUtmSource, finalUtmMedium, finalUtmCampaign].filter(Boolean).join(' / '),
    ],
    ['UTM Content', finalUtmContent],
    ['Landing Page', finalLandingUrl],
    ['Referrer', referrer],
    ['Message / Notes', message],
    ['Submitted (IST)', submittedAt],
  ].filter(([, val]) => Boolean(val && String(val).trim() !== ''));

  const htmlBody = `
    <!DOCTYPE html>
    <html>
    <head><meta charset="utf-8"></head>
    <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif; background:#f4f7fa; margin:0; padding:20px; color:#0f172a;">
      <div style="max-width:620px; margin:0 auto; background:#ffffff; border-radius:12px; border:1px solid #e2e8f0; overflow:hidden;">
        <div style="background:linear-gradient(135deg, #061224 0%, #0B1F3A 60%, #176B87 100%); padding:24px; color:#ffffff;">
          <div style="display:inline-block; padding:4px 12px; border-radius:9999px; background:rgba(255,255,255,0.16); font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:0.6px; margin-bottom:8px;">
            ${escapeHtml(badgeLabel)}
          </div>
          <h1 style="margin:0; font-size:20px; font-weight:800;">PHARMAC SOUTH 2027 — New Lead</h1>
          <p style="margin:4px 0 0; font-size:12px; color:#bae6fd;">09 – 10 July 2027 &bull; Hall 3, Chennai Trade Centre</p>
        </div>
        <div style="padding:24px;">
          <table style="width:100%; border-collapse:collapse; font-size:13px;">
            ${rows
              .map(
                ([k, v]) => `
              <tr>
                <td style="padding:9px 10px; border:1px solid #e2e8f0; font-weight:700; width:36%; background:#f8fafc; color:#475569;">${escapeHtml(k)}</td>
                <td style="padding:9px 10px; border:1px solid #e2e8f0; color:#0f172a; font-weight:600;">${escapeHtml(v)}</td>
              </tr>`
              )
              .join('')}
          </table>
          <div style="text-align:center; margin-top:20px;">
            <a href="mailto:${escapeHtml(email)}" style="display:inline-block; padding:10px 22px; background:${badgeColor}; color:#ffffff; text-decoration:none; font-size:12px; font-weight:700; border-radius:6px;">
              Reply to ${escapeHtml(firstName || email)}
            </a>
          </div>
        </div>
        <div style="background:#f8fafc; padding:14px 24px; text-align:center; font-size:11px; color:#64748b; border-top:1px solid #e2e8f0;">
          Automated lead dispatch from PHARMAC SOUTH 2027 &bull; Organized by Orbit Exhibitions Pvt. Ltd. &amp; IDMA (TNPKSB)
        </div>
      </div>
    </body>
    </html>
  `;

  const textBody = rows.map(([k, v]) => `${k}: ${v}`).join('\n');

  const info = await transporter.sendMail({
    from: smtp.from,
    to: smtp.recipient,
    replyTo: email,
    subject,
    text: textBody,
    html: htmlBody,
  });

  return { success: true, messageId: info.messageId };
}

async function sendUserConfirmationEmail(payload, smtp) {
  const {
    formType = 'visitor',
    firstName = '',
    company = '',
    email = '',
    stallSize = '',
    stallType = '',
    sponsorshipPackage = '',
  } = payload || {};

  // Skip user autoresponder for footer newsletter signups or invalid email
  if (formType === 'newsletter' || !email || !email.includes('@')) {
    return { skipped: true };
  }

  const safeName = escapeHtml(firstName || 'Delegate');
  const safeCompany = escapeHtml(company || 'your organization');

  let subject = '';
  let contentHtml = '';

  if (formType === 'visitor') {
    subject = 'Visitor Registration Received — PHARMAC SOUTH 2027 | Chennai Trade Centre';
    contentHtml = `
      <p style="font-size:15px; margin:0 0 14px; color:#0f172a;">Dear <strong>${safeName}</strong>,</p>
      <p style="font-size:14px; line-height:1.6; margin:0 0 18px; color:#334155;">
        Thank you for registering as a B2B trade visitor for <strong>PHARMAC SOUTH 2027 (12th Edition)</strong>, South India&apos;s High Powered Pharmaceutical, Nutraceutical and Contract Manufacturers Exhibition, jointly organized by <strong>Orbit Exhibitions Pvt. Ltd.</strong> and <strong>Indian Drug Manufacturers&apos; Association — IDMA (TNPKSB)</strong>.
      </p>
      <table width="100%" cellpadding="10" cellspacing="0" style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; margin-bottom:20px; font-size:13px; border-collapse:collapse;">
        <tr><td colspan="2" style="background:#0B1F3A; color:#ffffff; font-weight:700;">EVENT LOGISTICS &amp; VENUE</td></tr>
        <tr style="border-bottom:1px solid #e2e8f0;"><td width="30%" style="color:#64748b; font-weight:700;">Dates</td><td style="color:#0f172a; font-weight:700;">09 – 10 July 2027</td></tr>
        <tr style="border-bottom:1px solid #e2e8f0;"><td style="color:#64748b; font-weight:700;">Timings</td><td style="color:#0f172a;">10:00 AM – 6:00 PM IST (Both Days)</td></tr>
        <tr><td style="color:#64748b; font-weight:700;">Venue</td><td style="color:#0f172a;"><strong>Hall 3, Chennai Trade Centre (CTC Complex)</strong><br>Nandambakkam, Chennai – 600089, Tamil Nadu, India</td></tr>
      </table>
      <div style="background:#f0fdfa; border-left:4px solid #176B87; padding:14px 16px; border-radius:4px; margin-bottom:20px;">
        <h4 style="margin:0 0 6px; color:#176B87; font-size:13px; text-transform:uppercase;">Badge Collection &amp; Entry Guidelines</h4>
        <ul style="margin:0; padding-left:18px; color:#334155; font-size:13px; line-height:1.6;">
          <li>Your visitor registration has been recorded for <strong>${safeCompany}</strong>.</li>
          <li>Present this confirmation email along with your <strong>Business Card / Corporate ID</strong> at the Pre-Registered Visitor Desk in Hall 3.</li>
          <li>Complimentary admission for verified pharmaceutical, nutraceutical, R&amp;D, QA/QC, and procurement professionals (18+ years).</li>
        </ul>
      </div>
    `;
  } else if (formType === 'exhibitor') {
    subject = 'Thank You for Your Exhibitor Enquiry — PHARMAC SOUTH 2027 | Chennai';
    const stallSummary = [stallSize, stallType].filter(Boolean).join(' · ') || 'Custom Booth Footprint';
    contentHtml = `
      <p style="font-size:15px; margin:0 0 14px; color:#0f172a;">Dear <strong>${safeName}</strong>,</p>
      <p style="font-size:14px; line-height:1.6; margin:0 0 18px; color:#334155;">
        Thank you for your interest in exhibiting at <strong>PHARMAC SOUTH 2027 (12th Edition)</strong> in Hall 3, Chennai Trade Centre. Our exhibition team has received your stall enquiry for <strong>${safeCompany}</strong>.
      </p>
      <table width="100%" cellpadding="10" cellspacing="0" style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; margin-bottom:20px; font-size:13px; border-collapse:collapse;">
        <tr><td colspan="2" style="background:#0B1F3A; color:#ffffff; font-weight:700;">ENQUIRY SUMMARY</td></tr>
        <tr style="border-bottom:1px solid #e2e8f0;"><td width="32%" style="color:#64748b; font-weight:700;">Dates</td><td style="color:#0f172a; font-weight:700;">09 – 10 July 2027</td></tr>
        <tr style="border-bottom:1px solid #e2e8f0;"><td style="color:#64748b; font-weight:700;">Venue</td><td style="color:#0f172a;">Hall 3, Chennai Trade Centre (CTC Complex), Chennai</td></tr>
        <tr><td style="color:#64748b; font-weight:700;">Preferred Space</td><td style="color:#176B87; font-weight:700;">${escapeHtml(stallSummary)}</td></tr>
      </table>
      <p style="font-size:13px; line-height:1.6; color:#334155;">
        Our coordination team will follow up shortly with the latest Hall 3 floor plan availability and participation options. For immediate assistance, reply to <a href="mailto:info@orbitexhibitions.com" style="color:#176B87; font-weight:700;">info@orbitexhibitions.com</a>.
      </p>
    `;
  } else if (formType === 'sponsorship') {
    subject = 'Sponsorship Enquiry Received — PHARMAC SOUTH 2027';
    contentHtml = `
      <p style="font-size:15px; margin:0 0 14px; color:#0f172a;">Dear <strong>${safeName}</strong>,</p>
      <p style="font-size:14px; line-height:1.6; margin:0 0 18px; color:#334155;">
        Thank you for your interest in sponsoring <strong>PHARMAC SOUTH 2027</strong> (${escapeHtml(
          sponsorshipPackage || 'Gold / Silver / Add-On Sponsorship'
        )}). Our partnerships desk will review your request and share the full deliverables overview with <strong>${safeCompany}</strong> within one business day.
      </p>
    `;
  } else {
    subject = 'We Have Received Your Message — PHARMAC SOUTH 2027';
    contentHtml = `
      <p style="font-size:15px; margin:0 0 14px; color:#0f172a;">Dear <strong>${safeName}</strong>,</p>
      <p style="font-size:14px; line-height:1.6; margin:0 0 18px; color:#334155;">
        Thank you for contacting the <strong>PHARMAC SOUTH 2027</strong> coordination desk. Our Mumbai and Chennai teams have received your enquiry and will respond to <strong>${escapeHtml(
          email
        )}</strong> within one business day.
      </p>
    `;
  }

  const finalHtml = `
    <!DOCTYPE html>
    <html>
    <head><meta charset="utf-8"></head>
    <body style="font-family: Arial, sans-serif; background:#f4f7fa; padding:20px; color:#1e293b; margin:0;">
      <table width="100%" cellpadding="0" cellspacing="0" style="max-width:620px; margin:0 auto; background:#ffffff; border-radius:12px; overflow:hidden; border:1px solid #e2e8f0;">
        <tr>
          <td style="background:linear-gradient(135deg, #061224 0%, #0B1F3A 60%, #176B87 100%); padding:24px; text-align:center; color:#ffffff;">
            <div style="font-size:11px; font-weight:700; letter-spacing:2px; text-transform:uppercase; color:#fcd34d; margin-bottom:6px;">12th Edition &bull; Official Confirmation</div>
            <h1 style="margin:0; font-size:24px; font-weight:800; color:#ffffff;">PHARMAC SOUTH 2027</h1>
            <p style="margin:6px 0 0; font-size:12px; color:#e2e8f0;">09 – 10 July 2027 &bull; Hall 3, Chennai Trade Centre</p>
          </td>
        </tr>
        <tr>
          <td style="padding:26px 24px;">
            ${contentHtml}
            <div style="margin-top:24px; padding-top:18px; border-top:1px solid #e2e8f0; font-size:12px; color:#64748b; line-height:1.6;">
              <p style="margin:0 0 4px; font-weight:700; color:#0f172a;">Warm regards,</p>
              <p style="margin:0 0 8px; font-weight:700; color:#176B87; font-size:13px;">Team PHARMAC SOUTH 2027</p>
              <p style="margin:0;"><strong>Orbit Exhibitions Pvt. Ltd.</strong> &amp; <strong>IDMA (TNPKSB)</strong></p>
              <p style="margin:0;">103, Navyug Industrial Estate, T. J. Road, Sewri (W), Mumbai – 400 015</p>
              <p style="margin:0;">Email: <a href="mailto:info@orbitexhibitions.com" style="color:#176B87; text-decoration:none;">info@orbitexhibitions.com</a> &bull; Web: <a href="https://pharmacsouth.com" target="_blank" style="color:#176B87; text-decoration:none;">https://pharmacsouth.com</a></p>
            </div>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;

  const transporter = createTransporter(smtp);
  const info = await transporter.sendMail({
    from: `"Team PHARMAC SOUTH 2027" <${smtp.user}>`,
    to: email,
    replyTo: smtp.recipient,
    subject,
    html: finalHtml,
  });

  return { success: true, messageId: info.messageId };
}

async function forwardToGoogleSheet(payload) {
  const webhookUrl =
    process.env.GOOGLE_SHEETS_WEBHOOK_URL || process.env.GOOGLE_SHEETS_SCRIPT_URL;
  if (!webhookUrl) return { configured: false, success: false };

  const hookResp = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...payload,
      submittedAt:
        payload?.submittedAt ||
        new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    }),
    redirect: 'follow',
  });

  if (!hookResp.ok) {
    throw new Error(`Google Sheets webhook returned HTTP ${hookResp.status}`);
  }

  const text = await hookResp.text().catch(() => '');
  if (text) {
    try {
      const parsed = JSON.parse(text);
      if (parsed && parsed.status === 'error') {
        throw new Error(parsed.message || 'Google Sheets script reported error');
      }
    } catch (jsonErr) {
      // Non-JSON HTML redirect response from Apps Script is fine as long as status is OK
      if (jsonErr instanceof Error && jsonErr.message.includes('Google Sheets script')) {
        throw jsonErr;
      }
    }
  }

  return { configured: true, success: true };
}

export async function processLeadEmail(payload) {
  const email = payload?.email ? String(payload.email).trim() : '';
  const firstName = payload?.firstName ? String(payload.firstName).trim() : '';

  if (!email || !firstName) {
    return { success: false, error: 'Missing required lead fields (firstName, email).' };
  }

  const smtp = getSmtpConfig();
  const smtpReady = Boolean(smtp.host && smtp.user && smtp.pass);
  const webhookReady = Boolean(
    process.env.GOOGLE_SHEETS_WEBHOOK_URL || process.env.GOOGLE_SHEETS_SCRIPT_URL
  );

  if (!smtpReady && !webhookReady) {
    return {
      success: false,
      error:
        'Lead backend is not configured yet (set SMTP and/or GOOGLE_SHEETS_SCRIPT_URL in .env). Please contact info@orbitexhibitions.com directly.',
    };
  }

  let dispatchedAtLeastOne = false;
  const errors = [];

  const tasks = [];
  if (smtpReady) {
    tasks.push(
      sendAdminLeadEmail(payload, smtp)
        .then(() => {
          dispatchedAtLeastOne = true;
        })
        .catch((err) => {
          errors.push(`SMTP admin email error: ${err?.message || 'Failed to send email'}`);
        })
    );

    tasks.push(
      sendUserConfirmationEmail(payload, smtp).catch((err) => {
        console.warn('[Autoresponder Warning]', err?.message || err);
      })
    );
  }

  if (webhookReady) {
    tasks.push(
      forwardToGoogleSheet(payload)
        .then((res) => {
          if (res.success) dispatchedAtLeastOne = true;
        })
        .catch((err) => {
          errors.push(`Google Sheets error: ${err?.message || 'Failed to sync'}`);
        })
    );
  }

  await Promise.allSettled(tasks);

  if (!dispatchedAtLeastOne) {
    return {
      success: false,
      error:
        errors.length > 0
          ? errors.join('; ')
          : 'Unable to dispatch submission. Please contact info@orbitexhibitions.com directly.',
    };
  }

  return {
    success: true,
    message: 'Your submission has been recorded and confirmed.',
  };
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,POST');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ success: false, error: 'Method Not Allowed' });
    return;
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body;
  const result = await processLeadEmail(body);
  res.status(result.success ? 200 : 500).json(result);
}
