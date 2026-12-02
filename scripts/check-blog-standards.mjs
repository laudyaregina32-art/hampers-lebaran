import fs from 'fs';
import path from 'path';

const blogDir = 'blog';
const files = fs.readdirSync(blogDir).filter(f => f.endsWith('.html')).sort();
const mainPages = [
  '../index.html',
  '../tentang.html',
  '../paket.html',
  '../portofolio.html',
  '../blog.html',
  '../faq.html',
  '../kontak.html'
];

const stopWords = new Set([
  'hampers', 'lebaran', 'dan', 'untuk', 'yang', 'di', 'dalam', 'dengan',
  'cara', 'tips', 'panduan', 'lengkap', 'idulfitri', 'idul', 'fitri',
  '2027', 'berbagai', 'kebutuhan', 'tetap', 'memilih', 'pemesanan', 'memesan'
]);

function coreTokens(str) {
  return [...new Set(
    str.toLowerCase()
      .replace(/—.*$/, '')
      .replace(/\|.*$/, '')
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter(w => w.length > 2 && !stopWords.has(w))
  )];
}

const blogHtml = fs.readFileSync('blog.html', 'utf8');
const sitemapXml = fs.existsSync('sitemap.xml') ? fs.readFileSync('sitemap.xml', 'utf8') : '';

const titles = new Map();
const h1s = new Map();
const tokenEntries = [];
let errors = 0;

