# Blöf Kart Oyunu — Proje Hafızası

Türkçe çok oyunculu blöf (bluff) kart oyunu. Web tabanlı, mobil uyumlu.
Canlı: [blofkartoyunu.com](https://blofkartoyunu.com)

## Dosya Envanteri

| Dosya | Açıklama |
|-------|----------|
| `index.html` | Tüm oyun (HTML + CSS + Vanilla JS) tek dosyada |
| `manifest.json` | PWA manifest (kurulabilirlik) |
| `sw.js` | Service worker (app shell cache + offline açılış) |
| `icon-192.png` / `icon-512.png` / `icon-maskable-512.png` | PWA ikonları |
| `apple-touch-icon.png` / `favicon-32.png` | iOS ikonu + favicon |
| `og-image.png` | Sosyal medya paylaşım görseli (BLÖF! banner, 2400×1260, ~2.2MB — büyük, sıkıştırılabilir) |
| `README.md` | Proje açıklaması |
| `LICENSE` | MIT lisansı — Copyright (c) 2026 Onur İlgın |
| `sitemap.xml` | Tek URL: ana sayfa |

Proje tek dosyalık (`index.html`) bir uygulama; geri kalanı PWA/statik varlıklar.

## Yapılan Geliştirmeler (PWA hazırlığı)

- **PWA:** manifest + service worker + ikonlar + theme-color/apple meta'ları eklendi → telefona kurulabilir.
- **Reconnect:** `PartyKitNet`'e exponential backoff'lu otomatik yeniden bağlanma + 25sn heartbeat (ping). Kopmada bloklamayan `netToast` bildirimi.
- **Temizlik:** debug `console.log`'lar kaldırıldı; seed fallback artık oda kodundan deterministik türetiliyor (desync fix).
- **Analytics:** Cloudflare Web Analytics snippet'i `index.html` sonunda yorum içinde hazır — token yapıştırılınca aktif (veya CF Pages panelinden otomatik enjeksiyon).

## Bilinen / Beklemede

- **Sosyal+SEO meta** (og:image, Open Graph, description) henüz eklenmedi — link paylaşımında banner çıkmaz.
- **Hile açığı:** seed tüm client'lara gönderiliyor, kartlar deterministik karılıyor → kötü niyetli oyuncu rakip ellerini hesaplayabilir. Gerçek gizlilik için dağıtım sunucuda yapılmalı.
- `og-image.png` 2.2MB — sosyal görsel için sıkıştırılmalı (<300KB).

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
