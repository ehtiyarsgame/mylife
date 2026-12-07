// Yeni türlerden oyunlar: birleştir, üçlü eşleştir, köprü kur, boru döndür, karşıdan karşıya geç.
import { B } from '../core/i18n.js';
import { mergeGame, match3Game, bridgeGame, pipeGame, crossGame } from './engines5.js';

const J = (...ids) => ids.map(x => 'job:' + x);

// ——— BİRLEŞTİR ———
mergeGame({ id: 'fidan_buyut', name: B('Fidandan Çiftliğe', 'Seed to Farm'), icon: '🌳', at: ['bahce', 'tarla', ...J('ciftci', 'ziraatmuh')], tags: ['tarim'], chain: ['🌱', '🌿', '🪴', '🌳', '🍎', '🧺', '🚜', '🏡'], hue: 90, bg: '#1c2a1c' });
mergeGame({ id: 'para_birlestir', name: B('Servet Merdiveni', 'Wealth Ladder'), icon: '💰', at: ['isletme', 'piyasa', ...J('bankaci', 'yatirimci', 'muhasebeci')], tags: ['ticaret'], chain: ['🪙', '💵', '💰', '🏦', '🏢', '🏙️', '🌍'], hue: 45, bg: '#1e2a22' });
mergeGame({ id: 'kod_birlestir', name: B('Kod Derle', 'Compile the Code'), icon: '💾', at: ['kodlama', ...J('yazilimci')], tags: ['teknik'], chain: ['🔤', '📝', '📄', '📦', '💾', '🖥️', '🚀'], hue: 200, bg: '#141c2e' });
mergeGame({ id: 'tarif_birlestir', name: B('Mutfak Zinciri', 'Kitchen Chain'), icon: '🍳', at: ['ev_isi', ...J('garson')], tags: ['is'], chain: ['🌾', '🥣', '🍞', '🥪', '🍱', '🎂', '🏆'], hue: 20, bg: '#2a1e18' });
mergeGame({ id: 'insaat_birlestir', name: B('Şehir Kur', 'Build a City'), icon: '🏙️', at: J('muhendis', 'isci', 'cirak'), tags: ['teknik'], chain: ['🪨', '🧱', '🏚️', '🏠', '🏢', '🏙️', '🌆'], hue: 260, bg: '#1e1e30' });
mergeGame({ id: 'kariyer_merdiveni', name: B('Kariyer Merdiveni', 'Career Ladder'), icon: '🎓', at: ['etut', 'dershane', 'uni_ders'], tags: ['zihin'], chain: ['📚', '✏️', '🎓', '💼', '📈', '🏆', '👑'], hue: 300, bg: '#24183a' });

// ——— ÜÇLÜ EŞLEŞTİR ———
match3Game({ id: 'pazar_tezgahi3', name: B('Pazar Tezgâhı', 'Market Stall'), icon: '🍅', at: ['pazar_isi', 'bakkal', 'piyasa', ...J('ciftci')], tags: ['ticaret'], items: ['🍅', '🍆', '🥒', '🍋', '🍇', '🍊'], bg: '#2a2018' });
match3Game({ id: 'ilac_rafi3', name: B('İlaç Rafı', 'Pharmacy Shelf'), icon: '💊', at: J('eczaci', 'hemsire', 'doktor'), tags: ['saglik'], items: ['💊', '💉', '🩹', '🧴', '🌡️', '🩺'], bg: '#162a34' });
match3Game({ id: 'sekerci3', name: B('Şekerci Dükkânı', 'Sweet Shop'), icon: '🍭', at: ['arkadas', 'oyuncak', 'zeka_oyun'], tags: ['sosyal'], items: ['🍬', '🍭', '🍫', '🧁', '🍩', '🍪'], bg: '#2e1a2e' });
match3Game({ id: 'devre_parcalari3', name: B('Devre Kutusu', 'Parts Bin'), icon: '🔌', at: ['tamir', 'fen', ...J('muhendis', 'yazilimci')], tags: ['teknik'], items: ['🔌', '💡', '🔋', '⚙️', '🧲', '📟'], bg: '#18202e' });
match3Game({ id: 'kitap_rafi3', name: B('Kitap Rafı', 'Bookshelf'), icon: '📚', at: ['kitap', ...J('ogretmen', 'gazeteci', 'tercuman')], tags: ['dil'], items: ['📕', '📗', '📘', '📙', '📓', '📔'], bg: '#2a2218' });
match3Game({ id: 'kiyafet_reyonu3', name: B('Kıyafet Reyonu', 'Clothes Rack'), icon: '👗', at: ['bakim', 'isletme', ...J('tasarimci')], tags: ['sanat'], items: ['👗', '👕', '👖', '🧥', '👟', '🧢'], bg: '#2a1a28' });

