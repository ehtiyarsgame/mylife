// Beceri paketi: her mesleğe ve dar havuzlu eylemlere el, göz, refleks ve zamanlama isteyen yeni oyunlar.
// Soru-cevap değil; işin kendisi: kaynak dikişi, ameliyat dikişi, vinç dengesi, fren refleksi,
// tesisat labirenti, harç kıvamı… Hepsi denenmiş motorlardan türetilir, her biri ayrı bir oyundur.
import { B } from '../core/i18n.js';
import { catchGame, whackGame, timingGame, stackGame } from './engines.js';
import { fillGame, balanceGame, aimGame } from './engines2.js';
import { flappyGame, jumpGame, snakeGame, breakoutGame, reactGame, mazeGame, rhythmGame, dodgeGame } from './engines3.js';
import { mashGame, throwGame, sliceGame, traceGame } from './engines4.js';

const J = (...ids) => ids.map(x => 'job:' + x);

// ———————————————— SAĞLIK ————————————————
traceGame({ id: 'ameliyat_dikisi', name: B('Ameliyat Dikişi', 'Surgical Stitches'), icon: '🪡', at: J('doktor', 'dishekimi'), tags: ['saglik'], shapes: ['zikzak', 'dalga', 'sarmal'], ink: '#ff8a9a', okText: B('Temiz dikiş, iz kalmaz!', 'Clean stitches, no scar!') });
reactGame({ id: 'defibrilator', name: B('Şok Ver!', 'Defibrillate!'), icon: '⚡', at: J('doktor', 'hemsire'), tags: ['saglik'], wait: '💓', go: '⚡', fake: '📈', waitText: B('Ritmi izle… doğru anı bekle', 'Watch the rhythm… wait for the moment'), goText: B('ŞOK!', 'SHOCK!'), bg: '#0d2430' });
balanceGame({ id: 'serum_askisi', name: B('Serum Taşı', 'Carry the IV Drip'), icon: '💧', at: J('hemsire'), tags: ['saglik'], item: '💉💊🩹', base: '👩‍⚕️', plate: '#9ad0ff', fall: B('İlaçlar koridora saçıldı! 💊💊', 'Pills all over the corridor! 💊💊') });
fillGame({ id: 'surup_olc', name: B('Şurup Ölç', 'Measure the Syrup'), icon: '🥄', at: J('eczaci', 'hemsire'), cup: '🥄', color: '#d0553a', tags: ['saglik'], perfect: B('Tam 5 ml!', 'Exactly 5 ml!'), spill: B('Kaşık taştı, yapış yapış 🍯', 'The spoon overflowed, sticky! 🍯') });
catchGame({ id: 'hap_ayikla', name: B('Hap Bandı', 'Pill Conveyor'), icon: '💊', at: J('eczaci'), tags: ['saglik'], basket: '🫙', good: ['💊', '💊', '💊'], bad: ['🍬', '🧷'], bg: '#1d3a4a' });
aimGame({ id: 'dis_rontgen', name: B('Diş Röntgeni', 'Dental X-Ray'), icon: '🦷', at: J('dishekimi'), target: '🦷', bg: '#101a28', decor: ['🪥'], tags: ['saglik'], verb: '🩻', perfect: B('Kökler net görünüyor!', 'The roots are crystal clear!'), miss: B('Hasta hapşırdı 🤧', 'The patient sneezed 🤧') });
whackGame({ id: 'mikrop_avi', name: B('Mikrop Avı', 'Germ Hunt'), icon: '🦠', at: J('doktor', 'hemsire', 'eczaci'), tags: ['saglik'], good: '🦠', bad: '🩸', hole: '🔬', holeBg: '#1a2c3a' });

