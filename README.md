# İNG-185 Yabancı Dil I (İngilizce) — Final Çalışma ve Sınav Portalı

Aksaray Üniversitesi **İNG-185 Yabancı Dil I (Lisans)** dersi final sınavı (10–15. hafta final sunumları, 1–8. hafta vize köprü konuları, 6 final ders videosu [~185 dk, 15. Hafta Final Tekrarı dahil] ve 2025–2026 gerçek ASÜ Güz Final sınavı) için hazırlanmış bağımsız, sıfır bağımlılıklı etkileşimli çalışma ve sınav simülasyon portalı.

## Sınav Formatı (2025–2026 Resmi Final Kâğıdı + 15. Hafta Kaydı Bazlı)
- **25 Çoktan Seçmeli Soru • 4 Seçenek (A, B, C, D)** — Her soru 4 puan (100 tam puan), yanlışlar doğruları götürmez.
- **Süre:** 30 Dakika.
- **Kapsam:** 10–14. hafta final konuları + 1–8. hafta vize köprü konuları (15. hafta kaydında vize konularının da dahil olduğu teyit edildi).
- **Optik Form Kuralı:** Sınavda verilen iki kâğıt da (soru kitapçığı + **pembe optik form**) eksiksiz doldurulur; cevaplar pembe optik formdaki **TEST 1** bölümüne kodlanır, **Öğrenci Numarası** ve **Kitapçık Türü (A/B)** mutlaka işaretlenir.

## Dosya Yapısı (7 Bağımsız Dosya)
1. **`index.html`** — Ana pano, resmi sınav formatı & optik form uyarısı, çalışma ilerleme çubuğu (`localStorage: ing185_final_progress`), 8 ünite takip ızgarası, 12 kritik sınav ayrımı, PDF cevap anahtarı hataları (Errata) kutusu ve 5 hızlı başvuru tablosu.
2. **`konu_calisma_rehberi.html`** — 8 ünite konu rehberi (5 final çekirdek ünitesi + 3 vize köprü ünitesi), arama, ünite filtreleri, `hashchange` desteği ve 32 dengeli kontrol sorusu (`A–D = 8×4`).
3. **`saat_ve_zamanlar_atolyesi.html`** — Canlı SVG analog saat okuyucu (15 soru), 3 zaman karar makinesi (`Present Simple / Present Continuous / Was–Were`, 15 soru) ve Tercihler (`would like / prefer / would rather`) + Stative Verbs (`enjoy` istisnası) düellosu (15 soru; toplam 45 soru).
4. **`kelime_ve_kalip_atolyesi.html`** — 10 setlik ezber kartları (~180 kelime), hava–sağlık–film cümle testi (16 soru), aylar–sıra sayıları–mevsimler matrisi (16 soru) ve görünüş–ev odaları–mekân düellosu (16 soru; toplam 48 soru).
5. **`final_deneme_sinavi.html`** — 9 sabit 25'li final provası (sıfır tekrarlı 225 soru), konu bazlı/rastgele deneme üretici, 30 dk sayaç, optik liste ve yanlış defteri.
6. **`final_soru_bankasi.js`** — 240 dengeli 4 şıklı soru (`A–D = 60×4` tam eşit): Prova 1 (2025–2026 gerçek ASÜ finali), Provalar 2–3 (15. hafta resmi tekrar), Provalar 4–6 (gerçek final mimarisi), Prova 7 (10–14. hafta okuma/revision), Prova 8 (3 zaman & stative kampı), Prova 9 (1–8. hafta vize köprü) + 15 ek havuz sorusu.
7. **`README.md`** — Portal dokümantasyonu.

## Teknik Notlar
- Harici CDN veya sunucu bağımlılığı yoktur; doğrudan tarayıcıda ve GitHub Pages üzerinde çalışır.
- İlerleme verileri tarayıcının yerel belleğinde (`localStorage: ing185_final_progress`) saklanır.


- Son güncelleme: 30 Aralık 2026
