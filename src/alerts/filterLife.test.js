'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { shouldNotifyFilterLife } = require('./filterLife');

test('notifies once when filter life is low, then waits 3 days', () => {
  const now = new Date(2026, 0, 10);
  assert.equal(shouldNotifyFilterLife(40, null, now), false);
  assert.equal(shouldNotifyFilterLife(15, null, now), true);
  assert.equal(shouldNotifyFilterLife(10, new Date(2026, 0, 9), now), false);
  assert.equal(shouldNotifyFilterLife(10, new Date(2026, 0, 6), now), true);
});