// ———————————————— MÜHENDİSLİK VE TEKNOLOJİ ————————————————
balanceGame({ id: 'vinc_dengesi', name: B('Vinç Dengesi', 'Crane Balance'), icon: '🏗️', at: J('muhendis', 'isci'), tags: ['teknik'], item: '🧱🪨📦', base: '🏗️', plate: '#d8a020', fall: B('Yük sallandı, şantiye şefi kalp krizi geçirdi 😱', 'The load swung, the site boss nearly fainted 😱') });
traceGame({ id: 'kaynak_dikisi', name: B('Kaynak Dikişi', 'Weld Seam'), icon: '🔥', at: J('muhendis', 'isci', 'cirak'), tags: ['teknik'], shapes: ['dalga', 'zikzak', 'kare'], ink: '#ffb347', okText: B('Pürüzsüz kaynak!', 'A smooth weld!') });
mazeGame({ id: 'kablo_tesisati', name: B('Kablo Tesisatı', 'Wiring Run'), icon: '🔌', at: J('muhendis', 'cirak', 'yazilimci'), tags: ['teknik'], player: '🔌', goal: '💡', wall: '#4d8dff', bg: '#141c30' });
snakeGame({ id: 'veri_paketi', name: B('Veri Paketleri', 'Data Packets'), icon: '📡', at: J('yazilimci'), tags: ['teknik'], head: '🛰️', food: '📦', bg: '#0f1626' });
breakoutGame({ id: 'firewall', name: B('Güvenlik Duvarı', 'Firewall'), icon: '🛡️', at: J('yazilimci'), tags: ['teknik'], bricks: ['🐛', '🦠', '👾'], bg: '#0d1424' });
reactGame({ id: 'sunucu_coktu', name: B('Sunucu Çöktü!', 'Server Down!'), icon: '🖥️', at: J('yazilimci'), tags: ['teknik'], wait: '🟢', go: '🔴', fake: '🟡', waitText: B('Panoyu izle…', 'Watch the dashboard…'), goText: B('MÜDAHALE ET!', 'RESPOND!'), bg: '#101828' });
stackGame({ id: 'kat_kat_bina', name: B('Kat Kat Bina', 'Storey by Storey'), icon: '🏢', at: J('muhendis'), tags: ['teknik'], colors: ['#8a8f9a', '#a9adb5', '#6f7480', '#c3c6cc'], bg: '#1a2230' });
throwGame({ id: 'beton_pompa', name: B('Beton Pompası', 'Concrete Pump'), icon: '🏗️', at: J('muhendis', 'isci'), tags: ['teknik'], thrower: '🚛', target: '🟫', ball: '🪣', wind: true, bg: '#2e3646', ground: '#6a6a6a' });

// ———————————————— USTA, İŞÇİ, ÇIRAK ————————————————
fillGame({ id: 'boya_karistir', name: B('Boya Karıştır', 'Mix the Paint'), icon: '🎨', at: J('cirak', 'isci'), cup: '🪣', color: '#4d8dff', tags: ['teknik'], perfect: B('Tam istenen ton!', 'Exactly the right shade!'), spill: B('Kova taştı, ayakkabın mavi 💙', 'The bucket overflowed, your shoes are blue 💙') });
timingGame({ id: 'civi_cak', name: B('Çivi Çak', 'Hammer the Nail'), icon: '🔨', at: J('cirak', 'isci'), tags: ['teknik'], target: '🪵', verb: B('Vuruş', 'Strike'), perfect: B('Tek vuruşta gömüldü!', 'Sunk in one hit!'), okText: B('İyi vuruş', 'Good hit'), missText: B('Parmağına geldi 😖', 'Hit your thumb 😖') });
mazeGame({ id: 'boru_hatti', name: B('Boru Hattı', 'Pipe Run'), icon: '🚰', at: J('cirak'), tags: ['teknik'], player: '💧', goal: '🚿', wall: '#9aa4b2', bg: '#1b2433' });
mashGame({ id: 'somun_sik', name: B('Somun Sık', 'Tighten the Bolt'), icon: '🔩', at: J('cirak', 'isci', 'kurye'), tags: ['teknik'], color: '#9aa4b2', tapText: B('Hızlı ama kontrollü sık, dişi sıyırma!', 'Fast but controlled — don\'t strip the thread!') });
dodgeGame({ id: 'forklift', name: B('Forklift', 'Forklift'), icon: '🚜', at: J('isci', 'kurye'), tags: ['is'], player: '🚜', bad: ['🧍', '📦', '🛢️'], good: ['🎯'], bg: '#2a2a2a' });

