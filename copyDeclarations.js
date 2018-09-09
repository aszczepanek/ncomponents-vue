const path = require('path');
const fs = require('fs');

const src = path.join(__dirname, 'src/lib/index.d.ts');
const dest = path.join(__dirname, 'dist/ncomponents-vue.d.ts');
console.log(`Copying ${src} to ${dest}`);
fs.copyFileSync(src, dest);