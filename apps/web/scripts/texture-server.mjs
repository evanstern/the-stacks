// A loopback HTTP server for the texture gates (spec 142, T016). The harness
// pages name tiles as /textures/<hash>.webp, so the gates load them over HTTP
// from apps/web/public/textures/, as the app serves them.

import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { fileURLToPath } from "node:url";

const PUBLIC = fileURLToPath(new URL("../public/", import.meta.url));
const pages = new Map();
let server;
let base;
let nextId = 1;

async function start() {
  server = createServer(async (req, res) => {
    const path = new URL(req.url, "http://x").pathname;
    const html = pages.get(path);
    if (html !== undefined) {
      res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
      res.end(html);
      return;
    }
    if (/^\/textures\/[\w@.-]+\.webp$/.test(path)) {
      try {
        const buf = await readFile(PUBLIC + path.slice(1));
        res.writeHead(200, { "content-type": "image/webp" });
        res.end(buf);
        return;
      } catch {}
    }
    res.writeHead(404).end();
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  server.unref();
  base = `http://127.0.0.1:${server.address().port}`;
}

// Serve `html` at a fresh URL and return it.
export async function servePage(html) {
  if (!server) await start();
  const path = `/page-${nextId++}`;
  pages.set(path, html);
  return base + path;
}

export function closeServer() {
  server?.close();
  server = undefined;
}
