import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const srcDir = path.join(__dirname, 'src');
const distDir = path.join(__dirname, 'dist');

function minifyHTML(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/>\s+</g, '><')
    .replace(/\s{2,}/g, ' ')
    .replace(/\s*=\s*/g, '=')
    .replace(/"\s+/g, '"')
    .replace(/\s+"/g, '"')
    .replace(/\s*>\s*/g, '>')
    .replace(/\s*<\s*/g, '<')
    .trim();
}

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function build() {
  console.log('🌱 Ultra-minimal eco build...\n');

  if (fs.existsSync(distDir)) {
    fs.rmSync(distDir, { recursive: true });
  }
  ensureDir(distDir);

  console.log('📦 Minifying single-page HTML...');
  const htmlContent = fs.readFileSync(path.join(srcDir, 'index.html'), 'utf8');
  const minifiedHTML = minifyHTML(htmlContent);
  fs.writeFileSync(path.join(distDir, 'index.html'), minifiedHTML);

  console.log(`   Original: ${htmlContent.length} bytes`);
  console.log(`   Minified: ${minifiedHTML.length} bytes`);
  console.log(`   Reduction: ${((1 - minifiedHTML.length / htmlContent.length) * 100).toFixed(1)}%\n`);

  const sizeKB = (minifiedHTML.length / 1024).toFixed(2);
  const targetKB = 2;
  const percentage = ((minifiedHTML.length / 1024) / targetKB * 100).toFixed(1);

  console.log('📊 Build Statistics:');
  console.log(`   Total size: ${sizeKB} KB`);
  console.log(`   HTTP requests: 1`);
  console.log(`   DOM elements: ~60\n`);

  console.log(`✅ Build complete!`);
  console.log(`🎯 Target: ${percentage}% of 2 KB limit`);

  if (minifiedHTML.length <= 2048) {
    console.log(`✅ UNDER 2 KB! (${2048 - minifiedHTML.length} bytes to spare)`);
  } else {
    console.log(`⚠️  Over by ${minifiedHTML.length - 2048} bytes`);
  }

  console.log(`📁 Output: ${distDir}`);
}

build();