// ———————————————— ÇİFTÇİ VE ZİRAAT ————————————————
catchGame({ id: 'bahce_hasadi', name: B('Elma Hasadı', 'Apple Harvest'), icon: '🍎', at: J('ciftci', 'ziraatmuh'), tags: ['tarim'], basket: '🧺', good: ['🍎', '🍏', '🍐'], bad: ['🐛', '🪨'], bg: '#2a4a2a', sway: true });
whackGame({ id: 'kostebek_tarla', name: B('Tarladaki Köstebek', 'Field Mole'), icon: '🐹', at: J('ciftci'), tags: ['tarim'], good: '🐹', bad: '🥕', hole: '🕳️', holeBg: '#5a4028' });
fillGame({ id: 'damla_sulama', name: B('Damla Sulama', 'Drip Irrigation'), icon: '💧', at: J('ciftci', 'ziraatmuh'), cup: '🪴', color: '#4da3ff', tags: ['tarim'], perfect: B('Toprak tam nemli!', 'The soil is just right!'), spill: B('Fide boğuldu 🌊', 'The seedling drowned 🌊') });
jumpGame({ id: 'traktor_yolu', name: B('Traktörle Köy Yolu', 'Tractor Lane'), icon: '🚜', at: J('ciftci'), tags: ['tarim'], player: '🚜', obstacles: ['🐄', '🪨', '🐑'], bonus: '🌾', bg: '#6a8a4a', ground: '#7a5a3a' });
aimGame({ id: 'hasere_tespit', name: B('Haşere Tespiti', 'Pest Spotting'), icon: '🔎', at: J('ziraatmuh'), target: '🐛', bg: '#244a2a', decor: ['🌿', '🍃', '🌿', '🌱'], tags: ['tarim'], verb: '📷', perfect: B('Haşere kayda geçti!', 'Pest recorded!'), miss: B('Uğur böceğiydi, dokunma 🐞', "That was a ladybird, leave it 🐞") });

// ———————————————— YOL, GÜVENLİK, KAMU ————————————————
reactGame({ id: 'ani_fren', name: B('Ani Fren', 'Emergency Brake'), icon: '🛑', at: J('kurye', 'polis'), tags: ['is'], wait: '🛣️', go: '🐈', fake: '🍃', waitText: B('Yolu izle…', 'Watch the road…'), goText: B('FREN!', 'BRAKE!'), bg: '#26303a' });
mazeGame({ id: 'teslimat_sokak', name: B('Ara Sokaklar', 'Back Streets'), icon: '🛵', at: J('kurye'), tags: ['is'], player: '🛵', goal: '🏠', wall: '#e0a040', bg: '#202838' });
aimGame({ id: 'plaka_oku', name: B('Plaka Oku', 'Read the Plate'), icon: '🚓', at: J('polis'), target: '🚗', bg: '#252b38', decor: ['🛣️', '🌃', '🚦'], tags: ['is'], verb: '📸', perfect: B('Plaka okundu, araç bulundu!', 'Plate read, car found!'), miss: B('Bir dondurma kamyonuydu 🍦', 'It was an ice-cream van 🍦') });
flappyGame({ id: 'trafik_helikopter', name: B('Trafik Helikopteri', 'Traffic Chopper'), icon: '🚁', at: J('polis', 'gazeteci'), tags: ['is'], player: '🚁', wall: '#56607a', cap: '🏢', bonus: '📡', bg: '#5a8ad8', hitText: B('Antene takıldın!', 'Clipped an antenna!') });
catchGame({ id: 'dilekce_yakala', name: B('Evrak Yağmuru', 'Paperwork Storm'), icon: '📄', at: J('memur'), tags: ['is'], basket: '🗂️', good: ['📄', '📑', '🧾'], bad: ['☕', '🍩'], bg: '#2a2f3a' });
stackGame({ id: 'dosya_kulesi', name: B('Dosya Kulesi', 'File Tower'), icon: '🗄️', at: J('memur', 'muhasebeci', 'avukat'), tags: ['is'], colors: ['#d9b46a', '#c9a45a', '#e8c88a', '#b8944a'], bg: '#262a34' });

