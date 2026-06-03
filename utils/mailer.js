const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER, // Your Gmail address
    pass: process.env.EMAIL_PASS  // App password (not your normal password)
  }
});

async function sendReminderEmail(to, subject, text) {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to,
      subject,
      text
    });
    console.log(`✅ Email sent to ${to}`);
  } catch (err) {
    console.error(`❌ Error sending email:`, err);
  }
}

module.exports = sendReminderEmail;
