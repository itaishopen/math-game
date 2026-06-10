# Operator Quest

A math puzzle game where you place the missing operators to make each equation true.

**Live site:** https://itaishopen.github.io/math-game/

---

## Why I built this

I wrote this game for my kids. Math drills can feel like a chore, but flipping the challenge around — giving kids the numbers and the answer and asking them to figure out the operators — makes it a puzzle instead of a test. The goal was something they'd actually *want* to open, with sound feedback, levels they can grow into, and a leaderboard to compete on.

---

## Technologies

| Technology | Role |
|---|---|
| **React 18** | Component-based UI and state management |
| **Vite 6** | Dev server and production bundler |
| **CSS Modules** | Scoped per-component styles with no naming conflicts |
| **Web Audio API** | Synthesized sound effects (no audio files needed) |
| **localStorage** | Leaderboard persistence across sessions |
| **GitHub Pages** | Free static hosting via the `gh-pages` package |

The app is pure client-side — no backend, no database, no accounts.

---

## Features

- **3 difficulty levels** — Easy (2 numbers, + −), Medium (3 numbers, + − ×), Hard (4 numbers, + − × ÷)
- **3 fraction levels** — practice with two fractions: addition & subtraction, multiplication, and division (answers stay exact and are shown as reduced fractions)
- **Custom mode** — choose the number count, which operators to include, and whether to play with whole numbers, fractions, or a mix of both
- **Leaderboard** — top scores saved locally by name
- **Hebrew / English / Dutch** — full RTL support with a language toggle
- **Sound feedback** — synthesized tones for correct answers, mistakes, and level completion

---

## Run locally

**Prerequisites:** Node.js 18+

```bash
git clone https://github.com/itaishopen/math-game.git
cd math-game
npm install
npm run dev
```

Then open http://localhost:5173/math-game/ in your browser.

### Other commands

```bash
npm run build    # production build → dist/
npm run preview  # preview the production build locally
npm run deploy   # build and push to GitHub Pages
```