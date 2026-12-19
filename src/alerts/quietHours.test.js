'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { isQuietTime, shouldHoldAlert } = require('./quietHours');

test('quiet hours cross midnight', () => {
  assert.equal(isQuietTime(new Date(2026, 0, 1, 23)), true);
  assert.equal(isQuietTime(new Date(2026, 0, 1, 6)), true);
  assert.equal(isQuietTime(new Date(2026, 0, 1, 12)), false);
});

test('snooze holds alerts until it ends', () => {
  const now = new Date(2026, 0, 1, 12);
  assert.equal(shouldHoldAlert(now, { snoozedUntil: new Date(2026, 0, 1, 13) }), true);
  assert.equal(shouldHoldAlert(now, { snoozedUntil: new Date(2026, 0, 1, 11) }), false);
});
