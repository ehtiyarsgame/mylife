// Ufukta ne var: önümüzdeki yılda seni neler bekliyor? Oyuncunun merakını canlı tutan küçük bir pencere.
// Ücretsiz hâlinde yalnızca kaç şeyin yaklaştığı ve simgeleri görünür; ne oldukları bir ödüllü
// reklamla açılır. Uydurma bir kehanet değildir: her satır oyunun gerçekten hazırladığı bir şeye dayanır
// (sırada bekleyen hikâye kartları, ekonominin gidişi, sağlık, aile, sınav, şans).
import { cardById } from './events.js';
import { JOBS } from './careers.js';
import { CONFIG } from '../config.js';

// Sırası gelen hikâyeler, kartın başlığıyla
function chainLines(s) {
  const out = [];
  for (const c of s.chains || []) {
    if (c.at > s.age + 1) continue;
    const card = cardById(c.id);
    if (!card) continue;
    out.push({ icon: card.icon || '📜', vague: 'Yarım kalan bir hikâye', text: `Bir hikâye devam edecek: "${card.title}"` });
  }
  return out.slice(0, 2);
}

export function fortune(s) {
  const lines = [...chainLines(s)];
  const M = s.market?.next;
  if (M && s.age >= 18) {
    if (M.crisis) lines.push({ icon: '🌪️', vague: 'Ufukta kara bulutlar', text: 'Büyük bir ekonomik kriz kapıda: işler ve yatırımlar sarsılabilir.' });
    else if (M.cycle === 'ayi') lines.push({ icon: '📉', vague: 'Ekonomide bir kıpırtı', text: 'Ekonomi kararıyor: şirketler küçülebilir, borsa düşebilir.' });
    else if (M.cycle === 'boga') lines.push({ icon: '📈', vague: 'Ekonomide bir kıpırtı', text: 'Piyasa canlanıyor: yatırım ve ticaret için iyi bir yıl olabilir.' });
  }
  const j = s.career?.job;
  if (j && M && (M.cycle === 'ayi' || M.crisis) && !['memur', 'polis', 'ogretmen'].includes(j.id) && !JOBS[j.id]?.farm)
    lines.push({ icon: '💼', vague: 'İş yerinde fısıltılar', text: 'Şirkette küçülme söylentileri var: performansını yüksek tut.' });
  if (j && j.lastPerf !== undefined && j.lastPerf >= 70 && j.years >= 1)
    lines.push({ icon: '🎖️', vague: 'Biri seni fark etti', text: 'Yöneticin seni fark etti: terfi yakın olabilir.' });
  if (s.stats?.saglik < 35) lines.push({ icon: '🩺', vague: 'Vücudun bir şey söylüyor', text: 'Sağlığın sinyal veriyor: dinlenmezsen hastalanabilirsin.' });
  const P = s.rel?.partner;
  if (s.rel?.married && P && (P.love ?? 60) < 35) lines.push({ icon: '💔', vague: 'Evde bir gerginlik', text: 'Eşinle aran bozuk: ilgilenmezsen ayrılık gelebilir.' });
  const ea = s.age + 1;
  if (s.edu?.stage === 'orta' && ea === 13) lines.push({ icon: '📝', vague: 'Büyük bir gün', text: 'Lise sınavı yaklaşıyor: hazırlığın geleceğini belirleyecek.' });
  if (s.edu?.stage === 'lise' && ea === 17) lines.push({ icon: '📝', vague: 'Büyük bir gün', text: 'Üniversite sınavı yaklaşıyor: bir yıl boyunca çalışmalısın.' });
  if ((s.pity || 0) >= CONFIG.pityAfterYears - 1) lines.push({ icon: '✨', vague: 'Şans kapını çalabilir', text: 'Uzun zamandır şansın dönmedi: büyük bir fırsat yakında çıkabilir.' });
  const alive = s.family?.parents?.filter(p => p.alive) || [];
  if (alive.some(p => (p.age ?? 0) >= 75)) lines.push({ icon: '👵', vague: 'Ailende bir değişim', text: 'Anne-baban yaşlanıyor: onlarla vakit geçir, bakıma ihtiyaçları olabilir.' });
  return lines.slice(0, 4);
}
