require('dotenv').config(); 

const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();

// Middleware
// Configured to allow BOTH your local port 3000 testing address and your live GitHub Pages site
app.use(cors({
  origin: [
    'http://localhost:3000',
    'http://192.168.29.205:3000',
    'https://samyuktha-varma.github.io'
  ],
  credentials: true
}));

app.use(express.json());

// Serve frontend HTML files (optional if using GitHub Pages for frontend)
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/auth', require('./routes/auth'));
app.use('/items', require('./routes/items'));
app.use('/reminders', require('./routes/reminders'));

// Use process.env.PORT or default to local 5000
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

// Schedule cron job to check and send reminder emails
const cron = require('node-cron');
const checkAndSendDueReminders = require('./cron/reminderScheduler');

// Run every minute
cron.schedule('* * * * *', async () => {
  const now = new Date().toISOString().slice(0, 16);
  console.log("⏰ Checking reminders at", now);
  await checkAndSendDueReminders();
});