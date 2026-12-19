'use strict';

// Builds an absolute, URL-safe download link for a data export.
function exportUrl(baseUrl, exportId) {
  if (!exportId) throw new Error('exportId is required');
  return new URL(`/exports/${encodeURIComponent(exportId)}`, baseUrl).toString();
}

module.exports = { exportUrl };
