'use strict';

const assert = require('node:assert/strict');
const { once } = require('node:events');
const { test } = require('node:test');
const { createServer } = require('./server');

test('AGUA-112: trailing slash returns the same response as no slash', async (t) => {
  const server = createServer();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise((resolve, reject) => {
    server.close((err) => err ? reject(err) : resolve());
  }));
  const base = `http://127.0.0.1:${server.address().port}`;
  for (const path of ['/api/usage', '/health']) {
    const plain = await fetch(`${base}${path}`);
    const slash = await fetch(`${base}${path}/`);
    assert.equal(slash.status, 200, `${path}/ returns 200`);
    assert.deepEqual(await slash.json(), await plain.json(), `${path}/ matches ${path}`);
  }
});
