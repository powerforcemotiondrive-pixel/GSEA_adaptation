#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const rootDir = path.resolve(__dirname, '..');
const outputFile = path.join(rootDir, 'CHECKSUMS.sha256');

function getFileHash(filePath) {
  const fileBuffer = fs.readFileSync(filePath);
  const hashSum = crypto.createHash('sha256');
  hashSum.update(fileBuffer);
  return hashSum.digest('hex');
}

function scanFiles(dir, baseDir = '') {
  let results = [];
  for (const file of fs.readdirSync(dir)) {
    if (file.startsWith('.') || file === 'node_modules') continue;
    const fullPath = path.join(dir, file);
    const relPath = path.join(baseDir, file);
    const stat = fs.statSync(fullPath);
    if (stat && stat.isDirectory()) {
      results = results.concat(scanFiles(fullPath, relPath));
    } else {
      results.push(relPath);
    }
  }
  return results;
}

function generateChecksums() {
  const targetFiles = [
    'imsmanifest.xml',
    'COPYRIGHT.md',
    'index.html',
    'vocabulary-slides.html',
    'output.css'
  ];

  if (fs.existsSync(path.join(rootDir, 'images'))) {
    scanFiles(path.join(rootDir, 'images'), 'images').sort().forEach(f => targetFiles.push(f));
  }

  const lines = [
    '# ============================================================================',
    '# ENAC GSEA Adaptation Course — Cryptographic SHA-256 Manifest',
    '# Author & Pedagogical Architect: Phil PARRIS (Département LH / LAN)',
    '# © 2026 Phil PARRIS. All Rights Reserved.',
    '# Generated: ' + new Date().toISOString(),
    '# ============================================================================',
    ''
  ];

  for (const relPath of targetFiles) {
    const fullPath = path.join(rootDir, relPath);
    if (fs.existsSync(fullPath)) {
      lines.push(`${getFileHash(fullPath)}  ${relPath}`);
    }
  }

  fs.writeFileSync(outputFile, lines.join('\n') + '\n', 'utf8');
  console.log(`✓ Generated SHA-256 manifest (${lines.length - 8} files signed).`);
  return outputFile;
}

if (require.main === module) {
  generateChecksums();
}

module.exports = generateChecksums;