// ——— KÖPRÜ KUR ———
bridgeGame({ id: 'iskele_kur', name: B('İskele Kur', 'Scaffold Bridge'), icon: '🏗️', at: J('muhendis', 'isci', 'cirak'), tags: ['teknik'], player: '👷', goal: '🏗️', beam: '#d8a020', bg: '#1e2636', ground: '#5a5f70' });
bridgeGame({ id: 'dere_gecidi', name: B('Dereden Geç', 'Cross the Stream'), icon: '🌉', at: ['kosu', 'tatil', 'bahce'], tags: ['spor'], player: '🧒', goal: '🌳', beam: '#8a5a2a', bg: '#1e3a40', ground: '#4a6a3a' });
bridgeGame({ id: 'kariyer_koprusu', name: B('Sınav Köprüsü', 'Exam Bridge'), icon: '🎓', at: ['uni_ders', 'etut', 'acik_lise'], tags: ['zihin'], player: '🧑‍🎓', goal: '🎓', beam: '#7c9cff', bg: '#1a1a34', ground: '#3a3a5a' });
bridgeGame({ id: 'keci_koprusu', name: B('Keçi Köprüsü', 'Goat Bridge'), icon: '🐐', at: J('ciftci'), tags: ['tarim'], player: '🐐', goal: '🌾', beam: '#a07040', bg: '#263a2a', ground: '#6a5a3a', fallText: B('Keçi dereye düştü, ama yüzmeyi biliyormuş 🐐💦', 'The goat fell in the stream, luckily it can swim 🐐💦') });

// ——— BORU DÖNDÜR ———
pipeGame({ id: 'su_tesisati', name: B('Su Tesisatı', 'Plumbing'), icon: '🚰', at: ['tamir', ...J('cirak', 'isci')], tags: ['teknik'], src: '💧', dst: '🚿', flow: '#4da3ff' });
pipeGame({ id: 'devre_kablo', name: B('Devreyi Tamamla', 'Complete the Circuit'), icon: '💡', at: ['fen', ...J('muhendis', 'yazilimci')], tags: ['teknik'], src: '🔋', dst: '💡', flow: '#ffd23f', pipe: '#5a6070' });
pipeGame({ id: 'sulama_borusu', name: B('Sulama Kanalı', 'Irrigation Channel'), icon: '🌾', at: ['tarla', 'bahce', ...J('ciftci', 'ziraatmuh')], tags: ['tarim'], src: '🏞️', dst: '🌾', flow: '#4da3ff', bg: '#1c2a1c' });
pipeGame({ id: 'veri_hatti', name: B('Veri Hattı', 'Data Line'), icon: '🌐', at: ['kodlama', ...J('yazilimci')], tags: ['teknik'], src: '🖥️', dst: '🌐', flow: '#7ee081', bg: '#101826' });
pipeGame({ id: 'dogalgaz_hatti', name: B('Doğalgaz Hattı', 'Gas Line'), icon: '🔥', at: J('muhendis', 'cirak'), tags: ['teknik'], src: '🔥', dst: '🏠', flow: '#ff8a3d' });

// ——— KARŞIDAN KARŞIYA ———
crossGame({ id: 'okul_yolu', name: B('Okul Yolu', 'Road to School'), icon: '🏫', at: ['arkadas', 'kosu', 'oyuncak'], tags: ['sosyal'], player: '🧒', goal: '🏫', cars: ['🚗', '🚌', '🚕'] });
crossGame({ id: 'tavuk_karsiya', name: B('Tavuk Neden Karşıya Geçti?', 'Why Did the Chicken Cross?'), icon: '🐔', at: ['tarla', 'bahce', ...J('ciftci')], tags: ['tarim'], player: '🐔', goal: '🌽', cars: ['🚜', '🛵', '🚚'], road: '#6a5a3a', okText: B('Mısıra ulaştı! 🌽', 'Reached the corn! 🌽') });
crossGame({ id: 'kurye_cadde', name: B('Kalabalık Cadde', 'Busy Avenue'), icon: '📦', at: J('kurye'), tags: ['is'], player: '🏃', goal: '📦', cars: ['🚗', '🚌', '🚛'] });
crossGame({ id: 'yasli_gecir', name: B('Teyzeyi Karşıya Geçir', 'Help Grandma Cross'), icon: '👵', at: ['hayir', 'gonullu', 'aile'], tags: ['sosyal'], player: '👵', goal: '🏥', cars: ['🚗', '🚕', '🛵'], okText: B('Teyze dua etti 🙏', 'Grandma blessed you 🙏') });
crossGame({ id: 'polis_trafik', name: B('Yaya Geçidi Nöbeti', 'Crossing Duty'), icon: '🚦', at: J('polis'), tags: ['is'], player: '👮', goal: '🚦', cars: ['🚗', '🏍️', '🚐'] });
