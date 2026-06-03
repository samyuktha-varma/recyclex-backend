const db = require('../db/config');
const sendReminderEmail = require('../utils/mailer');

async function checkAndSendDueReminders() {
  try {
    const connection = await db.getConnection();

    const result = await connection.execute(
      `SELECT user_email, reminder_text 
       FROM reminders 
       WHERE reminder_time BETWEEN SYSTIMESTAMP - INTERVAL '1' MINUTE AND SYSTIMESTAMP`
    );

    const reminders = result.rows;

    if (reminders.length === 0) {
      console.log("📋 No due reminders at this time.");
    } else {
      console.log(`📋 Found ${reminders.length} due reminder(s):`, reminders);
    }

    for (let [email, text] of reminders) {
      console.log(`📧 Sending email to ${email} with message: ${text}`);
      await sendReminderEmail(email, "♻ Reminder", `It's time: ${text}`);
    }

    await connection.close();
  } catch (err) {
    console.error("⛔ Scheduler error:", err);
  }
}

module.exports = checkAndSendDueReminders;
