# Lifetide: gerçekçilik, para ve öğrenme planı

> Durum: **taslak, onay bekliyor** (7 Aralık 2026). Kodda henüz hiçbir şey değişmedi.

## Ne istiyoruz (kısaca)

1. **Para gerçekçi olsun.** Hayat zor, para kolay kazanılmaz. Öğrenci zengin olmaz, ilk işte
   düşük maaşla başlanır, işten çıkarılma, işsizlik, kriz, beklenmedik masraf olur.
2. **Para tek yoldan gelmesin.** Ticaret de bir yol ama tek yol değil: maaş + terfi, yan gelir
   (serbest çalışma, ders verme), borsa, altın, döviz, mevduat, kira, ortaklık, kendi işi.
3. **Mini oyunlar beceri istesin.** Sürekli soru-cevap değil; oynadıkça elin alışsın, gelişsin.
4. **Sorular çok olsun ve öğretsin.** Her alanda yüzlerce soru, aynısı tekrar tekrar gelmesin;
   bilmediğin şeyi oyunda öğren (açıklama, sonra tekrar sorulur), öğrendiğini işte kullan.
5. **Meslekler zengin olsun.** Mühendisliğin her dalı (bilgisayar, elektrik-elektronik, makine,
   inşaat, endüstri, kimya…), her mesleğin kendi işi, kendi oyunları, kendi soruları.
6. **Kişisel bakım** (sağlık, diş, spor, uyku, ruh sağlığı, görünüş) parası ve ihmali olan bir şey olsun.
7. **Baştan sona akış** bebeklikten emekliliğe tutarlı olsun.

## Bugün ne durumda (ölçtüm)

`node tests/diag.mjs` ve `node tests/econ.mjs` botlarla yüzlerce hayat oynatıyor:

| Bulgu | Sayı |
|---|---|
| Ömür boyu en yüksek servet, beceri 85, **tüccar** yolu | ~29 milyon TL (bugünün parasıyla) |
| Aynısı **doktor** yolu | ~11 milyon TL |
| Aynısı beceri 60: tüccar / doktor | ~10,6 M / ~5,5 M |
| 25 yaşında ortanca servet (her yol) | 3–5 M nominal ≈ **1 M TL bugünün parasıyla** (gerçekte 25 yaşındaki çoğu insanın birikimi yok denecek kadar az) |
| Ticaret basamaklarının yıllık getirisi (sermayeye göre) | dükkân %216, toptancı %72, marka %32, ihracat %18 + "rekor yıl" katları |
| İşten çıkarılma | yalnızca işe gitmeyince ya da performans çok düşükse; **ekonomik nedenle işten çıkarılma, işsizlik dönemi yok** |
| İlk iş | ilk gün tam maaş; staj, deneme süresi, tecrübe yok |
| Hazır soru tabloları | ülke 60, tarih 36, eser 36, element 27, hastalık 25, ilaç 30, alet 20… (+222 elle yazılmış soru: fizik 4, kimya 3, biyoloji 3, tarih 3) |
| Mühendislik | tek bir "Mühendis" mesleği, tek bölüm |

Sonuç: Ticaret, aynı emekle diğer yolların 2–3 katı para getiriyor, çünkü sermayeye göre
getirisi gerçek hayatın çok üstünde. Maaşlı yollarda da kayıp riski yok. Sorular ise bir
alanda birkaç düzine kalıptan çıktığı için çabuk tekrar ediyor.

## Hedef: sayılarla gerçekçilik

Botlarla ölçülecek hedefler (bugünün parasıyla, ortanca oyuncu). Testler bu bantları denetler:

| Yaş | Ortanca servet | Not |
|---|---|---|
| 18 | 0 – 50 bin | Harçlık birikimi, yaz işi |
| 25 | −100 bin – 300 bin | Okul borcu / ilk iş, çoğu kirada |
| 35 | 0,5 – 2,5 M | Birikim, belki ev peşinatı |
| 50 | 2 – 10 M | Ev, yatırım; iyi kariyer üstte |
| En iyi %5 (50 yaş) | 25 M+ | Uzman doktor, CTO, başarılı iş sahibi, iyi yatırımcı |

- **Hiçbir yol ortancada diğerlerinin 1,5 katından fazla getirmesin.** Ticaret ortalamada maaşlı
  yolla aynı yerde olsun ama dağılımı geniş: çoğu küçük iş 5 yılda batar, birkaçı çok büyür.
- Her hayatta **en az bir kötü dönem**: işten çıkarılma, kriz, hastalık, büyük masraf.

## Plan: beş aşama

### Faz 1 — Para ve iş hayatı (önce bu, en hızlı fark edilen)

- **İlk iş ve tecrübe:** ilk 1–2 yıl "yeni başlayan" maaşı (×0,7–0,8), yıllık zam enflasyon +
  performans (0–%8 reel), terfi tecrübe + performans + mülakat ister. Staj ve deneme süresi.
