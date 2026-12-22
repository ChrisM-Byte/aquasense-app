"""Demo helper: add US gallons to the usage API (?units=gallons) and its test, for task ID argv[1]."""
import sys

tid = sys.argv[1]
p = 'server.js'
s = open(p).read()
if 'gallonsToday' in s:
    print('Feature already present')
    sys.exit(0)
old = "    return send(200, path === '/health' ? { status: 'ok' } : demoReading);\n"
new = ("    if (path === '/health') return send(200, { status: 'ok' });\n"
       "    // TID: North American customers can ask for usage in US gallons with ?units=gallons.\n"
       "    const units = new URLSearchParams(req.url.split('?')[1] ?? '').get('units');\n"
       "    if (units === 'gallons') {\n"
       "      const gallonsToday = Math.round((demoReading.litersToday / 3.78541) * 10) / 10;\n"
       "      return send(200, { ...demoReading, gallonsToday, units: 'gallons' });\n"
       "    }\n"
       "    return send(200, demoReading);\n").replace('TID', tid)
assert s.count(old) == 1, 'usage response line not found'
open(p, 'w').write(s.replace(old, new))

test = """'use strict';

const assert = require('node:assert/strict');
const { once } = require('node:events');
const { test } = require('node:test');
const { createServer } = require('./server');

test('TID: usage can be returned in US gallons', async (t) => {
  const server = createServer();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise((resolve, reject) => {
    server.close((err) => err ? reject(err) : resolve());
  }));
  const base = `http://127.0.0.1:${server.address().port}`;
  const gallons = await (await fetch(`${base}/api/usage?units=gallons`)).json();
  assert.equal(gallons.units, 'gallons');
  assert.equal(gallons.gallonsToday, 11.1, '42 litres is 11.1 US gallons');
  assert.equal(gallons.litersToday, 42, 'litres are still included');
  const plain = await (await fetch(`${base}/api/usage`)).json();
  assert.equal(plain.gallonsToday, undefined, 'default response is unchanged');
});
""".replace('TID', tid)
open('server.gallons.test.js', 'w').write(test)
print('Feature applied for', tid)
