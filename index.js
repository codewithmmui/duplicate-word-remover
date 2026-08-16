#!/usr/bin/env node
function transform(text) { return [...new Set(text.trim().split(/\s+/))].join(' '); }
if (require.main === module) {
  const text = process.argv.slice(2).join(' ');
  if (!text) { console.error('Usage: node index.js <text>'); process.exit(1); }
  console.log(transform(text));
}
module.exports = { transform };
