'use strict';

const assert = require('node:assert/strict');
const { once } = require('node:events');
const { test } = require('node:test');
const { createServer } = require('./server');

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
