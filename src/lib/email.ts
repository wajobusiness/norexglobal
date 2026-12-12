import { Resend } from 'resend'
import type { ContactFormData } from '@/lib/validators'

export const CONTACT_RECIPIENTS = [
  'info@norexglobal.org',
  'info@norexglobal.net',
] as const

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim()
}

function resolveFromAddress(): string {
  const configured = (process.env.EMAIL_FROM || 'noreply@mail.norex-global.com').trim()
  if (configured.includes('<') && configured.includes('>')) {
    return configured
  }
  const appName = (process.env.NEXT_PUBLIC_APP_NAME || 'Norex Global Limited').trim()
  return `${sanitizeHeaderValue(appName)} <${configured}>`
}

function formatSubmissionTimestamp(date: Date): { lagos: string; utc: string } {
  const lagos = new Intl.DateTimeFormat('en-NG', {
    dateStyle: 'full',
    timeStyle: 'medium',
    timeZone: 'Africa/Lagos',
  }).format(date)

  return {
    lagos: `${lagos} (WAT)`,
    utc: date.toISOString(),
  }
}

export async function sendContactNotification(data: ContactFormData) {
  const apiKey = process.env.RESEND_API_KEY?.trim()
  if (!apiKey) {
    throw new Error('EMAIL_NOT_CONFIGURED: RESEND_API_KEY is missing.')
  }

  const resend = new Resend(apiKey)
  const submittedAt = formatSubmissionTimestamp(new Date())
  const phoneDisplay = data.phone?.trim() || 'Not provided'
  const cleanSubject = sanitizeHeaderValue(data.subject)
  const emailSubject = `New Website Contact Form Submission — ${cleanSubject}`

  const textBody = [
    'New Website Contact Form Submission',
    '====================================',
    '',
    `Visitor Name: ${data.name}`,
    `Email Address: ${data.email}`,
    `Phone Number: ${phoneDisplay}`,
    `Subject: ${data.subject}`,
    `Submitted At: ${submittedAt.lagos}`,
    `UTC Timestamp: ${submittedAt.utc}`,
    '',
    'Message / Details:',
    '------------------',
    data.message,
  ].join('\n')

  const htmlBody = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Website Contact Form Submission</title>
</head>
<body style="margin:0;padding:24px;background-color:#f5f5f5;font-family:Arial,Helvetica,sans-serif;color:#171717;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background-color:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5e5e5;">
    <tr>
      <td style="background-color:#0B3B8F;padding:24px 28px;">
        <p style="margin:0 0 6px;font-size:12px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:#fb923c;">Norex Global Limited</p>
        <h1 style="margin:0;font-size:20px;line-height:1.3;color:#ffffff;">New Website Contact Form Submission</h1>
      </td>
    </tr>
    <tr>
      <td style="padding:28px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #f0f0f0;width:140px;font-size:13px;font-weight:700;color:#525252;">Visitor Name</td>
            <td style="padding:10px 0;border-bottom:1px solid #f0f0f0;font-size:14px;color:#171717;">${escapeHtml(data.name)}</td>
          </tr>
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #f0f0f0;font-size:13px;font-weight:700;color:#525252;">Email Address</td>
            <td style="padding:10px 0;border-bottom:1px solid #f0f0f0;font-size:14px;"><a href="mailto:${escapeHtml(data.email)}" style="color:#0B3B8F;text-decoration:none;">${escapeHtml(data.email)}</a></td>
          </tr>
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #f0f0f0;font-size:13px;font-weight:700;color:#525252;">Phone Number</td>
            <td style="padding:10px 0;border-bottom:1px solid #f0f0f0;font-size:14px;color:#171717;">${escapeHtml(phoneDisplay)}</td>
          </tr>
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #f0f0f0;font-size:13px;font-weight:700;color:#525252;">Subject</td>
            <td style="padding:10px 0;border-bottom:1px solid #f0f0f0;font-size:14px;color:#171717;">${escapeHtml(data.subject)}</td>
          </tr>
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #f0f0f0;font-size:13px;font-weight:700;color:#525252;">Date &amp; Time</td>
            <td style="padding:10px 0;border-bottom:1px solid #f0f0f0;font-size:14px;color:#171717;">${escapeHtml(submittedAt.lagos)}</td>
          </tr>
        </table>

        <div style="margin-top:22px;padding:16px 18px;background-color:#fafafa;border-left:4px solid #F97316;border-radius:6px;">
          <p style="margin:0 0 8px;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#525252;">Message Details</p>
          <p style="margin:0;font-size:14px;line-height:1.6;color:#262626;white-space:pre-line;">${escapeHtml(data.message)}</p>
        </div>
      </td>
    </tr>
    <tr>
      <td style="padding:16px 28px;background-color:#fafafa;border-top:1px solid #f0f0f0;font-size:12px;color:#737373;">
        Sent from the Norex Global website contact form. Reply directly to respond to ${escapeHtml(data.name)}.
      </td>
    </tr>
  </table>
</body>
</html>`

  const { data: result, error } = await resend.emails.send({
    from: resolveFromAddress(),
    to: [...CONTACT_RECIPIENTS],
    replyTo: sanitizeHeaderValue(data.email),
    subject: emailSubject,
    html: htmlBody,
    text: textBody,
    headers: {
      'X-Entity-Ref-ID': submittedAt.utc,
    },
  })

  if (error) {
    throw new Error(`RESEND_ERROR: ${error.message}`)
  }

  return {
    id: result?.id,
    recipients: [...CONTACT_RECIPIENTS],
    submittedAt: submittedAt.lagos,
  }
}
