'use strict';

// Validates a contact form and returns a list of field errors instead of throwing.
function validateContactForm(form = {}) {
  const errors = [];
  if (!form.name || !String(form.name).trim()) errors.push({ field: 'name', message: 'Name is required' });
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email ?? '')) errors.push({ field: 'email', message: 'Enter a valid email' });
  if (!form.message || String(form.message).trim().length < 10) {
    errors.push({ field: 'message', message: 'Message must be at least 10 characters' });
  }
  return errors;
}

module.exports = { validateContactForm };
