const fs = require('fs');
const path = require('path');

const replacements = [
  { regex: /bg-slate-50/g, replacement: 'bg-slate-900/50' },
  { regex: /bg-white(?!(\/| text-slate-950))/g, replacement: 'bg-white/5' }, // bg-white but not bg-white/10 and not bg-white text-slate-950
  { regex: /text-gray-600/g, replacement: 'text-slate-400' },
  { regex: /text-gray-500/g, replacement: 'text-slate-500' },
  { regex: /text-gray-700/g, replacement: 'text-slate-300' },
  { regex: /text-gray-800/g, replacement: 'text-slate-200' },
  { regex: /text-gray-900/g, replacement: 'text-white' },
  { regex: /border-gray-100/g, replacement: 'border-white/10' },
  { regex: /border-gray-200/g, replacement: 'border-white/10' },
  { regex: /border-gray-800/g, replacement: 'border-white/5' },
  { regex: /text-primary/g, replacement: 'text-white' },
  { regex: /text-secondary/g, replacement: 'text-blue-500' },
  { regex: /bg-secondary/g, replacement: 'bg-blue-600' },
  { regex: /hover:bg-secondary/g, replacement: 'hover:bg-blue-600' },
  { regex: /hover:text-secondary/g, replacement: 'hover:text-blue-400' },
  { regex: /bg-primary/g, replacement: 'bg-transparent' }, // body already handles bg color
];

function processDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDir(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      let modified = content;
      for (const { regex, replacement } of replacements) {
        modified = modified.replace(regex, replacement);
      }
      
      // Some special cases
      modified = modified.replace(/hover:text-blue-500/g, 'hover:text-blue-400');
      modified = modified.replace(/border-blue-600\/30/g, 'border-blue-500/30');
      modified = modified.replace(/text-black/g, 'text-white');
      
      if (modified !== content) {
        fs.writeFileSync(fullPath, modified, 'utf8');
        console.log('Updated ' + fullPath);
      }
    }
  }
}

processDir('app');
// components is already updated mostly, but we can do it too.
processDir('components');

