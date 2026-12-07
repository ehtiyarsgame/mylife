// Yeni oyun türleri: birleştir (2048), üçlü eşleştir, köprü kur, boru döndür, karşıdan karşıya geç.
// Her motor bir tema nesnesiyle (t) çağrılır ve ayrı bir oyun kaydeder; puan 0–100 döner.
import { register } from './engine.js';
import { h } from '../ui/dom.js';
import { clamp, sleep } from '../core/util.js';
import { B } from '../core/i18n.js';

const pct = v => Math.round(clamp(v, 0, 100));
const base = t => ({ spec: t, id: t.id, name: t.name, icon: t.icon, tags: t.tags, at: t.at, ages: t.ages });
// Parmak kaydırma yönü: 'l' 'r' 'u' 'd' ya da null
function swipeDir(dx, dy) {
  if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return null;
  return Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'r' : 'l') : (dy > 0 ? 'd' : 'u');
}

// 1) BİRLEŞTİR — aynı iki parçayı kaydırarak birleştir, bir üst seviyeye çıkar (2048 tarzı).
// t.chain: seviyeler (emoji), küçükten büyüğe.
export function mergeGame(t) {
  register({
    ...base(t),
    how: t.how || [B('Parmağını kaydır: bütün parçalar o yöne kayar.', 'Swipe: every tile slides that way.'),
      B('Aynı iki parça çarpışınca birleşip bir üst seviyeye çıkar:', 'Two equal tiles that collide merge into the next level:') + ' ' + t.chain.slice(0, 5).join('→'),
      B('Süre bitmeden en yükseğe ulaş. Tahta dolarsa oyun biter.', 'Reach the highest level before time runs out. A full board ends the game.')],
    play(stage, api) {
      return new Promise(resolve => {
        const N = 4, g = Array(N * N).fill(-1);
        let best = 0, merges = 0, over = false;
        const goal = clamp(Math.round(4 - api.diff * 1.2 + api.ease * 1.5), 3, t.chain.length - 1);   // ulaşılacak seviye
        const cells = Array.from({ length: N * N }, () => h('div', { style: { borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '30px', position: 'relative', transition: 'transform .12s, background .12s', aspectRatio: '1' } }));
        const board = h('div', { style: { display: 'grid', gridTemplateColumns: `repeat(${N}, 1fr)`, gap: '8px', padding: '10px', background: t.bg || '#1b2036', borderRadius: '18px', touchAction: 'none', userSelect: 'none' } }, ...cells);
        const goalEl = h('div.center.small.muted', {}, B('Hedef: ', 'Goal: ') + t.chain[goal]);
        stage.replaceChildren(h('div.col', { style: { gap: '10px', margin: 'auto 0' } }, goalEl, board, h('div.center.tiny.muted', {}, B('Kaydır ← → ↑ ↓', 'Swipe ← → ↑ ↓'))));
        const hue = lv => `hsl(${(lv * 47 + (t.hue || 20)) % 360} 55% ${clamp(26 + lv * 5, 26, 52)}%)`;
        const spawn = () => {
          const free = g.map((v, i) => v < 0 ? i : -1).filter(i => i >= 0);
          if (!free.length) return;
          const i = api.rng.pick(free); g[i] = api.rng.chance(0.85) ? 0 : 1;
          cells[i].style.transform = 'scale(.6)'; requestAnimationFrame(() => { cells[i].style.transform = ''; });
        };
        const draw = () => g.forEach((v, i) => {
          cells[i].textContent = v < 0 ? '' : t.chain[v];
          cells[i].style.background = v < 0 ? 'rgba(255,255,255,.05)' : hue(v);
        });
        const lineIdx = (dir, k) => Array.from({ length: N }, (_, j) => dir === 'l' ? k * N + j : dir === 'r' ? k * N + (N - 1 - j) : dir === 'u' ? j * N + k : (N - 1 - j) * N + k);
        const move = dir => {
          let moved = false;
          for (let k = 0; k < N; k++) {
            const idx = lineIdx(dir, k), vals = idx.map(i => g[i]).filter(v => v >= 0), out = [];
            for (let j = 0; j < vals.length; j++) {
              if (j + 1 < vals.length && vals[j] === vals[j + 1] && vals[j] < t.chain.length - 1) {
                const nv = vals[j] + 1; out.push(nv); j++; merges++;
                if (nv > best) { best = nv; if (best >= goal) api.good(B('Hedefe ulaştın!', 'Goal reached!') + ' ' + t.chain[best]); else api.good(t.chain[nv]); }
              } else out.push(vals[j]);
            }
            idx.forEach((i, j) => { const v = out[j] ?? -1; if (g[i] !== v) moved = true; g[i] = v; });
          }
          return moved;
        };
        const stuck = () => g.every(v => v >= 0) && !g.some((v, i) => (i % N < N - 1 && g[i + 1] === v) || (i + N < N * N && g[i + N] === v));
        const finish = () => { if (over) return; over = true; timer.stop(); resolve(pct(best / goal * 85 + Math.min(15, merges))); };
        const act = dir => {
          if (over || !dir) return;
          if (move(dir)) { spawn(); api.sfx.tick?.(); }
          draw(); api.setScore(t.chain[best]);
          if (best >= t.chain.length - 1 || stuck()) setTimeout(finish, 400);
        };
        let sx = 0, sy = 0;
        board.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; });
        board.addEventListener('pointerup', e => act(swipeDir(e.clientX - sx, e.clientY - sy)));
        const key = e => act({ ArrowLeft: 'l', ArrowRight: 'r', ArrowUp: 'u', ArrowDown: 'd' }[e.key]);
        window.addEventListener('keydown', key); api.onCleanup(() => window.removeEventListener('keydown', key));
        spawn(); spawn(); draw(); api.setScore(t.chain[0]);
        const timer = api.timerLoop(t.seconds || 60, finish);
      });
    },
  });
}

