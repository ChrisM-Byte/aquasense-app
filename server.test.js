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
  assert.equal(method.headers.get('allow'), 'GET, HEAD');
  await method.json();
});

test('AGUA-37: HEAD returns 200 with no body for uptime monitors', async (t) => {
  const server = createServer();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise((resolve, reject) => {
    server.close((err) => err ? reject(err) : resolve());
  }));
  const base = `http://127.0.0.1:${server.address().port}`;

  for (const path of ['/health', '/api/usage']) {
    const res = await fetch(`${base}${path}`, { method: 'HEAD' });
    assert.equal(res.status, 200, `HEAD ${path}`);
    assert.equal(await res.text(), '', `HEAD ${path} has no body`);
  }
});
