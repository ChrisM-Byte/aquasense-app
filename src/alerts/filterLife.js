'use strict';

const LOW_FILTER_PERCENT = 15;
const REMIND_AFTER_MS = 3 * 24 * 60 * 60 * 1000; // 3 days

// Notify when filter life drops to 15% or below, at most once every 3 days.
function shouldNotifyFilterLife(percentLeft, lastNotifiedAt, now = new Date()) {
  if (percentLeft > LOW_FILTER_PERCENT) return false;
  if (!lastNotifiedAt) return true;
  return now - lastNotifiedAt >= REMIND_AFTER_MS;
}

module.exports = { shouldNotifyFilterLife, LOW_FILTER_PERCENT };