// 2) ÜÇLÜ EŞLEŞTİR — yan yana iki parçanın yerini değiştir, aynıdan üç ve fazlası dizilince patlar.
export function match3Game(t) {
  register({
    ...base(t),
    how: t.how || [B('Bir parçaya dokun, sonra yanındakine: yer değiştirirler.', 'Tap a tile, then its neighbour: they swap.'),
      B('Aynıdan üç ya da fazlası yan yana ya da üst üste gelince patlar.', 'Three or more in a row or column pop.'),
      B('Zincirleme patlamalar ekstra puan!', 'Chain reactions score extra!')],
    play(stage, api) {
      return new Promise(resolve => {
        const C = 7, R = 7, K = t.items.length;
        const kinds = Math.min(K, api.diff > 0.55 ? 6 : 5);
        let g = [], sel = -1, cleared = 0, busy = false, over = false;
        const goal = Math.round(60 + api.diff * 50 - api.ease * 15);
        const rnd = () => api.rng.int(0, kinds - 1);
        const at = (x, y) => (x < 0 || y < 0 || x >= C || y >= R) ? -9 : g[y * C + x];
        for (let i = 0; i < C * R; i++) { let v; do { v = rnd(); g[i] = v; } while ((i % C >= 2 && g[i - 1] === v && g[i - 2] === v) || (i >= 2 * C && g[i - C] === v && g[i - 2 * C] === v)); }
        const cells = Array.from({ length: C * R }, (_, i) => h('button', { style: { aspectRatio: '1', fontSize: '24px', border: 'none', borderRadius: '10px', background: 'rgba(255,255,255,.06)', transition: 'transform .15s, opacity .2s', padding: 0 }, onclick: () => tap(i) }));
        const board = h('div', { style: { display: 'grid', gridTemplateColumns: `repeat(${C}, 1fr)`, gap: '4px', padding: '8px', background: t.bg || '#1d1830', borderRadius: '16px', touchAction: 'manipulation' } }, ...cells);
        const info = h('div.center.small.muted', {}, '');
        stage.replaceChildren(h('div.col', { style: { gap: '10px', margin: 'auto 0' } }, info, board));
        const draw = () => { g.forEach((v, i) => { cells[i].textContent = v < 0 ? '' : t.items[v]; cells[i].style.outline = i === sel ? '3px solid #ffd23f' : 'none'; cells[i].style.opacity = v < 0 ? 0 : 1; }); info.textContent = `${cleared} / ${goal}`; api.setScore(`${cleared}`); };
        const findMatches = () => {
          const m = new Set();
          for (let y = 0; y < R; y++) for (let x = 0; x < C; x++) {
            const v = at(x, y); if (v < 0) continue;
            if (at(x + 1, y) === v && at(x + 2, y) === v) { m.add(y * C + x); m.add(y * C + x + 1); m.add(y * C + x + 2); }
            if (at(x, y + 1) === v && at(x, y + 2) === v) { m.add(y * C + x); m.add((y + 1) * C + x); m.add((y + 2) * C + x); }
          }
          return m;
        };
        const hasMove = () => {
          for (let i = 0; i < C * R; i++) for (const j of [i + 1, i + C]) {
            if (j >= C * R || (j === i + 1 && i % C === C - 1)) continue;
            [g[i], g[j]] = [g[j], g[i]]; const ok = findMatches().size > 0; [g[i], g[j]] = [g[j], g[i]];
            if (ok) return true;
          }
          return false;
        };
        const collapse = async () => {
          let combo = 0;
          for (;;) {
            const m = findMatches(); if (!m.size) break;
            combo++; cleared += m.size * (combo > 1 ? 2 : 1);
            m.forEach(i => { cells[i].style.transform = 'scale(1.3)'; });
            combo > 1 ? api.good(B('Zincir x', 'Chain x') + combo) : api.good(t.good || B('Patladı!', 'Pop!'));
            await sleep(170);
            m.forEach(i => { g[i] = -1; cells[i].style.transform = ''; });
            for (let x = 0; x < C; x++) {
              const col = []; for (let y = R - 1; y >= 0; y--) if (g[y * C + x] >= 0) col.push(g[y * C + x]);
              for (let y = R - 1, k = 0; y >= 0; y--, k++) g[y * C + x] = k < col.length ? col[k] : rnd();
            }
            draw(); await sleep(140);
          }
          if (!hasMove()) { g = g.map(() => rnd()); draw(); api.feedback(B('Karıştırıldı', 'Shuffled')); }
        };
        const tap = async i => {
          if (busy || over) return;
          if (sel < 0) { sel = i; draw(); return; }
          const a = sel; sel = -1;
          const adj = (Math.abs(a - i) === 1 && Math.floor(a / C) === Math.floor(i / C)) || Math.abs(a - i) === C;
          if (!adj) { sel = i; draw(); return; }
          busy = true;
          [g[a], g[i]] = [g[i], g[a]]; draw(); await sleep(130);
          if (!findMatches().size) { [g[a], g[i]] = [g[i], g[a]]; api.bad(t.bad || B('Olmadı', 'No match')); draw(); }
          else await collapse();
          busy = false;
          if (cleared >= goal * 1.6) finish();
        };
        const finish = () => { if (over) return; over = true; timer.stop(); resolve(pct(cleared / goal * 100)); };
        draw();
        const timer = api.timerLoop(t.seconds || 50, finish);
      });
    },
  });
}

