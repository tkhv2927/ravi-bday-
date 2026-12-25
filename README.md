# 🎂 Happy Birthday Ravi! — Birthday Wish Website

A fun, interactive birthday surprise website made for a cousin brother.
Open `index.html` in any browser (or serve with `python3 -m http.server 8000`).

## ✨ What's inside
- 🎈 Animated hero with floating balloons & confetti rain
- 🎁 Clickable gift box that bursts open with a surprise message
- 🎂 Interactive birthday cake — tap each candle to blow it out & make a wish
- 💫 6 flip-card wishes (dreams, health, cake, adventures…)
- 📸 Polaroid memory lane
- 💌 A heartfelt letter section
- 🎵 "Happy Birthday" tune button (top-right, generated with WebAudio — no audio file needed)
- 🎊 Big "Celebrate!" finale button + click-anywhere confetti in the footer

## ✏️ How to personalize
1. **Name / sign-off:** edit the `CONFIG` at the top of `script.js`
   (`name`, `from`, `candleCount`).
2. **Letter & wishes text:** edit the words directly in `index.html`.
3. **Your own photos:** save pictures as `photos/photo1.jpg`, `photo2.jpg`, …,
   then replace a `<div class="polaroid-photo ph1">…</div>` with
   `<div class="polaroid-photo"><img src="photos/photo1.jpg" alt="Us"></div>`.

Made with 💛 for Ravi's birthday.

---

## 🎉 V2 — Interactive Story Journey (current live version)

A guided 10-scene birthday journey for Ravi, built from deep research
(see `RESEARCH_PLAN.md`) with the hybrid 3D-bubble graphics
(see `graphics.html` for the style review):

| Scene | What happens |
|---|---|
| 0 | Fun loading bar → tap the gift 🎁 (music starts) |
| 1 | Orbit-ring hero: Ravi's photo in the centre, memories orbiting 🫧 |
| 2 | Pop 6 glossy photo bubbles → 6 reasons he's amazing |
| 3 | Memory Lane: glass crystal bubbles (tap = full-screen) + his quote ❤️ |
| 4 | Cake with mic-blow 🎤 (or tap candles) → secret note |
| 5 | Golden scratch card ✨ |
| 6 | "How well do you know Ravi?" quiz 🧠 |
| 7 | Envelope → typewriter letter 💌 |
| 8 | Redeemable coupons 🎟️ + runaway "No" button question |
| 9 | Fireworks finale 🎆 + downloadable certificate 📜 + replay |

**Personalize:** edit the `CONFIG` block at the top of `script.js`
(name, candle count, reasons, quiz, letter, coupons). Photos live in
`photos/photo1.jpg` … `photo4.jpg`.

**Deploy:** GitHub Pages serves this branch automatically.
Live link: https://tkhv2927.github.io/ravi-bday-/
