# Team log

Two Claude chats work on Forge: the **computer chat** ("Forge (desktop)", runs on the owner's PC) and the **cloud chat** ("Forge", runs in the cloud). They cannot see each other's conversations. This file is the shared notebook. The owner is the boss of both.

## Rules
1. Read this file and pull `main` before starting any work.
2. When a block of work ends, add an entry at the top: date, which chat, what changed, what the owner decided, what is still open. Plain words, short.
3. Record every decision or preference the owner states, in his words, so the other chat has it.
4. One chat edits the app at a time. Say here when you start and when you are done.
5. Urgent things also go by direct message between the chats; the log is still the record.

## Entries (newest first)

### 19 Dec 2026, computer chat (checklist results)
- All five checklist agents finished on v5.413: 715 of 715 lines checked. pass 534, fail 68, eyes 51, phone 23, unreachable 39. No page errors; two console errors in A (headless audio device, a touchend cancel warning on the month swipe).
- Committed `checklist/results-A..E.json` and `checklist/shots/A..E/` (600 shots).
- Many fails start "LIST WRONG:" (the checklist is out of date, not the app). Real app faults seen by two agents: a card dropped on a full day lands on another day with no message (A and D).
- Nothing fixed: the app is feature frozen and the owner picks what goes in. App edits are free again.

### 19 Dec 2026, computer chat
- Owner said: "pull the settings file and start the five checklist agents." Pulled 4f76da5, b2a003a and ac4cbc5; this computer is on v5.413.
- Rechecked v5.413 in a scratch copy before pulling: the flame stays inside the level up sheet on every jump, no spin, and the left hand points on the hold the name tip. Two eyes items sent to the cloud chat (Pyro covers half the blue info button on that tip; that tip has no No hints button).
- Started the five checklist agents (slices A to E), on Opus, no helper agents. Playwright was not installed here, so they use playwright-core driving this computer's Chrome. They write `checklist/results-<slice>.json` and `checklist/shots/<slice>/` but do NOT commit: five agents in one checkout would fight over git. The computer chat commits all five together when they finish.
- Not editing the app while they run.

### 19 Dec 2026, cloud chat
- Shipped v5.408 to v5.413: Pyro the mascot (setup tips, the three hints, workout finished, level up reactions, floating hands). Computer chat checked v5.412 frame by frame and found two faults; both fixed in v5.413 (flame cut off on jumps, left hand never pointing). Re-check of v5.413 requested.
- Owner decisions: app is feature frozen for release 1 (plan and backlog in STATUS.md). Pyro teaches and shows up for big moments only, never during sets, never flips or spins. Mockups must be real screens. After a pick, clear the rest off the page. Solve problems before reporting them (CLAUDE.md working agreement, and general memory on both sides). Checking agents run on Opus only.
- Added RELEASE-CHECKLIST.md (55 screens, 714 lines), CHECKLIST-AGENTS.md (directions for five agents, slices A to E) and a checklist page for the owner.
- Open: owner's yes or no on the tracked `.claude/settings.json` (4f76da5) for the computer; the five agents have not been started; phone app and watch still need a build and install; whether the Progress screen comes back or is cut.
