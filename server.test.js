'use strict';

const assert = require('node:assert/strict');
const { once } = require('node:events');
const { test } = require('node:test');
const { createServer } = require('./server');

test('AquaSense API serves health and synthetic usage', async (t) => {
  const server = createServer();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise((resolve, reject) => {
    server.close((err) => err ? reject(err) : resolve());
  }));
  const base = `http://127.0.0.1:${server.address().port}`;

  const health = await fetch(`${base}/health`);
  assert.equal(health.status, 200);
  assert.deepEqual(await health.json(), { status: 'ok' });

  const usage = await fetch(`${base}/api/usage`);
  assert.equal(usage.status, 200);
  assert.deepEqual(await usage.json(), { deviceId: 'demo-meter', litersToday: 42, demo: true });

  const missing = await fetch(`${base}/missing`);
  assert.equal(missing.status, 404);
  await missing.json();

  const method = await fetch(`${base}/api/usage`, { method: 'POST' });
  assert.equal(method.status, 405);
  assert.equal(method.headers.get('allow'), 'GET');
  await method.json();
});

test('AGUA-40: CORS headers allow the web portal origin only', async (t) => {
  const server = createServer();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise((resolve, reject) => {
    server.close((err) => err ? reject(err) : resolve());
  }));
  const base = `http://127.0.0.1:${server.address().port}`;
  const portal = 'https://portal.aquasense.example';

  for (const path of ['/api/usage', '/health']) {
    const ok = await fetch(`${base}${path}`, { headers: { Origin: portal } });
    assert.equal(ok.status, 200);
    assert.equal(ok.headers.get('access-control-allow-origin'), portal, `${path} allows the portal`);
    await ok.json();

    const other = await fetch(`${base}${path}`, { headers: { Origin: 'https://evil.example' } });
    assert.equal(other.headers.get('access-control-allow-origin'), null, `${path} rejects other origins`);
    await other.json();
  }

  const preflight = await fetch(`${base}/api/usage`, { method: 'OPTIONS', headers: { Origin: portal } });
  assert.equal(preflight.status, 204);
  assert.equal(preflight.headers.get('access-control-allow-origin'), portal);
});
