# Dijital kart demosu

Fİ-UP'ın kafe, restoran ve dükkânlar için dijital damga kartı demosu.

Canlı: https://swindlerwest.github.io/dijital-kart-demo/

- Dükkân tarafı: `index.html`
- Müşterinin göreceği Cüzdan ekranı: `musteri.html`

Demo tarayıcıda çalışır, sunucusu yoktur. Kart gerçek cüzdana eklenmez, kart bilgileri bir yere kaydedilmez. Harita OpenStreetMap'ten gelir; adres aranınca yazılan adres OpenStreetMap'e (Nominatim) gider.

Dükkâna özel link: `#ad=Köşe Fırın&renk=7A1F3D&ikon=tatli&hedef=6&hediye=1 tatlı`

- `tip`: damga, puan, seviye
- `puan`: hediye için gereken puan (50 ile 500 arası)
- `davet=1`: müşteri ekranını arkadaş hediyesiyle açar
- `yer`: dükkânın enlem ve boylamı, virgülle
- `ikon`: kahve, tatli, yemek, kuafor, magaza
- `hedef`: 4 ile 9 arası damga sayısı

Yazı tipi: Bricolage Grotesque (SIL OFL). Karekod: qrcode-generator (MIT). Harita: Leaflet (BSD-2), © OpenStreetMap katkıcıları.
