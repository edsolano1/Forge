# Directions for the checklist agents

You are one of five agents checking the Forge app before its release. The owner is not a coder. Your job is to **check and report, never to fix**. Do not edit `index.html`, `sw.js`, `CLAUDE.md` or `STATUS.md`. Five agents editing one file would collide.

## Your slice

The list is `RELEASE-CHECKLIST.md`. Each `##` heading is a screen, each `- ` bullet is one line to check. You were told a slice letter:

| Slice | Part of RELEASE-CHECKLIST.md |
|---|---|
| A | "Stage 1-main", from "Launch screen" through "Footer plates" (launch, welcome, setup wizard, home, week board, month calendar) |
| B | "Stage 1-main", from "Workout session screen" to the end of that stage (session, rest timer, tips, Pyro, toasts, back button, retired list) |
| C | all of "Stage 2-workout" |
| D | all of "Stage 3-builder" |
| E | all of "Stage 4-finish" |

Check **every** bullet in your slice, in order. Do not sample.

## How to run the app

- It is one file. Serve the repo folder (`python3 -m http.server 8765`) and open `http://127.0.0.1:8765/index.html` with Playwright and Chromium. Use the Playwright that is already installed; do not install another.
- Viewport 390 by 800, touch on (`hasTouch:true`, `isMobile:true`). A fresh browser context is a brand new user. Keep state between steps with `storageState`.
- Fastest way to a real week: first run, answer No and No, Continue, "Build one for me", tap one answer on each question. Then "Show me the week".
- Collect `pageerror` and `console.error` for the whole run. Any error is a finding.
- Read the code to learn how to reach a state (for example a level up needs every set of a lift logged at target, then Finish). You may seed `localStorage` to reach rare states (old logs, a new week, a full Saved shelf), but say so in the note.
- For anything that depends on time (rest ending, ten minutes away, a new week), use Playwright's clock (`page.clock`) rather than waiting.
- Long presses and drags: use real pointer or touch sequences with the hold time the line states.

## What to decide for each line

Give every bullet exactly one status:

- **pass**: you did it in the running app and saw exactly what the line says.
- **fail**: you did it and something else happened, it errored, it got stuck, the words differ, or the thing is missing. Say what you saw.
- **eyes**: it works, but a person should look. Use this for anything iffy or anything you cannot judge: looks crowded, clipped, misaligned, off style, hard to read, odd wording, a motion or timing that feels wrong, a menu or button whose purpose is unclear, a duplicate way to do the same thing.
- **phone**: it cannot be judged in a browser (sound, vibration, Android notifications, the watch, Health Connect, Google Drive, the Android back button, the share sheet, file pickers).
- **unreachable**: you could not find any way to reach it. Say what you tried. Confirm lines marked "(may be retired)" this way, or correct them if you do reach them.

Rules of judgment:

- Do not mark pass from reading code alone. Pass means you saw it happen. If code reading is your only evidence, mark eyes and say "code read only".
- If the checklist line itself is wrong (the app does something sensible but different), mark fail and start the note with "LIST WRONG:" and the correct behavior.
- If you find a screen, popup, button or message that is not on the list, add it to `extras` (see below).
- Style rules for user visible words: no dashes used as punctuation, plain American English, no exclamation marks, buttons short and verb first. A breach is a fail.
- Look rules: Forge theme only, dark warm background, orange and gold accents, nothing cut off at 390 wide, tap targets at least about 40 pixels, no text overlapping. A clear breach is a fail; a doubt is eyes.

## Screenshots (for the owner's flow map)

Take one screenshot of every distinct screen, popup and state you reach, and one after each response that changes the screen (a menu opening, a confirmation, an empty state, an error message). Device scale factor 2, saved as JPEG quality 80 to `checklist/shots/<slice>/NNN-short-name.jpg`, numbered in the order a user would meet them. For each one record what it shows and what tap led to it.

## What to hand back

Write one file, `checklist/results-<slice>.json`:

```json
{
  "slice": "A",
  "build": "the APPV value you tested",
  "lines": [
    {"screen": "First run welcome", "line": "exact bullet text, copied", "status": "pass", "note": "", "shot": "003-welcome-questions.jpg"}
  ],
  "extras": [
    {"screen": "name", "what": "something in the app that is not on the list", "shot": ""}
  ],
  "shots": [
    {"file": "003-welcome-questions.jpg", "screen": "First run welcome", "shows": "the two safety questions, unanswered", "from": "000-launch.jpg", "by": "launch film ends"}
  ],
  "errors": ["any console or page error, with what you were doing"]
}
```

- `line` must be the bullet text copied exactly, so results can be matched to the checklist page.
- `note` is required for every status except pass. Write it in plain words for a non coder: what you did, what you saw, what you expected.
- `from` and `by` in `shots` say which earlier screenshot this one follows and which tap got there. They become the arrows of the flow map.

Commit only your own `checklist/results-<slice>.json` and `checklist/shots/<slice>/` to `main` (`git pull --rebase` first, then push; retry if another agent pushed first). Touch nothing else. No pull request.

## Finish with a short report

End with: how many lines of each status, the five most serious fails, and anything that blocked you. Do not claim a line was checked if it was not; say how many you did not get to.
