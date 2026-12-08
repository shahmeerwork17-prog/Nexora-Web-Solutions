import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import nodemailer from 'nodemailer';
import { Resend } from 'resend';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

  app.use(express.json());

  // Contact API route delivering to shahmeerwork17@gmail.com
  app.post('/api/contact', async (req, res) => {
    try {
      const { name, email, businessName, phone, serviceRequired, budget, message } = req.body;

      if (!name || !email || !message) {
        return res.status(400).json({ 
          success: false, 
          error: 'Name, email, and message are required fields for your project inquiry.' 
        });
      }

      const recipientEmail = 'shahmeerwork17@gmail.com';
      const submissionTime = new Date().toLocaleString('en-US', {
        dateStyle: 'full',
        timeStyle: 'medium',
      });

      const emailSubject = `New Website Inquiry — Nexora Web Solutions`;
      const emailText = `
New website project inquiry received:
- Date & Time: ${submissionTime}
- Customer Name: ${name}
- Customer Email: ${email}
- Business Name: ${businessName || 'N/A'}
- Phone / WhatsApp: ${phone || 'N/A'}
- Service Required: ${serviceRequired || 'N/A'}
- Project Budget: ${budget || 'N/A'}

Project Details / Message:
${message}
      `;

      const emailHtml = `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 24px; background: #070D1C; color: #F8FAFC; border-radius: 12px; max-width: 600px; margin: 0 auto; border: 1px solid #1E293B;">
          <div style="border-bottom: 2px solid #3B82F6; padding-bottom: 16px; margin-bottom: 20px;">
            <h2 style="color: #60A5FA; margin: 0 0 6px 0; font-size: 22px;">New Website Inquiry</h2>
            <p style="color: #94A3B8; margin: 0; font-size: 13px;">Nexora Web Solutions — Portfolio Lead Generation</p>
          </div>
          
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
            <tr>
              <td style="padding: 8px 0; color: #94A3B8; width: 140px;"><strong>Submission Time:</strong></td>
              <td style="padding: 8px 0; color: #F8FAFC;">${submissionTime}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #94A3B8;"><strong>Customer Name:</strong></td>
              <td style="padding: 8px 0; color: #F8FAFC; font-weight: 600;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #94A3B8;"><strong>Customer Email:</strong></td>
              <td style="padding: 8px 0;"><a href="mailto:${email}" style="color: #60A5FA; text-decoration: none;">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #94A3B8;"><strong>Business Name:</strong></td>
              <td style="padding: 8px 0; color: #F8FAFC;">${businessName || 'N/A'}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #94A3B8;"><strong>Phone / WhatsApp:</strong></td>
              <td style="padding: 8px 0; color: #F8FAFC;">${phone || 'N/A'}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #94A3B8;"><strong>Service Required:</strong></td>
              <td style="padding: 8px 0; color: #38BDF8; font-weight: 600;">${serviceRequired || 'N/A'}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #94A3B8;"><strong>Project Budget:</strong></td>
              <td style="padding: 8px 0; color: #34D399; font-weight: 600;">${budget || 'N/A'}</td>
            </tr>
          </table>

          <div style="background: #0B1222; padding: 16px; border-radius: 8px; border: 1px solid #334155; margin-bottom: 16px;">
            <h3 style="color: #93C5FD; margin: 0 0 8px 0; font-size: 14px; text-transform: uppercase; letter-spacing: 0.05em;">Project Details / Message:</h3>
            <p style="margin: 0; color: #E2E8F0; line-height: 1.6; white-space: pre-wrap; font-size: 14px;">${message}</p>
          </div>

          <div style="border-top: 1px solid #1E293B; padding-top: 12px; text-align: center; color: #64748B; font-size: 12px;">
            Nexora Web Solutions &middot; Automated Inquiry Dispatcher
          </div>
        </div>
      `;

      let emailSent = false;
      let emailProviderUsed = '';

      // 1. Try Resend API if RESEND_API_KEY is configured
      const resendApiKey = process.env.RESEND_API_KEY;
      if (resendApiKey) {
        try {
          const resend = new Resend(resendApiKey);
          const data = await resend.emails.send({
            from: 'Nexora Web Solutions <onboarding@resend.dev>',
            to: [recipientEmail],
            replyTo: email,
            subject: emailSubject,
            text: emailText,
            html: emailHtml,
          });
          console.log('Email successfully sent via Resend API to:', recipientEmail, data);
          emailSent = true;
          emailProviderUsed = 'Resend API';
        } catch (resendErr) {
          console.error('Resend API send error:', resendErr);
        }
      }

      // 2. Try SMTP via Nodemailer (Gmail SMTP default support) if not sent yet
      if (!emailSent) {
        const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
        const smtpPort = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT, 10) : 587;
        const smtpUser = process.env.SMTP_USER || 'shahmeerwork17@gmail.com';
        const smtpPass = process.env.SMTP_PASS || process.env.SMTP_PASSWORD;

        if (smtpPass) {
          try {
            const transporter = nodemailer.createTransport({
              host: smtpHost,
              port: smtpPort,
              secure: smtpPort === 465,
              auth: {
                user: smtpUser,
                pass: smtpPass,
              },
            });

            await transporter.sendMail({
              from: `"Nexora Web Solutions" <${smtpUser}>`,
              to: recipientEmail,
              replyTo: email,
              subject: emailSubject,
              text: emailText,
              html: emailHtml,
            });

            console.log('Email successfully sent via SMTP Nodemailer to:', recipientEmail);
            emailSent = true;
            emailProviderUsed = 'SMTP Nodemailer';
          } catch (smtpErr) {
            console.error('SMTP Nodemailer send error:', smtpErr);
            return res.status(500).json({
              success: false,
              error: `SMTP Error: ${smtpErr.message || 'Failed to authenticate or send via Gmail SMTP. Please verify your Gmail App Password.'}`
            });
          }
        }
      }

      if (emailSent) {
        return res.json({ 
          success: true, 
          message: `Inquiry successfully delivered to ${recipientEmail} via ${emailProviderUsed}.` 
        });
      } else {
        console.error('❌ Email dispatch failed: RESEND_API_KEY or SMTP_PASS are not configured in environment variables.');
        return res.status(500).json({
          success: false,
          error: 'Email service is not configured on the server. Please configure SMTP_PASS (Gmail App Password) or RESEND_API_KEY in Cloud Run environment variables to enable live email delivery to shahmeerwork17@gmail.com.'
        });
      }
    } catch (err) {
      console.error('Contact inquiry error:', err);
      return res.status(500).json({ success: false, error: err.message || 'Failed to submit inquiry.' });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Nexora Web Solutions server running on port ${PORT}`);
  });
}

startServer();
