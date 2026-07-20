const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const distDir = path.join(__dirname, 'dist');
const binDir = path.join(__dirname, 'node_modules', '.bin');

if (!fs.existsSync(distDir)) fs.mkdirSync(distDir, { recursive: true });

console.log('Building NiviNode website...\n');

// 1. Minify CSS
console.log('Minifying CSS...');
try {
  execSync(`"${path.join(binDir, 'cleancss')}" -o dist/style.css style.css`, { stdio: 'inherit' });
  const original = fs.statSync('style.css').size;
  const minified = fs.statSync('dist/style.css').size;
  console.log(`  style.css: ${(original/1024).toFixed(1)}KB -> ${(minified/1024).toFixed(1)}KB (${((1 - minified / original) * 100).toFixed(1)}% smaller)\n`);
} catch (e) {
  console.log('  CSS minification failed:', e.message, '\n');
}

// 2. Minify JS
console.log('Minifying JavaScript...');
try {
  execSync(`"${path.join(binDir, 'terser')}" main.js -o dist/main.js -c -m`, { stdio: 'inherit' });
  const original = fs.statSync('main.js').size;
  const minified = fs.statSync('dist/main.js').size;
  console.log(`  main.js: ${(original/1024).toFixed(1)}KB -> ${(minified/1024).toFixed(1)}KB (${((1 - minified / original) * 100).toFixed(1)}% smaller)\n`);
} catch (e) {
  console.log('  JS minification failed:', e.message, '\n');
}

// 3. Copy HTML files
console.log('Copying HTML files...');
const htmlFiles = fs.readdirSync(__dirname).filter(f => f.endsWith('.html'));
let totalHtml = 0;
for (const file of htmlFiles) {
  totalHtml += fs.statSync(file).size;
  fs.copyFileSync(path.join(__dirname, file), path.join(distDir, file));
}
console.log(`  ${htmlFiles.length} files (${(totalHtml/1024).toFixed(1)}KB)\n`);

// 4. Copy static assets
console.log('Copying static assets...');
for (const file of ['_redirects', '_headers', 'robots.txt', 'sitemap.xml']) {
  if (fs.existsSync(file)) {
    fs.copyFileSync(path.join(__dirname, file), path.join(distDir, file));
    console.log(`  ${file}`);
  }
}

// Copy images
const distImagesDir = path.join(distDir, 'images');
if (!fs.existsSync(distImagesDir)) fs.mkdirSync(distImagesDir, { recursive: true });
for (const file of fs.readdirSync(path.join(__dirname, 'images'))) {
  fs.copyFileSync(path.join(__dirname, 'images', file), path.join(distImagesDir, file));
}
console.log(`  images/ (${fs.readdirSync(path.join(__dirname, 'images')).length} files)`);

// Copy functions
const functionsDir = path.join(__dirname, 'functions');
if (fs.existsSync(functionsDir)) {
  const copyDir = (src, dest) => {
    if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
      const s = path.join(src, entry.name), d = path.join(dest, entry.name);
      entry.isDirectory() ? copyDir(s, d) : fs.copyFileSync(s, d);
    }
  };
  copyDir(functionsDir, path.join(distDir, 'functions'));
  console.log('  functions/');
}

console.log('\n========================================');
console.log('Build complete!');
console.log('Output: ' + distDir);
console.log('========================================\n');
