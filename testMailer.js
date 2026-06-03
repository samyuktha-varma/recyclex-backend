const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

async function sendTestEmail() {
  try {
    let info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // test sending to yourself
      subject: 'RecycleX Test Email',
      text: 'This is a test email from RecycleX'
    });
    console.log('📧 Email sent:', info.response);
  } catch (err) {
    console.error('❌ Error sending email:', err);
  }
}

sendTestEmail();
