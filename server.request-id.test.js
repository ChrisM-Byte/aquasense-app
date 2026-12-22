'use strict';

const assert = require('node:assert/strict');
const { once } = require('node:events');
const { test } = require('node:test');
const { createServer } = require('./server');

test('AGUA-82: every response has a unique X-Request-Id', async (t) => {
  const server = createServer();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise((resolve, reject) => {
    server.close((err) => err ? reject(err) : resolve());
  }));
  const base = `http://127.0.0.1:${server.address().port}`;
  const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

  const ids = new Set();
  for (const [path, method] of [['/api/usage', 'GET'], ['/health', 'GET'], ['/missing', 'GET'], ['/api/usage', 'POST']]) {
    const res = await fetch(`${base}${path}`, { method });
    const id = res.headers.get('x-request-id');
    assert.match(id ?? '', uuid, `${method} ${path} has a request ID`);
    ids.add(id);
    await res.text();
  }
  assert.equal(ids.size, 4, 'IDs are unique per request');
});
