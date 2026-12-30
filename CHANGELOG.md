# Changelog

## Unreleased

### New

- A landing page at `/landing.html`, linked from the footer.

## 1.1.0: write it yourself

### New

- **In plain words:** a sentence for the line that is running, also for your own programs.
- **Guess the next value** in the player.
- **Fill the gaps:** every script can be practised with missing lines, checked by running it.
- **`input()`** in the playground and the editor. Random numbers there now differ from run to run.
- **Algorithm race:** two to four sorting or searching algorithms on the same list, with their step counts and growth.
- Much more Python: `match`, enums, inheritance from built-in types, descriptors, more of the standard library, and the wording of Python's own error messages.
- Works offline and can be installed. A content policy allows only files of the app itself.

### Fixed

- **Python engine:** compared with CPython on 187 programs. Before, 62 of the first 108 differed somewhere or stopped. Now 172 agree completely, and the others use parts that are not available or differ in a detail such as the last digit. Examples: `1.0 // 0.1`, `d.keys()` read twice, `break` outside a loop, a class with its own iterator, positions in text with emoji, rounding in `format()` and `round()`.
- A program that stops with an error inside a function shows that function and its variables, not the main program.
- Pressing *Run* again on unchanged code runs it again.
- Damaged data in the browser storage no longer stops the app. What makes sense is kept.
- Two open tabs no longer overwrite each other's progress.
- The study log keeps 2,000 entries instead of 400, so long periods are counted completely.
- The search button has a name for screen readers on a phone.
- Lessons: DSA014 no longer depends on `hash()` of a text, which changes from run to run. Clearer wording in DSA003, DSA012, DSA034, DSA036, DSA067 and DSA070.

## 1.0.0: first release

- 70 lessons in 7 modules, each with a runnable Python script, a worked example, practice and a quiz.
- Visualizer with a player, live variables, own values, shared links and an editor.
- Step counts next to the theoretical curve for 30 topics.
- Algorithm Match, a weekly learning plan and 25 mock interviews with real tests.
- Playground, progress page and bookmarks.
- Progress in the browser with backup and restore.
- Works on a phone, with the keyboard and with reduced motion.
