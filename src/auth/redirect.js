'use strict';

// Returns a safe path to send the user to after login.
// Falls back to /dashboard when the target is missing or points off-site.
function loginRedirect(target) {
  if (typeof target !== 'string' || !target.startsWith('/') || target.startsWith('//')) {
    return '/dashboard';
  }
  return target;
}

module.exports = { loginRedirect };
