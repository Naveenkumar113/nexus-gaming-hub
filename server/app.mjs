import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import cors from "cors";
import express from "express";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SEED_STORE_PATH = path.join(__dirname, "data", "store.json");
const RUNTIME_STORE_PATH = process.env.VERCEL
  ? path.join("/tmp", "nexus-gaming-hub-store.json")
  : SEED_STORE_PATH;

function ensureStoreFile() {
  if (!fs.existsSync(RUNTIME_STORE_PATH)) {
    const seed = fs.readFileSync(SEED_STORE_PATH, "utf-8");
    fs.writeFileSync(RUNTIME_STORE_PATH, seed, "utf-8");
  }
}

function readStore() {
  ensureStoreFile();
  const raw = fs.readFileSync(RUNTIME_STORE_PATH, "utf-8");
  return JSON.parse(raw);
}

function writeStore(data) {
  ensureStoreFile();
  fs.writeFileSync(RUNTIME_STORE_PATH, JSON.stringify(data, null, 2), "utf-8");
}

export function createApiApp() {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get("/api/health", (_req, res) => {
    res.json({
      ok: true,
      arena: "Nexus Gaming Hub Chennai",
      branches: ["Velachery Main Rd", "Anna Nagar 2nd Ave"],
      runtime: process.env.VERCEL ? "vercel-serverless" : "node-server",
      timestamp: new Date().toISOString(),
    });
  });

  app.get("/api/zones", (_req, res) => {
    const store = readStore();
    res.json({ zones: store.zones });
  });

  app.get("/api/leaderboard", (_req, res) => {
    const store = readStore();
    res.json({ leaderboard: store.leaderboard });
  });

  app.get("/api/bookings", (_req, res) => {
    const store = readStore();
    res.json({ bookings: store.bookings.slice(-25).reverse() });
  });

  app.post("/api/bookings", (req, res) => {
    const {
      zone = "ps5",
      branch = "Velachery Main Rd",
      game = "WWE 2K25",
      passId = "squad",
      date = "Today",
      time = "06:30 PM",
      squadSize = 4,
      gamerTag = "Chennai Squad",
      estimatedTotal = 799,
    } = req.body ?? {};

    const validZones = new Set(["ps5", "f1", "pc"]);
    if (!validZones.has(zone)) {
      return res.status(400).json({ error: "Invalid zone. Must be ps5, f1, or pc." });
    }

    const parsedSquad = Math.min(10, Math.max(1, Number(squadSize) || 1));
    const ticketId = `NXS-CHN-${Math.floor(1000 + Math.random() * 9000)}`;

    const booking = {
      ticketId,
      zone,
      branch,
      game: String(game).slice(0, 80),
      passId: String(passId).slice(0, 40),
      date: String(date).slice(0, 40),
      time: String(time).slice(0, 40),
      squadSize: parsedSquad,
      gamerTag: String(gamerTag).trim().slice(0, 50) || "Chennai Squad",
      estimatedTotal: Number(estimatedTotal) || 0,
      status: "confirmed",
      createdAt: new Date().toISOString(),
    };

    const store = readStore();
    store.bookings.push(booking);
    writeStore(store);

    return res.status(201).json({ booking });
  });

  return app;
}
