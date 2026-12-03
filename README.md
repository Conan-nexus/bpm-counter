<p align="center">
  <img src="img/logo.png" alt="Tap Tempo Logo" width="120" height="120" />
  <h1 align="center">Tap Tempo — BPM Counter</h1>
  <p align="center">
    <strong>Find the BPM of any song just by tapping.</strong><br />
    Free, fast, zero-dependency web tool with visual metronome LED,
    genre detection, and note-to-frequency converter.
  </p>
</p>

<p align="center">
  <a href="https://tap-tempo.net/" target="_blank">
    <img src="https://img.shields.io/badge/🌐%20Live-tap--tempo.net-8b5cf6?style=for-the-badge&labelColor=181825" alt="Live Site" />
  </a>
  <a href="https://tap-tempo.net/tools/note-frequencies">
    <img src="https://img.shields.io/badge/🎵%20Note→Frequency%20Converter-ec4899?style=for-the-badge&labelColor=181825" alt="Note to Frequency" />
  </a>
  <a href="https://github.com/ConanHolding/tap-tempo/blob/main/LICENSE">
    <img src="https://img.shields.io/badge/license-MIT-22c55e?style=for-the-badge&labelColor=181825" alt="MIT License" />
  </a>
  <br />
  <a href="https://www.producthunt.com/posts/tap-tempo" target="_blank">
    <img src="https://img.shields.io/badge/Product%20Hunter-🌮-da552f?style=for-the-badge&labelColor=181825&logo=producthunt" alt="Product Hunt" />
  </a>
  <a href="https://tap-tempo.net/legal/mentions-legales">
    <img src="https://img.shields.io/badge/🇫🇷%20FR%20%7C%20🇬🇧%20EN-22c55e?style=for-the-badge&labelColor=181825" alt="Bilingual" />
  </a>
  <img src="https://img.shields.io/badge/cloudflare%20pages-✓-f38020?style=for-the-badge&labelColor=181825" alt="Cloudflare Pages" />
</p>

---

## ✨ Features

| Feature | Description |
|---|---|
| **🎯 Tap Tempo Engine** | Tap the button (or press <kbd>Space</kbd>) in rhythm — weighted average algorithm stabilizes after 4–8 taps. |
| **💡 Visual Metronome LED** | Flashes in time with your detected BPM. Instant visual confirmation of the tempo. |
| **🎼 Genre Detection** | Maps the BPM range to a musical genre automatically. |
| **📊 Real-time Stats** | Shows average, min, max BPM, tap count, interval history, and a bar chart of recent taps. |
| **🎵 Note → Frequency Converter** | Convert any musical note and octave to its exact Hz frequency. Formula: `f = 440 × 2^((n-69)/12)`. |
| **🌍 Bilingual (FR/EN)** | Toggle between English and French with one click — all text, genres, and SEO metadata switch instantly. |
| **⚡ Zero Dependencies** | Pure vanilla JavaScript, CSS3, HTML5 — no frameworks, no libraries, no build step. |
| **📱 Fully Responsive** | Works on desktop, tablet, and mobile with a dark-themed, touch-friendly UI. |
| **🔗 Keyboard Shortcut** | <kbd>Space</kbd> to tap, no mouse needed. |
| **🔄 Auto-reset on idle** | Pauses for 3+ seconds? The tool resets automatically — ready for the next song. |

## 🎯 Genre Ranges

| BPM Range | Genre |
|:---------:|:------|
| 60 – 80   | Ballad |
| 80 – 100  | Pop |
| 100 – 120 | Rock |
| 120 – 140 | House |
| 140 – 160 | Drum & Bass |
| 160 – 200 | Hardcore |

The engine uses a weighted-average algorithm that favours recent taps for faster convergence, plus fuzzy matching for BPM values near genre boundaries.

## 🛠️ Tech Stack

```
┌─ Frontend ─────────────────────┐
│  HTML5  •  CSS3  •  Vanilla JS  │
│  (zero dependencies)            │
└────────────────────────────────┘
┌─ Hosting ──────────────────────┐
│  Cloudflare Pages               │
│  Cloudflare CDN (global edge)   │
│  _redirects for clean routing   │
└────────────────────────────────┘
┌─ SEO / Metadata ───────────────┐
│  Open Graph tags (title, desc,  │
│    locale, image)               │
│  Schema.org Article + FAQPage   │
│  Canonical URLs                 │
│  i18n with data-i18n attributes │
│  Cross-links to sibling tools   │
└────────────────────────────────┘
┌─ Monetization ─────────────────┐
│  Google AdSense (responsive)    │
└────────────────────────────────┘
```

## 🚀 Getting Started

This is a **static site** — no build step, no package manager, no server required.

### Local development

```bash
# Clone the repo
git clone https://github.com/ConanHolding/tap-tempo.git
cd tap-tempo

# Serve with any static file server
python3 -m http.server 8000
# — or —
npx serve .
```

Open `http://localhost:8000` in your browser. Done.

### Project structure

```
tap-tempo/
├── index.html                  # Main BPM counter page
├── 404.html                    # Custom 404 page
├── _redirects                  # Cloudflare redirect rules
├── css/
│   └── style.css               # All styles (dark theme, responsive)
├── js/
│   ├── bpm-counter.js          # BPM engine, tap logic, genre detection
│   └── translator.js           # FR/EN bilingual translation layer
├── img/
│   └── logo.png                # Site logo
├── tools/
│   └── note-frequencies.html   # Note → Frequency converter tool
├── guide/
│   ├── how-to-use-tap-tempo    # English guide page
│   └── comment-utiliser-tap-tempo  # French guide page
└── legal/
    ├── mentions-legales.html   # French legal notice
    └── ...                     # Privacy, terms, etc.
```

## 🌐 Live Site

**[tap-tempo.net](https://tap-tempo.net/)** — Try it now. No sign-up, no installation, no ads on the tool itself.

- **BPM Counter**: [https://tap-tempo.net/](https://tap-tempo.net/)
- **Note → Frequency Converter**: [https://tap-tempo.net/tools/note-frequencies](https://tap-tempo.net/tools/note-frequencies)

## 🗺️ Roadmap

- [ ] MIDI input support
- [ ] Audio microphone tap (tap by humming/clapping)
- [ ] Save/export BPM history
- [ ] Dark/light theme toggle

## 🤝 Contributing

Contributions and suggestions are welcome! Open an issue or PR on GitHub. This is a small, focused utility — keep it simple and dependency-free.

## 📄 License

**MIT License** — see the [LICENSE](LICENSE) file for details.

Copyright © 2026 [Conan Holding](https://tap-tempo.net/). All rights reserved.

---

<p align="center">
  <a href="https://tap-tempo.net/">🌐 tap-tempo.net</a> •
  <a href="https://www.producthunt.com/posts/tap-tempo">🏆 Product Hunt</a> •
  <a href="https://tap-tempo.net/legal/mentions-legales">📜 Legal</a>
</p>