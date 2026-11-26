#!/usr/bin/env node
// sloplint: static checks for a single-file HTML artifact.
// Usage: node sloplint.mjs <file.html> [more.html ...] [--json]
// Exit 1 when a file has a Blocker, or a Default with no allow comment.
// No dependencies. Node 18+.

import { readFileSync } from 'node:fs';

const STOCK_FONTS = ['inter', 'roboto', 'poppins', 'montserrat', 'open sans', 'space grotesk'];
const PURPLE_HEX = ['667eea', '764ba2', '6366f1', '8b5cf6', '7c3aed', '4f46e5', 'a855f7', '9333ea', '6d28d9', '818cf8', 'c084fc', 'a78bfa'];
const STOCK_COPY = [
  'elevate your', 'seamless', 'unleash', 'unlock the power', 'supercharge', 'effortless',
  'game-chang', 'cutting-edge', 'next-generation', 'revolutioniz', 'to the next level',
  "in today's fast-paced", 'welcome to', 'one-stop', 'get started today', 'reimagined',
];
const GENERIC_TITLES = ['document', 'untitled', 'dashboard', 'app', 'page', 'home', 'artifact', 'index', 'demo', 'landing page'];
const EMOJI = /\p{Extended_Pictographic}/u;

const count = (s, re) => (s.match(re) || []).length;

function parse(html) {
  const css = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join('\n')
    + '\n' + [...html.matchAll(/\sstyle="([^"]*)"/gi)].map((m) => m[1]).join(';\n');
  const js = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]).join('\n');
  const text = html
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(style|script)[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ');
  const allows = new Map();
  for (const m of html.matchAll(/<!--\s*deckle-allow:\s*([a-z0-9-]+)\s+([\s\S]*?)\s*-->/g)) allows.set(m[1], m[2]);
  return { html, css, js, text, lower: text.toLowerCase(), allows };
}

