'use strict';

const assert = require('node:assert/strict');
const { once } = require('node:events');
const { test } = require('node:test');
const { createServer } = require('./server');

test('AGUA-58: HEAD returns 200 with no body for uptime monitors', async (t) => {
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
  const get = await fetch(`${base}/health`);
  assert.equal(get.status, 200, 'GET /health still works');
  await get.json();
});
