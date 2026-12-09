// Instagram Reels / TikTok için Lifetide tanıtım videosu: oyunun kendisinden, kare kare.
//
//   node scripts/record-reel.mjs [tr|en]
//
// Sahneler: zar atılır ve hayat başlar → yıl ekranı ve "Ufukta" → komik bir olay kartı → gerçek bir
// mini oyun (üçlü eşleştir) → yetişkinlikte yıl sonu para özeti → kapanış kartı.
// Sayfanın saati elle sürülür (performance.now, Date.now, requestAnimationFrame, zamanlayıcılar): her
// karede tam 1/30 saniye ilerler, sonra ekran çekilir. CSS animasyonları kapalıdır, geçişleri video
// katmanı kendisi yapar. Ses: Glassgrain'in ses aracı (glassgrain/tools/reel-audio.mjs) aynı zaman
// çizelgesiyle müzik ve dokunma sesleri üretir. Çıktı store/video/lifetide-reel-<dil>.mp4, 1080x1920.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import puppeteer from 'puppeteer';

const LANG = process.argv.includes('en') ? 'en' : 'tr';
const ROOT = fileURLToPath(new URL('../', import.meta.url));
const OUT_DIR = path.join(ROOT, 'store/video');
const FRAMES = path.join(process.env.TEMP || '/tmp', `lifetide-reel-${LANG}`);
const OUT = path.join(OUT_DIR, `lifetide-reel-${LANG}.mp4`);
const FPS = 30;
const FFMPEG = process.env.FFMPEG || 'ffmpeg';
const AUDIO = path.join(ROOT, '../glassgrain/tools/reel-audio.mjs');

const T = {
  tr: { a: 'Her hayat<br>bir zarla başlar. 🎲', b: 'Her yıl yeni kararlar…<br><b>ufukta</b> neler var?', c: 'Bazen komik… 😅', d: 'Yüzlerce mini oyun.<br>Becerin önemli!', e: 'Para kolay kazanılmaz:<br>kira, fatura, sürprizler…',
    tag: 'Yaşamak istediğin hayatı oyna.', soon: 'Yakında Google Play\'de' },
  en: { a: 'Every life starts<br>with a roll of the dice. 🎲', b: 'New choices every year…<br>what\'s on the <b>horizon</b>?', c: 'Sometimes it\'s funny… 😅', d: 'Hundreds of mini-games.<br>Your skill matters!', e: 'Money doesn\'t come easy:<br>rent, bills, surprises…',
    tag: 'Play the life you want to live.', soon: 'Coming soon to Google Play' },
}[LANG];

// ——— küçük yerel sunucu (oyun ES modülleriyle çalışır, dosyadan açılmaz) ———
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2', '.ttf': 'font/ttf' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(ROOT, p);
  fs.readFile(f, (e, d) => { if (e) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); res.end(d); });
}).listen(0, '127.0.0.1');
await new Promise(r => server.on('listening', r));
const URL0 = `http://127.0.0.1:${server.address().port}/`;

fs.rmSync(FRAMES, { recursive: true, force: true });
fs.mkdirSync(FRAMES, { recursive: true });
fs.mkdirSync(OUT_DIR, { recursive: true });

