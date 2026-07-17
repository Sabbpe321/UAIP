import express from "express";
import "dotenv/config";
import { initDb } from "./db.js";
import counsellingRoutes from "./routes/counselling.js";
import contactRoutes from "./routes/contact.js";
import applyRoutes from "./routes/apply.js";

const app = express();
const PORT = process.env.PORT || 3001;

const allowedOrigins = (process.env.CORS_ORIGIN || "http://localhost:5173,https://www.uaip.co.in,https://uaip.co.in").split(",");

app.use((_req, res, next) => {
  const origin = _req.headers.origin;
  if (origin && allowedOrigins.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type,Authorization");
    res.setHeader("Access-Control-Allow-Credentials", "true");
  }
  if (_req.method === "OPTIONS") return res.sendStatus(204);
  next();
});
app.use(express.json());

app.use("/api/counselling", counsellingRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/apply", applyRoutes);

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));

await initDb();

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