// ———————————————— OKUL, MEDYA, HUKUK, DİL ————————————————
traceGame({ id: 'tahta_yazisi', name: B('Tahtaya Yaz', 'Write on the Board'), icon: '🧑‍🏫', at: J('ogretmen'), tags: ['sosyal'], shapes: ['dalga', 'yildiz', 'ev'], ink: '#f4f4f4', okText: B('Arka sıradakiler bile okuyabiliyor!', 'Even the back row can read it!') });
whackGame({ id: 'sinif_sessizlik', name: B('Sınıfta Sessizlik', 'Quiet, Class!'), icon: '🤫', at: J('ogretmen'), tags: ['sosyal'], good: '🗣️', bad: '📖', hole: '🪑', holeBg: '#3a2e22' });
aimGame({ id: 'kirmizi_hali', name: B('Kırmızı Halı', 'Red Carpet'), icon: '📸', at: J('gazeteci'), target: '🌟', bg: '#3a1420', decor: ['🎬', '💃', '🕺'], tags: ['sosyal'], verb: '📸', perfect: B('Kapak fotoğrafı!', 'Front-page shot!'), miss: B('Bodyguard önüne geçti 🕴️', 'A bodyguard stepped in 🕴️') });
reactGame({ id: 'itiraz_ediyorum', name: B('İtiraz Ediyorum!', 'Objection!'), icon: '⚖️', at: J('avukat'), tags: ['sosyal'], wait: '🧑‍⚖️', go: '🤥', fake: '🙂', waitText: B('Tanığı dinle…', 'Listen to the witness…'), goText: B('İTİRAZ!', 'OBJECTION!'), bg: '#2a1e14' });
rhythmGame({ id: 'simultane', name: B('Simultane Çeviri', 'Simultaneous Interpreting'), icon: '🎧', at: J('tercuman'), tags: ['dil'], notes: ['🗣️', '💬', '🎙️'], keys: ['🇹🇷', '🇬🇧', '🇪🇸'], bg: '#1a2240' });
catchGame({ id: 'kelime_yagmuru', name: B('Kelime Yağmuru', 'Word Rain'), icon: '🔤', at: J('tercuman', 'gazeteci'), tags: ['dil'], basket: '📘', good: ['🅰️', '🔤', '📝'], bad: ['❌', '🚫'], bg: '#1d2a44' });
balanceGame({ id: 'terazi_adalet', name: B('Adalet Terazisi', 'Scales of Justice'), icon: '⚖️', at: J('avukat'), tags: ['sosyal'], item: '📜⚖️📜', base: '🧑‍⚖️', plate: '#c9a45a', fall: B('Dava dosyası yere saçıldı 📂', 'The case file spilled on the floor 📂') });
dodgeGame({ id: 'muhabir_kalabalik', name: B('Muhabir Kalabalığı', 'Press Scrum'), icon: '🎙️', at: J('gazeteci', 'psikolog'), tags: ['sosyal'], player: '🎙️', bad: ['📷', '🧍', '📹'], good: ['🗞️'], bg: '#2a2a3a' });
fillGame({ id: 'sakin_nefes', name: B('Sakin Nefes', 'Calm Breathing'), icon: '🫁', at: J('psikolog'), cup: '🫁', color: '#8fd3c9', tags: ['sosyal'], perfect: B('Danışanın rahatladı 😌', 'Your client relaxed 😌'), spill: B('Fazla hızlı, panik arttı 😰', 'Too fast, panic rose 😰') });