const browser = await puppeteer.launch({ args: ['--no-sandbox', '--force-device-scale-factor=1'] });
const page = await browser.newPage();
await page.setViewport({ width: 360, height: 640, deviceScaleFactor: 3 });
page.on('pageerror', e => console.log('SAYFA HATASI', String(e)));
await page.evaluateOnNewDocument((lang) => {
  let now = 0; const epoch = Date.now();
  let rafQ = [], rafId = 0, timers = [], timerId = 0;
  window.__clock = {
    advance(ms) {
      const target = now + ms;
      for (;;) {
        timers.sort((a, b) => a.t - b.t);
        const t = timers[0];
        if (!t || t.t > target) break;
        timers.shift(); now = t.t;
        try { t.fn(...t.args); } catch (e) { console.error(e); }
        if (t.every) { t.t = now + t.every; timers.push(t); }
      }
      now = target;
      const q = rafQ; rafQ = [];
      for (const r of q) { try { r.fn(now); } catch (e) { console.error(e); } }
    },
  };
  performance.now = () => now;
  Date.now = () => epoch + now;
  window.requestAnimationFrame = (fn) => { rafQ.push({ id: ++rafId, fn }); return rafId; };
  window.cancelAnimationFrame = (id) => { rafQ = rafQ.filter((r) => r.id !== id); };
  window.setTimeout = (fn, d = 0, ...args) => { timers.push({ id: ++timerId, t: now + (+d || 0), fn, args }); return timerId; };
  window.clearTimeout = (id) => { timers = timers.filter((t) => t.id !== id); };
  window.setInterval = (fn, d = 0, ...args) => { timers.push({ id: ++timerId, t: now + (+d || 1), fn, args, every: +d || 1 }); return timerId; };
  window.clearInterval = window.clearTimeout;
  let s = 7 >>> 0;
  Math.random = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
  localStorage.clear();
  localStorage.setItem('hayatyolu.lang', lang);
}, LANG);
await page.goto(URL0, { waitUntil: 'load' });
for (let i = 0; i < 40; i++) await page.evaluate(() => window.__clock.advance(100));
await page.evaluate(() => document.fonts.ready);

// video katmanı: altyazı ve kapanış kartı; oyunun CSS animasyonları kapalı (saat elle sürülüyor)
const icon = 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(ROOT, 'icons/icon.svg')).toString('base64');
const mark = 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(ROOT, 'brand/ehtiyars-mark.svg')).toString('base64');
const word = 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(ROOT, 'icons/ehtiyars-wordmark.svg')).toString('base64');
await page.evaluate(({ icon, mark, word, T }) => {
  document.getElementById('eg-intro')?.remove();
  const st = document.createElement('style');
  st.textContent = `*, *::before, *::after { animation-duration: 0s !important; animation-delay: 0s !important; transition: none !important; }
    #reel-cap { position: fixed; left: 12px; right: 12px; bottom: 26px; z-index: 9999; text-align: center; padding: 11px 14px; border-radius: 18px;
      background: rgba(12,14,30,.88); box-shadow: 0 8px 24px rgba(0,0,0,.5); font: 800 21px/1.22 'Nunito', system-ui, sans-serif; color: #fff;
      opacity: 0; pointer-events: none; }
    #reel-cap b { color: #ffd166; }
    #reel-end { position: fixed; inset: 0; z-index: 10000; opacity: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px;
      pointer-events: none; background: radial-gradient(420px 520px at 50% 40%, #3b2f86, #0b0e1d 72%); }
    #reel-end .ic { width: 150px; height: 150px; border-radius: 34px; box-shadow: 0 16px 40px rgba(0,0,0,.55); }
    #reel-end h1 { margin: 8px 0 0; font: 900 46px/1 'Nunito', sans-serif; color: #fff; }
    #reel-end p { margin: 0; font: 700 18px 'Nunito', sans-serif; color: #c9c6ff; }
    #reel-end .soon { margin-top: 10px; padding: 9px 18px; border-radius: 999px; background: #fff; color: #1b1840; font: 800 15px 'Nunito', sans-serif; }
    #reel-end .studio { position: absolute; bottom: 46px; display: flex; align-items: center; gap: 10px; }
    #reel-end .studio img:first-child { width: 34px; height: 34px; } #reel-end .studio img:last-child { height: 15px; }`;
  document.head.appendChild(st);
  const cap = document.createElement('div'); cap.id = 'reel-cap'; document.body.appendChild(cap);
  const end = document.createElement('div'); end.id = 'reel-end';
  end.innerHTML = `<img class="ic" src="${icon}"><h1>Lifetide</h1><p>${T.tag}</p><div class="soon">${T.soon}</div><div class="studio"><img src="${mark}"><img src="${word}"></div>`;
  document.body.appendChild(end);
}, { icon, mark, word, T });

