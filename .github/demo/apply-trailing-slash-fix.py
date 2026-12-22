"""Demo helper: apply the trailing-slash fix and its test for task ID argv[1]."""
import sys

tid = sys.argv[1]
p = 'server.js'
s = open(p).read()
if "replace(/\\/+$/" in s:
    print('Fix already present')
    sys.exit(0)
old = "    const path = req.url.split('?')[0];\n"
new = ("    // TID: treat /api/usage/ and /health/ the same as the paths without a trailing slash.\n"
       "    const path = req.url.split('?')[0].replace(/\\/+$/, '') || '/';\n").replace('TID', tid)
assert s.count(old) == 1, 'path line not found'
open(p, 'w').write(s.replace(old, new))

test = """'use strict';

const assert = require('node:assert/strict');
const { once } = require('node:events');
const { test } = require('node:test');
const { createServer } = require('./server');

test('TID: trailing slash returns the same response as no slash', async (t) => {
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
""".replace('TID', tid)
open('server.trailing-slash.test.js', 'w').write(test)
print('Fix applied for', tid)