// 3) KÖPRÜ KUR — basılı tut, çubuk uzasın; bırakınca devrilir. Karşı platforma tam yetişmeli.
export function bridgeGame(t) {
  register({
    ...base(t),
    how: t.how || [B('Ekrana basılı tut: köprü uzar.', 'Hold the screen: the bridge grows.'),
      B('Bırakınca köprü karşıya devrilir. Kısa ya da uzun olursa düşersin!', 'Release and it tips over. Too short or too long and you fall!'),
      B('Platformun ortasındaki kırmızı noktaya denk getirirsen MÜKEMMEL.', 'Land on the red dot in the middle for PERFECT.')],
    play(stage, api) {
      return new Promise(resolve => {
        const cv = api.canvas(); const { ctx } = cv;
        const target = 8; let done = 0, perfect = 0, lives = 3, over = false;
        let x0 = 0, pw = 0, gap = 0, nw = 0, len = 0, phase = 'idle', ang = 0, walk = 0, fall = 0, holding = false;
        const newRound = () => {
          const W = cv.W;
          pw = W * 0.2; gap = W * api.rng.float(0.15, 0.45 + api.diff * 0.15); nw = W * clamp(api.rng.float(0.08, 0.2) - api.diff * 0.04, 0.05, 0.2);
          len = 0; ang = 0; walk = 0; fall = 0; phase = 'idle';
        };
        newRound();
        const down = () => { if (phase === 'idle' && !over) { phase = 'grow'; holding = true; } };
        const up = () => { if (phase === 'grow') { phase = 'tip'; holding = false; } };
        cv.c.addEventListener('pointerdown', down); window.addEventListener('pointerup', up);
        api.onCleanup(() => window.removeEventListener('pointerup', up));
        const finish = () => { if (over) return; over = true; stop(); timer.stop(); resolve(pct(done / target * 85 + perfect * 3)); };
        const stop = api.loop(dt => {
          const W = cv.W, H = cv.H, gy = H * 0.68;
          const grow = (W * 0.55) * (0.9 + api.diff * 0.6) * (1 - api.ease * 0.25);
          if (phase === 'grow') len = Math.min(len + grow * dt, W * 0.95);
          if (phase === 'tip') { ang = Math.min(Math.PI / 2, ang + dt * 5); if (ang >= Math.PI / 2) phase = 'walk'; }
          const end = pw + len, a = pw + gap, b = pw + gap + nw;
          const ok = end >= a && end <= b;
          if (phase === 'walk') {
            walk += dt * W * 0.6;
            const stopAt = ok ? a + nw / 2 : end;
            if (walk >= stopAt - 14) {
              if (ok) {
                done++; const p = Math.abs(end - (a + nw / 2)) < nw * 0.12;
                if (p) { perfect++; api.good(t.perfect || B('MÜKEMMEL!', 'PERFECT!')); } else api.good(t.okText || B('Geçtin!', 'Made it!'));
                api.setScore(`${done}/${target}`);
                if (done >= target) { finish(); return; }
                phase = 'shift'; walk = 0;
              } else { phase = 'fall'; api.bad(t.fallText || B('Düştün!', 'You fell!')); lives--; }
            }
          }
          if (phase === 'fall') { fall += dt * H * 1.2; if (fall > H) { if (lives <= 0) { finish(); return; } newRound(); } }
          if (phase === 'shift') newRound();
          // çizim
          ctx.fillStyle = t.bg || '#1c2540'; ctx.fillRect(0, 0, W, H);
          ctx.fillStyle = t.ground || '#3a3f55'; ctx.fillRect(0, gy, pw, H - gy); ctx.fillRect(pw + gap, gy, nw, H - gy);
          ctx.fillStyle = '#ff5b5b'; ctx.fillRect(pw + gap + nw / 2 - 4, gy, 8, 5);
          ctx.save(); ctx.translate(pw, gy); ctx.rotate(-Math.PI / 2 + ang);
          ctx.fillStyle = t.beam || '#d8b46a'; ctx.fillRect(0, -3, len, 6); ctx.restore();
          ctx.font = '30px serif'; ctx.textAlign = 'center';
          const px = phase === 'walk' || phase === 'fall' ? Math.min(walk, W) : pw - 18;
          ctx.fillText(t.player || '🚶', px, gy - 6 + (phase === 'fall' ? fall : 0));
          ctx.font = '26px serif'; ctx.fillText(t.goal || '🏁', pw + gap + nw / 2, gy - 34);
          ctx.fillStyle = '#fff'; ctx.font = '14px sans-serif'; ctx.textAlign = 'left'; ctx.fillText('❤️'.repeat(Math.max(0, lives)), 10, 22);
          if (holding) { ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillText(B('bırak…', 'release…'), W / 2, 40); }
        });
        api.setScore(`0/${target}`);
        const timer = api.timerLoop(t.seconds || 45, finish);
      });
    },
  });
}

