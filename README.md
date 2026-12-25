# DSA Visualizer

[![MIT License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**Watch every algorithm run, line by line.** 70 data structure and algorithm topics with a lesson, a live visualizer you can edit, and 25 timed coding interviews, all in the browser. No server, no account, no upload.

![Home page with the study goal, the learning plan and the way to the visualizer](docs/screenshots/home.webp)

*The screenshots show sample progress. A new visitor starts at zero.*

## What is inside

| Page | What you do there |
|---|---|
| **Lessons** | 70 topics in 7 modules (DSA001–DSA070). Each has the intuition, why it exists, how it works, a worked example, the cost, where real projects use it, common mistakes, practice and a quiz. |
| **Visualizer** | A real Python script runs step by step. The gold line is the line that just ran, the variables show what changed, and the picture follows. Change the values, or change the code itself. |
| **Measure steps** | 30 topics count their steps for growing inputs and draw them next to the curve that theory predicts. |
| **Algorithm Match** | Say what data you have and what you want to do. Fixed rules rank the ideas that fit and say why. |
| **Learning Plan** | Set a goal and your minutes per day and get the topics week by week. |
| **Mock Interviews** | 25 coding tasks against the clock, with hints, real tests, a cost question and a score. |
| **Playground** | An empty page that visualizes your own Python. |
| **Progress and bookmarks** | Mastered topics, quiz results, study days, notes and a backup file. |

### The visualizer

![Dijkstra running step by step with the graph, the heap, the code and the variables](docs/screenshots/visualizer.webp)

![Steps of binary search counted for growing inputs next to the curve O(log n)](docs/screenshots/steps.webp)

### A lesson and an interview

![Lesson on binary search with the four steps to finish the topic](docs/screenshots/lesson.webp)

![Mock interview with the task, the editor, the clock and the feedback panel](docs/screenshots/interview.webp)

### Finding your way

![Algorithm Match ranks topics for a list of values in which you want to find an item](docs/screenshots/match.webp)

![Learning plan with one week per step](docs/screenshots/plan.webp)

![Progress page with modules and study days](docs/screenshots/progress.webp)

### On a phone

![Home, visualizer and Algorithm Match on a phone](docs/screenshots/phone.webp)

## How progress is stored

- Reading a lesson, watching a run to its last step and answering the quiz are recorded by themselves.
- A topic is **mastered** when you tick its four steps: explain, implement, apply, retain.
- After a quiz the topic comes back for review after 1, 3, 7, 21 and 60 days. Fewer than two thirds right sends it back to the first step.
- Nothing reminds you unless you want it: the red dot on the bell is off until you switch it on in the user menu.
- Everything stays in your browser. A backup file moves it to another device, and restoring never replaces newer work with older work.

## How the numbers are checked

| Check | Where |
|---|---|
| All 70 scripts run in real Python 3.13, and the output shown in the app is that output | `scripts/run_lessons.py --check` |
| The built-in Python engine prints exactly the same as real Python for all 70 scripts and a broad language test | `tests/content.test.ts`, `tests/engine.test.ts` |
| Every script runs without an error for the smallest and largest value of each slider and for every option | `tests/content.test.ts` |
| Every interview solution passes its tests, and the starting code does not | `tests/practice.test.ts` |
| Algorithm Match gives the textbook answers, and never suggests Dijkstra first when a cost is negative | `tests/practice.test.ts` |
| Every page renders, reviews fall on the right day, a damaged backup is refused | `tests/render.test.tsx`, `tests/store.test.ts` |

441 automated tests run on every push.

### What is simplified

- **The Python is a subset.** The engine covers the language the lessons use: functions, classes, generators, comprehensions, exceptions, f-strings and parts of `heapq`, `collections`, `bisect`, `functools`, `itertools`, `math`, `random` and a few more. Files, `input()`, threads and installed packages are not available.
- **Steps are not seconds.** One step is one executed statement or loop round. That makes growth easy to compare and gives the same number on every computer, but it is not a running time.
- **The interview score is a study aid.** It comes from the tests, the cost question and the points you tick yourself. It does not predict a real interview.

## Run it locally

```bash
git clone https://github.com/LakshanGA-DEV/DSA-Visualizer.git
cd DSA-Visualizer
npm install
npm run dev        # http://localhost:5173
npm run check      # lint, tests, typecheck and build
```

Requires Node 20.19+ or 22.12+ (24 recommended).

To run the lesson scripts with real Python (3.13, no packages needed):

```bash
python scripts/run_lessons.py --check    # fails if any output changed
python scripts/run_lessons.py            # rewrites src/content/outputs.json
```

## Put it online

1. Open **Settings → Pages** in the GitHub repository and set **Source** to **GitHub Actions**.
2. Run the *Test, build and deploy* workflow again (or push to `main`).

Until Pages is switched on, the workflow runs every check and skips only the deploy step. The site is static: no server, database or API keys.

## How it is built

```
            ┌───────────────────────── main thread ─────────────────────────┐
 pages ──►  │ Workspace ──► client: the latest run wins, 9 s time limit      │
            │ Stage: note · pictures · player     Code · Variables · Output  │
            └───┬─────────────────────────────────────▲──────────────────────┘
                │ postMessage {script, values, mode}  │ Trace {steps, output, error}
            ┌───▼─────────────────── Web Worker ──────┴──────────────────────┐
            │ source.ts   reads the script and its #@ #: #? comments         │
            │ src/py      parses and runs the Python, one statement at a time│
            │ views.ts    turns live variables into pictures for each step   │
            └────────────────────────────────────────────────────────────────┘
```

**The script is the single source.** The code you read, the picture you watch, the numbers in the output and the inputs you can change all come from the same Python file. More in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md). Release notes are in [CHANGELOG.md](CHANGELOG.md).

| Layer | Choice |
|---|---|
| Build | Vite 8, TypeScript 7 |
| UI | React 19, React Router 7 (hash routes, so any static host works), Zustand |
| Engine | A Python interpreter in plain TypeScript, in a Web Worker with a time limit |
| Drawing | Hand-written SVG, no chart library |
| Tests | Vitest, Oxlint, saved output from Python 3.13 |
| CI/CD | GitHub Actions → GitHub Pages |
