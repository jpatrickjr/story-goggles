import nodemailer from 'nodemailer';

const DEFAULT_TO_EMAIL = "jeromepatrickjr@gmail.com";

export class EmailService {
  async sendSuggestionEmail(suggestion: { name?: string; email: string; idea: string }): Promise<boolean> {
    const subject = "New StoryGoggles Suggestion";
    const html = `
      <h2>New Suggestion from StoryGoggles</h2>
      <p><strong>Name:</strong> ${suggestion.name || '(not provided)'}</p>
      <p><strong>Email:</strong> ${suggestion.email}</p>
      <p><strong>Suggestion:</strong></p>
      <p>${suggestion.idea.replace(/\n/g, '<br>')}</p>
      <hr>
      <p><em>Submitted via StoryGoggles Suggestions form</em></p>
    `;

    // Try SendGrid first
    if (await this.sendViaSendGrid(subject, html)) {
      return true;
    }

    // Fallback to SMTP
    if (await this.sendViaSmtp(subject, html)) {
      return true;
    }

    // Email not configured, but that's okay
    console.log('Email not configured, skipping email send');
    return false;
  }

  private async sendViaSendGrid(subject: string, html: string): Promise<boolean> {
    const apiKey = process.env.SENDGRID_API_KEY;
    const toEmail = process.env.SUGGEST_TO_EMAIL || DEFAULT_TO_EMAIL;
    const fromEmail = process.env.SUGGEST_FROM_EMAIL || toEmail || "no-reply@storygoggles.com";

    if (!apiKey || !toEmail) {
      return false;
    }

    try {
      const response = await fetch("https://api.sendgrid.com/v3/mail/send", {
        method: 'POST',
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          personalizations: [{ to: [{ email: toEmail }] }],
          from: { email: fromEmail },
          subject: subject,
          content: [{ type: "text/html", value: html }],
        })
      });

      return response.ok;
    } catch (error) {
      console.error('SendGrid error:', error);
      return false;
    }
  }

  private async sendViaSmtp(subject: string, html: string): Promise<boolean> {
    const host = process.env.SMTP_HOST;
    const port = parseInt(process.env.SMTP_PORT || "587");
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;
    const toEmail = process.env.SUGGEST_TO_EMAIL || DEFAULT_TO_EMAIL;
    const fromEmail = process.env.SUGGEST_FROM_EMAIL || user || toEmail;

    if (!host || !user || !pass || !toEmail || !fromEmail) {
      return false;
    }

    try {
      const transporter = nodemailer.createTransport({
        host: host,
        port: port,
        secure: port === 465,
        auth: {
          user: user,
          pass: pass,
        },
      });

      await transporter.sendMail({
        from: fromEmail,
        to: toEmail,
        subject: subject,
        html: html,
      });

      return true;
    } catch (error) {
      console.error('SMTP error:', error);
      return false;
    }
  }
}

export const emailService = new EmailService();