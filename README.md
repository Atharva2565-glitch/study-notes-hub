# Study Notes Hub

Free, subject-wise notes for BCA students — **C Programming, Java, DBMS, Operating Systems, Computer Networks and Python** — with search, copyable code examples, favorites and reading progress. No signup; everything (including your progress) lives in your browser.

![Reading the Functions & Recursion topic: key points with checkmarks, a C factorial code block, subject badge](docs/screenshot.png)

**Live demo:** https://atharva2565-glitch.github.io/study-notes-hub/

## What's inside

**24 topics across 6 subjects** (4 each), written exam-first — every topic has crisp key points, a worked code/SQL example where relevant, and an "exam tip":

| Subject | Topics |
|---|---|
| 🔵 C Programming | Basics & Data Types · Loops & Conditionals · Functions & Recursion · Arrays & Strings |
| ☕ Java | OOP & Constructors · Inheritance & Polymorphism · Strings · Exceptions & Collections |
| 🗄️ DBMS & SQL | ER Model & Keys · SQL Basics · Normalization · Transactions & ACID |
| 🖥️ Operating Systems | Process vs Thread · CPU Scheduling · Paging & Segmentation · Deadlocks |
| 🌐 Computer Networks | OSI & TCP/IP · IP Addressing & Subnetting · Media & Switching · HTTP & DNS |
| 🐍 Python | Basics & Types · Conditions & Loops · Lists/Tuples/Dicts · Functions & Modules |

## Features

- 🔍 **Full-text search** across titles, points, code and tips (try *factorial*, *deadlock*, *subnet*)
- 📚 **Subject rail** with per-subject done progress bars + overall progress
- 📖 **Reader view** — checkmarked key points, syntax-dark code blocks with **Copy code**, exam tip callout, prev/next navigation, print-friendly layout
- ⭐ **Favorites** with a favorites-only filter
- ✅ **Mark topics done** — progress persists in `localStorage` across visits
- Fully responsive and keyboard friendly (cards are focusable, Esc goes back)

## Run locally

No build step, no dependencies:

```bash
git clone https://github.com/Atharva2565-glitch/study-notes-hub.git
cd study-notes-hub
python -m http.server 8000
# visit http://localhost:8000
```

## Project structure

```
index.html   # hero + search, subject rail, topic grid, reader view
styles.css   # warm notebook theme, topic cards, reader + print styles
script.js    # subject/topic content data, search/filter, favorites,
             # done-tracking progress, reader navigation
docs/        # screenshot used above
```

## Tech

HTML · CSS · Vanilla JavaScript — no dependencies.

## Author

**Atharva Suryawanshi** — BCA student & developer
Portfolio: https://atharva2565-glitch.github.io/code-with-atharva-portfolio/

## License

MIT — see [LICENSE](LICENSE).
