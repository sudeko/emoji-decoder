# 🎮 Emoji Decoder

Emojilerle verilen ipuçlarından film, yemek, nesne, deyim ve şarkı adlarını tahmin ettiğin,
tarayıcıda çalışan bir bilmece oyunu.

**▶ Oyna:** https://sudeko.github.io/emoji-decoder/

> Ders projesi · Mayıs 2026 · HTML, CSS, JavaScript (kütüphane kullanılmadan)

## Özellikler

- **5 kategori, 75 soru:** Yemekler, Diziler/Filmler, Nesneler, Deyimler, Şarkılar/Türküler ya da hepsi karışık
- **Zorluk seviyeleri:** Her soru Kolay / Orta / Zor olarak etiketli
- **90 saniyelik süre** ve azalan zaman çubuğu, oyun öncesi 3-2-1 geri sayımı
- **Puanlama:** Doğru cevap +10, yanlış cevap −5, ipucu −5
- **İpucu sistemi:** Cevabın her kelimesinin ilk harfini gösterir (`h______ p_____`)
- **Türkçe karakter toleransı:** "örümcek adam" ile "orumcek adam" aynı kabul edilir. Bazı sorularda alternatif cevaplar da var ("titanik" / "titanic").
- **Tekrarsız sorular:** Bir oyunda aynı soru, havuz bitene kadar tekrar gelmez.
- **En yüksek skor**, tarayıcının `localStorage`'ında saklanır. Sayfa kapansa da kaybolmaz.
- Ses efektleri, canvas üzerinde konfeti animasyonu, oyun sonu istatistikleri (doğru / yanlış / ipucu)

## Nasıl çalıştırılır

Kurulum gerekmez. `index.html` dosyasını herhangi bir tarayıcıda açman yeterli.

## Dosyalar

| Dosya | İçerik |
|---|---|
| `index.html` | Sayfa yapısı |
| `style.css` | Görünüm ve animasyonlar |
| `script.js` | Oyun mantığı: soru havuzu, süre, puan, cevap kontrolü |
| `*.mp3` | Doğru / yanlış / tik sesleri |
