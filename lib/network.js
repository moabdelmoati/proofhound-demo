"use strict";

const { exec } = require("child_process");

/** Check whether a host answers a single ping. Calls back with true or false. */
function isReachable(host, callback) {
  exec("ping -c 1 " + host, (error) => callback(!error));
}

module.exports = { isReachable };
