# Blöf Kart Oyunu — Proje Hafızası

Türkçe çok oyunculu blöf (bluff) kart oyunu. Web tabanlı, mobil uyumlu.
Canlı: [blofkartoyunu.com](https://blofkartoyunu.com)

## Dosya Envanteri (toplam 5 dosya)

| Dosya | Boyut | Açıklama |
|-------|-------|----------|
| `index.html` | ~160KB | Tüm oyun (HTML + CSS + Vanilla JS) tek dosyada |
| `og-image.png` | ~2.2MB | Sosyal medya paylaşım görseli (BLÖF! banner) |
| `README.md` | ~1.3KB | Proje açıklaması |
| `LICENSE` | ~1KB | MIT lisansı — Copyright (c) 2026 Onur İlgın |
| `sitemap.xml` | ~270B | Tek URL: ana sayfa |

Repoda başka kaynak dosya yok; proje tek dosyalık (`index.html`) bir uygulama.

## Tech Stack

- **Frontend:** Vanilla JavaScript, CSS3, HTML5 (tek dosya)
- **Multiplayer:** PartyKit (Cloudflare Workers üzerinde WebSocket)
- **Hosting:** Cloudflare Pages (custom domain + SSL)
- **Audio:** Web Audio API (synth + buffer playback)
- **State:** localStorage (profil, ayarlar)

## Özellikler

- 2-6 oyunculu çevrimiçi multiplayer
- Klasik & Serbest mod
- AI rakipler ile çevrimdışı oyun
- Davet linki (`?oda=ABC123`)
- 14 özel avatar, profil sistemi (nickname + avatar)
- Heritage tema (italik Garamond; krem/altın/bordo palet)
- Yelpaze kart layout, responsive

## Geliştirici

Onur İlgın — onur.ilgin.mail@gmail.com
