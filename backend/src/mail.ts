import nodemailer from "nodemailer";
import { business } from "./business.js";
export const mailConfigured = () =>
  Boolean(process.env.SMTP_HOST && process.env.MAIL_FROM);
export async function sendMail(to: string, subject: string, text: string) {
  if (!mailConfigured()) return false;
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_PORT === "465",
    auth: process.env.SMTP_USER
      ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD }
      : undefined,
  });
  await transport.sendMail({
    from: process.env.MAIL_FROM,
    replyTo: business.supportEmail,
    to,
    subject,
    text: `${text}\n\n${business.name} · ${business.company}\n${business.address}, ${business.country}\n${business.website}\nSupport: ${business.supportEmail}\nTelephone: ${business.phone}`,
  });
  return true;
}
