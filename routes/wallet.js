const express = require("express");
const router = express.Router();
const db = require("../db");


// =========================
// GET WALLET
// =========================

router.get("/", async (req, res) => {
  try {
    if (!req.session.userId) {
      return res.status(401).json({
        error: "Not logged in"
      });
    }

    const result = await db.execute({
      sql: `
        SELECT *
        FROM wallet
        WHERE user_id = ?
      `,
      args: [req.session.userId]
    });

    res.json(result.rows[0] || null);

  } catch (err) {
    console.error("GET WALLET ERROR:", err);

    res.status(500).json({
      error: "Failed to load wallet"
    });
  }
});



module.exports = router;
