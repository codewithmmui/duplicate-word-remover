const assert = require('node:assert');
const { transform } = require('./index');
assert.strictEqual(String(transform('one two one')), 'one two');
console.log('test passed');
