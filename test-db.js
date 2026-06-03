const db = require('./db/config');

async function testConnection() {
  try {
    const conn = await db.getConnection();
    console.log("✅ Oracle DB connected successfully");
    await conn.close();
  } catch (err) {
    console.error("❌ Oracle DB connection failed:", err);
  }
}

testConnection();
