import nodemailer from 'nodemailer';

// Validate required environment variables
const validateEnv = () => {
  const required = ['GMAIL_USER', 'GMAIL_APP_PASSWORD', 'SENDER_EMAIL', 'RECEIVER_EMAIL'];
  const missing = required.filter(key => !process.env[key]);
  
  if (missing.length > 0) {
    throw new Error(`Missing environment variables: ${missing.join(', ')}`);
  }
};

// Create transporter
const createTransporter = () => {
  validateEnv();
  
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });
};

export interface ContactFormData {
  name: string;
  email: string;
  service: string;
  message: string;
  budget?: string;
}

/**
 * Send contact form email to admin
 */
export const sendContactEmail = async (formData: ContactFormData) => {
  try {
    const transporter = createTransporter();

    // Email to admin
    const adminMailOptions = {
      from: process.env.SENDER_EMAIL,
      to: process.env.RECEIVER_EMAIL,
      subject: `New Contact Form Submission from ${formData.name}`,
      html: getAdminEmailTemplate(formData),
      replyTo: formData.email,
    };

    // Email to user (confirmation)
    const userMailOptions = {
      from: `${process.env.SENDER_NAME} <${process.env.SENDER_EMAIL}>`,
      to: formData.email,
      subject: `We received your inquiry - IdeovaTech`,
      html: getUserConfirmationTemplate(formData),
    };

    // Send both emails
    await Promise.all([
      transporter.sendMail(adminMailOptions),
      transporter.sendMail(userMailOptions),
    ]);

    return { success: true, message: 'Email sent successfully' };
  } catch (error) {
    console.error('Email sending error:', error);
    throw new Error(`Failed to send email: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
};

/**
 * Email template for admin (receives contact form data)
 */
const getAdminEmailTemplate = (data: ContactFormData) => {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>
        body {
          font-family: 'Manrope', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          line-height: 1.6;
          color: #333;
          background-color: #f9f9f9;
        }
        .container {
          max-width: 600px;
          margin: 20px auto;
          background-color: #ffffff;
          border-radius: 12px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }
        .header {
          background: linear-gradient(135deg, #24C1ED 0%, #F49E1E 100%);
          color: white;
          padding: 40px 20px;
          text-align: center;
        }
        .header h1 {
          margin: 0;
          font-size: 28px;
          font-weight: 800;
        }
        .content {
          padding: 40px;
        }
        .section {
          margin-bottom: 30px;
        }
        .section-title {
          font-size: 14px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: #F49E1E;
          margin-bottom: 10px;
        }
        .section-content {
          font-size: 16px;
          color: #555;
          line-height: 1.8;
          word-break: break-word;
        }
        .field {
          margin-bottom: 20px;
          padding-bottom: 20px;
          border-bottom: 1px solid #eee;
        }
        .field:last-child {
          border-bottom: none;
          margin-bottom: 0;
          padding-bottom: 0;
        }
        .field-label {
          font-weight: 600;
          color: #24C1ED;
          font-size: 13px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 5px;
        }
        .field-value {
          font-size: 16px;
          color: #333;
        }
        .footer {
          background-color: #f9f9f9;
          padding: 20px;
          text-align: center;
          font-size: 12px;
          color: #888;
          border-top: 1px solid #eee;
        }
        .cta-button {
          display: inline-block;
          padding: 12px 30px;
          background-color: #24C1ED;
          color: white;
          text-decoration: none;
          border-radius: 6px;
          font-weight: 600;
          margin-top: 20px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>📧 New Contact Inquiry</h1>
        </div>
        
        <div class="content">
          <div class="section">
            <div class="section-title">Sender Information</div>
            <div class="field">
              <div class="field-label">Name</div>
              <div class="field-value">${escapeHtml(data.name)}</div>
            </div>
            <div class="field">
              <div class="field-label">Email</div>
              <div class="field-value"><a href="mailto:${escapeHtml(data.email)}">${escapeHtml(data.email)}</a></div>
            </div>
          </div>

          <div class="section">
            <div class="section-title">Service & Details</div>
            <div class="field">
              <div class="field-label">Service Type</div>
              <div class="field-value">${escapeHtml(data.service)}</div>
            </div>
            ${data.budget ? `
            <div class="field">
              <div class="field-label">Budget</div>
              <div class="field-value">${escapeHtml(data.budget)}</div>
            </div>
            ` : ''}
          </div>

          <div class="section">
            <div class="section-title">Message</div>
            <div class="section-content">
              ${data.message.split('\n').map(line => `<p>${escapeHtml(line)}</p>`).join('')}
            </div>
          </div>

          <div style="margin-top: 30px; padding-top: 20px; border-top: 2px solid #F49E1E;">
            <p style="margin: 0; font-size: 14px; color: #888;">
              <strong>Next Steps:</strong> Reply to this email to get in touch with the prospect, or use the contact management system to track this inquiry.
            </p>
          </div>
        </div>
        
        <div class="footer">
          <p style="margin: 0;">
            This email was sent from the IdeovaTech contact form.<br>
            © 2026 IdeovaTech. All rights reserved.
          </p>
        </div>
      </div>
    </body>
    </html>
  `;
};

/**
 * Email template for user (confirmation email)
 */
const getUserConfirmationTemplate = (data: ContactFormData) => {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>
        body {
          font-family: 'Manrope', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          line-height: 1.6;
          color: #333;
          background-color: #f9f9f9;
        }
        .container {
          max-width: 600px;
          margin: 20px auto;
          background-color: #ffffff;
          border-radius: 12px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }
        .header {
          background: linear-gradient(135deg, #24C1ED 0%, #F49E1E 100%);
          color: white;
          padding: 40px 20px;
          text-align: center;
        }
        .header h1 {
          margin: 0;
          font-size: 28px;
          font-weight: 800;
        }
        .content {
          padding: 40px;
        }
        .greeting {
          font-size: 16px;
          margin-bottom: 20px;
          color: #555;
        }
        .message {
          background-color: #f0f8ff;
          border-left: 4px solid #24C1ED;
          padding: 20px;
          margin: 20px 0;
          border-radius: 4px;
        }
        .message p {
          margin: 0 0 10px 0;
          color: #333;
        }
        .footer {
          background-color: #f9f9f9;
          padding: 20px;
          text-align: center;
          font-size: 12px;
          color: #888;
          border-top: 1px solid #eee;
        }
        .contact-info {
          margin: 20px 0;
          padding: 15px;
          background-color: #fafafa;
          border-radius: 6px;
        }
        .contact-info p {
          margin: 5px 0;
          font-size: 14px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>✓ We Got Your Message</h1>
        </div>
        
        <div class="content">
          <div class="greeting">
            <p>Hi ${escapeHtml(data.name)},</p>
            <p>Thank you for reaching out to IdeovaTech! We've received your inquiry and appreciate your interest.</p>
          </div>

          <div class="message">
            <p><strong>Service Requested:</strong> ${escapeHtml(data.service)}</p>
            <p style="margin-bottom: 0;"><strong>Your Email:</strong> ${escapeHtml(data.email)}</p>
          </div>

          <div style="margin: 30px 0;">
            <p>Our team will review your inquiry and get back to you within 24 hours with next steps.</p>
            <p><strong>What happens next:</strong></p>
            <ul style="color: #555; margin: 10px 0;">
              <li>Our team reviews your project details</li>
              <li>We assess scope and timeline fit</li>
              <li>You'll receive a personalized response via email</li>
              <li>We'll discuss your specific needs and pricing</li>
            </ul>
          </div>

          <div class="contact-info">
            <p><strong>In the meantime:</strong></p>
            <p>📧 Email: Ideovatech@gmail.com</p>
            <p>🌐 Website: ideovatech.com</p>
            <p>💬 Have questions? Just reply to this email</p>
          </div>

          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; color: #888; font-size: 14px;">
            <p style="margin: 0;">Questions or updates? Feel free to reach out—we're here to help!</p>
            <p style="margin: 10px 0 0 0;">Best regards,<br><strong>The IdeovaTech Team</strong></p>
          </div>
        </div>
        
        <div class="footer">
          <p style="margin: 0;">
            © 2026 IdeovaTech. Pitch Decks, Websites, UI/UX, AI Video & Branding<br>
            This is an automated confirmation email. Please don't reply with sensitive information.
          </p>
        </div>
      </div>
    </body>
    </html>
  `;
};

/**
 * Escape HTML special characters to prevent XSS
 */
const escapeHtml = (text: string): string => {
  const map: { [key: string]: string } = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };
  return text.replace(/[&<>"']/g, (char) => map[char]);
};
