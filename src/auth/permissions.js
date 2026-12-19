'use strict';

const ROLES = {
  viewer: ['usage:read'],
  manager: ['usage:read', 'export:create'],
  admin: ['usage:read', 'export:create', 'users:manage'],
};

// Deny by default: unknown roles and unknown permissions get no access.
function can(role, permission) {
  return (ROLES[role] ?? []).includes(permission);
}

module.exports = { can, ROLES };
