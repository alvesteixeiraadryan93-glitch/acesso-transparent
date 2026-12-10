const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const LOG_FILE = path.join(__dirname, "access-logs.json");

app.use(express.json({ limit: "10kb" }));
app.use(express.static(path.join(__dirname, "public")));

function readLogs() {
  try { return JSON.parse(fs.readFileSync(LOG_FILE, "utf8")); }
  catch { return []; }
}
function saveLogs(logs) {
  fs.writeFileSync(LOG_FILE, JSON.stringify(logs, null, 2));
}
function getClientIp(req) {
  // Em produção, configure proxies confiáveis antes de usar X-Forwarded-For.
  return (req.ip || req.socket.remoteAddress || "desconhecido").replace(/^::ffff:/, "");
}

app.post("/api/consent-and-log", (req, res) => {
  if (req.body?.consent !== true) {
    return res.status(400).json({ error: "É necessário consentimento explícito." });
  }
  const logs = readLogs();
  logs.push({
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
    timestamp: new Date().toISOString(),
    ip: getClientIp(req),
    userAgent: String(req.headers["user-agent"] || "desconhecido").slice(0, 300),
    referrer: String(req.headers.referer || "").slice(0, 500),
    consent: true
  });
  saveLogs(logs);
  res.json({ ok: true, message: "Acesso registrado com consentimento." });
});

app.get("/api/logs", (req, res) => {
  if (!process.env.ADMIN_TOKEN || req.get("x-admin-token") !== process.env.ADMIN_TOKEN) {
    return res.status(401).json({ error: "Acesso administrativo não autorizado." });
  }
  res.json(readLogs().slice(-500).reverse());
});

app.delete("/api/logs", (req, res) => {
  if (!process.env.ADMIN_TOKEN || req.get("x-admin-token") !== process.env.ADMIN_TOKEN) {
    return res.status(401).json({ error: "Acesso administrativo não autorizado." });
  }
  saveLogs([]);
  res.json({ ok: true, message: "Registros apagados." });
});

app.listen(PORT, () => console.log(`Acesse http://localhost:${PORT}`));
