import { Router } from "express";
import pool from "../db.js";

const router = Router();

const NOTIFICATIONS_API = `${process.env.NOTIFICATIONS_API_URL}/api/mail/uaip-notify`;

router.post("/", async (req, res) => {
  try {
    const { name, email, phone, country, university, course, message } = req.body;

    if (!name || !email || !phone) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    await pool.query(
      `INSERT INTO applications (name, email, phone, country, university, course, message)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [name, email, phone, country || null, university || null, course || null, message || null]
    );

    await Promise.all([
      fetch(NOTIFICATIONS_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: email,
          toName: name,
          templateName: "uaip_apply_user",
          data: { name },
        }),
      }),
      fetch(NOTIFICATIONS_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: process.env.ADMIN_EMAIL,
          toName: "Admin",
          templateName: "uaip_apply_admin",
          data: { name, email, phone, country: country || "Not specified", university: university || "Not specified", course: course || "Not specified", message: message || "" },
        }),
      }),
    ]);

    res.json({ success: true });
  } catch (err) {
    console.error("Apply error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
