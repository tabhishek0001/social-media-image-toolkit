const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const homepage = read('index.html');
const app = read('assets/js/app.js');
const css = read('assets/css/style.css');
const sitemap = read('sitemap.xml');
const pages = [
  'instagram-image-resizer',
  'facebook-image-resizer',
  'linkedin-image-resizer',
  'youtube-thumbnail-maker',
  'batch-social-image-resizer',
  'custom-social-image-resizer'
];
assert.match(homepage, /rel="canonical"/i, 'homepage canonical missing');
assert.match(homepage, /name="robots" content="index,follow"/i, 'homepage indexability missing');
assert.match(homepage, /seo-directory/, 'homepage landing-page directory missing');
assert.match(homepage, /social-image-toolkit-theme/, 'persistent theme initialization missing');
assert.match(app, /applyDeepLink/, 'preset deep-link support missing');
assert.match(app, /social-image-toolkit-theme/, 'persistent theme support missing');
assert.match(app, /drawText\(cctx,d\.w,d\.h\)/, 'batch export must include text overlays');
assert.match(css, /--accent:#6658e8/, 'Student Calculator violet accent missing');
assert.match(css, /prefers-reduced-motion/, 'reduced-motion support missing');
assert.match(css, /max-width:700px/, 'mobile layout missing');
const ids = [...homepage.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
assert.equal(ids.length, new Set(ids).size, 'duplicate homepage IDs detected');
const referencedIds = [...app.matchAll(/\$\('([^']+)'\)/g)].map(match => match[1]);
const missingIds = [...new Set(referencedIds)].filter(id => !ids.includes(id));
assert.deepEqual(missingIds, [], 'JavaScript references missing homepage IDs');
const titles = new Set();
const canonicals = new Set();
for (const slug of pages) {
  const file = path.join(root, slug, 'index.html');
  assert.ok(fs.existsSync(file), slug + ' landing page missing');
  const html = fs.readFileSync(file, 'utf8');
  const title = (html.match(/<title>(.*?)<\/title>/i) || [])[1];
  const canonical = (html.match(/<link rel="canonical" href="([^"]+)"/i) || [])[1];
  assert.ok(title, slug + ' title missing');
  assert.ok(canonical, slug + ' canonical missing');
  assert.match(html, /name="robots" content="index,follow"/i, slug + ' is not indexable');
  assert.match(html, /application\/ld\+json/, slug + ' structured data missing');
  assert.match(html, /FAQPage/, slug + ' FAQ schema missing');
  assert.match(html, /WebApplication/, slug + ' WebApplication schema missing');
  assert.match(html, /\.\.\/\?preset=/, slug + ' editor deep link missing');
  assert.match(html, /More social image tools/, slug + ' related links missing');
  assert.ok(!titles.has(title), 'duplicate SEO title: ' + title);
  assert.ok(!canonicals.has(canonical), 'duplicate canonical: ' + canonical);
  titles.add(title);
  canonicals.add(canonical);
  assert.match(sitemap, new RegExp(slug + '/'), slug + ' missing from sitemap');
}
assert.equal((sitemap.match(/<loc>/g) || []).length, pages.length + 1, 'unexpected sitemap URL count');
console.log('Validation passed: homepage, editor hooks, theme, batch overlays, ' + pages.length + ' SEO pages and sitemap.');
