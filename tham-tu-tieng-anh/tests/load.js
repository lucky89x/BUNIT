// Loads the browser scripts into Node the same way index.html does: in order, onto globalThis.TT.
const path = require('path');
module.exports = function load(...files) {
  for (const f of files) require(path.join(__dirname, '..', f));
  return globalThis.TT;
};
