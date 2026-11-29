import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import nodemailer from "nodemailer";
import { z } from "zod";
import { env } from "#/routes/-env";

const contactSchema = z.object({
    name: z.string().min(1).max(120),
    email: z.string().email().max(200),
    subject: z.string().min(1).max(200),
    message: z.string().min(1).max(5000),
});

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 3;
const rateLimitHits = new Map<string, { count: number; resetAt: number }>();

function getClientIp(request: Request) {
    const forwarded = request.headers.get("x-forwarded-for");
    if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
    return request.headers.get("x-real-ip") || "unknown";
}

function checkRateLimit(ip: string) {
    const now = Date.now();
    const entry = rateLimitHits.get(ip);
    if (!entry || now > entry.resetAt) {
        rateLimitHits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
        return;
    }
    if (entry.count >= RATE_LIMIT_MAX) {
        throw new Error("Too many messages. Please try again later.");
    }
    entry.count += 1;
}

export const sendContactEmail = createServerFn({ method: "POST" })
    .validator(contactSchema)
    .handler(async ({ data }) => {
        const request = getRequest();
        checkRateLimit(getClientIp(request));
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: env.GMAIL_USER,
                pass: env.GMAIL_APP_PASSWORD,
            },
        });

        const submittedAt = new Date().toLocaleString("en-US", {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC",
        });

        const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>New portfolio contact</title>
  </head>
  <body style="margin:0;padding:0;background:#f3f1ec;color:#0b0b0c;font-family:Arial,Helvetica,sans-serif;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;">
      New message from ${escapeHtml(data.name)} — ${escapeHtml(data.subject)}
    </div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f1ec;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;background:#efebe3;border:1px solid #d8d1c3;">
            <tr>
              <td style="padding:32px 32px 24px;background:#0b0b0c;color:#efebe3;">
                <p style="margin:0 0 12px;font-size:11px;letter-spacing:0.24em;text-transform:uppercase;color:#c8a664;font-weight:700;">Portfolio Contact</p>
                <h1 style="margin:0;font-size:32px;line-height:1.1;letter-spacing:-0.03em;font-weight:700;">New message received</h1>
                <p style="margin:12px 0 0;font-size:14px;line-height:1.6;color:#d6d0c4;">Someone reached out through your portfolio contact form.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:28px 32px 8px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
                  <tr>
                    <td style="padding:0 0 16px;width:140px;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#6f685d;font-weight:700;vertical-align:top;">Name</td>
                    <td style="padding:0 0 16px;font-size:15px;line-height:1.6;color:#0b0b0c;vertical-align:top;">${escapeHtml(data.name)}</td>
                  </tr>
                  <tr>
                    <td style="padding:0 0 16px;width:140px;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#6f685d;font-weight:700;vertical-align:top;">Email</td>
                    <td style="padding:0 0 16px;font-size:15px;line-height:1.6;color:#0b0b0c;vertical-align:top;"><a href="mailto:${escapeHtml(data.email)}" style="color:#0b0b0c;text-decoration:underline;text-decoration-color:#c8a664;">${escapeHtml(data.email)}</a></td>
                  </tr>
                  <tr>
                    <td style="padding:0 0 16px;width:140px;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#6f685d;font-weight:700;vertical-align:top;">Subject</td>
                    <td style="padding:0 0 16px;font-size:15px;line-height:1.6;color:#0b0b0c;vertical-align:top;">${escapeHtml(data.subject)}</td>
                  </tr>
                  <tr>
                    <td style="padding:0 0 16px;width:140px;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#6f685d;font-weight:700;vertical-align:top;">Received</td>
                    <td style="padding:0 0 16px;font-size:15px;line-height:1.6;color:#0b0b0c;vertical-align:top;">${escapeHtml(submittedAt)} UTC</td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:8px 32px 32px;">
                <div style="border-top:1px solid #d8d1c3;padding-top:24px;">
                  <p style="margin:0 0 12px;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#6f685d;font-weight:700;">Message</p>
                  <div style="background:#fbfaf7;border:1px solid #ddd5c6;padding:20px;font-size:15px;line-height:1.8;color:#1d1c1a;white-space:pre-wrap;">${escapeHtml(data.message)}</div>
                </div>
              </td>
            </tr>
            <tr>
              <td style="padding:20px 32px;background:#e7e1d5;border-top:1px solid #d8d1c3;">
                <p style="margin:0;font-size:12px;line-height:1.6;color:#5c564c;">Reply directly to this email to respond to ${escapeHtml(data.name)}. I usually reply within 24–48 hours.</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

        await transporter.sendMail({
            from: `"Portfolio Contact" <${env.GMAIL_USER}>`,
            to: env.MAIL_TO ?? env.GMAIL_USER,
            replyTo: `${data.name} <${data.email}>`,
            subject: `[Portfolio Contact] ${data.subject}`,
            text: `New portfolio contact\n\nName: ${data.name}\nEmail: ${data.email}\nSubject: ${data.subject}\nReceived: ${submittedAt} UTC\n\nMessage:\n${data.message}\n\nI usually reply within 24–48 hours.`,
            html,
        });

        return { ok: true as const };
    });

function escapeHtml(value: string) {
    return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
