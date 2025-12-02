const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'node_modules', '@google', 'generative-ai', 'dist', 'generative-ai.js');

if (fs.existsSync(filePath)) {
  let content = fs.readFileSync(filePath, 'utf8');
  content = content.replace(/require\(["']node:fs["']\)/g, "{}");
  fs.writeFileSync(filePath, content, 'utf8');
  console.log('✅ Patched @google/generative-ai');
}
