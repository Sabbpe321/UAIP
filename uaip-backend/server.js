import express from "express";
import cors from "cors";
import "dotenv/config";
import { initDb } from "./db.js";
import counsellingRoutes from "./routes/counselling.js";
import contactRoutes from "./routes/contact.js";
import applyRoutes from "./routes/apply.js";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: process.env.CORS_ORIGIN?.split(",") || ["http://localhost:5173"] }));
app.use(express.json());

app.use("/api/counselling", counsellingRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/apply", applyRoutes);

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));

await initDb();

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
