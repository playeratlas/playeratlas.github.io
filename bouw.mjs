// Bouwt index.html uit links.json. Gebruik: node bouw.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const c = JSON.parse(readFileSync(new URL('./links.json', import.meta.url)));
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const ICON = {
  youtube: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15.1V8.9l5.8 3.1-5.8 3.1z"/></svg>',
  video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M10 9.5v5l4.5-2.5z" fill="currentColor"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 2h-3.3v13.4a2.9 2.9 0 1 1-2.1-2.8V9.2a6.3 6.3 0 1 0 5.4 6.2V8.6a7.9 7.9 0 0 0 4.6 1.5V6.8a4.6 4.6 0 0 1-4.6-4.8z"/></svg>',
  gids: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 2.5h8l4 4v15H6z"/><path d="M14 2.5v4h4M9 12h6M9 16h6"/></svg>',
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>'
};
const knoppen = c.links.filter(l => !l.uit).map(l => `  <a class="btn${l.hoofd ? ' main' : ''}" href="${esc(l.href)}" rel="noopener">
    ${ICON[l.type] || ICON.link}
    <span><b>${esc(l.titel)}</b><small>${esc(l.sub || '')}</small></span><span class="arr">→</span>
  </a>`).join('\n');
const host = c.url.replace(/^https?:\/\//, '').replace(/\/$/, '').toUpperCase();
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(c.titel)} · Links</title>
<meta name="description" content="${esc(c.intro)}">
<meta property="og:title" content="${esc(c.titel)} · ${esc(c.intro.split('.')[0])}.">
<meta property="og:description" content="${esc(c.intro)}">
<meta property="og:image" content="${esc(c.url)}logo.png">
<meta property="og:url" content="${esc(c.url)}">
<meta name="theme-color" content="#F1E6CF">
<link rel="icon" href="logo.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=DM+Sans:wght@400;600&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box}html,body{margin:0;background:#F1E6CF;color:#17452F;font-family:"DM Sans",system-ui,sans-serif}
body{min-height:100vh;display:flex;justify-content:center;padding:44px 20px 40px}main{width:100%;max-width:460px;text-align:center}
.logo{width:120px;height:120px;border-radius:50%;display:block;margin:0 auto 22px;border:4px solid #17452F}h1{margin:0}h1 img{width:min(360px,92%);height:auto}
.tag{font-family:"Alfa Slab One",serif;font-size:21px;color:#B93522;margin:16px 0 8px}.sub{color:#3F5D4C;font-size:16px;line-height:1.5;margin:0 0 28px}
a.btn{display:flex;align-items:center;gap:14px;width:100%;margin:0 0 12px;padding:16px 18px;border:2px solid #17452F;border-radius:14px;background:#FBF4E4;color:#17452F;text-decoration:none;text-align:left}
a.btn:hover,a.btn:focus-visible{border-color:#B93522;outline:none}a.btn.main{background:#B93522;border-color:#B93522;color:#FFF8E8}a.btn.main small{color:#FFF8E8}
a.btn svg{flex:0 0 26px;width:26px;height:26px}a.btn b{display:block;font:400 19px/1.15 "Alfa Slab One",serif}a.btn small{display:block;color:#3F5D4C;font-size:14px;margin-top:3px}a.btn .arr{margin-left:auto}
footer{margin-top:26px;color:#3F5D4C;font-size:13px}
</style>
</head>
<body>
<main>
  <img class="logo" src="logo.png" alt="${esc(c.titel)} logo" width="96" height="96">
  <h1><img src="woordmerk.png" alt="${esc(c.titel)}"></h1>
  <p class="tag">${esc(c.tagline)}</p>
  <p class="sub">${esc(c.intro)}</p>
${knoppen}
  <footer>${esc(c.titel)}</footer>
</main>
</body>
</html>
`;
writeFileSync(new URL('./index.html', import.meta.url), html);
console.log(`index.html gebouwd: ${c.links.filter(l => !l.uit).length} knoppen`);