// 4) BORU DÖNDÜR — parçalara dokunarak döndür, kaynaktan hedefe kesintisiz bir yol kur.
export function pipeGame(t) {
  register({
    ...base(t),
    how: t.how || [B('Bir parçaya dokun: 90° döner.', 'Tap a piece: it turns 90°.'),
      B(`Soldaki ${t.src || '💧'} kaynağından sağdaki ${t.dst || '🚿'} hedefine kesintisiz bir yol kur.`, `Build an unbroken path from ${t.src || '💧'} on the left to ${t.dst || '🚿'} on the right.`),
      B('Bağlanınca akış başlar, yeni bölüm gelir.', 'When connected the flow starts and a new puzzle comes.')],
    play(stage, api) {
      return new Promise(resolve => {
        const N = api.diff > 0.6 ? 6 : 5;
        // parça yönleri: bit 1 üst, 2 sağ, 4 alt, 8 sol
        const rot = m => ((m << 1) | (m >> 3)) & 15;
        let tiles = [], src = 0, dst = 0, solved = 0, over = false;
        const cv = api.canvas(); const { ctx } = cv;
        const build = () => {
          // soldan sağa rastgele bir yol yürü
          tiles = Array(N * N).fill(0);
          let y = api.rng.int(0, N - 1), x = 0; src = y; const path = [[x, y]];
          while (x < N - 1) {
            const opts = [[1, 0]]; if (y > 0) opts.push([0, -1]); if (y < N - 1) opts.push([0, 1]);
            const [dx, dy] = api.rng.pick(opts.concat([[1, 0]]));
            const nx = x + dx, ny = y + dy;
            if (path.some(([a, b]) => a === nx && b === ny)) { x++; path.push([x, y]); continue; }
            x = nx; y = ny; path.push([x, y]);
          }
          dst = y;
          const dirOf = (a, b) => b[0] > a[0] ? 2 : b[0] < a[0] ? 8 : b[1] > a[1] ? 4 : 1;
          const opp = d => ({ 1: 4, 4: 1, 2: 8, 8: 2 })[d];
          path.forEach((p, i) => {
            let m = 0;
            m |= i === 0 ? 8 : opp(dirOf(path[i - 1], p));
            m |= i === path.length - 1 ? 2 : dirOf(p, path[i + 1]);
            tiles[p[1] * N + p[0]] = m;
          });
          for (let i = 0; i < N * N; i++) if (!tiles[i]) tiles[i] = api.rng.pick([5, 10, 3, 6, 12, 9, 7, 11, 13, 14]);
          for (let i = 0; i < N * N; i++) for (let k = api.rng.int(1, 3); k > 0; k--) tiles[i] = rot(tiles[i]);
        };
        const flow = () => {
          const seen = new Set(); const st = [src * N];
          if (!(tiles[src * N] & 8)) return seen;
          seen.add(src * N);
          while (st.length) {
            const i = st.pop(), x = i % N, y = (i / N) | 0, m = tiles[i];
            for (const [bit, nx, ny, back] of [[1, x, y - 1, 4], [2, x + 1, y, 8], [4, x, y + 1, 1], [8, x - 1, y, 2]]) {
              if (!(m & bit) || nx < 0 || ny < 0 || nx >= N || ny >= N) continue;
              const j = ny * N + nx; if (seen.has(j) || !(tiles[j] & back)) continue;
              seen.add(j); st.push(j);
            }
          }
          return seen;
        };
        let wet = new Set(), wait = 0;
        build(); wet = flow();
        cv.c.addEventListener('pointerdown', e => {
          if (over || wait > 0) return;
          const r = cv.c.getBoundingClientRect(), s = Math.min(cv.W, cv.H - 40) / N, ox = (cv.W - s * N) / 2, oy = 40;
          const x = Math.floor((e.clientX - r.left - ox) / s), y = Math.floor((e.clientY - r.top - oy) / s);
          if (x < 0 || y < 0 || x >= N || y >= N) return;
          tiles[y * N + x] = rot(tiles[y * N + x]); api.sfx.tick?.();
          wet = flow();
          const end = dst * N + N - 1;
          if (wet.has(end) && (tiles[end] & 2)) { solved++; api.good(t.okText || B('Akış başladı!', 'It flows!')); api.setScore(String(solved)); wait = 0.9; }
        });
        const finish = () => { if (over) return; over = true; stop(); timer.stop(); resolve(pct(solved / (api.diff > 0.6 ? 3 : 4) * 100)); };
        const stop = api.loop(dt => {
          if (wait > 0) { wait -= dt; if (wait <= 0) { build(); wet = flow(); } }
          const W = cv.W, H = cv.H, s = Math.min(W, H - 40) / N, ox = (W - s * N) / 2, oy = 40;
          ctx.fillStyle = t.bg || '#18202e'; ctx.fillRect(0, 0, W, H);
          ctx.font = '22px serif'; ctx.textAlign = 'center';
          ctx.fillText(t.src || '💧', ox - 14 < 12 ? 12 : ox - 14, oy + src * s + s / 2 + 8);
          ctx.fillText(t.dst || '🚿', Math.min(W - 12, ox + N * s + 14), oy + dst * s + s / 2 + 8);
          for (let i = 0; i < N * N; i++) {
            const x = ox + (i % N) * s, y = oy + ((i / N) | 0) * s, m = tiles[i], c = [x + s / 2, y + s / 2];
            ctx.fillStyle = 'rgba(255,255,255,.05)'; ctx.fillRect(x + 2, y + 2, s - 4, s - 4);
            ctx.strokeStyle = wet.has(i) ? (t.flow || '#4da3ff') : (t.pipe || '#8a93a6'); ctx.lineWidth = s * 0.22; ctx.lineCap = 'round';
            ctx.beginPath();
            if (m & 1) { ctx.moveTo(...c); ctx.lineTo(c[0], y); }
            if (m & 2) { ctx.moveTo(...c); ctx.lineTo(x + s, c[1]); }
            if (m & 4) { ctx.moveTo(...c); ctx.lineTo(c[0], y + s); }
            if (m & 8) { ctx.moveTo(...c); ctx.lineTo(x, c[1]); }
            ctx.stroke();
          }
          ctx.fillStyle = '#fff'; ctx.font = '14px sans-serif'; ctx.fillText(B('Çözülen: ', 'Solved: ') + solved, W / 2, 22);
        });
        api.setScore('0');
        const timer = api.timerLoop(t.seconds || 60, finish);
      });
    },
  });
}

