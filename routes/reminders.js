// routes/reminders.js
const express = require('express');
const router = express.Router();
const db = require('../db/config');

// Save a reminder
router.post('/add', async (req, res) => {
  const { user_email, reminder_text, reminder_time } = req.body;

  try {
    const connection = await db.getConnection();

    await connection.execute(
      `INSERT INTO reminders (user_email, reminder_text, reminder_time)
       VALUES (:user_email, :reminder_text, TO_DATE(:reminder_time, 'YYYY-MM-DD"T"HH24:MI'))`,
      { user_email, reminder_text, reminder_time },
      { autoCommit: true }
    );

    console.log("✅ Reminder saved for:", user_email, reminder_time); // 🔔 ADD THIS LINE

    await connection.close();
    res.status(201).json({ message: "Reminder saved" });
  } catch (err) {
    console.error("❌ Add reminder error:", err);
    res.status(500).json({ error: "Failed to save reminder" });
  }
});

// Get past reminders for a user
router.get('/:email', async (req, res) => {
  const user_email = req.params.email;

  try {
    const connection = await db.getConnection();

    const result = await connection.execute(
      `SELECT reminder_text, TO_CHAR(reminder_time, 'YYYY-MM-DD"T"HH24:MI') as time FROM reminders WHERE user_email = :email ORDER BY reminder_time DESC`,
      { email: user_email }
    );

    await connection.close();

    const reminders = result.rows.map(([text, time]) => ({ text, time }));
    res.json(reminders);
  } catch (err) {
    console.error("Get reminders error:", err);
    res.status(500).json({ error: "Failed to fetch reminders" });
  }
});

module.exports = router;