// ——— çekim altyapısı ———
let frame = 0;
const events = [];
const ev = (type, extra = {}) => events.push({ type, t: +(frame / FPS).toFixed(3), ...extra });
async function shot() {
  await page.evaluate(() => window.__clock.advance(1000 / 30));
  await page.screenshot({ path: path.join(FRAMES, String(frame++).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 92 });
}
async function hold(sec) { for (let i = 0; i < Math.round(sec * FPS); i++) await shot(); }
async function caption(html, fade = 0.3) {
  await page.evaluate((h) => { const c = document.getElementById('reel-cap'); c.innerHTML = h; }, html);
  const n = Math.round(fade * FPS);
  for (let i = 1; i <= n; i++) { await page.evaluate((o) => { document.getElementById('reel-cap').style.opacity = o; }, i / n); await shot(); }
}
async function captionOut(fade = 0.2) {
  const n = Math.round(fade * FPS);
  for (let i = n - 1; i >= 0; i--) { await page.evaluate((o) => { document.getElementById('reel-cap').style.opacity = o; }, i / n); await shot(); }
}
async function click(textOrSel, { within = 'body' } = {}) {
  const ok = await page.evaluate((q, within) => {
    const root = [...document.querySelectorAll(within)].pop() || document.body;
    const b = q.startsWith('css:') ? root.querySelector(q.slice(4)) : [...root.querySelectorAll('button')].find(e => e.offsetParent && e.textContent.includes(q));
    if (!b) return false; b.click(); return true;
  }, textOrSel, within);
  if (!ok) throw new Error('bulunamadı: ' + textOrSel);
  ev('tap');
}
// hayatı bir sonraki istenen yaşa sar (ekran dışında, tek karede)
async function liveUntil(age, job) {
  await page.evaluate(async (age, job) => {
    const A = await import('/js/ui/app.js'), Y = await import('/js/sim/year.js');
    const s = A.app.life;
    for (let n = 0; s.age < age && n < 60; n++) {
      if (job && s.age >= 22 && !s.career.job) Y.hireJob(s, job);
      while (Y.epLeft(s) > 0) { s.energy.value = 150; const w = Y.workNeed(s) > s.year.workDone ? 'mesai' : 'dinlen'; try { Y.performAction(s, w, 70); } catch { Y.performAction(s, 'dinlen', 60); } }
      let e, g = 0; while ((e = Y.nextEvent(s)) && g++ < 12) Y.resolveOption(s, e, 0, null);
      s.year.tasks?.forEach(t => { t.done = true; });
      Y.endYear(s);
    }
    s.energy.value = 150;
    A.save(); A.go('life'); window.scrollTo(0, 0);
  }, age, job);
}

// ——— sahneler ———
// 1) zar
// orta halli, şehirli bir aile: zengin başlangıç 'para kolay kazanılmaz' mesajıyla çelişir
await page.evaluate(async () => {
  const A = await import('/js/ui/app.js'), C = await import('/js/sim/character.js');
  A.app.meta.seenTutorial = true;
  for (let i = 1; i < 2000; i++) { const r = C.rollStart('reel' + i); if (r.wealth === 'orta' && r.place === 'sehir' && !r.rare) { A.app.meta.pendingRoll = { seed: 'reel' + i }; break; } }
  A.go('create');
});
await caption(T.a);
await hold(1.6);
await click(LANG === 'en' ? 'Boy' : 'Erkek');
await hold(1.0);
await click(LANG === 'en' ? 'Live this life' : 'Bu hayatı yaşa');
await hold(0.3);
await captionOut();

// 2) yıl ekranı, ufukta
await liveUntil(16);
// şans satırı ufukta görünsün (uzun süredir büyük bir olay yok)
await page.evaluate(async () => { const A = await import('/js/ui/app.js'); A.app.life.pity = 9; A.save(); A.go('life'); });
// 'Ufukta' satırı ekranın ortasına gelsin
await page.evaluate(() => { const el = [...document.querySelectorAll('.task')].find(e => e.textContent.includes('🔭')); el?.scrollIntoView({ block: 'center' }); });
await caption(T.b);
await hold(2.4);
await captionOut();

// 3) komik bir kart
await page.evaluate(async () => {
  const F = await import('/js/ui/flows.js'), E = await import('/js/sim/events.js');
  F.showEvent(E.cardById('oto_duzeltme'));
});
await hold(0.4);
await caption(T.c);
await hold(1.8);
await click('css:.opt', { within: '.sheet' });
await hold(1.8);
await click(LANG === 'en' ? 'Continue' : 'Devam', { within: '.sheet' });
await hold(0.2);
await captionOut();

// 4) mini oyun: üçlü eşleştir, gerçek hamlelerle
await page.evaluate(async () => { const MG = await import('/js/minigames/index.js'); MG.playMinigame('pazar_tezgahi3', { skill: 70, allowSkip: false, allowCancel: false }); });
await hold(0.6);
await click(LANG === 'en' ? 'Play' : 'Oyna', { within: '.mg' });
await hold(1.7);                                     // geri sayım
await caption(T.d);
for (let m = 0; m < 7; m++) {
  const sw = await page.evaluate(() => {
    const cells = [...document.querySelectorAll('.mg-stage button')]; const C = 7;
    const g = cells.map(c => c.textContent);
    const at = (x, y) => (x < 0 || y < 0 || x >= C || y >= C) ? null : g[y * C + x];
    const match = () => { for (let y = 0; y < C; y++) for (let x = 0; x < C; x++) { const v = at(x, y); if (!v) continue; if ((at(x + 1, y) === v && at(x + 2, y) === v) || (at(x, y + 1) === v && at(x, y + 2) === v)) return true; } return false; };
    for (let i = 0; i < C * C; i++) for (const j of [i + 1, i + C]) {
      if (j >= C * C || (j === i + 1 && i % C === C - 1)) continue;
      [g[i], g[j]] = [g[j], g[i]]; const ok = match(); [g[i], g[j]] = [g[j], g[i]];
      if (ok) return [i, j];
    }
    return null;
  });
  if (!sw) break;
  await page.evaluate(([i]) => document.querySelectorAll('.mg-stage button')[i].click(), sw); ev('tap'); await hold(0.25);
  await page.evaluate(([, j]) => document.querySelectorAll('.mg-stage button')[j].click(), sw); ev('tap'); await hold(0.75);
}
await captionOut();
await page.evaluate(() => document.querySelectorAll('.mg').forEach(e => e.remove()));

// 5) yetişkinlik: yıl sonu para özeti
await liveUntil(27, 'muhendis');
await page.evaluate(async () => {
  const A = await import('/js/ui/app.js'), Y = await import('/js/sim/year.js');
  const s = A.app.life;
  while (Y.epLeft(s) > 0) { s.energy.value = 150; Y.performAction(s, Y.workNeed(s) > s.year.workDone ? 'mesai' : 'dinlen', 75); }
  let e, g = 0; while ((e = Y.nextEvent(s)) && g++ < 12) Y.resolveOption(s, e, 0, null);
  s.year.tasks?.forEach(t => { t.done = true; });
  A.save(); A.go('life'); window.scrollTo(0, 0);
});
await hold(0.3);
await click(LANG === 'en' ? 'Finish the year' : 'Yılı tamamla');
await hold(0.4);
await page.evaluate(() => { const sh = [...document.querySelectorAll('.sheet')].pop(); if (sh) sh.scrollTop = sh.scrollHeight * 0.35; });
await caption(T.e);
await hold(2.6);
await captionOut();

// 6) kapanış
ev('endCard');
for (let i = 1; i <= 12; i++) { await page.evaluate((o) => { document.getElementById('reel-end').style.opacity = o; }, i / 12); await shot(); }
await hold(2.6);

console.log(`lifetide/${LANG}: ${frame} kare (${(frame / FPS).toFixed(1)} sn)`);
await browser.close();
server.close();

const silent = path.join(FRAMES, 'video.mp4');
execFileSync(FFMPEG, ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(FRAMES, '%05d.jpg'),
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '20', '-pix_fmt', 'yuv420p', silent], { stdio: 'inherit' });
const tl = path.join(FRAMES, 'timeline.json');
fs.writeFileSync(tl, JSON.stringify({ fps: FPS, frames: frame, duration: +(frame / FPS).toFixed(3), events }, null, 1));
const wav = path.join(FRAMES, 'audio.wav');
execFileSync(process.execPath, [AUDIO, tl, wav], { stdio: 'inherit' });
execFileSync(FFMPEG, ['-y', '-loglevel', 'error', '-i', silent, '-i', wav, '-c:v', 'copy', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11',
  '-ar', '48000', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', OUT], { stdio: 'inherit' });
console.log(OUT);