// 5) KARŞIDAN KARŞIYA — şeritlerde araçlar akar; doğru anda ilerle, karşı tarafa geç.
export function crossGame(t) {
  register({
    ...base(t),
    how: t.how || [B('Ekrana dokun: bir şerit ileri gidersin.', 'Tap: you move one lane forward.'),
      B(`Şeritlerdeki ${(t.cars || ['🚗']).join(' ')} çarpmasın! Çarparsan başa dönersin.`, `Don't get hit by ${(t.cars || ['🚗']).join(' ')}! If you do, you go back to the start.`),
      B('Karşıya ne kadar çok geçersen o kadar iyi.', 'Cross as many times as you can.')],
    play(stage, api) {
      return new Promise(resolve => {
        const cv = api.canvas(); const { ctx } = cv;
        const L = 5 + (api.diff > 0.5 ? 1 : 0); let row = 0, crossed = 0, hits = 0, over = false, flash = 0;
        const lanes = Array.from({ length: L }, (_, i) => ({
          dir: i % 2 ? -1 : 1, speed: api.rng.float(0.18, 0.32) * (0.8 + api.diff * 0.9) * (1 - api.ease * 0.25),
          cars: Array.from({ length: api.rng.int(2, 3) }, (_, k) => ({ x: k / 3 + api.rng.float(0, 0.15), e: api.rng.pick(t.cars || ['🚗', '🚙', '🚕']) })),
        }));
        const px = 0.5;
        cv.c.addEventListener('pointerdown', () => {
          if (over) return;
          row++; api.sfx.tick?.();
          if (row > L) { crossed++; row = 0; api.good(t.okText || B('Karşıya geçtin!', 'Made it across!')); api.setScore(String(crossed)); }
        });
        const goal = 5;
        const finish = () => { if (over) return; over = true; stop(); timer.stop(); resolve(pct(crossed / goal * 100 - hits * 6)); };
        const stop = api.loop(dt => {
          const W = cv.W, H = cv.H, lh = H / (L + 2);
          ctx.fillStyle = t.bg || '#2a2f3a'; ctx.fillRect(0, 0, W, H);
          ctx.fillStyle = t.safe || '#3a6a3a'; ctx.fillRect(0, H - lh, W, lh); ctx.fillRect(0, 0, W, lh);
          ctx.font = `${Math.round(lh * 0.6)}px serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(t.goal || '🏫', W / 2, lh / 2);
          lanes.forEach((ln, i) => {
            const y = H - lh * (i + 2);
            ctx.fillStyle = t.road || '#3b3f4a'; ctx.fillRect(0, y, W, lh - 2);
            for (const c of ln.cars) {
              c.x += ln.dir * ln.speed * dt; if (c.x > 1.15) c.x = -0.15; if (c.x < -0.15) c.x = 1.15;
              ctx.save(); ctx.translate(c.x * W, y + lh / 2); if (ln.dir < 0) ctx.scale(-1, 1); ctx.fillText(c.e, 0, 0); ctx.restore();
              if (row === i + 1 && Math.abs(c.x - px) < 0.09) { row = 0; hits++; flash = 0.4; api.bad(t.hitText || B('Dikkat! Başa döndün.', 'Careful! Back to the start.')); }
            }
          });
          const y = row === 0 ? H - lh / 2 : row > L ? lh / 2 : H - lh * (row + 1) + lh / 2;
          ctx.fillText(t.player || '🧒', px * W, y);
          if (flash > 0) { flash -= dt; ctx.fillStyle = `rgba(255,60,60,${flash})`; ctx.fillRect(0, 0, W, H); }
        });
        api.setScore('0');
        const timer = api.timerLoop(t.seconds || 40, finish);
      });
    },
  });
}
