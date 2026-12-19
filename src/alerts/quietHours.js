'use strict';

// Returns true when `date` falls inside quiet hours (start and end in 0-23, may cross midnight).
function isQuietTime(date, { start = 22, end = 7 } = {}) {
  const h = date.getHours();
  return start <= end ? h >= start && h < end : h >= start || h < end;
}

// Returns true when an alert should be held: during quiet hours or while snoozed.
function shouldHoldAlert(date, { quietHours, snoozedUntil } = {}) {
  if (snoozedUntil && date < snoozedUntil) return true;
  return isQuietTime(date, quietHours);
}

module.exports = { isQuietTime, shouldHoldAlert };