// ———————————————— TİCARET, BANKA, YATIRIM ————————————————
catchGame({ id: 'para_yagmuru', name: B('Kasa Sayımı', 'Till Count'), icon: '💵', at: J('bankaci', 'muhasebeci'), tags: ['ticaret'], basket: '🗃️', good: ['💵', '💶', '🪙'], bad: ['🧾', '🃏'], bg: '#1e3a2a' });
reactGame({ id: 'borsa_al_sat', name: B('Al-Sat Anı', 'Trade the Moment'), icon: '📈', at: J('yatirimci', 'bankaci'), tags: ['ticaret'], wait: '📉', go: '📈', fake: '📊', waitText: B('Grafiği izle…', 'Watch the chart…'), goText: B('AL!', 'BUY!'), bg: '#0f1e1a' });
flappyGame({ id: 'piyasa_dalgasi', name: B('Piyasa Dalgası', 'Market Wave'), icon: '🏄', at: J('yatirimci'), tags: ['ticaret'], player: '💼', wall: '#2e5a3a', cap: '📊', bonus: '💰', bg: '#15302a', hitText: B('Stop-loss patladı!', 'Stop-loss hit!') });
stackGame({ id: 'kasa_dizme', name: B('Raf Diz', 'Stack the Shelf'), icon: '🛒', at: ['bakkal', 'pazar_isi', 'piyasa'], tags: ['ticaret'], colors: ['#ff8a3d', '#ffd23f', '#3ddc97', '#4d8dff'], bg: '#2a2418' });
balanceGame({ id: 'pazar_kasasi', name: B('Pazar Kasası', 'Market Crate'), icon: '🧺', at: ['pazar_isi', 'ayak_isi'], tags: ['ticaret'], item: '🍅🍆🥒', base: '🧑‍🌾', plate: '#a06a3a', fall: B('Domatesler salça oldu 🍅💥', 'The tomatoes turned into ketchup 🍅💥') });

// ———————————————— SANAT, MÜZİK, SPOR ————————————————
traceGame({ id: 'imza_kaligrafi', name: B('Kaligrafi', 'Calligraphy'), icon: '🖋️', at: J('tasarimci'), tags: ['sanat'], shapes: ['sarmal', 'kalp', 'yildiz'], ink: '#1a1a1a', okText: B('Müze duvarına layık!', 'Worthy of a museum wall!') });
sliceGame({ id: 'kagit_kes', name: B('Kâğıt Kesme Sanatı', 'Paper Cutting'), icon: '✂️', at: J('tasarimci'), tags: ['sanat'], good: ['📄', '🟥', '🟦', '🟨'], bad: ['📎', '🧷'], cutE: '✂️', bg: '#2a2236' });
rhythmGame({ id: 'gitar_solo', name: B('Gitar Solosu', 'Guitar Solo'), icon: '🎸', at: J('muzisyen'), tags: ['sanat'], notes: ['🎵', '🎶', '⚡'], keys: ['🎸', '🎸', '🎸'], bg: '#2a1030' });
fillGame({ id: 'nefes_kontrol', name: B('Uzun Nota', 'The Long Note'), icon: '🎤', at: J('muzisyen'), cup: '🎤', color: '#ff6b8b', tags: ['sanat'], perfect: B('Salon ayakta! 👏', 'Standing ovation! 👏'), spill: B('Sesin çatladı 😬', 'Your voice cracked 😬') });
jumpGame({ id: 'kenar_kosusu', name: B('Kanat Akını', 'Wing Run'), icon: '⚽', at: J('futbolcu', 'antrenor'), tags: ['spor'], player: '🏃', obstacles: ['🦵', '🧍', '🟨'], bonus: '⚽', bg: '#2e7a3e', ground: '#1e5a2e' });
reactGame({ id: 'penalti_kurtar', name: B('Penaltı Kurtar', 'Save the Penalty'), icon: '🧤', at: J('futbolcu', 'antrenor'), tags: ['spor'], wait: '🧍', go: '⚽', fake: '🤷', waitText: B('Atıcının gözlerine bak…', "Watch the taker's eyes…"), goText: B('UÇ!', 'DIVE!'), bg: '#1e4a2a' });
throwGame({ id: 'antrenman_konisi', name: B('Antrenman Konisi', 'Training Cone'), icon: '🔶', at: J('antrenor'), tags: ['spor'], thrower: '🧑‍🏫', target: '🔶', ball: '⚽', wind: false, bg: '#2a5a34', ground: '#1e4a26' });

// ———————————————— GARSON VE AŞÇILIK ————————————————
sliceGame({ id: 'sebze_dograma', name: B('Sebze Doğra', 'Chop the Veg'), icon: '🔪', at: J('garson'), tags: ['is'], good: ['🥕', '🥒', '🍅', '🧅', '🫑'], bad: ['🥄', '🍽️'], cutE: '💦', bg: '#3a2a1e' });
reactGame({ id: 'firin_zamani', name: B('Fırından Al!', 'Out of the Oven!'), icon: '🍞', at: J('garson'), tags: ['is'], wait: '🥖', go: '🍞', fake: '🔥', waitText: B('Kızarmasını bekle…', 'Wait for it to brown…'), goText: B('ŞİMDİ!', 'NOW!'), bg: '#3a2418' });

