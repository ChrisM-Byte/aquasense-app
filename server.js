'use strict';

const http = require('node:http');

// Fictional readings for the demo; this API does not connect to a sensor.
const demoReading = { deviceId: 'demo-meter', litersToday: 42, demo: true };

function createServer() {
  return http.createServer((req, res) => {
    const path = req.url.split('?')[0];
    const send = (status, payload) => {
      res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
      // HEAD gets the same status and headers as GET, but no body (uptime monitors use it).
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