const rules = [
  // ---------- Blockers ----------
  ['placeholder-text', 'blocker', (c) => /lorem ipsum|dolor sit amet/i.test(c.text) && 'Filler text found. Use real content.'],
  ['img-alt', 'blocker', (c) => {
    const n = count(c.html, /<img\b(?![^>]*\balt\s*=)[^>]*>/gi);
    return n && `${n} <img> without alt.`;
  }],
  ['focus-removed', 'blocker', (c) => /outline\s*:\s*(none|0)\b/i.test(c.css) && !/:focus-visible/i.test(c.css)
    && 'outline removed with no :focus-visible style.'],
  ['motion-unguarded', 'blocker', (c) => /@keyframes|animation(-name)?\s*:|transition\s*:/i.test(c.css)
    && !/prefers-reduced-motion/i.test(c.css + c.js) && 'Motion with no prefers-reduced-motion handling.'],
  ['hidden-at-rest', 'blocker', (c) => /opacity\s*:\s*0\s*(;|\}|$)/im.test(c.css) && /IntersectionObserver/.test(c.js)
    && 'Content starts at opacity 0 and waits for an observer. Start visible.'],
  ['no-page-background', 'blocker', (c) => !/(?:html|body)\b[^{}]*\{[^}]*\bbackground(?:-color)?\s*:/i.test(c.css)
    && 'No background on html or body. The host background will show through.'],
  ['storage-unguarded', 'blocker', (c) => /\b(localStorage|sessionStorage)\b/.test(c.js) && !/\btry\s*\{/.test(c.js)
    && 'Browser storage used without try/catch.'],
  ['no-viewport', 'blocker', (c) => !/<meta[^>]+name=["']viewport["']/i.test(c.html) && 'No viewport meta tag.'],

  // ---------- Defaults ----------
  ['stock-font', 'default', (c) => {
    const hits = new Set();
    for (const m of c.css.matchAll(/(?:font-family|font|--[\w-]*font[\w-]*)\s*:\s*([^;}]+)/gi)) {
      for (const f of STOCK_FONTS) {
        if (new RegExp(`(^|[\\s,"'])${f}([\\s,"']|$)`, 'i').test(m[1].split(',')[0])) hits.add(f);
      }
    }
    return hits.size && `Leading typeface is a stock pick: ${[...hits].join(', ')}.`;
  }],
  ['stock-purple', 'default', (c) => {
    const lc = c.css.toLowerCase();
    const hex = PURPLE_HEX.filter((h) => lc.includes('#' + h));
    const grad = [...lc.matchAll(/(?:linear|radial|conic)-gradient\([^;]*/g)].some((m) => /purple|indigo|violet/.test(m[0]));
    return (hex.length || grad) && `Stock purple/indigo palette${hex.length ? ` (#${hex.join(', #')})` : ''}.`;
  }],
  ['gradient-text', 'default', (c) => /background-clip\s*:\s*text/i.test(c.css) && 'Gradient-filled text.'],
  ['emoji-markers', 'default', (c) => {
    let n = 0;
    for (const m of c.html.matchAll(/<(h[1-6]|button|summary)\b[^>]*>([\s\S]*?)<\/\1>/gi)) if (EMOJI.test(m[2])) n++;
    for (const m of c.html.matchAll(/<li\b[^>]*>\s*(?:<[^>]+>\s*)*([^<]{0,4})/gi)) if (EMOJI.test(m[1])) n++;
    return n && `${n} emoji used as heading, button or list markers.`;
  }],
  ['eyebrow-stack', 'default', (c) => {
    const cls = count(c.html, /class="[^"]*\b(eyebrow|kicker|overline|pretitle|subheading-label)\b/gi);
    const blocks = c.css.split('}').filter((b) => /text-transform\s*:\s*uppercase/i.test(b) && /letter-spacing/i.test(b)).length;
    return (cls >= 3 || blocks >= 3) && `Tracked uppercase label pattern repeated (${Math.max(cls, blocks)} times).`;
  }],
  ['viewport-hero', 'default', (c) => /(?:min-)?height\s*:\s*100[sdl]?vh/i.test(c.css) && '100vh sizing. Size to content; use height:100% for a one-screen app.'],
  ['no-tokens', 'default', (c) => !/:root[^{]*\{[^}]*--[\w-]+\s*:/i.test(c.css) && 'No custom properties in :root. Write the plan as tokens first.'],
  ['theme-by-accident', 'default', (c) => !/prefers-color-scheme/i.test(c.css) && !/(^|[;{\s])color-scheme\s*:/i.test(c.css)
    && 'No dark handling and no explicit color-scheme. Support both themes or commit to one.'],
  ['theme-attr', 'default', (c) => /prefers-color-scheme/i.test(c.css) && !/\[data-theme/i.test(c.css)
    && 'prefers-color-scheme handled but [data-theme] is not.'],
  ['unpinned-cdn', 'default', (c) => {
    const bad = [];
    for (const m of c.html.matchAll(/(?:src|href)=["'](https?:\/\/[^"']+)["']/gi)) {
      const u = m[1];
      if (/@latest\b/.test(u)) bad.push(u);
      else if (/(unpkg\.com|cdn\.jsdelivr\.net\/npm)\//.test(u) && !/@\d+\.\d+\.\d+/.test(u)) bad.push(u);
      else if (/cdn\.tailwindcss\.com\/?(\?|$)/.test(u)) bad.push(u);
    }
    return bad.length && `Unpinned CDN URL: ${bad[0]}${bad.length > 1 ? ` (+${bad.length - 1})` : ''}`;
  }],
  ['stock-copy', 'default', (c) => {
    const hits = STOCK_COPY.filter((p) => c.lower.includes(p));
    return hits.length && `Stock phrases: ${hits.map((h) => `"${h}"`).join(', ')}.`;
  }],
  ['stock-names', 'default', (c) => /\b(John|Jane) Doe\b|\bAcme (Inc|Corp|Co)\b/i.test(c.text) && 'Placeholder names (John Doe, Acme).'],
  ['wide-unscrolled', 'default', (c) => /<(table|pre)\b/i.test(c.html) && !/overflow(-x)?\s*:\s*(auto|scroll)/i.test(c.css)
    && 'Table or <pre> with no overflow-x container.'],

  // ---------- Polish ----------
  ['centered-everything', 'polish', (c) => {
    const n = count(c.css, /text-align\s*:\s*center/gi);
    return n >= 4 && `text-align:center used ${n} times.`;
  }],
  ['shadow-everywhere', 'polish', (c) => {
    const n = count(c.css, /box-shadow\s*:(?!\s*none)/gi);
    return n >= 6 && `${n} box-shadow declarations. Pick the one element that earns it.`;
  }],
  ['glass', 'polish', (c) => /backdrop-filter\s*:\s*[^;]*blur/i.test(c.css) && 'Frosted glass effect.'],
  ['colour-budget', 'polish', (c) => {
    const hues = new Set();
    for (const m of c.css.matchAll(/#([0-9a-f]{6}|[0-9a-f]{3})\b/gi)) {
      let h = m[1];
      if (h.length === 3) h = [...h].map((x) => x + x).join('');
      const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
      const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min, l = (max + min) / 2;
      if (!d) continue;
      const s = d / (1 - Math.abs(2 * l - 1));
      if (s < 0.4 || l < 0.15 || l > 0.9) continue;
      const hue = 60 * (max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4);
      hues.add(Math.floor(((hue + 15) % 360) / 30));
    }
    return hues.size > 3 && `Saturated colours from ${hues.size} hue families. Name one or two colour moments.`;
  }],
  ['shouting', 'polish', (c) => {
    const n = count(c.text, /!/g);
    return n >= 3 && `${n} exclamation marks in the copy.`;
  }],
  ['raw-colours', 'polish', (c) => {
    const outside = c.css.replace(/:root[^{]*\{[^}]*\}/gi, '');
    const n = new Set((outside.match(/#[0-9a-f]{3,8}\b/gi) || []).map((h) => h.toLowerCase())).size;
    return n > 12 && `${n} distinct hex colours outside :root.`;
  }],
  ['dash-asides', 'polish', (c) => {
    const n = count(c.text, /—/g);
    const words = c.text.split(' ').length;
    return n >= 4 && n / words > 1 / 150 && `${n} em-dashes in ${words} words.`;
  }],
  ['title', 'polish', (c) => {
    const m = c.html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const t = m ? m[1].trim() : '';
    if (!t) return 'No <title>.';
    if (GENERIC_TITLES.includes(t.toLowerCase())) return `Generic title "${t}".`;
    if (/ [-–—|] |: /.test(t)) return `Title explains itself after a dash or colon: "${t}".`;
    return false;
  }],
];

function lint(file) {
  const ctx = parse(readFileSync(file, 'utf8'));
  const findings = [];
  for (const [id, tier, test] of rules) {
    const message = test(ctx);
    if (!message) continue;
    const reason = tier === 'default' ? ctx.allows.get(id) : undefined;
    const allowed = Boolean(reason && reason.trim().split(/\s+/).length >= 3);
    findings.push({ id, tier, message, allowed, reason: allowed ? reason : undefined });
  }
  const fails = findings.filter((f) => f.tier === 'blocker' || (f.tier === 'default' && !f.allowed));
  return { file, findings, ok: fails.length === 0 };
}

const args = process.argv.slice(2);
const asJson = args.includes('--json');
const files = args.filter((a) => !a.startsWith('--'));
if (!files.length) {
  console.error('Usage: node sloplint.mjs <file.html> [more.html ...] [--json]');
  process.exit(2);
}

const results = files.map(lint);
if (asJson) {
  console.log(JSON.stringify(results, null, 2));
} else {
  for (const r of results) {
    console.log(`\n${r.file}`);
    if (!r.findings.length) console.log('  clean');
    for (const f of r.findings) {
      const tag = f.tier.toUpperCase().padEnd(8);
      console.log(`  ${tag} ${f.id.padEnd(20)} ${f.message}${f.allowed ? `  [allowed: ${f.reason}]` : ''}`);
    }
    const n = (t) => r.findings.filter((f) => f.tier === t).length;
    console.log(`  ${n('blocker')} blocker, ${n('default')} default, ${n('polish')} polish: ${r.ok ? 'PASS' : 'FAIL'}`);
  }
}
process.exit(results.every((r) => r.ok) ? 0 : 1);
