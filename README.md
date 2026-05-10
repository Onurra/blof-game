# Blöf Kart Oyunu

Türkçe çok oyunculu blöf (bluff) kart oyunu. Web tabanlı, mobil uyumlu.

🎮 **Canlı oyna:** [blofkartoyunu.com](https://blofkartoyunu.com)

![Blöf](https://img.shields.io/badge/Status-Live-success) ![Tech](https://img.shields.io/badge/Stack-Vanilla%20JS-yellow)

## Özellikler

- **2-6 oyunculu** çevrimiçi multiplayer
- **Klasik & Serbest** mod (klasik: rank otomatik ilerler, serbest: kendi seçer)
- **AI rakipler** ile çevrimdışı oyun
- **Davet linki** ile arkadaşları çağırma (`?oda=ABC123`)
- **14 özel avatar** (insan + maskotlar)
- **Profil sistemi** (nickname + avatar)
- **Heritage tema** — italik Garamond, krem/altın/bordo palet
- **Web Audio API** ile dinamik ses sentezi + gerçek "BLÖÖF!" yell sesi
- **Yelpaze layout** — kartlar gerçekte tutar gibi yatay yay
- **Responsive** — telefon ve masaüstü için optimize

## Tech Stack

- **Frontend:** Vanilla JavaScript, CSS3, HTML5 (tek dosya, ~160KB)
- **Multiplayer:** [PartyKit](https://www.partykit.io/) (Cloudflare Workers üzerinde WebSocket)
- **Hosting:** Cloudflare Pages (custom domain + SSL)
- **Audio:** Web Audio API (synth + buffer playback)
- **State:** localStorage (profil, ayarlar)

## Mimari
## Geliştirici

**Onur İlgın** — [onur.ilgin.mail@gmail.com](mailto:onur.ilgin.mail@gmail.com)

## Lisans

MIT
