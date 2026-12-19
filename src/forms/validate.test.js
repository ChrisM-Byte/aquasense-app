'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { validateContactForm } = require('./validate');

test('valid form has no errors', () => {
  assert.deepEqual(validateContactForm({ name: 'Amber', email: 'amber@example.com', message: 'My filter light is red' }), []);
});

test('missing fields return field errors instead of throwing', () => {
  const fields = validateContactForm({}).map((e) => e.field);
  assert.deepEqual(fields, ['name', 'email', 'message']);
});
