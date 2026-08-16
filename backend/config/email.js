import nodemailer from 'nodemailer';

const appName = 'DSA Revision Tracker';

const escapeHtml = (value = '') =>
  String(value).replace(/[&<>'"]/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;'
  })[character]);

const getTransporter = () => {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;

  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
    console.warn('Email not sent: SMTP settings are missing from backend/.env');
    return null;
  }

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS }
  });
};

const emailLayout = (title, greeting, message, buttonText) => {
  const appUrl = process.env.CLIENT_URL || 'http://localhost:5173';

  return `
    <div style="margin:0;padding:32px 16px;background:#f8fafc;font-family:Arial,sans-serif;color:#1e293b">
      <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:16px;overflow:hidden">
        <div style="padding:24px 32px;background:#4f46e5;color:#ffffff">
          <div style="font-size:20px;font-weight:700">DSA Revision Tracker</div>
          <div style="margin-top:5px;font-size:13px;color:#e0e7ff">Your personal DSA revision notebook</div>
        </div>
        <div style="padding:32px">
          <h1 style="margin:0 0 16px;font-size:24px;color:#0f172a">${title}</h1>
          <p style="margin:0 0 14px;font-size:16px;line-height:1.6">${greeting}</p>
          <p style="margin:0 0 26px;font-size:16px;line-height:1.6;color:#475569">${message}</p>
          <a href="${appUrl}" style="display:inline-block;padding:12px 18px;background:#4f46e5;border-radius:8px;color:#ffffff;font-size:15px;font-weight:700;text-decoration:none">${buttonText}</a>
          <p style="margin:30px 0 0;padding-top:20px;border-top:1px solid #e2e8f0;font-size:13px;line-height:1.5;color:#64748b">Keep the habit simple: solve, save, randomly revise, and solve again.</p>
        </div>
      </div>
    </div>`;
};

const sendEmail = async ({ to, subject, html }) => {
  try {
    const transporter = getTransporter();
    if (!transporter) return;

    await transporter.sendMail({
      from: process.env.EMAIL_FROM || `"${appName}" <${process.env.SMTP_USER}>`,
      to,
      subject,
      html
    });
  } catch (error) {
    // Email must not stop authentication if an SMTP provider is unavailable.
    console.error('Email could not be sent:', error.message);
  }
};

export const sendWelcomeEmail = (user) =>
  sendEmail({
    to: user.email,
    subject: `Welcome to ${appName}`,
    html: emailLayout(
      `Welcome, ${escapeHtml(user.name)}!`,
      'Your revision bucket is ready.',
      'Save the DSA questions you have already solved, add a few notes, and return later for a random revision challenge.',
      'Add Your First Question'
    )
  });

export const sendLoginEmail = (user) =>
  sendEmail({
    to: user.email,
    subject: `You logged in to ${appName}`,
    html: emailLayout(
      `Welcome back, ${escapeHtml(user.name)}!`,
      'You have successfully logged in to your DSA revision notebook.',
      'Pick a random question and turn your solved problems into a lasting revision habit.',
      'Start Revising'
    )
  });
