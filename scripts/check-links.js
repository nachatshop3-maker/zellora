// Static internal-link check: scans every tracked .html file for href="*.html"
// (or href="*.html?...") references and fails if the target file doesn't exist.
// Does not follow external links or JS-rendered navigation — it's a cheap CI
// guard against typo'd/renamed local links, not a full crawl.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const htmlFiles = fs.readdirSync(root).filter((f) => f.endsWith('.html'));

let errors = 0;
for (const file of htmlFiles) {
  const text = fs.readFileSync(path.join(root, file), 'utf8');
  const hrefRe = /href="([^"]+\.html)(\?[^"]*)?"/g;
  let m;
  while ((m = hrefRe.exec(text))) {
    const target = m[1];
    if (/^https?:\/\//.test(target)) continue;
    const targetPath = path.join(root, target);
    if (!fs.existsSync(targetPath)) {
      console.error(`${file}: broken link to ${target}`);
      errors++;
    }
  }
}

if (errors) {
  console.error(`\n${errors} broken internal link(s) found.`);
  process.exit(1);
}
console.log(`Checked ${htmlFiles.length} HTML files — no broken internal links.`);
