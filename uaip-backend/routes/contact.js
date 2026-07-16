import { Router } from "express";
import pool from "../db.js";

const router = Router();

const NOTIFICATIONS_API = `${process.env.NOTIFICATIONS_API_URL}/api/mail/uaip-notify`;

router.post("/", async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !phone || !message) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    await pool.query(
      `INSERT INTO contact_messages (name, email, phone, subject, message)
       VALUES (?, ?, ?, ?, ?)`,
      [name, email, phone, subject || null, message]
    );

    await fetch(NOTIFICATIONS_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        to: process.env.ADMIN_EMAIL,
        toName: "Admin",
        templateName: "uaip_contact_admin",
        data: { name, email, phone, subject: subject || "Not specified", message },
      }),
    });

    res.json({ success: true });
  } catch (err) {
    console.error("Contact error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
