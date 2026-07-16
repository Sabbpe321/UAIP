import { Router } from "express";
import pool from "../db.js";

const router = Router();

const NOTIFICATIONS_API = `${process.env.NOTIFICATIONS_API_URL}/api/mail/uaip-notify`;

router.post("/", async (req, res) => {
  try {
    const { name, email, phone, interest, date, time, mode } = req.body;

    if (!name || !email || !phone || !date || !time) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    await pool.query(
      `INSERT INTO counselling_bookings (name, email, phone, interest, preferred_date, preferred_time, session_mode)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [name, email, phone, interest || null, date, time, mode || "online"]
    );

    await Promise.all([
      fetch(NOTIFICATIONS_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: email,
          toName: name,
          templateName: "uaip_counselling_user",
          data: { name, date, time, mode: mode || "online" },
        }),
      }),
      fetch(NOTIFICATIONS_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: process.env.ADMIN_EMAIL,
          toName: "Admin",
          templateName: "uaip_counselling_admin",
          data: { name, email, phone, interest: interest || "Not specified", date, time, mode: mode || "online" },
        }),
      }),
    ]);

    res.json({ success: true });
  } catch (err) {
    console.error("Counselling error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
