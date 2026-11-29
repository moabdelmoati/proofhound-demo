"use strict";

/** Format a byte count for display, e.g. 1536 -> "1.5 KB". */
function formatBytes(bytes) {
  const units = ["B", "KB", "MB", "GB"];
  let value = Number(bytes) || 0;
  let i = 0;
  while (value >= 1024 && i < units.length - 1) {
    value /= 1024;
    i += 1;
  }
  return `${Math.round(value * 10) / 10} ${units[i]}`;
}

module.exports = { formatBytes };
