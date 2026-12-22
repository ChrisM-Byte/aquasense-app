'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { can } = require('./permissions');

test('roles only get the permissions they are granted', () => {
  assert.equal(can('viewer', 'usage:read'), true);
  assert.equal(can('viewer', 'users:manage'), false);
  assert.equal(can('admin', 'users:manage'), true);
  assert.equal(can('unknown', 'usage:read'), false);
});
