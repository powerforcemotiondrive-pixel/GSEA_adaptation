#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const stagingDir = path.join(distDir, 'staging_iso');
const isoOutput = path.join(distDir, 'GSEA_Adaptation_Offline.iso');
const dmgOutput = path.join(distDir, 'GSEA_Adaptation_Mac.dmg');

console.log('💿 Starting GSEA Adaptation Offline ISO & DMG Packaging...\n');

if (!fs.existsSync(distDir)) fs.mkdirSync(distDir, { recursive: true });
if (fs.existsSync(stagingDir)) fs.rmSync(stagingDir, { recursive: true, force: true });
fs.mkdirSync(stagingDir, { recursive: true });

const buildHtml = require('./build-html');
buildHtml();

execSync('npx @tailwindcss/cli -i ./src/input.css -o ./output.css --minify', { cwd: rootDir, stdio: 'inherit' });
const generateChecksums = require('./generate-checksums');
generateChecksums();

const includeList = [
  'imsmanifest.xml',
  'COPYRIGHT.md',
  'CHECKSUMS.sha256',
  'index.html',
  'output.css',
  'vocabulary-slides.html',
  'images'
].filter(item => fs.existsSync(path.join(rootDir, item)));

function copyRecursive(src, dest) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const item of fs.readdirSync(src)) {
      if (item === '.DS_Store') continue;
      copyRecursive(path.join(src, item), path.join(dest, item));
    }
  } else {
    fs.copyFileSync(src, dest);
  }
}

for (const item of includeList) {
  copyRecursive(path.join(rootDir, item), path.join(stagingDir, item));
}

if (fs.existsSync(isoOutput)) fs.unlinkSync(isoOutput);
execSync(`hdiutil makehybrid -o "${isoOutput}" "${stagingDir}" -iso -joliet -default-volume-name "GSEA_ADAPTATION"`, { stdio: 'inherit' });

if (fs.existsSync(dmgOutput)) fs.unlinkSync(dmgOutput);
execSync(`hdiutil create -volname "GSEA_ADAPTATION" -srcfolder "${stagingDir}" -ov -format UDZO "${dmgOutput}"`, { stdio: 'inherit' });

fs.rmSync(stagingDir, { recursive: true, force: true });
console.log(`✅ Offline installers created in dist/.\n`);
