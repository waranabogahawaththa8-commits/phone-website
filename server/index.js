import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { DatabaseSync } from 'node:sqlite';
import { timingSafeEqual } from 'node:crypto';
import { extname, join, resolve, sep } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const dist = join(root, 'dist');
const db = new DatabaseSync(process.env.DB_PATH ?? join(root, 'reservations.db'));
db.exec(`CREATE TABLE IF NOT EXISTS reservations (
  id INTEGER PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE,
  model TEXT NOT NULL, finish TEXT NOT NULL, created_at TEXT DEFAULT CURRENT_TIMESTAMP)`);
const insert = db.prepare('INSERT INTO reservations (name,email,model,finish) VALUES (?,?,?,?) ON CONFLICT(email) DO NOTHING');

const MODELS = ['Halide One', 'Halide One Pro'];
const FINISHES = ['silver', 'cyan', 'safe', 'carbon'];
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.json': 'application/json; charset=utf-8',
  '.ico': 'image/x-icon',
};

// Simple in-memory limit: 10 attempts per IP every 10 minutes.
const hits = new Map();
setInterval(() => hits.clear(), 600_000).unref();

const json = (res, status, data) => {
  res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(data));
};

const isAdmin = (req) => {
  const token = process.env.ADMIN_TOKEN;
  if (!token) return false;
  const a = Buffer.from(req.headers.authorization ?? '');
  const b = Buffer.from(`Bearer ${token}`);
  return a.length === b.length && timingSafeEqual(a, b);
};

async function reserve(req, res) {
  const ip = req.socket.remoteAddress;
  hits.set(ip, (hits.get(ip) ?? 0) + 1);
  if (hits.get(ip) > 10) return json(res, 429, { error: 'Too many attempts. Try again in 10 minutes.' });
  if (!req.headers['content-type']?.startsWith('application/json')) return json(res, 415, { error: 'Send JSON.' });

  let raw = '';
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 4096) return json(res, 413, { error: 'Request is too large.' });
  }
  let body;
  try { body = JSON.parse(raw); } catch { return json(res, 400, { error: 'Invalid request.' }); }

  const name = String(body?.name ?? '').trim();
  const email = String(body?.email ?? '').trim().toLowerCase();
  if (!name || name.length > 100) return json(res, 400, { error: 'Enter your name (up to 100 characters).' });
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json(res, 400, { error: 'Enter a valid email address.' });
  if (!MODELS.includes(body.model) || !FINISHES.includes(body.finish)) return json(res, 400, { error: 'Choose a model and finish.' });

  insert.run(name, email, body.model, body.finish);
  json(res, 201, { ok: true }); // same reply for repeat emails, so addresses are not revealed
}

createServer(async (req, res) => {
  try {
    const { pathname } = new URL(req.url, 'http://localhost');
    if (pathname === '/api/reservations') {
      if (req.method === 'POST') return await reserve(req, res);
      if (req.method === 'GET') {
        if (!isAdmin(req)) return json(res, 401, { error: 'Unauthorized' });
        return json(res, 200, db.prepare('SELECT * FROM reservations ORDER BY id DESC').all());
      }
      return json(res, 405, { error: 'Method not allowed' });
    }
    const file = resolve(dist, '.' + (pathname === '/' ? '/index.html' : pathname));
    if (!file.startsWith(dist + sep)) return json(res, 404, { error: 'Not found' });
    const data = await readFile(file).catch(() => null);
    if (!data) return json(res, 404, { error: 'Not found' });
    res.writeHead(200, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' });
    res.end(data);
  } catch (err) {
    console.error(err);
    if (!res.headersSent) json(res, 500, { error: 'Something went wrong. Try again.' });
  }
}).listen(process.env.PORT ?? 3001, () => console.log(`Server on http://localhost:${process.env.PORT ?? 3001}`));
