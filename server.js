'use strict';

const http = require('node:http');
const { randomUUID } = require('node:crypto');

// Fictional readings for the demo; this API does not connect to a sensor.
const demoReading = { deviceId: 'demo-meter', litersToday: 42, demo: true };

// Browser origins allowed to call the API (AGUA-40). Override with CORS_ORIGINS="https://a,https://b".
const ALLOWED_ORIGINS = (process.env.CORS_ORIGINS ?? 'https://portal.aquasense.example')
  .split(',').map((o) => o.trim()).filter(Boolean);

function createServer() {
  return http.createServer((req, res) => {
    const path = req.url.split('?')[0];
    // AGUA-82: a unique ID on every response, so customers can quote it and Support can trace the request.
    res.setHeader('X-Request-Id', randomUUID());
    // AGUA-76: stop browsers guessing content types (security scan requirement).
    res.setHeader('X-Content-Type-Options', 'nosniff');
    const origin = req.headers.origin;
    if (origin && ALLOWED_ORIGINS.includes(origin)) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Vary', 'Origin');
    }
    if (req.method === 'OPTIONS' && (path === '/health' || path === '/api/usage')) {
      res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS');
      res.writeHead(204);
      return res.end();
    }

    const send = (status, payload) => {
      // AGUA-70: tell browsers and proxies not to store responses, so usage is always current.
      res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
      // AGUA-58: HEAD gets the same status and headers as GET, but no body (uptime monitors use it).
      res.end(req.method === 'HEAD' ? undefined : JSON.stringify(payload));
    };
    if (path !== '/health' && path !== '/api/usage') return send(404, { error: 'Not found' });
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.setHeader('Allow', 'GET, HEAD');
      return send(405, { error: 'Method not allowed' });
    }
    return send(200, path === '/health' ? { status: 'ok' } : demoReading);
  });
}

if (require.main === module) {
  const port = Number(process.env.PORT ?? 3000);
  createServer().listen(port, '127.0.0.1', function () {
    console.log(`AquaSense demo listening on http://127.0.0.1:${this.address().port}`);
  });
}

module.exports = { createServer };
