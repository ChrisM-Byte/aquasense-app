'use strict';

const assert = require('node:assert/strict');
const { once } = require('node:events');
const { test } = require('node:test');
const { createServer } = require('./server');

test('AGUA-70: usage and health responses are not cached', async (t) => {
  const server = createServer();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise((resolve, reject) => {
    server.close((err) => err ? reject(err) : resolve());
  }));
  const base = `http://127.0.0.1:${server.address().port}`;

  for (const path of ['/api/usage', '/health']) {
    const res = await fetch(`${base}${path}`);
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('cache-control'), 'no-store', `${path} is not cached`);
    await res.json();
  }
});
