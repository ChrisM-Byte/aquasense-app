'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { loginRedirect } = require('./redirect');

test('login redirects to the requested page or the dashboard', () => {
  assert.equal(loginRedirect('/usage'), '/usage');
  assert.equal(loginRedirect(undefined), '/dashboard');
  assert.equal(loginRedirect('https://evil.example'), '/dashboard');
  assert.equal(loginRedirect('//evil.example'), '/dashboard');
});
