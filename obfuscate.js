const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const projectRoot = process.cwd();

function obfuscateFile(filePath) {
  const relativePath = path.relative(projectRoot, filePath);
  console.log(`Obfuscating ${relativePath}...`);
  execSync(`npx terser ${filePath} --output ${filePath} --mangle --compress`, { stdio: 'inherit' });
}

function processDirectory(dir) {
  fs.readdirSync(dir).forEach((item) => {
    const fullPath = path.join(dir, item);
    if (fs.statSync(fullPath).isDirectory()) {
      if (item !== 'node_modules' && item !== 'ios' && item !== 'android') {
        processDirectory(fullPath);
      }
    } else if (item.endsWith('.js') || item.endsWith('.jsx')) {
      obfuscateFile(fullPath);
    }
  });
}

processDirectory(projectRoot);