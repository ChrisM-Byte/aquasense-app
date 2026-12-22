'use strict';

const assert = require('node:assert/strict');
const { once } = require('node:events');
const { test } = require('node:test');
const { createServer } = require('./server');

test('AGUA-76: every response sends X-Content-Type-Options: nosniff', async (t) => {
  const server = createServer();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise((resolve, reject) => {
    server.close((err) => err ? reject(err) : resolve());
  }));
  const base = `http://127.0.0.1:${server.address().port}`;

  for (const [path, method] of [['/api/usage', 'GET'], ['/health', 'GET'], ['/missing', 'GET'], ['/api/usage', 'POST']]) {
    const res = await fetch(`${base}${path}`, { method });
    assert.equal(res.headers.get('x-content-type-options'), 'nosniff', `${method} ${path}`);
    await res.text();
  }
});
