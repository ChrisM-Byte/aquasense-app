'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { exportUrl } = require('./links');

test('export links are absolute and encoded', () => {
  assert.equal(exportUrl('https://app.aquasense.example', 'usage 2026/12'),
    'https://app.aquasense.example/exports/usage%202026%2F12');
});
