'use strict';

// Sums litre readings. Accepts numbers or numeric strings, skips missing values,
// and rounds to one decimal place to avoid floating-point drift.
function totalLiters(readings = []) {
  const sum = readings.reduce((acc, r) => {
    const n = Number(r?.liters);
    return Number.isFinite(n) ? acc + n : acc;
  }, 0);
  return Math.round(sum * 10) / 10;
}

module.exports = { totalLiters };
