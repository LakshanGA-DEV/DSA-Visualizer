# DSA Visualizer

[![MIT License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**Watch every algorithm run, line by line.** 70 data structure and algorithm topics with a lesson, a live visualizer you can edit, and 25 timed coding interviews, all in the browser. No server, no account, no upload, and it also works offline.

![Home page with the study goal, the learning plan and the way to the visualizer](docs/screenshots/home.webp)

*The screenshots show sample progress. A new visitor starts at zero.*

**[Live demo](https://dsa-visualizer-beige-five.vercel.app/)** · **[See it in action](docs/screenshots)**: screenshots of the main pages.

## Landing page

Open `/landing.html` in the app or the live demo. Everything on it moves and can be tried out.

![DSA Visualizer landing page](docs/screenshots/landing-page.webp)

<details>
<summary>On a phone</summary>

<img src="docs/screenshots/landing-page-phone.webp" alt="DSA Visualizer landing page on a phone" width="300">

</details>

## What is inside

| Page | What you do there |
|---|---|
| **Lessons** | 70 topics in 7 modules (DSA001–DSA070). Each has the intuition, why it exists, how it works, a worked example, the cost, where real projects use it, common mistakes, practice and a quiz. |
| **Visualizer** | A real Python script runs step by step. The gold line is the line that just ran, the variables show what changed, and the picture follows. Change the values, or change the code itself. |
| **Fill the gaps** | Lines of the script are missing. Write them and let the program check them. |
| **Algorithm race** | Two to four algorithms work on the same list at the same time. See insertion sort win on a nearly sorted list and quicksort meet its bad case. |
| **Measure steps** | 30 topics count their steps for growing inputs and draw them next to the curve that theory predicts. |
| **Algorithm Match** | Say what data you have and what you want to do. Fixed rules rank the ideas that fit and say why. |
| **Learning Plan** | Set a goal and your minutes per day and get the topics week by week. |
| **Mock Interviews** | 25 coding tasks against the clock, with hints, real tests, a cost question and a score. |
| **Playground** | An empty page that visualizes your own Python. |
| **Progress and bookmarks** | Mastered topics, quiz results, study days, notes and a backup file. |

### The visualizer

![Dijkstra running step by step with the graph, the heap, the code and the variables](docs/screenshots/visualizer.webp)

![Steps of binary search counted for growing inputs next to the curve O(log n)](docs/screenshots/steps.webp)

### Learn to write it yourself

- **In plain words.** Under the code stands what the current line does, for every line you run, your own programs included. The sentence is built from the structure of the code by fixed rules.
- **Guess the next value.** The player asks what a variable will be before it shows the next step.
- **Fill the gaps.** Some lines of the script are missing. You write them, and the program is run to check them, so every solution that works counts. Hints say the line in words first.
- **`input()` works.** A program of your own stops, asks you, and goes on with your answer.

![Two lines of merge sort are missing, one is solved and one shows its hint](docs/screenshots/fill.webp)

### The race

![Insertion sort, merge sort and quicksort working on the same list](docs/screenshots/race.webp)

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
- Two open tabs share the same progress and do not overwrite each other.
- Everything stays in your browser. A backup file moves it to another device, and restoring never replaces newer work with older work.

## How the numbers are checked

| Check | Where |
|---|---|
| All 70 scripts run in real Python 3.13, and the output shown in the app is that output | `scripts/run_lessons.py --check` |
| The built-in Python engine prints exactly the same as real Python for all 70 scripts, a broad language test and 172 small programs, error messages included | `tests/content.test.ts`, `tests/exercises.test.ts` |
| Every script runs without an error for the smallest and largest value of each slider and for every option | `tests/content.test.ts` |
| Every interview solution passes its tests, and the starting code does not | `tests/practice.test.ts` |
| Every algorithm of the race sorts or finds correctly for all kinds of lists | `tests/practice.test.ts` |
| Algorithm Match gives the textbook answers, and never suggests Dijkstra first when a cost is negative | `tests/practice.test.ts` |
| Every line of every script gets a sentence in plain words, and the gaps of every script can be solved, but not left empty | `tests/exercises.test.ts` |
| Every page renders, reviews fall on the right day, damaged data is repaired and a damaged backup is refused | `tests/render.test.tsx`, `tests/store.test.ts` |

810 automated tests run on every push.

### What is simplified

- **The Python is a subset.** The engine covers functions, classes with inheritance and special methods, dataclasses, enums, generators, `match`, exceptions, f-strings and the parts of the standard library a learner meets first, such as `math`, `random`, `collections`, `heapq`, `itertools`, `re`, `json`, `datetime` and `statistics`. Not available: `async`, threads, complex numbers, `decimal`, metaclasses, the internet and installed packages such as NumPy. Files exist only while the program runs.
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
python scripts/run_lessons.py --check    # fails if any output changed, also checks the 172 programs
python scripts/run_lessons.py            # rewrites src/content/outputs.json
```

## Use it offline

The first visit of the built app keeps a copy of all files (about 2 MB) in the browser. After that it opens without a connection, and the browser can install it like an app. An update is loaded the next time you open it with a connection.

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