for (const f of files) {
  const html = fs.readFileSync(path.join(blogDir, f), 'utf8');
  const title = (html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1]?.replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim() || '';
  const h1 = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1]?.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim() || '';

  // 1. Exact duplicate title / H1 check & disallow colons (:) in titles
  const ogTitle = (html.match(/<meta\s+property="og:title"\s+content="([^"]*)"/i) || [])[1]?.replace(/&amp;/g, '&').trim() || '';
  const twTitle = (html.match(/<meta\s+name="twitter:title"\s+content="([^"]*)"/i) || [])[1]?.replace(/&amp;/g, '&').trim() || '';
  const crumbTitle = (html.match(/<li><span aria-current="page">([\s\S]*?)<\/span><\/li>/i) || [])[1]?.replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim() || '';
  if (title.includes(':') || h1.includes(':') || ogTitle.includes(':') || twTitle.includes(':') || crumbTitle.includes(':')) {
    console.error(`[ERROR] Colon (:) found in title/heading/meta/breadcrumb of ${f}`);
    errors++;
  }
  for (const [, raw] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)) {
    try {
      const obj = JSON.parse(raw);
      const nodes = obj['@graph'] || [obj];
      for (const n of nodes) {
        if (n['@type'] === 'BlogPosting' && n.headline?.includes(':')) {
          console.error(`[ERROR] Colon (:) found in JSON-LD BlogPosting.headline of ${f}: "${n.headline}"`);
          errors++;
        }
        if (n['@type'] === 'BreadcrumbList' && Array.isArray(n.itemListElement)) {
          for (const el of n.itemListElement) {
            if (el.position === 3 && el.name?.includes(':')) {
              console.error(`[ERROR] Colon (:) found in JSON-LD BreadcrumbList item 3 of ${f}: "${el.name}"`);
              errors++;
            }
          }
        }
      }
    } catch {}
  }

  if (titles.has(title)) {
    console.error(`[ERROR] Duplicate <title> in ${f} and ${titles.get(title)}: "${title}"`);
    errors++;
  }
  titles.set(title, f);

  if (h1s.has(h1)) {
    console.error(`[ERROR] Duplicate <h1> in ${f} and ${h1s.get(h1)}: "${h1}"`);
    errors++;
  }
  h1s.set(h1, f);

  tokenEntries.push({ file: f, title, h1, tokens: coreTokens(`${h1} ${title}`) });

  // 2. Disallowed "Ringkasan Inti" & book emoji
  if (/Ringkasan\s+Inti/i.test(html.replace(/id="ringkasan-inti"/g, '').replace(/href="#ringkasan-inti"/g, ''))) {
    console.error(`[ERROR] Found "Ringkasan Inti" text in ${f} (must be "Ringkasan")`);
    errors++;
  }
  if (/&#128218;|📚/.test(html)) {
    console.error(`[ERROR] Found book emoji in ${f} (use SVG document icon)`);
    errors++;
  }

  // 3. Tag balance
  const divDiff = (html.match(/<div\b/g) || []).length - (html.match(/<\/div>/g) || []).length;
  const artDiff = (html.match(/<article\b/g) || []).length - (html.match(/<\/article>/g) || []).length;
  const secDiff = (html.match(/<section\b/g) || []).length - (html.match(/<\/section>/g) || []).length;
  if (divDiff || artDiff || secDiff) {
    console.error(`[ERROR] Unbalanced tags in ${f}: div=${divDiff}, article=${artDiff}, section=${secDiff}`);
    errors++;
  }

  // 4. Required main links & cross-blog link inside <article>
  const art = (html.match(/<article\b[^>]*>([\s\S]*?)<\/article>/) || [])[1] || '';
  const artHrefs = [...art.matchAll(/href="([^"]+)"/g)].map(m => m[1].split('#')[0].split('?')[0]);
  const missingMain = mainPages.filter(p => !artHrefs.includes(p));
  if (missingMain.length) {
    console.error(`[ERROR] ${f} missing main links inside <article>: ${missingMain.join(', ')}`);
    errors++;
  }
  const hasBlogCrossLink = artHrefs.some(h => h.endsWith('.html') && !h.startsWith('..') && h !== f);
  if (!hasBlogCrossLink) {
    console.error(`[ERROR] ${f} has no cross-link to another blog article inside <article>`);
    errors++;
  }

  // 5. Broken internal links check
  for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
    if (href.startsWith('http') || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) continue;
    const clean = href.split('#')[0].split('?')[0];
    const target = clean.startsWith('/') ? path.resolve('.', clean.slice(1)) : path.resolve(blogDir, clean);
    if (!fs.existsSync(target)) {
      console.error(`[ERROR] Broken internal link in ${f}: ${href}`);
      errors++;
    }
  }

  // 6. Related cards & Author Bio outside </article>
  const afterArt = html.slice(html.indexOf('</article>'));
  const cards = [...afterArt.matchAll(/<a href="([^"]+)" class="hl-related-card">([\s\S]*?)<\/a>/g)];
  const biosAfter = (afterArt.match(/class="hl-author-bio"/g) || []).length;
  if (cards.length !== 3 || biosAfter !== 1) {
    console.error(`[ERROR] ${f} bottom layout invalid: relatedCards=${cards.length}, authorBioAfterArticle=${biosAfter}`);
    errors++;
  }
  for (const [, href, inner] of cards) {
    const cat = (inner.match(/<p class="hl-related-card__cat">([\s\S]*?)<\/p>/) || [])[1] || '';
    const relTitle = (inner.match(/<p class="hl-related-card__title">([\s\S]*?)<\/p>/) || [])[1]?.replace(/\s+/g, ' ').trim() || '';
    const cta = (inner.match(/<span class="hl-related-card__cta">([\s\S]*?)<\/span>/) || [])[1] || '';
    if (relTitle.includes(':')) {
      console.error(`[ERROR] ${f} related card ${href} title contains colon (:): "${relTitle}"`);
      errors++;
    }
    if (/cluster|pilar|bull/i.test(cat) || !/\d{4}/.test(cat)) {
      console.error(`[ERROR] ${f} related card ${href} invalid cat meta: "${cat}"`);
      errors++;
    }
    if (cta.trim() !== 'Baca artikel &rarr;') {
      console.error(`[ERROR] ${f} related card ${href} invalid CTA: "${cta}"`);
      errors++;
    }
    if (!/loading="lazy"/.test(inner)) {
      console.error(`[ERROR] ${f} related card ${href} thumbnail missing loading="lazy"`);
      errors++;
    }
  }

  // 7. Listed in blog.html and sitemap.xml
  if (!blogHtml.includes(`blog/${f}`)) {
    console.error(`[ERROR] ${f} not linked in blog.html`);
    errors++;
  }
  if (sitemapXml && !sitemapXml.includes(`/blog/${f.replace('.html', '')}`) && !sitemapXml.includes(`/blog/${f}`)) {
    console.error(`[ERROR] ${f} not listed in sitemap.xml`);
    errors++;
  }
}

// 8. Intra-blog cannibalization similarity check
for (let i = 0; i < tokenEntries.length; i++) {
  for (let j = i + 1; j < tokenEntries.length; j++) {
    const a = tokenEntries[i];
    const b = tokenEntries[j];
    const shared = a.tokens.filter(t => b.tokens.includes(t));
    const jaccard = shared.length / (new Set([...a.tokens, ...b.tokens]).size || 1);
    if (jaccard >= 0.35 || shared.length >= 3) {
      console.error(`[ERROR] Potential keyword cannibalization (jaccard=${jaccard.toFixed(2)}, shared=[${shared.join(', ')}]): ${a.file} vs ${b.file}`);
      errors++;
    }
  }
}

// 9. No colons (:) in blog.html card titles
for (const [, cardTitle] of blogHtml.matchAll(/<h3 class="hl-card__title">([\s\S]*?)<\/h3>/g)) {
  const cleanCardTitle = cardTitle.replace(/\s+/g, ' ').trim();
  if (cleanCardTitle.includes(':')) {
    console.error(`[ERROR] Colon (:) found in blog.html card title: "${cleanCardTitle}"`);
    errors++;
  }
}

console.log(`Checked ${files.length} blog articles against all rules. Errors: ${errors}`);
if (errors > 0) process.exit(1);
