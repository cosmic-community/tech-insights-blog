const fs = require('fs');
const path = require('path');

const scriptTag = '<script src="/dashboard-console-capture.js"></script>';
const outDir = path.join(process.cwd(), '.next', 'server', 'pages');

function injectScript(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  if (!content.includes(scriptTag)) {
    const injected = content.replace('</head>', `${scriptTag}</head>`);
    fs.writeFileSync(filePath, injected);
    console.log(`Injected console capture script into ${filePath}`);
  }
}

function processDirectory(dir) {
  if (!fs.existsSync(dir)) return;
  
  const files = fs.readdirSync(dir);
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      processDirectory(filePath);
    } else if (file.endsWith('.html')) {
      injectScript(filePath);
    }
  });
}

processDirectory(outDir);
console.log('Console capture script injection complete');