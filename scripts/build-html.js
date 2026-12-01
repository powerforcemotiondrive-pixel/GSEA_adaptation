#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const rootDir = path.resolve(__dirname, '..');
const templatePath = path.join(rootDir, 'src', 'template.html');
const jsDir = path.join(rootDir, 'src', 'js');
const outputPath = path.join(rootDir, 'index.html');

function validateHtmlAttributes(filePath) {
  if (!fs.existsSync(filePath)) return true;
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');
  const errors = [];

  for (let idx = 0; idx < lines.length; idx++) {
    const line = lines[idx];
    const stripped = line.replace(/\$\{[^}]+\}/g, 'EXPR');
    const matches = stripped.match(/<[a-zA-Z0-9\-]+[^>]*\b[a-zA-Z0-9\-]+="[^"<>]*>/g);
    if (matches) {
      matches.forEach(tag => {
        errors.push({ line: idx + 1, snippet: tag.trim() });
      });
    }
  }

  if (errors.length > 0) {
    const relPath = path.relative(rootDir, filePath);
    console.error(`\n❌ FATAL HTML SYNTAX ERROR detected in [${relPath}]:`);
    errors.forEach(err => {
      console.error(`   Line ${err.line}: Unclosed attribute quote before '>'`);
      console.error(`   Snippet: ${err.snippet}`);
    });
    return false;
  }
  return true;
}

function buildHtml() {
  console.log('🏗️  Compiling index.html from src/ modules...');

  if (!fs.existsSync(templatePath)) {
    console.error(`✗ Error: Template not found at ${templatePath}`);
    process.exit(1);
  }

  const templateContent = fs.readFileSync(templatePath, 'utf8');
  const jsFiles = fs.readdirSync(jsDir).filter(file => file.endsWith('.js')).sort();

  for (const file of jsFiles) {
    const filePath = path.join(jsDir, file);
    try {
      execSync(`node -c "${filePath}"`, { stdio: 'pipe' });
    } catch (err) {
      console.error(`\n❌ FATAL SYNTAX ERROR in src/js/${file}:`, err.stderr ? err.stderr.toString() : err.message);
      process.exit(1);
    }
    if (!validateHtmlAttributes(filePath)) process.exit(1);
  }

  if (!validateHtmlAttributes(templatePath)) process.exit(1);

  let combinedJs = '';
  jsFiles.forEach(file => {
    const content = fs.readFileSync(path.join(jsDir, file), 'utf8');
    console.log(`    ✓ [${file}] (${content.split('\n').length} lines)`);
    combinedJs += content + '\n';
  });

  const placeholder = '  <!-- INLINE_APP_SCRIPTS -->\n';
  if (!templateContent.includes(placeholder)) {
    console.error(`✗ Error: Placeholder not found in ${templatePath}`);
    process.exit(1);
  }

  const outputHtml = templateContent.replace(placeholder, combinedJs);
  fs.writeFileSync(outputPath, outputHtml, 'utf8');
  console.log(`✓ index.html successfully compiled (${outputHtml.split('\n').length} lines).\n`);
}

if (require.main === module) {
  buildHtml();
}

module.exports = buildHtml;
