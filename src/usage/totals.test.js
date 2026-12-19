'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { totalLiters } = require('./totals');

test('totals handle strings, gaps and decimals', () => {
  assert.equal(totalLiters([{ liters: 0.1 }, { liters: 0.2 }]), 0.3);
  assert.equal(totalLiters([{ liters: '12.5' }, { liters: null }, {}, { liters: 7.5 }]), 20);
});
