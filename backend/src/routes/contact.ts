import { Router } from 'express';
import nodemailer from 'nodemailer';
import 'dotenv/config';
import * as fs from 'fs';

console.log('=== ENV FILE CONTENTS ===');
console.log(fs.readFileSync('./.env', 'utf-8'));
console.log('=== END ENV ===');
console.log('SMTP_USER:', process.env.SMTP_USER);
console.log('SMTP_PASS:', process.env.SMTP_PASS ? 'SET' : 'NOT SET');

const router = Router();

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

router.post('/contact', async (req, res) => {
  try {
    console.log('SMTP config:', { host: process.env.SMTP_HOST, user: process.env.SMTP_USER, pass: process.env.SMTP_PASS ? '***' : 'empty' });
    
    const { name, contact, contactMethod, projectType, message } = req.body;

    if (!name || !contact || !message) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const toEmail = process.env.TO_EMAIL || 'hello@absolutecinema.pro';
    
    const subject = contactMethod === 'telegram' 
      ? `Новая заявка с Telegram от ${name}` 
      : `Новая заявка с сайта от ${name}`;

    const htmlContent = `
      <h2>Новая заявка с сайта Absolute Cinema</h2>
      <p><strong>Имя:</strong> ${name}</p>
      <p><strong>Способ связи:</strong> ${contactMethod === 'email' ? 'Email' : 'Telegram'}</p>
      <p><strong>Контакт:</strong> ${contact}</p>
      <p><strong>Тип проекта:</strong> ${projectType || 'Не указан'}</p>
      <p><strong>Сообщение:</strong></p>
      <p>${message}</p>
    `;

    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: toEmail,
      subject,
      html: htmlContent,
    });

    res.status(200).json({ success: true, message: 'Email sent successfully' });
  } catch (error) {
    console.error('Error sending email:', error);
    console.error('Error details:', error instanceof Error ? error.message : error);
    res.status(500).json({ error: 'Failed to send email', details: error instanceof Error ? error.message : String(error) });
  }
});

export default router;
