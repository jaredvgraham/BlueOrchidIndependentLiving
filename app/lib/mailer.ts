import nodemailer from "nodemailer";

export type InquiryPayload = {
  name: string;
  phone: string;
  email: string;
  interest: string;
  message: string;
};

function requiredEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export function getMailConfig() {
  const port = Number(process.env.SMTP_PORT || "587");
  const secure =
    process.env.SMTP_SECURE === "true" ||
    process.env.SMTP_SECURE === "1" ||
    port === 465;

  return {
    host: requiredEnv("SMTP_HOST"),
    port,
    secure,
    user: requiredEnv("SMTP_USER"),
    pass: requiredEnv("SMTP_PASS"),
    fromName: process.env.SMTP_FROM_NAME?.trim() || "Website Inquiry",
    fromEmail: requiredEnv("SMTP_FROM_EMAIL"),
    toEmail:
      process.env.CONTACT_TO_EMAIL?.trim() || "dellareserolle622@gmail.com",
  };
}

export function createTransport() {
  const config = getMailConfig();

  return nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: {
      user: config.user,
      pass: config.pass,
    },
  });
}

export function buildInquiryEmail(payload: InquiryPayload) {
  const config = getMailConfig();
  const phoneDisplay = payload.phone || "Not provided";
  const messageDisplay =
    payload.message || "I’d like to learn more about Blue Orchid.";

  const subject = `Blue Orchid website inquiry from ${payload.name}`;

  const text = [
    "DO NOT REPLY TO THIS EMAIL",
    "This message was sent automatically from the Blue Orchid website by the web agency.",
    "Replies to this sender address are not monitored for client communication.",
    "",
    "To contact this inquiry, use the phone number or email address provided below.",
    "If you tap Reply anyway, your reply will be directed to the visitor’s email address.",
    "",
    "----------------------------------------",
    "INQUIRY DETAILS",
    "----------------------------------------",
    `Name: ${payload.name}`,
    `Phone: ${phoneDisplay}`,
    `Email: ${payload.email}`,
    `Interested in: ${payload.interest}`,
    "",
    "Message:",
    messageDisplay,
    "",
    "----------------------------------------",
    `Sent to: ${config.toEmail}`,
    `Website form: Blue Orchid Independent Living Facility`,
  ].join("\n");

  const html = `
  <div style="font-family: Georgia, 'Times New Roman', serif; color: #1c2836; line-height: 1.5; max-width: 640px;">
    <div style="background: #12253c; color: #ffffff; padding: 18px 20px; margin-bottom: 20px;">
      <p style="margin: 0 0 8px; font-size: 13px; letter-spacing: 0.12em; text-transform: uppercase; color: #7a9bc4;">
        Automated website notification
      </p>
      <p style="margin: 0; font-size: 22px; font-weight: 600;">
        Do not reply to this email
      </p>
      <p style="margin: 10px 0 0; font-size: 15px; color: #d7e4f2;">
        This was sent from the Blue Orchid website by the web agency.
        Reach out to the visitor using the phone or email in the inquiry below.
        If you reply anyway, the reply will go to the visitor’s email.
      </p>
    </div>

    <h1 style="font-size: 24px; margin: 0 0 16px; color: #1a3352;">
      New website inquiry
    </h1>

    <table style="width: 100%; border-collapse: collapse; font-size: 15px;">
      <tr>
        <td style="padding: 10px 0; border-bottom: 1px solid #d7e4f2; width: 140px; color: #5a6a7c;">Name</td>
        <td style="padding: 10px 0; border-bottom: 1px solid #d7e4f2;"><strong>${escapeHtml(payload.name)}</strong></td>
      </tr>
      <tr>
        <td style="padding: 10px 0; border-bottom: 1px solid #d7e4f2; color: #5a6a7c;">Phone</td>
        <td style="padding: 10px 0; border-bottom: 1px solid #d7e4f2;">
          ${
            payload.phone
              ? `<a href="tel:${escapeHtml(payload.phone)}" style="color: #4a6fa5; text-decoration: none;">${escapeHtml(payload.phone)}</a>`
              : "Not provided"
          }
        </td>
      </tr>
      <tr>
        <td style="padding: 10px 0; border-bottom: 1px solid #d7e4f2; color: #5a6a7c;">Email</td>
        <td style="padding: 10px 0; border-bottom: 1px solid #d7e4f2;">
          <a href="mailto:${escapeHtml(payload.email)}" style="color: #4a6fa5; text-decoration: none;">${escapeHtml(payload.email)}</a>
        </td>
      </tr>
      <tr>
        <td style="padding: 10px 0; border-bottom: 1px solid #d7e4f2; color: #5a6a7c;">Interested in</td>
        <td style="padding: 10px 0; border-bottom: 1px solid #d7e4f2;">${escapeHtml(payload.interest)}</td>
      </tr>
    </table>

    <div style="margin-top: 20px; padding: 16px; background: #eef3f8;">
      <p style="margin: 0 0 8px; font-size: 13px; letter-spacing: 0.08em; text-transform: uppercase; color: #5a6a7c;">Message</p>
      <p style="margin: 0; white-space: pre-wrap;">${escapeHtml(messageDisplay)}</p>
    </div>

    <p style="margin: 24px 0 0; font-size: 13px; color: #5a6a7c;">
      Contact this person directly with the details above. Do not use Reply unless you intend to email the visitor.
    </p>
  </div>
  `.trim();

  return {
    from: `"${config.fromName}" <${config.fromEmail}>`,
    to: config.toEmail,
    replyTo: payload.email,
    subject,
    text,
    html,
  };
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