// ———————————————— DAR HAVUZLU EYLEMLER ————————————————
fillGame({ id: 'sac_boyasi', name: B('Kuaför: Boya', 'Salon: Hair Dye'), icon: '💇', at: ['bakim'], cup: '🧴', color: '#a05a3a', tags: ['saglik'], perfect: B('Tam istediğin renk!', 'Exactly the colour you wanted!'), spill: B('Turuncu oldun 🍊', 'You turned orange 🍊') });
traceGame({ id: 'tiras_cizgisi', name: B('Sakal Çizgisi', 'Beard Line'), icon: '🪒', at: ['bakim'], tags: ['saglik'], shapes: ['dalga', 'daire'], ink: '#d0d8e0', okText: B('Berber bile kıskandı!', 'Even the barber is jealous!') });
catchGame({ id: 'yardim_tiri', name: B('Yardım Kolisi', 'Aid Parcels'), icon: '📦', at: ['hayir', 'gonullu'], tags: ['sosyal'], basket: '🚚', good: ['🍞', '🧥', '🧸', '🥫'], bad: ['🗑️'], bg: '#2a3040' });
whackGame({ id: 'fidan_dik', name: B('Fidan Dik', 'Plant Saplings'), icon: '🌱', at: ['hayir', 'gonullu', 'tarim_kursu', 'bahce'], tags: ['tarim'], good: '🕳️', bad: '🪨', hole: '🟫', holeBg: '#4a3a22' });
rhythmGame({ id: 'dans_pisti', name: B('Dans Pisti', 'Dance Floor'), icon: '🪩', at: ['tanis', 'partner', 'kulup'], tags: ['sosyal'], notes: ['💃', '🕺', '✨'], keys: ['👈', '🙌', '👉'], bg: '#2a1240' });
aimGame({ id: 'gozune_bak', name: B('İlk Göz Teması', 'First Eye Contact'), icon: '👀', at: ['tanis', 'partner'], target: '😊', bg: '#3a1e30', decor: ['☕', '🌹', '🎶'], tags: ['sosyal'], verb: '😉', perfect: B('Gülümsedi! 💘', 'They smiled back! 💘'), miss: B('Garsona göz kırptın 😳', 'You winked at the waiter 😳') });
jumpGame({ id: 'tatil_kosusu', name: B('Havaalanı Koşusu', 'Airport Dash'), icon: '✈️', at: ['tatil'], tags: ['sosyal'], player: '🏃', obstacles: ['🧳', '🛒', '🧍'], bonus: '🎫', bg: '#3a4a6a', ground: '#5a5a6a' });
reactGame({ id: 'nabiz_olc', name: B('Nabız Ölç', 'Take the Pulse'), icon: '💓', at: ['kontrol'], tags: ['saglik'], wait: '🫀', go: '💓', fake: '💤', waitText: B('Atışı hisset…', 'Feel the beat…'), goText: B('TIK!', 'TAP!'), bg: '#2a1018' });
mazeGame({ id: 'kpss_yolu', name: B('Sınav Salonu', 'Exam Hall'), icon: '🏛️', at: ['danisman', 'acik_lise'], tags: ['zihin'], player: '🧑‍🎓', goal: '🪑', wall: '#9a8a6a', bg: '#1e1e2a' });
traceGame({ id: 'resim_eskiz', name: B('Eskiz', 'Sketch'), icon: '✏️', at: ['resim'], tags: ['sanat'], shapes: ['ev', 'yildiz', 'kalp', 'sarmal'], ink: '#2a2a2a', okText: B('Öğretmen panoya astı!', 'The teacher pinned it on the board!') });
dodgeGame({ id: 'altyapi_calim', name: B('Çalım Parkuru', 'Dribble Course'), icon: '⚽', at: ['altyapi', 'mahalle_maci', 'okul_takimi'], tags: ['spor'], player: '⚽', bad: ['🔶', '🧍'], good: ['⭐'], bg: '#2a6a34' });
