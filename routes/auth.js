const express = require('express');
const router = express.Router();
const db = require('../db/config');

// REGISTER endpoint
router.post('/register', async (req, res) => {
  const { email, password } = req.body;

  try {
    const connection = await db.getConnection();

    const check = await connection.execute(
      `SELECT * FROM users WHERE email = :email`,
      [email]
    );

    if (check.rows.length > 0) {
      await connection.close();
      return res.status(400).json({ error: "User already exists" });
    }

    await connection.execute(
      `INSERT INTO users (email, password) VALUES (:email, :password)`,
      [email, password],
      { autoCommit: true }
    );

    await connection.close();
    res.status(201).json({ message: "Registered successfully" });

  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// LOGIN endpoint
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const connection = await db.getConnection();

    const result = await connection.execute(
      `SELECT * FROM users WHERE email = :email AND password = :password`,
      [email, password]  // <-- Use array for safety
    );

    await connection.close();

    if (result.rows.length > 0) {
      res.status(200).json({ message: "Login successful" });
    } else {
      res.status(401).json({ error: "Invalid credentials" });
    }

  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

module.exports = router;
