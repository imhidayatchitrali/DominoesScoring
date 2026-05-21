const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const src = path.join(root, 'index_3.html');
const destDir = path.join(root, 'www');
const dest = path.join(destDir, 'index.html');

if (!fs.existsSync(src)) {
  console.error('index_3.html not found');
  process.exit(1);
}

fs.mkdirSync(destDir, { recursive: true });
fs.copyFileSync(src, dest);
console.log('Copied index_3.html -> www/index.html');
