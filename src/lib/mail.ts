import nodemailer from 'nodemailer';
import { env } from './env';

export async function sendNotification(subject: string, lines: string[]) {
  if (!env.smtpHost || !env.smtpUser || !env.smtpPass || !env.mailFrom || !env.notificationEmail) {
    return { skipped: true };
  }

  const transporter = nodemailer.createTransport({
    host: env.smtpHost,
    port: env.smtpPort,
    secure: env.smtpPort === 465,
    auth: { user: env.smtpUser, pass: env.smtpPass },
  });

  await transporter.sendMail({
    from: env.mailFrom,
    to: env.notificationEmail,
    subject,
    text: lines.join('\n'),
  });

  return { skipped: false };
}
