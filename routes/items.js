const express = require('express');
const router = express.Router();
const db = require('../db/config');

router.get('/check/:name', async (req, res) => {
  const itemName = req.params.name.trim();
  console.log("Checking item:", itemName);

  try {
    const connection = await db.getConnection();

    const result = await connection.execute(
      `SELECT is_recyclable FROM recyclable_item WHERE INSTR(LOWER(name), LOWER(:name)) > 0`,
      [itemName]
    );

    await connection.close();
    console.log("DB result:", result.rows);

    if (result.rows.length > 0) {
      const status = result.rows[0][0].trim(); // ✅ Fix: Trim DB result
      console.log("Trimmed status:", status);

      res.json({
        name: itemName,
        is_recyclable: status === 'YES' ? true : status === 'NO' ? false : 'unknown'
      });

    } else {
      res.json({ name: itemName, is_recyclable: 'unknown' });
    }
  } catch (err) {
    console.error("Error checking item:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;
