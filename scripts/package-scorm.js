#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const zipOutput = path.join(distDir, 'GSEA_Adaptation_SCORM.zip');

console.log('📦 Starting GSEA Adaptation SCORM Packaging...\n');

if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

const buildHtml = require('./build-html');
buildHtml();

console.log('🎨 Compiling Tailwind CSS (minified)...');
execSync('npx @tailwindcss/cli -i ./src/input.css -o ./output.css --minify', {
  cwd: rootDir,
  stdio: 'inherit'
});
console.log('✓ output.css compiled successfully.\n');

const generateChecksums = require('./generate-checksums');
generateChecksums();

console.log('🔍 Validating imsmanifest.xml resources...');
const manifestPath = path.join(rootDir, 'imsmanifest.xml');
const manifestContent = fs.readFileSync(manifestPath, 'utf8');
const fileMatches = manifestContent.match(/<file href="([^"]+)"/g) || [];
let missingFiles = 0;

for (const match of fileMatches) {
  const filePath = match.replace('<file href="', '').replace('"', '');
  if (!fs.existsSync(path.join(rootDir, filePath))) {
    console.error(`  ✗ Missing manifest file: ${filePath}`);
    missingFiles++;
  }
}

if (missingFiles > 0) {
  process.exit(1);
}
console.log(`✓ All ${fileMatches.length} files in imsmanifest.xml verified.\n`);

if (fs.existsSync(zipOutput)) fs.unlinkSync(zipOutput);

const includeList = [
  'imsmanifest.xml',
  'COPYRIGHT.md',
  'CHECKSUMS.sha256',
  'index.html',
  'output.css',
  'vocabulary-slides.html',
  'images'
].filter(item => fs.existsSync(path.join(rootDir, item)));

execSync(`zip -r -q "${zipOutput}" ${includeList.join(' ')} -x "*.DS_Store" "*node_modules*" "*.git*"`, {
  cwd: rootDir,
  stdio: 'inherit'
});

const stats = fs.statSync(zipOutput);
console.log(`✅ SCORM package ready: dist/GSEA_Adaptation_SCORM.zip (${(stats.size / (1024 * 1024)).toFixed(2)} MB)\n`);