- **İş piyasası döngüsü:** borsadaki boğa/ayı döngüsü ekonomiye de bağlansın. Krizde sektöre göre
  işten çıkarma olasılığı (inşaat, turizm, ticaret yüksek; kamu düşük). İşten çıkınca: kıdem
  tazminatı, işsizlik maaşı (birkaç ay), **iş arama** eylemi (mülakat mini oyunu), aylarca maaşsız kalma.
- **Gider gerçekçiliği:** kira (ev sahibi değilsen), araba ve bakımı, telefon/internet, sağlık,
  diş, çocuk masrafı yaşla artar; yılda 1–2 **beklenmedik masraf** (araba tamiri, kombi, diş, kaza).
- **Öğrenci parası:** yarı zamanlı iş saat sınırlı; okul başarısını düşürür; yaz işi ayrı. 18 yaş
  öncesi cepte birikebilecek para gerçekçi tavanda.
- **Ticaretin dengesi:** basamak getirileri gerçekçi (%15–35 brüt; kira, eleman, vergi, KDV düşünce
  daha az), ilk yıllar zarar edebilir, batma olasılığı ilk 5 yılda yüksek; kredi ile büyüme ve
  kredi riski. "Rekor yıl" nadir.
- **Yatırım çeşitliliği:** mevduat, hisse ve fon (var), **altın, döviz**, **kira geliri** (var),
  **yan gelir**: serbest çalışma (yazılımcı proje, tasarımcı iş, öğretmen özel ders, müzisyen
  sahne), **ortaklık / küçük yatırım** (arkadaşın işine ortak olmak), **franchise**. Her birinin
  kendi riski ve getirisi; reel getiriler gerçekçi (mevduat ~0, hisse uzun vadede +%3–7, altın
  enflasyonu korur, kripto çok oynak).
- **Ölçüm:** `tests/econ.mjs` hedef bantları denetleyen bir teste dönüşür.

### Faz 2 — Soru bankası ve öğrenme

- **Her alanda yüzlerce soru:** matematik, fizik, kimya, biyoloji, Türkçe/İngilizce, tarih,
  coğrafya, edebiyat; meslek alanları: tıp, hukuk, muhasebe-vergi, trafik, ilk yardım, elektrik,
  mekanik, yazılım, inşaat, tarım… Formülle üretilen sorular (fizik/kimya/matematik problemleri)
  + genişletilmiş tablolar + elle yazılmış sorular. Hedef: alan başına **en az 300 farklı soru**,
  bir hayat boyunca aynı soru gelmesin.
- **Öğrenme döngüsü:** yanlış cevapta kısa açıklama (neden bu cevap), o soru birkaç hafta sonra
  tekrar gelir (aralıklı tekrar). Doğru bilinen konunun soruları zorlaşır, çalışmayana zor gelir
  (bugün kısmen var).
- **Öğrenilen işte kullanılır:** okulda öğrendiğin fizik, mühendislik işinde; anatomi, doktorlukta
  karşına çıkar. Meslek sınavları (TUS, KPSS, ehliyet…) kendi bankasından.

### Faz 3 — Meslekler

- **Mühendislik dalları:** bilgisayar, elektrik-elektronik, makine, inşaat, endüstri, kimya,
  harita, gıda, çevre (YKS bölümleri ayrı ayrı). Her dalın kendi işi, terfi basamakları, maaşı,
  mini oyunları ve soru bankası.
- Eksik meslekler: mimar, veteriner, pilot, aşçı/şef, elektrikçi, oto tamirci, emlakçı,
  sigortacı, yazılım girişimcisi, akademisyen, hâkim/savcı, asker (subay)… Her biri gerçek
  hayattaki eğitim yoluyla.

### Faz 4 — Mini oyun kalitesi

- 200 mini oyunu tek tek sınıfla: **beceri** (zamanlama, el, strateji, simülasyon) mi, **bilgi**
  (soru) mu. Bilgi oyunlarının payını düşür; özellikle iş oyunlarında soru yerine o işin kendisi:
  devre kur, kod hatası bul, köprü yükü dağıt, hastayı muayene et, bütçe çıkar, kamyonu yükle.
- Oyun içi ustalaşma: aynı oyunu oynadıkça zorluk artar, rekor tutulur.

### Faz 5 — Kişisel bakım ve günlük hayat

- Sağlık, diş, spor salonu, psikolog, uyku, beslenme, görünüş: parası, zamanı, ihmalinin bedeli.
- Günlük hayat kartları: trafik cezası, ev sahibiyle sorun, komşu, dolandırıcılık, kombi arızası,
  telefon çalınması, kaza, sağlık sorunları, aile düğünleri, borç isteyen akraba…

## Sıra ve teslim

- Her faz ayrı bir sürüm olarak Play iç teste çıkar. Faz 1'den başlıyoruz.
- Her fazda: botlarla ölçüm, testler, telefon boyutunda ekran görüntüleri.
- **Oynayarak test için** oyunu tarayıcıda açacak küçük bir yerel sunucu gerekiyor (oyun ES
  modülleri kullandığı için dosyadan açılmıyor); sunucuyu başlatmak izin sisteminde engelli, izni
  sen vermelisin.
