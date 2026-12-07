// Geri çağıran bildirimler: oyundan çıkınca, enerji dolduğunda ve bir gün uğramazsan telefona
// kısa bir hatırlatma düşer. Yalnızca uygulamada çalışır (tarayıcıda sessizce hiçbir şey yapmaz).
// İzin ilk yıl bittikten sonra bir kez istenir: oyuncu oyunu tanımadan izin istemek reddettirir.
import { secondsToFull } from './energy.js';
import { T } from './i18n.js';

const LN = () => window.Capacitor?.isNativePlatform?.() ? window.Capacitor.Plugins?.LocalNotifications : null;
const ENERGY_ID = 101, DAY_ID = 102;

// Bildirim metinleri: her seferinde biri, aynısı üst üste gelmesin diye sırayla
const ENERGY_LINES = [
  ['⚡ Enerjin doldu!', '{ad} seni bekliyor. Bu yıl neler olacak?'],
  ['⚡ Enerji tamam', '{ad} için yeni bir yıl başlamak üzere. Kararlar seni bekliyor.'],
  ['🎮 Hazırsın', 'Enerjin dolu: birkaç mini oyun, birkaç karar… {ad} sana güveniyor.'],
];
const DAY_LINES = [
  ['🔭 Ufukta yeni şeyler var', '{ad} için önümüzde neler var? Bir bak.'],
  ['📬 Seni özledik', '{ad} bir gündür kararını bekliyor. Hayat durmuyor!'],
  ['🃏 Yeni kartlar', '{ad} için yeni olaylar sırada. Ne seçeceksin?'],
];
let turn = 0;
const fill = (s, name) => T(s).replace('{ad}', name || '');

export async function askPermissionOnce(meta) {
  const ln = LN();
  if (!ln || meta.notifAsked) return;
  meta.notifAsked = true;
  try { await ln.requestPermissions(); } catch {}
}

// Uygulama arka plana geçerken çağrılır
export async function scheduleReturn(life, meta) {
  const ln = LN();
  if (!ln || !life || life.dead) return;
  try {
    const perm = await ln.checkPermissions();
    if (perm.display !== 'granted') return;
    await ln.cancel({ notifications: [{ id: ENERGY_ID }, { id: DAY_ID }] });
    const list = [];
    const full = secondsToFull(life.energy, meta);
    turn = (turn + 1) % 3;
    if (full > 60) {
      const [title, body] = ENERGY_LINES[turn];
      list.push({ id: ENERGY_ID, title: T(title), body: fill(body, life.name), schedule: { at: new Date(Date.now() + full * 1000), allowWhileIdle: true } });
    }
    const [t2, b2] = DAY_LINES[turn];
    list.push({ id: DAY_ID, title: T(t2), body: fill(b2, life.name), schedule: { at: new Date(Date.now() + Math.max(full * 1000 + 3600e3, 22 * 3600e3)), allowWhileIdle: true } });
    await ln.schedule({ notifications: list });
  } catch (e) { console.warn('bildirim kurulamadı', e); }
}

// Oyuna dönünce bekleyen hatırlatmalar silinir
export async function clearReturn() {
  const ln = LN();
  if (!ln) return;
  try { await ln.cancel({ notifications: [{ id: ENERGY_ID }, { id: DAY_ID }] }); } catch {}
}
