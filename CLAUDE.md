# Forge

An offline workout logger. One HTML file, no build step, no account, no server.

**The app is named Forge** (renamed from "Arcanum" in v4.145 — "Forge" was originally just the
theme name). The repo and Pages URL are now `edsolano1/Forge` → `edsolano1.github.io/Forge/`
(renamed Aug 26, 2026); a stub repo named `Arcanum` holds the OLD address with a redirect page
plus a kill-switch service worker, so installed apps that still point there follow along with
their data intact — do not delete that stub. The old name deliberately survives in: the Android
package (`com.edsolano.arcanum` — changing it forks the app and orphans everyone's data), the
desktop folder names, and the service-worker cache prefix (`arcanum-vNNN`). Write "Forge" in
prose and leave those identifiers alone.

Ships as two halves:
- **Web** — GitHub Pages serves `main`. This is the half that gets tested.
- **Android** — a Capacitor wrapper (`com.edsolano.arcanum`) loading the same URL. Not in this repo:
  it is its own git repo at `Desktop/Dev Projects/Arcanum-Android`, started 2 Oct 2026 at phone 1.5 / watch 1.17
  (first commit `64425d1`), pushed to the PRIVATE repo `edsolano1/Forge-Android`. Private on
  purpose and it stays that way: the release notes put the Play upload key in that folder.
  **Commit AND push the Android and watch source there whenever a build ships**, the same way web
  builds are pushed here. Its `.gitignore` keeps out the signing keys (`*.jks`, `keystore.properties`, which
  PLAY-RELEASE.md tells you to put in that very folder), `local.properties`, 158MB of gradle
  output and `node_modules`.

`index.html` is ~1.6MB and contains everything: markup, one `<style>` block, one `<script>` block.
That is deliberate — it is why the app works offline as a single artifact — and it is also the
main constraint on how to work in it. See **Traps** below before editing.

---

## Working agreement

- **Push without asking.** Commit and push finished work to `main` directly. Never branch — Pages
  serves `main`, so a branch never reaches the phone.
- **Bump both versions every time.** `APPV` in `index.html` and `CACHE` in `sw.js`. The service
  worker will serve the old build otherwise. `v4.9` is followed by `v4.10`, not `v4.91`.
- **End every reply with a TLDR and the build number** to look for, then **WHAT'S NEXT in ONE
  SENTENCE.** Not a paragraph, not a list — a long one defeats the point of a TLDR. Say what is
  pending, or recommend one step only if a user would be worse off without it, or say there is
  nothing worth doing. An empty queue is a legitimate answer; never invent work to fill the line.
  Owner's words (8 Sep 2026): *there are times where we are just adding bells and whistles for no
  reason... If there is nothing to improve, simply state it so we don't over engineer.*
- **The user is not a coder.** Short answers by default; they will ask for detail.
- **Two chats, one notebook.** A computer chat and a cloud chat both work here and cannot see
  each other's conversations. Read `TEAM-LOG.md` and pull before any work, and add an entry when a
  block of work ends, including every decision the owner states.
- **Install every phone and watch build at once, without asking** (owner, 20 Dec 2026: *You don't have to tell me or ask me to install. Always install whatever you need to on these two apps. We want to make sure we keep that up to date*). After any build in Arcanum-Android run `bash tools/install.sh`: it finds the phone and the watch over Wi-Fi by name (no pairing code while wireless debugging is on), installs with `install -r` and never uninstalls (that would wipe his workouts), skips a device where Forge is open on screen (he may be mid-set), and puts rotation back. The Windows task **Forge auto install** runs `tools/install-auto.vbs` (hidden) every 10 minutes, which runs `install.sh --auto`: it does nothing until a build is newer than what it last installed (`tools/.installed-Phone.txt`, `.installed-Watch.txt`), then installs the moment that device is on the home Wi-Fi, and writes what it did to `tools/.install-log.txt`. The watch drops off Wi-Fi often, so this is how a watch build reaches him. Never write "built, not installed" as a resting state again.
- **Solve it, do not just report it.** Owner's words (19 Dec 2026): *if you run into a problem,
  please try to find a solution, dont just give up or tell me, it's not working. Dont be a lazy
  employee.* When something fails or looks blocked, try the other ways through first: read the
  actual error text for the remedy it names, look for another tool or route, and only then come
  back, with what was tried and the one thing needed from him. What prompted it: a cloud chat
  reported "the bridge to the desktop is blocked" for several turns when the refusal itself named
  the fix (an approval card it could have shown him at once). This does not loosen the rules on
  risky or irreversible actions; those still get asked first.
- **Only the Forge theme is in scope** until the themes get their own v5.x pass. Obsidian,
  Frost and Moonwell stay frozen (`THEMES_ON=0`) — check whether a selector is theme-scoped
  before changing it.

## Settled in September 2026 (binding on new copy and code)

- **Gold requires holding the weight** (`holdsWeight`, v5.96). A set never earns gold lighter
  than the set it beats. Score is still Epley; no rep cap (rejected: it would strip gold from
  15-rep isolation work). Colours: gold = beat, violet = matched, nothing = under. No bronze.
  **Gold always sounds like gold** (v5.106): beating last session and a lifetime best play the
  same fanfare. Never split gold into kinds by sound or shade; a first-ever set stays quiet.
- **Instructions and card notes are plain English** (v5.97). No lockout, brace, hinge, sternum,
  lats, scapula, pike. Say what it means. Card notes never carry one-body advice ("if the knee
  complains") or expert escalation ("plate on the back"); a progression is a last cue for everyone.
  A glossary sheet is parked; inline tap-a-word links were rejected.
- **No dashes in user copy, including " - "** (v5.98). Period, comma, colon or rewrite. Ranges
  (2-3 min) and compounds (pull-up) are fine. Check `—` escapes too; grep misses them.
- **Level-ups are per row** (v5.94): `lastForSlot`, `isReady(exId,tgts,slot)`, plan items carry
  `slot`; `applyLevel` matches base id AND slot. `lastFor` stays cross-slot for the Last chip.
- **`ask()` has two more knobs**: `onNo===false` hides CANCEL (a statement with one answer);
  the 7th arg names the no-button (NOT NOW). The queue signature moved to index 7.
- **Every user-typed string is `esc()`'d where it lands in HTML** (names, notes, custom links).
- **Unlocking is per card** (v5.112). `unsealOne(id)` on the hold menu of a locked card; the footer UNLOCK THE WEEK button is gone and must not come back. `doUnseal`, which opened the whole week again, went in v5.471. A passed day still undone shows a Waiting pill; three or more collapse into one line (`waitingCount`).
- **A deleted workout is recoverable** (v5.236). `mkDelete` and `mkDeleteX` call `scrapPut(id)`
  first, which copies it into `DB.scrap` (newest first, `SCRAP_MAX` 20, no expiry). `openScrap`
  shows them; `scrapBack` returns one to Saved workouts keeping its own id, `scrapBurn` is the
  only thing that really deletes. Never add a clock to it, and never restore straight onto a day.
  `W` is NOT pruned when a workout is deleted, so `W[id]` cannot answer whether an id is free:
  `WSTOCK` (the built-ins, snapshotted in `mergeCustom` before the user's are merged over them) is
  what to ask.
- **The copy that is not on this phone** (v5.286). `drivePush` rides the same two seal points as
  `vaultPut` and sends `backupBlob()` to a **visible** `Forge` folder in the user's own Drive.
  **Never move it to Drive's hidden app folder**: Google's own docs say that folder is invisible
  to the user AND to every other app, so he could never open his own backup, hand it to anybody,
  or let an assistant read it. The scope is `drive.file` (only files Forge made, and the
  non-sensitive tier: no security assessment, no audit), and **Google's sign-in script is fetched
  the first time somebody says yes and never before** - an offline-first app does not call Google
  on every launch for a feature most people will not use.
  **`DRIVE_CID` empty means the feature does not exist**: the row hides itself, nothing is asked,
  nothing is fetched. That is how it shipped ahead of a client id, which can only be made once in
  the Google Cloud console against a real account.
  **Set 8 Nov 2026** (v5.287), in the owner's own Google account: project **`forge-514202`**, Drive
  API enabled, consent screen **Forge**, audience **External** and left in **Testing** so it needs
  no Google review, the owner the one test user, Web client **Forge Web** whose Authorised
  JavaScript origins are `https://edsolano1.github.io` and `http://localhost:8131` (the second is
  what lets the preview server test it). A client id is **public** and belongs in the repo; the
  client **secret** Google shows beside it is not here and never may be, because a secret in a
  page anybody can view source on is not a secret, and this sign-in does not want one.
  Proved end to end on the live site the same day: consent granted, `My Drive / Forge /
  forge-backup.json` created and private to him, and the folder id the app cached matches the one
  in Drive's own URL. The file id is cached too, so every later send **overwrites that one file**
  rather than piling up copies.
  The console has been redesigned: it is **Google Auth Platform** now, not "OAuth consent screen",
  and the setup is a four step wizard (App Information, Audience, Contact Information, Finish).
  Any older walkthrough of this is stale.
  `backupBlob()` now carries `VAULT`, so a restore brings every day and not just today; a file
  from before v5.286 has none and simply starts a fresh history.
  **A 200 carrying no file id is a failure, not a success.** Otherwise the switch reads ON,
  Settings says it was sent, and the Drive is empty - the worst state a backup can be in, because
  it is the one nobody goes and checks. Found by a mock of Google's API, which also covers the two
  cases that are awkward to produce live: a token dying mid-errand (one retry, silent) and the
  user deleting the file out of their own Drive (forget the id, make a new one, never fail for
  ever). A failed send is recorded and shown in Settings and **never interrupts**: the usual cause
  is no signal and the next workout fixes it.
  **The Android app got its own way in** (v5.288 / APK 1.6, 8 Nov 2026), and it is NOT the one
  written down here the day before. Google still refuses to sign anybody in inside an embedded
  browser, but the answer was never a system browser, a deep link, an intent filter and PKCE:
  `AuthorizationClient` (`play-services-auth`, the current non-deprecated path) does it natively,
  **asks once, and from then on returns a token with no window and no interaction at all**.
  Google's own guidance is also never to keep a refresh token on a device, which the browser flow
  would have forced. `DrivePlugin.kt` is about forty lines and hands the page a token; everything
  after the token is identical on both halves, because it is plain HTTP with a Bearer header.
  There is no intent filter in that app and there must not be one.
  **WHAT IDENTIFIES THE APP IS ITS SIGNATURE, NOT A CLIENT ID.** The Android OAuth client ("Forge
  Android", same `forge-514202` project) carries the package name and the SHA-1 of the signing
  key, and Play Services checks both, so `DRIVE_CID` governs the WEB half only and an empty one
  does not switch the app off. `driveAvail()` asks whether the PLUGIN is there instead, so an
  older APK hides the row the same way a missing client id does. The key is
  `~/.android/debug.keystore`, SHA-1 `AC:45:97:...:84:72`, **now a third thing hanging off that
  one file** after the watch pairing and installing over existing data; signing with Play later
  ADDS a second Android client, it does not replace this one.
  **The consent screen is launched from MainActivity, not the plugin**: Play Services returns a
  `PendingIntent`, Capacitor's `startActivityForResult` takes only an `Intent`, and a launcher
  for an IntentSender has to be registered while the activity is still being created, which a
  plugin can never do. If that launch throws it answers with a null Intent on purpose.
  **The page times the native ask out after ninety seconds and that is load bearing.** It earned
  its keep on the first run: the screen timed out under the consent window, Android tore the
  activity down, and the plugin call died with it. Without the timeout the promise hangs for
  ever, `DRV.busy` stays on, and every copy from then on stops silently. Anything that awaits a
  native dialog wants the same guard.
- **A copy in Drive is never written over one that holds more** (v5.289, from the nine reviewer
  pass of 16 Nov). An install with no file id of its own used to find the backup BY NAME and write
  straight over it, so a new phone with one workout replaced a year of history the moment Drive
  was switched on, and the phone and the browser shared one file, last finisher wins. `drivePut`
  now writes blind only when the file is still exactly what THIS install last sent (`driveState`
  against Google's `md5Checksum`, kept in `arc_drive_md5`). Otherwise it reads the file first
  (`driveCovers`) and replaces it only when every session in it is already here, matched by DATE
  and counted, never by workout id, because `wkCopy` re-points ids. A file holding something this
  install lacks is left alone and the install starts its own beside it,
  `forge-backup-<the day it started>.json`. A binned file counts as gone (a write into the bin
  succeeds and saves nothing), and a 404 on making the file clears `arc_drive_dir` and tries once
  more, because a deleted folder used to kill the backup for good. Eleven cases against a mock of
  Google's API, including the 200 with no id. **Not yet seen against the real Drive.**
- **Anything named in an `onclick` string is live, and a caller search of the script will not
  find it** (v5.289). v5.270's dead code clear out removed `mkCreate` and `mkShell` because nothing
  in the script called them; four buttons in the builder did. CREATE THIS WORKOUT threw and made
  nothing for nineteen builds, so a workout could be forged but never built by hand, and nobody
  saw it because forging worked. Before deleting a function, grep the WHOLE file for its name,
  markup strings included, and click the buttons of the screen it lived on afterwards.
- **The reviewers' bug list, worked through** (v5.290, 17 Nov). Each of these was reproduced or
  read in the code first, and re-run in the preview after.
  **The wrist follows the workout that is RUNNING, not the day the phone is looking at.**
  Looking at another day makes it `CUR` and opens an empty session for it; leaving deleted the
  empty session and left `CUR` on it, so the next push told the watch the workout was closed.
  `wearRun()` is the one with sets on it, `wearPush` works everything out for that and puts `CUR`
  back, `wearHome()` brings the phone back before a press from the wrist is acted on, and
  `leaveSession` returns `CUR` and pushes. Never read `CUR` in new wrist code without it.
  **`wearNext` falls back to a walked-past lift (`walked`) when that is all there is left**, so
  skipping the first lift and finishing the rest no longer reads as no session.
  **The lattice is worked out in the lifter's own unit.** `lu`/`lw`/`ls` are lattice units
  (tenths of a pound, or quarter kilos); `stackU`, `stackPaceU`, `paceU` are the unit versions
  and `stackStep`, `stackPace`, `paceFor` still answer in pounds. In tenths of a pound a
  kilogram stack has a common step of ONE, so kg users got no lattice or a wrong one. Pounds are
  numerically unchanged. **The rungs sit on the remainder most logged weights share
  (`latRes`), not on the heaviest weight**, which hung the whole lattice on a stray top set.
  **A fix rewrites only the lines that are wrong**: `easePlan` used to write one weight into
  every line and flatten a pyramid. **`DB.upSet` remembers what a raise wrote**, so the same
  lift typed by hand in another workout is no longer judged as a raise; old stamps have no
  record and are judged as before.
  **A just-today edit rides in the open session (`A.esnap`)**, so the app being killed before
  Finish still asks the question. **A vault boundary on day one is kept** (the floor is not
  replaced when `mark` is set or the floor carries `r`). **A restore never writes `arc_drive`.**
  **`sfx` drops a sound while the page is hidden even when the context is running.**
  **`persistNow` notices a save that did not land**: drops the `:bak` copy, tries again, and
  says so once a launch (`SAVEFAIL`). **`planDropFrom(id,from)`** takes a workout off ONE day in
  a two week program so its twin survives a drag, and going back to one week no longer orphans
  workouts when Saved is full. SHOW ME on the import question opens the sheet (it used to
  disarm the check first). `--violet`, `--line2` and `--cream` never existed: they are
  `--match`, `--line` and `--txt`.
  **Deliberately not done:** two tabs of the web app can still overwrite each other; a weighted
  bodyweight set (push-ups with a plate) still scores below a longer unweighted one, because
  ranking them needs the lifter's bodyweight and that is the owner's call.
- **The app keeps its own history, and a checkpoint is never the only copy of a day** (v5.285).
  `VAULT` (`arc_vault`, its own Store key so a big one can never endanger the DB save) is one
  entry per day anything was logged: a diff of the whole DB against the state the entry before it
  rebuilds to. `vaultPut` is called from a sealed session, a day marked done, the launch, and
  `vaultGo`; the day-coalescing (today's entry is REPLACED, never added to) is what keeps a year
  at about 365 entries. No switch and no clock, like the scrap heap, because nothing leaves the
  phone. This is **incremental forever** with **GFS** retention, which is also **event sourcing**,
  and `DB.logs` was already an append-only list of dated immutable records, so the shape was not
  invented for the backup. Measured: 1499 bytes a session, about 3MB for a decade at four a week.
  Three rules came out of three defects, all found by TESTING and none visible by reading:
  **A checkpoint carries its diff AND a snapshot, never a snapshot instead of its diff.** The
  first version wrote the snapshot in place of that day's diff, so thinning removed the day's
  session with it and every replay afterwards came out one short. Carrying both is the whole
  reason "dropping a checkpoint loses nothing" is true; `vThin` therefore deletes only `db`/`f`
  and only from an entry that still has `k`. Caught by replaying two simulated years and
  comparing all 417 entries against the state each was written from.
  **The entry's stamp is the key, and it is made unique on write.** `Date.now()` is not: two
  writes in one millisecond collided and tapping Tue Nov 3 offered to restore Sun Nov 1. The list
  hands `vaultGo` a STAMP and never a position, because `vThin` removes entries and the launch
  writes one four seconds in, so a position read when the sheet was drawn can point elsewhere by
  the time it is tapped.
  **A restore writes a BOUNDARY first (`vaultPut(1)`, `r:1`), which nothing may coalesce over.**
  Without it, going back on a day you had already trained let the next write replace the very
  entry holding the state you left, so the dialog's promise that you can come back was false.
  Measured live: 10 sessions down to 7, and the launch write four seconds later took the 10 away.
  `vGuard` is the size valve (`V_CAP`, well under the localStorage quota because Chrome counts
  UTF-16) and it should never open: snapshots go first, oldest after the floor, and only when the
  floor is the last one left does it fold the oldest days into it as a **synthetic full**, counted
  in `VAULT.rolled` so the sheet says so. The vault can never be smaller than one copy of the DB.
  **The cloud half is not built.** The ask the owner described, *yes back me up on the cloud, or
  no keep me offline*, belongs with Drive: it is a question about something leaving the phone, and
  until something does there is nothing to consent to. This is the layer that has to exist first.
- **Your data is a list, and sharing lives with the workouts** (v5.237). The Backup & restore sheet
  is gone; Settings carries the status line (`ydAuto`, drawn by `autoBkDraw`), then rows, with
  `Put a copy back` alone in warning colour. **Never put this back in a grid**: a tile cannot hold
  the state line, forces the label under a legible size, and makes the destructive action look
  like the safe one. Sending a workout is `shareOne`/`oneBlob` from the workout's own buttons;
  `openBring` (the plus in Saved workouts) is the only way in, with `window.__forgeFileIn`
  gating the tap the file card until the wrapper can really be handed a file.
- **One lift open at a time, and the tools are behind one button** (v5.292, owner picked 7B,
  17 Nov; this replaces the four plates of v5.238 on the session screen). The open card is name,
  coaching line, Last, a LB / REPS heading, the sets and the foot. Every other lift is one line:
  its name and the plan, then `2 of 4`, then `Done`. `sfApply` decides which is open and is
  called from `renderSession` and `updateProg`; `SF.id` is the open row and nothing is stored.
  **A shut card is only not drawn**: every `sr-`, `w-` and `r-` id is still in the page, which is
  why the wrist, `plLand` and the rest timer needed no change. Never build the folded line by
  leaving rows out of the markup. A superset opens and shuts as one (`.ssgrp`), and the one
  bright log button (`.srow.next`) sits on whichever half has done fewer. Finishing a lift opens
  the next unfinished one AFTER it, 700ms later so the grade is seen, and only goes back for a
  walked-past lift when nothing is left ahead, the same rule as `wearNext`.
  The three dots (`.ex-more`, `openExMore`, `exMoreGo`, `#exMoreOvl`) carry How to do it, Plate
  calculator, History, Your note, Swap this lift and Edit this workout. `XMORE[id]` holds what
  each row needs so only an id crosses into an onclick. `.ex-links` is still built and is hidden
  by CSS in the Forge theme; the swap icon left the card for the menu.
  Tested in the preview on his real Push day by clicking the real buttons. **Not yet seen on the
  phone or against the watch.**
- **A new week asks about what it left behind** **(GONE since v5.465, see its entry.)** (v5.296, owner picked 1 of three; he was a
  workout behind and the reset left him not knowing where he was). `weekHello` asks one question
  per missed workout, crest NEW WEEK, DO IT TODAY or LET IT GO, capped at three, and says nothing
  else on such a week. **The days stay: a "next workout" list was weighed and parked.**
  `carryAdd` keeps it in `DB.carry={ws,items:[{id,dk}]}`, never in `DB.days`, and `carryCard`
  draws it on the day it was answered with a Last week pill. Its session is stamped `wk:'lw'`,
  which is no weekday on purpose: the workout's own day this week is still owed, no bonus card
  is drawn, and `bonusHeal` skips it. Anything new that reads a log's `wk` as a weekday must
  expect `'lw'`. The card cannot be removed once accepted and expires with the week.
  Tested in the preview by clicking the question and the card; the finish was simulated.
- **The lifter is in the app, and the How To sheet is calm** (v5.297, 23 Nov; owner reviewed all 100 lifts one by one, then
  picked two views side by side and option C of three). `FIGLIB` is `tools/figure-rig.js` plus `tools/figure-lifts.js` sealed in
  one function, because the rig has its own `B`, `R` and `lerp` and the app has an `R()`. **Those two tool files stay the
  source**: change a lift there, check it on the review page, then rebuild into `index.html`; never edit the copy in the app.
  `figOf(exId)` finds the lifter (`FIGMAP` holds the ids that differ, a Pump Day `p_` id uses its twin), and `insAnimShow`
  draws it. **The old hand drawn figures are gone** (v5.299, owner: remove the old drawings from the app): `ANIM`, its 4,892
  lines, and everything in it (`held`, `saPullPose`, `SAP`, `drawSaPullS` and the rest). Older notes in this file about those
  drawings, the straight arm pulldown, the sumo squat side view, the even tempo, describe pictures that no longer exist; the
  DECISIONS in them still bind the lifter. `FIGSTILL` took over from `ANIM.still`.
  **A kettlebell is its own exercise, never a switch on the dumbbell one** (v5.300, owner). `kbgoblet` and `kbsumo` are full
  entries with their own history, records and weight steps; the reason is the lattice, which is learned per lift, and a
  kettlebell and a dumbbell do not go up in the same steps. The Dumbbell / Kettlebell switch (`KBNOW`, `KB_OK`, `kbSet`,
  `#insKb`) is gone and must not come back; `DB.kb` may still sit in old data and nothing reads it. Sessions logged with the
  switch on stay under the dumbbell lift, because nothing ever recorded which they were. The kit tag is `kb`, which no
  wizard kit owns, so neither lift is ever generated: they are picked on purpose in the builder. On the lifter a kettlebell
  lift is the dumbbell lift with different gear (`twin`, `g9_kb` in tools/figure-lifts.js). No kettlebell only moves were
  added; swings and the like are a separate decision.
  **Four more in v5.301** (owner reviewed each): `kblunge`, `kbstepup`, `kbsldl`, `kbrow`, the lifts where the bell simply
  hangs from the hand (`hang` in tools/figure-lifts.js). The bell's handle is one thick arch drawn from his photos, with the
  fist over it. **A hanging bell is far wider than a dumbbell, and where it lands against the legs is decided by the camera,
  not only the carry**: on the lunge the far bell sat exactly on the leading shin from the usual slant, and he rejected both
  drawing it behind (reads as through the knee) and over (reads as between the legs). A pose may now ask for its own slant
  (`p.slant`, degrees, 38 by default); the kettlebell lunge uses 20 with the bells carried wider. `tools/figure-check.js`
  tests a kettlebell's ball against both legs. Two lines that flashed at the pelvis went in the same build: in the lunge the
  near thigh is pinned over the trunk, and the hip joint hides a thigh's outline out to 22, not 19, on every lift.
  The step-up keeps one foot on the box for the whole set on purpose; the words say all reps one leg, then switch.
  The far side of the arch is drawn thinner than the near side (v5.365, his words).

  The sheet is three named parts, **Set up, Do, Avoid**, with thin rules. **The only orange on it is the muscle at work on the
  lifter and those three headers (v5.298, his words: in that orange as headers, but that is it), and every word is one colour.**
  A changed lift is rebuilt into the app with `node tools/figure-build.js`. His words on the version before: the orange brings my attention all over
  the place, and the muted text looks cluttered. The How To eyebrow, the round stamp, the glowing dots, the dashed box round the
  mistake and the FRONT and SIDE captions are gone and must not come back; he had already ruled that the figures carry no view
  labels. Three rig rules came out of the review and hold for every lift: a part never cuts its outline into the part it is
  joined to unless the joint is folded right back (`foldOf`, `nbs`); limbs pinned together by `layer` still draw near over far;
  and a muscle that is not lit is not drawn if, seen edge on, it would read as a line (`uptrap`).
  Checked in the preview by measurement, because the pane draws no frames: all 131 exercises find a lifter, both canvases draw
  with the lit muscle, the three text blocks compute to the same colour, no sideways scroll at 375px. **Not seen on the phone.**
- **Three notes from the gym** (v5.293, 21 Nov, owner picked 1A, 2B slower, 3A).
  **The set that is waiting is a hollow ring** (`.exc .srow.next .chk`: dark, 2px gold border,
  gold anvil). Filled orange is what a set that beat the record looks like, so never fill the
  waiting one again: it read as done, and as a best.
  **The move to the next lift is shown** (`sfMove`, `sfSpan`, `SF_MS` 600). The finished card
  folds to its line, then the next opens and is lit round its edge (`.sf-glow`). The fold is
  drawn BEFORE the state changes and the open after, and the next step waits on the fold's
  `onfinish` with a timer only as backstop: a timer alone cut the fold short on a busy page.
  A fold holds its last frame (`fill:forwards`), so anything that takes over first must call
  `sfStill()`, or the card stays pinned one line tall. A TAP on a shut card is answered at once but is not a snap (v5.294, owner): the card he left closes while the one he picked opens, both together over `SF_TAP` (450), no glow.
  **A finished lift is stamped** (v5.295, owner's idea; he picked the anvil over the word DONE, because the line under it already says Done). `sfStamp` drops the app's own `ANVIL` in a seal onto the card 350ms after the last set, sparks (`sfSpark`, fixed on the body because `.exc` clips) fly from where it lands, the card takes the blow, and the move waits 1050ms instead of 700. Motion Off or a hidden page skips it. No sound of its own: gold already has one.
  **Ease in** (`backAsk`, `backPlan`, `backDown`, `#backOvl`; v5.366 changed the count, see the 9 Dec entry). A lift not logged in `BACK_DAYS`
  (14 since v5.366) is offered lighter, one notch at two weeks and one more each week after, asked ONCE before the first set,
  one tap for the lot, in cooled steel so it is never mistaken for a level up. Measured per
  LIFT from its last logged day, never by counting workouts. A notch is the level up's own
  chain pointed down (`latticeNext`, `dbWalk`, `plateNext`), **never a percentage**: owner, 60
  less 10% is 54 and no rack has it. No recalibrate button, owner's call: the prompt is enough.
  `DB.backDone[wk|slot]` holds `e` or `k` plus the last session's date, so one break is one
  question and logging the lift ends it. `backHeld` keeps `isReady` false for an eased lift, or
  the card would offer a raise off the heavier session from before the break. A target already
  under what he last lifted is not eased, and a second notch that would take off more than a
  quarter is refused. Backing out records nothing. Pump Day is outside it.
  Tested in the preview by clicking the real buttons. **The fold's speed cannot be judged in
  the preview pane and nothing here has been seen on the phone or the watch.**
- **The exercise card is buttons, and you say what it shows** (v5.238, owner picked B). The row
  under the name is four plates, icon over word (`body.forge .ex-links a`): HOW TO, NOTE,
  HISTORY, PLATES. `openExHist` is every session that lift appears in (`histForEx`), best at the
  head. **The three Show this on the exercise ticks are gone** (v5.302, owner: not relevant any
  more, now that one lift is open at a time). The coaching line, your note and Last are always
  on the open card; `exShow`, `exShowTick` and `exShowBox` no longer exist, and `DB.exShow` may
  sit in old data with nothing reading it. Do not bring the tick back.
- **The polish pass, 26 Nov (v5.316 to v5.320), and MOST OF IT IS NOT YET REVIEWED BY HIM.** An audit
  measured every screen (type, controls, sheets, colour, motion, sounds, hints) and he then picked
  the first three decisions himself from mockups; for the rest he said, from the gym, *run these
  through a few agents and select the best one and go ahead and implement them, and we will go by
  them one by one afterwards*. Three reviewers voted, I built to the votes, and every item below
  marked UNSEEN may change or come out. The mockups and the audit pages are listed in the memory
  note `forge-polish-audit`.
  **A sheet rises from the bottom and can be dragged away** (v5.317, HIS pick, and he tried the
  drag in the mockup and said perfect). `sheetIn`/`sheetOut` are called from `ovlWatch` and put
  `rise` and `leaving` on the overlay; **both are taken off by a timer, never by animationend**,
  because a page that is not being painted fires none and a sheet stuck mid rise is a sheet off
  the screen. `leaving` keeps a closed overlay drawn for 220ms with `pointer-events:none`, while
  `.on` has already gone, so every `.ovl.on` test in the app still means what it meant. **The
  overlay is still what scrolls**: `margin:auto auto 0` on the sheet seats a short one at the
  bottom, and unlike `justify-content:flex-end` it never clips the top of a tall one.
  `sheetDress(ovl)` runs on every open and adds the bar (`.sheet-grab`) and the X; `sheetGrab`
  follows the finger, fades the sheet and the dark with distance, and past 30% of the height or
  on a flick calls **`backCloses(id)`, the same thing the hardware back does**, so an unsaved
  change still asks first and the sheet settles back. Motion Off skips all of it.
  **One X on every sheet** (v5.317, his pick C): `.sheet-x` is 38px and one drawing (`SHEETX`).
  Sheets that had none get one injected top right (`.sx-auto`, the sheet gains `has-x`); the three
  older kinds (`.sheet-x` with a typed times sign, `.dsx`, `.sv-x`) are redrawn to match on open.
  A question (`askOvl`) and the finish screen (`exportOvl`) get no X (`SHEET_NOX`). The word CLOSE
  is gone from every sheet that had nothing to confirm. **A foot that stays in view on a long
  sheet is NOT built.**
  **A sheet names itself** (v5.317, his pick): History, Your note and How to do it carry
  `data-ttl` on their h3. The h3 still holds the lift's name, which is what the setters write; CSS
  draws the `data-ttl` as the title and the lift's name as the smaller line. The lift menu keeps
  the lift's name, since that sheet IS the lift's menu.
  **One set of type** (v5.319, his pick: compact, the title font for the missing one, no faked
  bold). A script snapped every `font-size` in non theme rules: labels 10 and 11, text
  13 and 15, titles 16 and 20, numbers 18 and up, nothing under 10. Measured after: about 19 font
  and size pairings where there were 48, and no screen gained a clipped or overflowing element.
  **`body.forge{font-synthesis:none}`** is what stops faked bold: Share Tech Mono exists at 400
  only and was being asked for at 500 to 900. Never remove it to "fix" a label that looks thin;
  load a real weight instead. Bricolage Grotesque was named in rules the theme never restyled and
  was never in the Google Fonts request, so the day names and the Level up and dialog banners are
  Marcellus now.
  **UNSEEN: the bin is calm everywhere** (v5.316): no red on `.dsb.bad`, `.mk-x` or `.dayact.del`.
  Deleting is recoverable, and red is kept for the question that asks if you are sure.
  **UNSEEN: one drag handle** (v5.316): 18px in the warm tan on the board, the session and the
  builder. **UNSEEN: the rest bar's buttons are 40 tall** and the bar is 60 (they were 28).
  **UNSEEN: `mkNote` passes `onNo===false`**, so no notice shows CANCEL beside OK, which the
  settled `ask()` rule already said.
  **UNSEEN: a hint's dark points once, then a ring** (v5.318). `HINTDARK` is on for 1.7 seconds or
  until the first touch, then `hintRelax()` removes `.dark` and it never returns for that showing.
  A touch elsewhere no longer hides the hint (it used to set `HINTQUIET`): it only spends the dark,
  and the ring and the tip stay until the thing is done or OK is tapped. The tip always sits at
  the foot. The ring follows a scroll through a capture listener; the 150ms tick is the backstop.
  **UNSEEN: the tick is silent in the Forge theme** (v5.318, three of three reviewers). The recipe
  is left in a comment in `sfxTick`. **The set logged sound was NOT changed**: the reviewers split
  and nobody, me included, has heard the drafts, so that one waits for his ear.
  **UNSEEN: Settings is one part open at a time** (v5.320). `setFold()` wraps each `.set-card`'s
  contents in `.set-body` ONCE and never rebuilds them, so every id inside is where the draw
  functions left it; `SETOPEN` is the open part, `setSum` writes the line under a shut one from
  its lit choices, and the fold is the app's own `svFold`. It went from 1733 tall to about 530.
  **UNSEEN: main text is one cream** (v5.320): `--txt` is `#fff6e6`, what 279 pieces of text
  already used. `--go` is still the duller orange and the four reds and five line browns are NOT
  merged.
  Not done from the audit: the first run safety screen still has its own button shape; the big
  numbers are still eight sizes; spacing was not touched; 24 transition speeds remain.
  Checked in the preview by clicking: every sheet's seat, X and bar, a swipe short and long, the
  unsaved change guard, `tools/back-audit.js` (PASS), and a whole first run from the safety
  questions to the finish screen. **Nothing here has been seen on the phone, and the feel of the
  rise and the drag can only be judged there.**
- **Three reviewers read the polish pass the same day and it had about a dozen real faults** (v5.323, 26 Nov).
  The lesson is Trap 1 again: FOUR of my v5.316 hand edits did nothing because an untouched twin rule further
  down the file won (the red on `.dayact.del`, the board grip at 60% strength, the builder grip at 20px, EASE ALL
  not matching RAISE ALL). Grep the class in every state BEFORE editing, and measure the result after.
  Fixed: the injected X sat on the bin of Pump Day and the built in day editor (`.exed-h` now makes room); the drag
  bar covered the top third of an X that lives in its own header; a question and the finish screen no longer get
  the bar (their only ways out are their answers and DONE, which does more than close); `sheetLeave(id)` is what
  the X and the swipe call, and `SHEET_LEAVE` holds a sheet whose way out does more than close (the note sheet
  redraws its card); `_instant` on an overlay skips its leave (a card lifted out of Saved); the z lift is kept
  until the leave ends; `--kb` (`sheetKb`, visualViewport) lifts a bottom sheet clear of the keyboard where the
  system does not resize the page. **`SETOPEN` is the open part's NAME, never an index**: Walks comes and goes
  as Health Connect answers, and an index reopened the wrong part. **A hint belongs to its screen** (`hintAim`
  hides it under the builder or the wizard), **dims once a launch** (`HINTDIM`), **counts one sighting a launch**
  (`HINTONCE`), and its tip steps aside when its subject scrolls out of view (`.away`). `font-synthesis` is
  `style`, not `none`, so the one italic note in the app still slants. v5.322 also gave the first run safety
  screen the app's own pills and cut transition speeds to four steps (120, 150, 220, 300).
  Not done from their list: a second finger and other rare drag edges beyond the guards above. All UNSEEN by him.
- **Built on a walk, 23 Nov, and NOT YET REVIEWED BY HIM** (v5.302 to v5.306). He gave feedback by
  voice while walking, said to build and that he would evaluate everything at home, so these three
  went in on my pick from the mockups and any of them may change or come out:
  **A hint is a spotlight** (v5.304): `#hintSpot` is one element whose shadow is the dark, it takes
  no taps, `HINT_TGT` names what each hint points at and `hintAim` follows it on a 150ms tick.
  The first touch anywhere puts it away until next launch (`HINTQUIET`); touching the lit thing
  marks the hint learned. With nothing to aim at it is the old bar at the foot, now labelled TIP.
  **A spotlight lights something big enough to see** (v5.315, owner on his own phone: the grip
  hint came up straight after a workout and the screen was black). The grip is twelve pixels of
  dim grey, so lighting only that lit nothing. `HINT_TGT.grip` is the whole card now, `HINT_HIT`
  says what counts as doing the thing (still the grip), the dark is .6 not .74, and no grip hint
  is shown for `HINT_REST` (ten minutes) after a finish (`HINT_FIN`): that moment is the result's.
  A test script that declares a function called `R` breaks the app, which has its own.
  **Plus and minus live in the number sheet** (v5.309; v5.305 put them on the card under the
  waiting set and he rejected that the same evening: only when a number is picked, never on the
  exercise panel). `edStep(dir)` in `#editOvl`: reps by 1, seconds by 5, weight by `notchW`, one
  real step of that lift (owner asked about a flat 2.5; a pulldown logged at 100 and 110 has no
  102.5). A stepped weight is kept as exact pounds in `edCtx.lb` and typing clears it. **The
  keyboard no longer comes up when the sheet opens**; tapping the number raises it. That undoes an
  older choice made to save typists a tap, and is the thing to revisit if he misses it.
  **The spotlight hint is approved** (his words: looks great). He wants to be walked through
  every hint in the app later; there are three, `log`, `grip` and `exhold`.
  **The lifters in the swap list play by themselves** (v5.311, owner; v5.306 had a play button on
  a still). A lifter costs real time to draw, so each lift's loop is drawn ONCE into a strip of
  frames (`SWP.fr`, at most `SW_FRAMES` 28) and replayed from there. `swSee` measures which rows
  are on screen, `swTick` runs on a 50ms interval while the sheet is open: it makes frames for a
  few milliseconds a tick, never while the list is being scrolled, then shows each visible row
  its current frame. Only the last `SW_CACHE` lifts keep their frames. (v5.346: lifters move
  whatever the Animation setting or reduced motion says.) **It is an interval and a measurement on purpose, not rAF and not an
  IntersectionObserver**: neither fires in a page that is not being painted, and the first
  version came out blank in the preview with nothing to say why. `PACE` is sealed inside FIGLIB,
  so `swSpan` carries the 3800ms loop as a number. Measured in the preview: five visible rows all
  moving, a tick under a millisecond once cached. **Not felt on the phone**, which is the only
  place scrolling smoothness can be judged; the fallback is fewer frames.
  Also in this stretch: a searched list starts from its top again (`listTop`, v5.303).
  **The builder lists every set, always** (v5.307, owner: the edit menu read as overcomplicated and
  as an afterthought). The All N line, the Set them one at a time link
  and the same every set words are gone. **This reverses v5.246's collapsed rows on his say.** The rows
  are the workout screen's own table since v5.459 (`mkTable`). **One drag handle for the whole app: three bare lines** (`mkGripSvg` now
  matches `CARDGRIP` and `DRAGSVG`), and one bin drawing everywhere. A new list uses those two.
  **A beginner is asked less by the wizard** (v5.307): `ezNew()` is the three experience answers
  adding up to two or less; he is offered one, two or three days only. **The alternating weeks question is asked only of `ezVet()`** (v5.313: more than six months of programs AND training now), and **question one is three choices** (v5.312: never, less than six months, more than six months, so the score tops out at six and ADVANCED takes all three top answers). Before v5.313 a beginner was simply never asked about
  alternating weeks (`skip` on a step, honoured by `ezPick` and `ezBack`). A veteran coming back
  after a break is not new. Offering to add a day later, which the owner mentioned, is not built.
  **Pump Day shows all three to earn** (v5.308): the locked card lists Upper body, Lower body and
  Full body with a bar each. Naming only the nearest read to him as if Upper were the only one.
  `pumpHello` says a newly earned kind once, with the Unlocked crest; `DB.pumpSeen` is seeded at
  launch so nobody is told about one they already had. **Pump Day can be removed and put back**:
  the bin in its sheet sets `DB.pumpHide`, the card is not drawn, and Settings shows PUT IT BACK
  only while the flag is set. A running Pump session always shows its card. The unlock ANIMATION
  he described is not built, and achievements are backlog for a later version, his words.
  **Forge me a day is in the Saved workouts plus menu** (`svForgeDay`): it asks which day, then
  runs the same forge as a day's own plus.
  **The quick timer is two barrels, minutes and seconds** (`qtSet`, `QTB`): 0 to 10, and 0, 15, 30,
  45, with the exact time typed on a tap (v5.456). Its barrels are `barrel()` since v5.459.
- **Never draw a dot as a path** (v5.259, owner picked B of three). The dot of the How To i was
  `M10 6.2v.1`, a tenth of a unit of line, and `.ex-links a svg` set no `stroke-linecap`, so a
  butt cap drew it **0.095px tall** on the phone: a hairline, and the mark read as a bare stem in
  a ring. It is a filled `<circle r="1">` now (`HOWI`), which measures 1.9px, and the fill goes on
  the circle itself because the `fill:none` rule matches the svg element and not its children.
  All four marks also gained `stroke-linecap:round;stroke-linejoin:round`, which is what the
  owner picked them with. Anything this small is a shape, never a stroke with no length.
- **A question can carry its long half behind an i** (v5.238). `askAlso(text)` on the line before
  `ask()` puts an i beside the title; the queue carries it at index 8. The new week notice is the
  first user: one sentence, the rest behind the i.
- **A question can wear the banner of the sheet it came off, and then it needs no paragraph**
  (v5.258, owner). `askCrest(text)` on the line before `ask()` puts a beam across the top of the
  dialog, the same gradient the level-up sheet's own banner is made of, bleeding past the sheet's
  sides so the rounded corners never clip it; the queue carries it at index 9. Turning a raise
  down is the first user and is now the TITLE AND THE TWO ANSWERS, nothing else: the five line
  explanation said what REMIND ME NEXT TIME and STOP SUGGESTING IT already say, to somebody who
  has just read a whole sheet. Owner's words: we do not need to give them the whole explanation.
  `#askMsg:empty{display:none}` is what makes an empty message cost no space, because `.sheet p`
  still spends its 16px bottom margin otherwise. Checked: the crest does not leak into the next
  dialog, and it survives the queue.
- **A lift you walked past is a lift you are not doing today** (v5.261, owner, after a session
  in the gym). `wearNext` keeps a high water mark, the furthest point in the running order
  anything has been logged at, and never offers anything before it. A lift with NO sets on it
  that the session has moved past drops out ENTIRELY, not one set at a time: he could not get on
  a machine in a superset, and the wrist put him back on it after every single set of the row he
  COULD do, until he got his phone out in the gym. Advancing set by set was not enough, because
  it still bounced him once per round. Nothing is asked and nothing is deleted: tapping the lift
  or one of its sets always brings it back when the machine frees up, and what he never got to
  is named ONCE on the finish screen (`missedLifts`, `#finMiss`, whole lifts only, capped at
  three). Owner's words: the app should be smart and know that if we skipped it there is a
  reason, it should just keep trucking on. A superset still alternates normally when both halves
  are being done, which is the regression to check if this is ever touched.
  **A lift you STARTED and left behind is owed, and `back` is what returns it** (v5.267, found
  by an audit hours after shipping). Walking past a lift you never began is a choice; leaving
  one half done is not. Without that fallback the wrist fell off a cliff: one set of the bench,
  then everything else finished because the bench was busy, and nothing remained after the mark,
  so `wearNext` returned null and `wearPush` told the watch the session was CLOSED with three
  sets still owed. **`wearNext` returning null is how the watch is told there is no session at
  all**, so it may only ever happen when the workout really is finished. Reproduced before it
  was fixed and re-checked after, along with the skip behaviour above.
  The finish screen's list was fenced with `TUTON` until the tour was deleted in v5.278, because
  the tour's sample day was designed to be left unfinished and this told a first time user they
  had failed three lifts nobody asked them to do. And `histMissed` tests `wkVar(id)` itself, not
  just `'rest'`: an OPTIONAL day is never owed, which is what `waitingCount`, the week summary
  and `weekHello` have always said.
- **Workouts finished opens on the DAY** (v5.261, owner). `histLastDay()` is the latest day of
  the week on show carrying anything, which straight after a session is today; a week with
  nothing in it still opens on the week, because there is no day to open.
  **A workout counts as done ANYWHERE in the week, not on one date** (v5.269, owner). Monday's
  workout caught up on Wednesday is recorded on Wednesday, because that is the day it happened,
  and Monday stops saying anything at all. His words: why would it call it Monday if I did it on
  Wednesday. This is also what makes the sheet agree with the board, whose Waiting pill clears
  the same way; keying the test on `L.date===iso` had the two surfaces contradicting each other.
- **Sheets guard their edits** (v5.123). Back on a sheet with an unsaved change asks Keep the change? (SAVE or DISCARD) through `UNSAVED[id]` in `backCloses`; register a dirty test and a save there when adding a sheet with a SAVE or ADD. CANCEL buttons still cancel outright. Notes autosave (v5.122); the plate calculator SAVE writes the total into the next unlogged set (`plLand`, v5.121). Held weight: `held(x,c)` draws a dumbbell or, when `KBNOW` is on for that exercise (`DB.kb`, `KB_OK`), a kettlebell.
- **The look is settled (v5.125 to v5.156).** Blackened steel plates on an agenda board over the
  hearth ground; the wizard icons in WZ with per-icon idles; the banner level-up sheet; the seal
  finish screen. New surfaces match these, not the old glass-and-glow. Mockup first, three
  directions, then build: that is how every one of these was chosen and it is how the owner wants
  to keep working. No bare text that goes somewhere: anything tappable looks like a button.
  A finish screen shows what you did, not arithmetic: no reps total, no weight moved.
  **Mockup first has no exceptions** (owner, 17 Sep): carrying a chosen look to another screen still
  gets a mockup and his pick before it ships.
- **The look reached everything else (v5.157 to v5.172).** The session screen is the ledger (v5.157,
  icon buttons under the name). Workouts finished is the seal roll (v5.167). The instructions sheet and
  the builder cards wear the seal, the finish screen's warm stamped plate (v5.168, owner picked C), and so
  does every other sheet through one forge-scoped block, "Every other sheet, v5.170": picker, custom
  exercise, Settings, workout settings, swap, plate calculator, dialogs. The welcome's two choices are
  wizard cards with pictures (WZ.wc, v5.169). The board says Skipped, carries no set counts, wraps names
  (v5.164 to v5.166). Rest notices name the coming set (restNextLine, v5.162). Plate calculator: a
  one-horn machine (bar key mac1, solo, nothing doubled) and changing the bar carries the total across
  (v5.168). The assisted box reads Assisted machine with an Info button (exInvInfo, v5.171).
  terms.html sits beside privacy.html, linked from the safety screen and Settings (v5.172).
- **The watch wears the Plates look (1.7, 16 Sep)**: Marcellus and IBM Plex Mono as font files under
  wear/src/main/res/font, plate drawables row_bg / row_bg_done / row_bg_cur / row_bg_match /
  row_bg_under / plate_num, anvil_gold and anvil_match. 1.12 (versionCode 212, installed 1 Oct) fixes the chip timebase; 1.9 added the wrist hold timer and stops the ongoing chip counting past zero; 1.8 restyled the
  ongoing chip (ic_anvil, the coming set with its weight) and lets a set picked from the ladder mid-rest
  be corrected through the countdown (draw(), redoNow). See Arcanum-Android/HANDOFF.md.
- **A glanceable gauge never rescales itself mid-run** (watch 1.16, 1 Oct). The ring divides by `restSpan`, the longest this rest has ever been, not by the
  length it has left: `restLen` is `end - startedAt`, so cutting a rest short shrank both
  halves of the fraction and the ring crept instead of jumping. Jump the needle, never the
  units, or a glance cannot tell whether time passed or the scale moved.
- **The watch rest is a ring round the bezel, not a bar** (watch 1.13, 1 Oct, owner picked it
  from three). `RimView` over the ScrollView, ember the whole way down and hot in the last ten
  seconds, lit means left. The countdown is 19sp and sits at the TOP above the exercise name
  (1.14), not 60sp in the middle, and the word REST is hidden while one runs: once the ring
  carries the time, a big number in the middle is the same fact twice. Two rules learned on the wrist: the ring has to be hard against the bezel or it cuts
  through the exercise name, and the 34dp top padding is not slack for the same reason. Anything
  reclaimed on that screen comes out of the middle. SKIP REST sits ABOVE the set list (1.15, owner picked the
  reorder): mid rest the action belongs on the face and the list is what you scroll to. Order
  during a rest: countdown, exercise, set line, UP NEXT, target, SKIP REST, ladder.
- **Anything on Wear that takes a time and animates it wants `elapsedRealtime`, never the
  wall clock** (watch 1.12, 1 Oct). `restEnd` crosses from the phone as `Date.now()`, and
  `Status.TimerPart` reads against `SystemClock.elapsedRealtime()`; feeding it the wall clock
  made the face chip read **497428:51** on the owner's wrist. Convert at the boundary:
  `elapsedRealtime() + (end - now)`. The number decodes as HOURS and minutes, not minutes and
  seconds: 56.7 years, the age of the unix epoch less the watch's uptime. The older minus
  fourteen hours and minus five days sightings are NOT this bug and remain unexplained,
  because this one can only ever read huge and positive.
- **Backing out of the watch app clears its chip** (watch 1.17). `onDestroy` when
  `isFinishing`. Owner's rule, and the right one: going back all the way is a clear enough
  statement, the phone republishes on the next state change, and reopening is one tap. An
  ongoing notification nobody can dismiss is a bug however correct its contents are.
- **The wrist is TOLD what a set graded, it never works it out** (v5.284 / watch 1.20). The push
  that follows a log describes the set you are going ON to, so its `sets` is the NEXT lift's
  ladder and the set just logged is usually not in it. 1.18's gold buzz read the grade out of
  that ladder, so it fired only while the next set belonged to the same lift: **no gold on the
  last set of any lift** (the push's `id` has already moved on), **none on either half of a
  superset** (the ladder alternates), and **none on the last set of the session at all**, where
  `wearNext()` is null and the push carries `open:false` with no `id` and no ladder to read.
  That is most of the places a best happens. `WEARJUST` now carries `{id,i,g}` on exactly one
  push and is spent there, the same shape as `WEARSWAP`, set where a set is logged and where one
  is corrected from the wrist. It stays gated on `pendingLog` on the watch, so it only ever
  answers a press on that wrist: a set logged on the phone is the phone's to announce.
  **This is a BUZZ, not a sound**, and that is not a shortcut: the phone's fanfare is web audio
  and v5.248 drops it while the page is hidden, which is exactly the case being solved here.
  Verified against a real 28 set session, both boundaries and a genuine `pr`.
- **The watch link is BOUND WITH A RETRY, and losing that race is silent** (v5.283, the owner's
  SKIP REST bug, found with CDP on his own phone). `wearBind()` used to run once at boot and
  open with `var wr=WR(); if(!wr||!wr.addListener)return;`. `WR()` is null until Capacitor has
  registered its plugins, and Forge is loaded from a REMOTE url, which is the arrangement where
  Capacitor injects its bridge after the page is already running: so the page always starts with
  no plugin, boot is a race, and a launch that lost it left the page deaf to the wrist for its
  whole life. Both the null and any throw were swallowed.
  **Nothing looks broken when this happens**, which is why it lasted: pushing is unaffected, so
  the watch shows the workout, the sets, the rest ring and the chip, and only what comes BACK is
  dropped. The wrist becomes a display. Measured: six requests for a workout all arrived at the
  plugin and none was answered (the watch sat on `One moment`), and a press of SKIP REST arrived
  as `/forge/skiprest` while `wearSkipRest` never ran. Calling `wearBind()` by hand and pressing
  the same button again ended the rest, same session, nothing else changed.
  It now retries for 30s and tries again on every `visibilitychange` to visible. **`WEARBOUND` is
  required, not belt and braces**: a second listener handles every message from the watch twice,
  and logging a set twice is not cosmetic. Any future binding to a Capacitor plugin at boot has
  the same hazard; never write a one-shot bind that returns quietly.
- **A skip that comes from off the page must LAND, not leave a mark for the tick** (v5.282).
  `skipRestNow()` is the one way a rest ends early from the wrist or the shade, and it ends it
  by calling `restTick()` itself rather than setting `timerEnd` and trusting the 250ms interval.
  That interval is in a page which is frozen whenever the phone is in a pocket or the shade is
  over it, which is exactly when neither of those surfaces IS the page: nobody presses the
  shade's SKIP while looking at the app. The teardown that hands Android's alarm, its sound and
  its timer back lives INSIDE that tick, so for six builds a rest you skipped still went off at
  its original time, which is the one thing v5.182's comment claimed it would not. Measured with
  the interval cleared and its handle left in place, which is what a frozen page looks like to
  the guard: before, exactly two calls and Android still holding both alarms; after, all three
  taken back. Never go back to only setting the mark, on either surface.
- **A number that changes shows the number it changed FROM** (watch 1.19, owner picked B of
  three). `roll(live, ghost, old, dir, rest)` carries the leaving number out of the slot while
  the arriving one comes in from the other side, 150ms on a PathInterpolator, and the pad
  wheel's neighbours FADE to their new values instead of snapping. Both surfaces that roll a
  number are double buffered for it: `wVal` and `rVal` each sit in a FrameLayout over a
  `wGhost` / `rGhost` twin drawn behind them (behind, so the new number comes to the front and
  so the twin swallows no taps), and the pad wheel's middle is built the same way in `drawPad`.
  What shipped before flashed for three reasons stacked on each other, and all three had to go:
  only the live number moved while the wheel's neighbours snapped, 90ms is under the length an
  eye reads as travel rather than a blink, and every detent cancelled the roll before it and
  teleported the view back to its start offset, so a fast spin killed each motion mid flight.
  **The resting state is set at the TOP of `roll`, never in a finish handler**, because a
  cancelled animation fires none; and `restAlpha` reads the rule `paint()` uses instead of the
  view's current alpha, because settling to whatever a cancelled roll happened to leave behind
  is how a number ends up permanently dim. A 150ms animation cannot be caught by `adb screencap`
  at all, so this was verified at `animator_duration_scale 10` (now in `device-settings.sh`):
  both numbers on screen at once on all three rows, and six rapid steps landed on exactly the
  right value with nothing stuck and no drift.
- **The wrist chip has an expiry** (watch 1.12). `setTimeoutAfter` six hours, re-set on every
  state update. An ongoing chip cannot be swiped away and only the phone can clear it, so a
  session left open used to hold the watch face slot against Spotify and every timer forever.
  A stuck chip is usually TELLING THE TRUTH: look for an open session on the phone before
  suspecting the watch, and fix it there, because force stopping the watch app only hides it
  until the next data event.
- **The tour is GONE** (v5.278). The sixteen step guided tour was retired in v5.273 and its code
  came out here: 869 lines of script, 191 lines of CSS, 34 lines of markup, the theme card, and
  the 35 `TUTON` guards it had scattered through the live app. **1165 lines, 88KB.** `TUTON`,
  `TUTI`, `TUT_STEPS`, `tutGo`, `tutEnd`, `tutSeed`, `tutOffer`, `tutSeen` and the rest no longer
  exist, and neither does the `KEY+':tut'` flag, which only `tutWasSeen` ever read and nothing
  ever called. Its old rule, "the tour is a sealed space, check every new live feature against
  TUTON before it ships", is retired with it: there is nothing left to seal, and two live
  features it was holding back (the finish screen's missed lifts and its level-up offer) are
  simply live now. One rule survives the deletion and still matters: **the sandbox is still a
  borrowed DB**, so every `SANDBOX` guard the tour used to share stays exactly as it was.
  Deleting it took a specific order, which is worth repeating if anything this size ever comes
  out again: the big block first, so the remaining references ARE the list of guards to resolve,
  then markup, then CSS, then the guards, then the comments that described guards that no longer
  exist. A comment that explains a check which is not there is worse than no comment.
  Verified in the preview, not by reading: the app boots with no console error, nothing
  tour-shaped is still defined, `tools/back-audit.js` passes 34 of 34, a first run walks safety
  to the week with no stray dialog, the forging ritual still ends on one box with one button,
  and a real session logged through the actual anvils finishes showing "You did not get to Rope
  Pushdown" and "Level up x 3".
- **Back is a list, not a run of ifs** (v5.217). `BACK_RULES` in index.html holds every place the
  hardware back has to answer for, in stack order (splash, ritual, welcome, a night in the
  history, the sheet on top, a session, the builder), and `onBackButton` just walks
  it. Seven entries, and that list is the whole of it: the tour's line went with the tour in
  v5.278 and the saved fold's went when Saved became a real sheet in v5.260. **A new full screen means one line there.** Sheets need nothing: any `.ovl` is covered by the
  sheet-on-top rule. `backWould()` names what back would do right now. `tools/back-audit.js` pasted
  into the console opens every sheet found in the page plus the screens it lists, presses back, and
  prints PASS or what it could not get out of. Run it after anything that adds a screen.
- **Sheets stack by opening order** (v5.213). ovlWatch lifts a sheet opened over another of its own z layer
  one step above it (Backup over Settings used to hide behind it). A backup carries arc_kg, arc_km and
  arc_bar; add any new user setting to BK_KEYS or a restore onto a new phone loses it.
- **The day sheet** (v5.234, owner picked A). **(Since v5.465 the three dots beside the open day open it.)** The DAY COLUMN (`.dayhead`) opens `openDay(k)`: the
  day's workouts, each with a row of labelled icon buttons (`dsActions`) carrying what the hold menu
  had. A tap on a CARD still starts the workout, on the board and inside the sheet, and holding a
  week card opens the same sheet. Icons always keep their word underneath. `mkActionsX` still serves
  saved cards until the Saved fold gets the same treatment.
- **Forge a day** (v5.202, widened v5.231). The plus on ANY day asks I'll build it / Forge it for me (dfAsk). The forge fills
  the least covered of push, pull and legs across the board, or a full body day when the board is empty or
  balanced; it never asks which muscles. The wizard's answers are kept in DB.ez (level, goal, len, kit) and
  forgeDay reads them; anything new that needs equipment reads DB.ez too. Forging also asks Gym,
  Dumbbells or Nothing for THAT day (dfForge, dfForgeGo, forgeDay(k,kit)) and never writes the
  answer back to DB.ez. With Nothing the day is always full body, because there is no vertical pull
  without a bar; EZ_BW gives each role its bodyweight answer, EZ_BWFILL tops a thin day up
  (ezFit), and EZ_BWR works unloaded movements in their own rep range instead of a scaled-down barbell
  count. DB.ez.level is still only ever written by the ritual, so a hand-built week forges at the
  beginner numbers until the owner runs Forge me a week.
- **Pump Day has three kinds** (v5.203): Upper, Lower, Full body, each for a gym, dumbbells or nothing
  (PUMP_KINDS). The choice lives in DB.pumpNow and pumpApply writes it into W.pump. Pump exercises stay p_ ids,
  each a twin of a library lift so How To and the animation resolve, and their numbers stay out of real
  progression. Choosing a focus is allowed here: Pump Day is a bonus you pick on purpose, not the balanced week.
- **Saved workouts is a SHEET** (`#savedOvl`, `savedShow`, `savedApply`), not the fold it was
  until v5.260: `SAVED_OPEN` and `savedToggle` are gone, and so is its line in `BACK_RULES`,
  because a real sheet is answered by the sheet-on-top rule. Pump day is a built-in card at its
  head, not in DB.extra. The level-up offer at the finish is finLvl → finRaise → openLevel.
  `svFold` survives with no caller: the rule below still tells any NEW fold to use it.
- **Lift animations keep one even tempo** (owner, 22 Sep: follow the standard only if there is no debate).
  ACSM 2009 advised 1 s up, 2 s down for novices, but the 2026 ACSM position stand sets no tempo and the
  evidence finds 0.5 to 8 s reps equivalent, so there is no settled standard. Continuous activities
  (walks, runs, stairs, rower, swim) do get their real rhythm (v5.207 to v5.209).
- **How long a workout takes lives INSIDE it** **(Since v5.465 the open day's card says it too.)** (v5.219, owner picked C). The board stays clean: no
  times on the week cards. The session screen's set-count line carries it (`estLabel` in
  `updateProg`), the whole day before the first set and what is left after that, nothing at the
  end. `estSecs(wk,left)` reads the plan, never the clock. The week in minutes is not on the week
  screen at all any more; Workouts finished totals it and carries the comparison to the week before.
  The figure carries a **buffer** (v5.220): `EST_BUF` 1.2, because nobody moves between machines at
  the speed of the arithmetic, replaced by `estRatio()` (the median of the last eight sessions'
  actual minutes over their planned minutes, clamped 1 to 2) once two sessions carry a length. The
  owner's first measured session was +18%, so never present the raw plan as the time.
- **Which weights exist and how far to move are two different questions** (v5.275, owner, from
  the gym: *a lot of the exercises haven't been suggesting the next plate up even after I have
  updated the multiple times*). One number used to answer both, and it was only believed when
  plate math could not express it: a gcd of 3 or 4 was a cable stack, a gcd of 10 was dismissed
  as "plate math walked twice" in case trusting it turned a user's pace into a demand. Measured
  on his own phone, that dismissal fired on **10 of his 28 lifts** and offered a weight that is
  not on the machine: 115 on a pulldown logged at 100 and 110, 85 on a leg curl logged at 70 and
  80, 265 on a leg press logged at 240 and 260. **`stackStep` is now always believed** (it is the
  LATTICE, a fact about the machine), and **`stackPace` is read separately**: the working weight
  of each session in order, and the most common jump between them, which is also the whole of the
  override learner he asked for, because a weight he enters above what was offered IS a bigger
  jump and the next offer follows it. Nothing is asked and there is no setting. Ties go to the
  smaller jump, a decrease is a deload and never a pace, and `paceFor` caps the result at 10% of
  the weight it moves from with a floor of one notch, so a rebound off a deload cannot become a
  habit. Two things this depends on: the outlier guard in `stackStep` now only runs when the gcd
  is **under 2.5lb**, because on his bench (145/150/155/165) it was dropping the 150 and calling
  the step 10, which was harmless while the step was being thrown away and offers 185 the moment
  it is trusted; and a **dumbbell's ladder is never learned** (`dbWalk`), because a rack that runs
  in fives past the light end does not grow a 32.5 just because a gcd says 2.5, so there the rack
  picks the weights and the pace only picks how many rungs. Verified by running old and new side
  by side against his 34 real logs over CDP: exactly those 10 lifts moved, bench, hip thrust,
  preacher curl, rows, every dumbbell and the assisted pullup all unchanged, and no plan threw.
  **The pace is read from the last `PACE_WIN` (8) sessions of that lift, the lattice from all of
  them** (v5.276, owner's question the same day: what about the man adding ten a week for a year
  who now needs two and a half?). A lifetime mode cannot slow down - thirty jumps of ten need
  thirty-one of five to outvote them, which is a year of being asked for a weight he has already
  said he cannot make. Eight sessions is about two months on a weekly lift, and because ties go
  to the smaller jump a real plateau is heard in four. Never window the LATTICE with it: a
  machine does not change its increments, only the lifter changes pace, and an old weight is
  still proof of a rung that exists. Measured: zero change across all 40 lifts in his 1 Oct
  backup, and a synthetic year of +10 followed by four weeks of +5 comes down from 10 to 5.
  **The app can only offer a notch it has SEEN.** On a stack where every logged weight is a
  multiple of ten it will never propose 115, because nothing in the history says 115 exists.
  Typing it once is what teaches it, permanently and for every future offer, since `stackStep`
  is recomputed from every weight ever logged and no learned value is stored anywhere. This is
  deliberate and is the safe side of the trade: guessing a finer rung is how the app came to
  offer 265 on a leg press that goes up in twenties.
- **A raise the app made is the OTHER thing the targets check may judge** (v5.277, owner, right
  after the lattice work: the app offers a bigger jump now, so it had better notice when the
  jump was too big). v5.251 is unchanged and still the rule for everything else, because a
  target somebody typed and reached is reachable by definition. What makes a raise different is
  that NOBODY CHOSE IT. `DB.upAt` already records exactly which slots `lvlWrite` wrote, so the
  scope needed no new bookkeeping: `easePlan` now lets a row through when a file armed it OR
  when it carries a stamp, and tags it `raised`. Three guards keep it quiet: the existing
  "tried since it was set" day comparison, `EASE_NEAR` (0.90, so near is not out of reach), and
  a new one, **two sessions short AFTER the raise, never one** (`attemptsFor(id,since).nSince`),
  which is the owner's own instruction: double check what they put the next time, and the time
  after that. One short day is a bad night's sleep.
  It has its own question, because none of the import wording is true of it, and its own memory
  (`DB.hvySeen`, slot plus weight asked), because raises keep happening and there is no next file
  to wake it. Since v5.472 it is asked right after the workout, one lift at a time (`heavyAsk`).
  The sheet itself needed no change, being about two numbers and not about where they came from.
  Verified against his 1 Oct backup: 8 raises stamped, **zero flagged**, because he made all
  eight. Then one was forced too high and the whole round trip was walked: it flags, the notice
  names the lift and both numbers, answering silences it, a SECOND shortfall wakes it again, and
  USE rewrites every row the lift stands in while keeping the reps.
- **A target can also be on a weight THE MACHINE DOES NOT HAVE, and that is the third source**
  (v5.279, owner from the road: *cable cross keeps telling me to do 25.5 instead of 27, the
  lattice just doesn't update*). It was 25.5 because an old plate math raise stepped 23 by 2.5
  on a stack that goes up in fours, and **v5.275 only governs raises made from then on. It never
  went back for the ones already written.** Seven of his were standing on weights that do not
  exist, and nothing was ever going to catch them: a raise only fires when you BEAT the target,
  and the out of reach check only looks at targets too HIGH, so a target sitting BELOW his best
  was silent by design. `offLattice(id,w)` asks whether the weight is on the lattice at all,
  anchored on a logged weight; `offLatFix` returns the rung below, or the rung above when he has
  already lifted that one. On his own seven that rule landed every single one on the weight he
  is actually using: 25.5 to 27, 125 to 130, 37.5 to 40, 75 to 80, 145 to 140, 105 to 100.
  **This one may judge a target nobody can prove the app wrote, which v5.251 otherwise forbids.**
  The reason it is allowed: the evidence is not about the lifter at all, it is a fact about the
  hardware, and the safety property is that `offLatFix` can only ever return a weight out of his
  own history, so an accepted fix can never ask for something he has not already done. It also
  skips the three quiet rules that exist for targets that are too HARD, because none of them
  mean anything here: reaching 27 does not make 25.5 exist, being within `EASE_NEAR` of a weight
  that is not on the machine is not being near anything, and an impossible weight needs no
  "two sessions since the raise" waiting period.
  The sheet now **says which problem it is fixing**: `Not on the machine` with `the machine has
  27` for an off lattice row, `Out of reach` with `your best is` for the others. And when the
  list is MIXED the notice must not claim all of them are impossible, because that is simply
  false: it leads with `N lifts are asking for the wrong weight`, which is true of both kinds.
  Pump Day is deliberately outside this, like all real progression.
- **What three reviewers found after the tour came out** (v5.280, owner asked for them from the
  road). The deletion itself was clean: zero dangling references, every `SANDBOX` guard intact,
  every multi-term condition still correct, back audit 34 of 34. What they found instead was
  three real defects in the thing that REPLACED the tour, and all three were in one mechanism.
  **The off switch was on the wrong hint.** NO HINTS rode whichever hint came first, and on a
  fresh install that is `grip`, on the board, before the man has trained once: his first ever
  hint was about rearranging a week he had not done yet, so he turns hints off, and that
  silently costs him `Tap the anvil to log a set`. The comment above `showHint` says the failure
  the whole system exists to prevent is finishing a day with nothing logged, and the exit was
  sitting on the hint that would cause exactly that. The exit now rides `log` and only `log`.
  **An ignored hint never retired.** `hintMark` was called from `hintGot` alone, so a hint nobody
  tapped came back on every incidental redraw for ever, and `grip` rides about twenty unrelated
  re-render paths including the end of a successful drag: a man who worked the gesture out for
  himself was congratulated with an instruction to do the thing he had just done. `HINT_MAX` is
  3 sightings, counted in `arc_hintsaw`, which is its OWN key because tapped and seen-once both
  wanted to be 1 in `arc_hintseen` and the collision retired every hint after one showing.
  **`grip` fired over the builder**, which is a full screen and not an `.ovl`, so the sheet gate
  never covered it; placing a workout from the builder re-renders home and the bar slid up over
  it. Gated on `!onScr('make')` and on having trained at all.
  Two more, both the app contradicting itself: Saved workouts said `HOLD ONE TO PLACE IT ON A
  DAY` and holding a card opens a menu with no day in it (edit, duplicate, send, delete), so the
  tip now names the grip in the same words the hint uses; and the day column's plus was behind a
  literal `false&&`, dead since v5.231, now gone rather than left as a trap for the next edit.
- **The targets check only ever looks at imported numbers** (v5.251). `easeArm()` from
  `doRestore` and `weekAdd` only; `easeArmed()` gates `easeNotice` AND `easePlan`, so the hold
  menu is dormant too; answering sleeps it until the next import. It had six builds of false
  alarms on the owner's own data and never once a true one, because a target he reached himself
  is reachable by definition. Never arm it from anything a lifter does to their own week.
- **Targets can come back down** (v5.225). `easePlan(wk)` flags a row whose target WEIGHT has never
  been reached in two or more logged sessions (inverted for assisted); reps are never judged, because
  falling short on the last set is training and judging reps flagged 58 of the owner's 104 rows. The
  fix writes through `lvlWrite` and keeps the reps. A target is only judged once it has been TRIED:
  `lvlWrite` stamps `DB.upAt[slot]` and `easePlan` skips anything whose stamp is newer than that
  lift's last session, compared BY DAY because a log carries only a date (v5.232, v5.233), because a raise you just accepted is a weight you have not lifted by
  definition and the check was condemning the app's own offer. Stamping only covers raises written
  since it existed, so easeAmnesty stamps everything out of reach at upgrade once (DB.stAmnesty) and
  the check earns its warnings from there (v5.235). A stale target is not lost: train it, fall short,
  and it comes back with a real attempt behind it. `easeNotice()` asks once per distinct list at
  launch (`DB.stSeen`; since v5.472 only about numbers from a file), and the card's hold menu has Lower targets.
  **Near is not out of reach** (v5.250): `bestScoreFor` judges the best set he has DONE against
  the score the target asks for, and anything at or above `EASE_NEAR` (0.90) is silent, because
  140 for 16 is not a man who cannot do 145 for 15. Cardio and bodyweight rows are never judged.
  The question has three answers (SHOW ME, LATER which records nothing and comes back next launch,
  LEAVE THEM which settles that list), and the sheet walks ONE LIFT at a time with USE <best> and
  KEEP <target>, never a bulk fix: the owner asked for control and for nothing that interrupts a
  lifter mid-session. Accepting writes every copy that lift stands in.
- **No walking streak, goal or total anywhere he looks** (v5.447). The walks screen of v5.241 is gone; each
  walk is a card in Workouts finished. Never let a missed day say anything at all.
- **REVERSED in v5.307, see the walk entry: every set is always listed.** What follows is history.
- **A builder row opens collapsed unless it has something to show** (v5.246, owner picked C).
  `mkExpNeed(lines,rest)` decides `exp` at load and on add: differing lines or differing rests
  only. One line reading `All 4`, a quiet `Set them one at a time` link, the measure and the
  same/varies state on one plain line, and `MK_GLASS` is a clock. Never load rows with `exp:1`
  again: that single character is what made holding an exercise mid workout unbearable.
- **A fold opens, it does not appear** (v5.245). `svFold` animates height in pixels and returns
  it to auto when the transition ends; the first pass after a launch is instant. Any new fold
  gets the same treatment: `hidden` alone is a redraw, not an opening.
- **A press and hold is a grab, and the board holds still for it** **(Replaced in v5.465, see its entry.)** (v5.253). `CDRAG_SLOP` 16px:
  nothing rearranges until the finger has travelled that far, and `d.mv` is the flag, so a hold
  and release commits nothing either. `cardStart` calls `cardApply` straight away, which used to
  resolve a zone and call `slotTo` on the very first frame with no movement at all: the owner
  held Friday and was thrown to Wednesday, and his words were that it shoved him instead of
  giving him options. The old check was dead code comparing against a `cy0` nothing ever set.
  The slot transition is .26s, not .17s, and the ghost removal in `slotTo` is 330ms to outlast
  it; 170ms read as a snap.
- **A card in the air moves the board, never jumps it** **(Replaced in v5.465, see its entry.)** (v5.243). `slotTo` closes the gap it
  leaves with a ghost while the new gap opens from zero, both 170ms; the slot copies the card's
  computed margin; `cdPick` answers the grab. Motion Off keeps the instant path. Never go back
  to inserting the slot straight into a new parent: that is one frame, and it reads as a jerk.
- **Nothing on the board moves on the GRAB** **(Replaced in v5.465, see its entry.)** (v5.254). The 62px floor that `cdragging` puts on
  every daybox is added when the drag goes LIVE, not in `cardStart`, and `.daybox` carries a
  `min-height` transition so the days OPEN to receive the card. Measured before the fix on a
  seeded board: every empty day gained 28px at once, the board gained 166px, and the day under
  the finger dropped 120px in a single frame while the card itself was position:fixed and stayed
  put. That, not the dragging, was what the owner meant by the whole thing jerking one direction
  on press and hold. After: 0px on grab, 0px on a wobble.
- **A card in the air never shrinks the board** **(Replaced in v5.465, see its entry.)** (v5.242). `cardStart` pins the source
  container's height inline and adds `cdragging` to `#weekCards` (every daybox floors at 62px);
  `cardEnd` clears both. The slot IS a day's body during a drag, so without this the day you
  lifted from collapses and stops being a drop target.
- **A moved workout takes this week's session with it** (v5.240). `moveWeekLogs(id,from,to)` on
  every path that moves an id between days (the drag's `CDRAG.from`, `planAdd`); `bonusHeal()`
  at launch repairs a week already stranded. Without it the old day sprouts a BONUS card and the
  new day reads undone, which looks exactly like the app duplicating the workout. Moving a
  workout OFF the board leaves its session where it happened, on purpose.
- **A bonus workout shows where it happened** **(Since v5.465 it looks like any finished workout.)** (v5.222). A session finished on a day that was not
  carrying that workout draws a dimmed, dashed card with a violet BONUS pill on that day (bonusOn,
  bonusCard, bonusTap opens it in Workouts finished). It has no grip on purpose: a record is not a
  plan item. It never enters DB.days, so nothing that counts the week counts it. Which day it lands
  on comes from bonusDay: the weekday the session recorded, or the date it carries, because a Pump
  Day opened from its own button records no weekday (v5.223, caught on the live phone).
- **The straight arm pulldown leans 30 degrees, and one pose function feeds both planes**
  (v5.262, owner picked version three of three, and spotted the fault himself). What shipped
  before was wrong three ways: bolt upright, arms never above horizontal, and a side view whose
  pulley sat level with the shoulder while the front view's cable came from the ceiling, which
  is two different machines in the two planes. `SAP` holds the numbers and `saPullPose(k)` is
  called by BOTH `drawSaPullS` and `drawSaPullF`, so the hands cannot drift apart again; the
  front view reads its bar height straight off the side view's hand every frame and the cable
  is drawn TO the bar, not to a height of its own.
  **Thirty degrees is evidence, not taste.** Every source says not upright, because an upright
  torso turns this into a front raise and the load leaves the back; the published spread runs 10
  to 45, and 30 is both the middle of it and the trunk inclination used in pulldown EMG work.
  The arm angles are in SPACE but what buys the stretch is the angle against the TORSO: at the
  top the arm is 142 degrees from the body while the hands are only at head height, which is
  what the lift really looks like. **Never raise the hands above the pulley** to show more
  reach: a cable cannot push, and the frame has no room above the stack anyway. Measured at
  both ends: hand below the pulley, clear of the stack, clear of the head, at the thigh at the
  bottom, 102 degrees of shoulder extension across the rep.
  The card gained the kneeling note, because a pulley that does not go high enough is the one
  real reason a tall lifter cannot do this properly and kneeling is the standard answer.
- **Do not redraw the sumo squat's side view** (owner, 22 Sep). Three directions were drawn: turned
  out feet only, a foreshortened thigh with the hips dropping between the feet, and that plus an
  opened stance. The last two are anatomically defensible and look like a body that cannot exist;
  his words were scary and impossible for most human beings. The shipped drawing stands, the feet
  only version was closest but still worse than what ships, and the whole question is parked for the
  next version. The leg raise, drawn on the floor in the same pass, was approved and shipped.
- **A declined level up can always be found again** (v5.218). Turning a raise down asks which no it
  is: REMIND ME NEXT TIME leaves the arrow on the card and lifts any earlier refusal of those rows
  (`skipLevelSoft`), STOP SUGGESTING IT records it as before (`skipLevelHard`, `DB.upSkip` keyed to
  the last log's date plus the targets). `levelPlan(wk,true)` returns declined rows, `lvlHidden(wk)`
  says a workout is sitting on one, and the card's hold menu carries SHOW THE LEVEL UP. Never make a
  no silent again: the owner lost a raise on 12 Sep and had no way back to it.
- **Nothing is ever scheduled into a suspended audio context** (v5.248). `audioLive()` gates
  `sfx()` and every direct `playClip`. A suspended context does not refuse work, it remembers it:
  that is how a set logged on the watch clanged on the next launch. Visible and suspended means
  resume then play; hidden means drop it.
- **The splash sound is one real blow off the rest alert's clip** (v5.244). `splashBlow` in
  `strike()`, `HAM_ONE` 0.76 (the clip's second onset, less its attack), `SPLASH_VOL` 0.55,
  `playClip(...,{off})`. Never synthesise this one, and never let a blocked context queue it:
  not running means skipped. `sfxAllowed('splash')` is the key if it ever needs a switch.
- **The splash blow is fired by the hammer, never by a delay** (v5.229). Nothing about the impact is
  scheduled: a rAF loop beside `logoSvgParts` reads the hammer's real rotation every drawn frame and
  adds `.struck` to #splash when it crosses the anvil, and every part of the blow (flare and sparks
  .03s behind, anvil sink, shake, then rule, word, tagline) hangs off that class. **Never put the
  impact back on a timed delay.** A launch buries the main thread, the hammer freezes mid air, and a
  composited opacity fade keeps perfect time: that is how a scheduled flare arrives before the metal,
  which is what the owner saw twice, on 1.05s and again on 1.09s. A 2.2s backstop covers a hammer that
  never moves, Motion Off strikes at once, and `dismissSplash` holds until the blow has had 820ms
  (4.6s ceiling). The gold BEFORE the blow is the hearth and is deliberate. The preview pane cannot
  test any of this: it draws no frames, so only the backstop ever fires there.
- **The one moving thing in the rest bar is borrowed from the framework** (APK 1.5).
  `rtShimmer` is a stock indeterminate ProgressBar with nothing of ours in it, tinted
  `#4DFFE9B8` so the stock sweep reads as a heat haze instead of a cream stripe. It needs no
  repost and keeps going while the process sleeps. It sits BELOW `rtTrack` so the eraser keeps
  it inside the lava; never move it above, and never let `setFlow` touch it. Order bottom to
  top: rtFlow, rtShimmer, rtHeat, rtTrack.
- **Nothing an app supplies animates in the notification shade** (measured on the Fold,
  1 Oct). An AnimatedVectorDrawable from our APK draws perfectly and never moves, while the
  framework's own indeterminate drawable moves in the same ProgressBar; a frame by frame
  `<animation-list>` is the one thing that does run. So the lava in the rest notification is a
  STILL image, `lava_flow.xml` is a plain `<vector>`, and the claim in the 1.3 notes that it was
  animating was wrong: the pixels that changed were the heat ramp re-stretching on every repost,
  not the waves. Do not add an animated-vector to a notification expecting it to run.
- **An animation in the shade carries rhythm, never position** (1 Oct). The shade stops and
  restarts a drawable every time it is opened, which a loop does not mind and a fill cannot
  survive. The rest bar's LENGTH is therefore reposted by the plugin and always will be:
  `tickFor` aims at 120 steps across whatever the rest is (700 ms floor, 2 s cap), and
  `lava_track` is a `<scale>` carrying a fixed 14 dp fade at its leading edge so the step lands
  inside the fade. Never go back to a `<clip>`: a hard line is a landmark the eye follows, and
  that is what made the fill read as stepping.
- **The rest notification's bar is flowing lava, and only one layer of it may move**
  (APK 1.3, 1 Oct, owner picked Glide). A notification cannot run our code: the only thing
  Android animates by itself in the shade is the drawable on an **indeterminate** ProgressBar,
  and an indeterminate bar has no position. So `rtFlow` is full width and system driven, and
  the fill is carried by `rtHeat` (a `<scale>`, so the white hot mouth lands on the FRONT of
  the lava rather than at the end of the bar) and `rtTrack` (a right side `<clip>` that paints
  the unburned length back out). Never measure the bar in pixels to position anything: that is
  what a `<scale>` exists to avoid, and it is the only reason this survives a folding screen.
  The eraser is an opaque trough, never the shade's own colour, because a OneUI card is
  translucent over the wallpaper. Details and the three failed attempts are in
  Arcanum-Android/HANDOFF.md.
- **The bar loads the way a person loads it** (v5.255, owner picked version two of three).
  A plate cannot be threaded into the middle of a stack: everything lighter comes off, the new
  one hangs, they go back. `plFly` builds that as explicit keyframes and `plRun` drives every
  plate from ONE requestAnimationFrame loop. **Never give a plate its own animation per leg.**
  The mockup did, with a timeout that cancelled the element's animations when the first leg
  ended, so the second leg died before it ran and the tidy-up jumped the plate to its final
  spot: that is what "teleporting plates" was. One loop also means an interruption just
  re-measures and rebuilds, so a second tap mid flight is smooth.
  Each plate is a `g.plg` keyed `side|weight|nth` so it survives the `innerHTML` redraw, and
  a plate coming OFF is a ghost clone that leaves after the ones outside it have cleared.
  Two things that bit: a ghost is a CLONE with the same class and key, so `plSnap` must skip
  `[data-ghost]` or it reads the ghost's position as the plate's; and a ghost's clean-up dies
  with its own rAF, so `plFly` clears any survivors before starting. `getBBox` returns 0 while
  the sheet is closed, which is harmless but makes any test of this meaningless unless the
  overlay is actually open.
- **The plates ARE the buttons** (v5.256, the rest of version two). A row of donuts sized
  against each other and coloured like the plate they put on, number in the ring, PLUS on top
  and a MINUS underneath that only exists on a plate that is loaded. No count badge: how many
  are on is read off the bar, which is what the picture is for. The three wide chip grid, the
  coloured dots, REMOVE ALL PLATES and every label above the controls are gone; the bar list is
  one scrolling row, still never behind a button. CANCEL became the X at the top right and SAVE
  became CONFIRM, and `UNSAVED['plateOvl']` still guards the sheet because the X runs the same
  `plCancel`. **`plFly` only animates on add and sub.** On a first draw there is no previous
  state, so every plate counted as new, every plate started at opacity 0 waiting to fly in, and
  anything that stalled the frame loop left a bar with no plates on it at all.
- **MINUS means that much lighter on each end, on or not** (v5.291, owner). The minus now
  shows under every plate the load can spare, not only under one that is on the bar. A plate
  that is on just comes off; one that is not is subtracted and `plLoadFor` makes the bar again
  (135, minus 5, is 35 and 5 a side). His words: I should not have to do the calculation.
- **The plate numbers wear their plate's colour, and the bar has no caption** (v5.255, owner).
  The plates were colour coded and the numbers were grey, which threw the whole trick away.
  "both ends shown, this is the whole bar" described the picture you were already looking at
  and is gone. The other three captions STAY, because each says something the drawing cannot:
  a horn counts its plates once, loose plates are not doubled, and a machine wants the same
  load on its other peg.
- **Session length stays 30/45/60**, and since v5.468 each one is filled to its own time and no further
  (`ezFit`). Longer would only add rest.
- The owner's own notes (PERSONAL_NOTES, W stock days d1-d4/opt5/opt6) reach only migrated
  phones, never a fresh install. Leave them.

## Verifying

**The phone and the watch are the owner's, not a test rig.** Whatever a session changes on them
gets changed back before the session ends, every time, without being asked (owner, 22 Sep: the
phone kept being left with auto-rotate on and stuck in landscape, and the watch in a portrait it
cannot be read in on either wrist, and he had to fix both by hand afterwards). The rule covers
anything the device carries, not just display: rotation, screen timeout, stay-awake, brightness,
volume, Do Not Disturb, the watch face, the app's own state (an open fold, a half-started session)
and any app data touched on the way.

```bash
tools/device-settings.sh save    <serial>   # FIRST, before touching anything
tools/device-settings.sh show    <serial>   # what drifted
tools/device-settings.sh restore <serial>   # put it all back, then say so in the reply
```

The snapshot is written beside the script, so a later session can restore what an earlier one
saved. Adding a setting to `KEYS` in that script is what makes it get restored. A run that changes
something not listed there adds it to the list in the same commit.

Rendering claims cannot be verified in a desktop browser.

**A push is not a deploy. Check that the new build is actually being SERVED** (3 Oct). v5.259
was pushed, verified on a local server, and reported as shipped, and the GitHub Pages build for
it failed on a `Net::ReadTimeout` inside GitHub's own `jekyll-github-metadata` step. The owner
sat on v5.258 looking at the very icon that had just been fixed. One line closes it:

```bash
curl -s "https://edsolano1.github.io/Forge/index.html?cb=$(date +%s%N)" | grep -o "var APPV='[^']*'"
```

A cache-busting query is required or you read your own cached copy. When it fails: a re-run
through the API can sit QUEUED for ten minutes and never pick up a runner, so do not wait on
it. Push an empty commit instead (`git commit --allow-empty`) and watch the live APPV, which
took about 40 seconds. The failure is transient and is not caused by anything in the repo.

**Restarting the Browser-pane preview server hands the tab FRESH storage.** An empty app after
a restart is the pane, not the build. Prove persistence with create → reload → check. Both are Chromium, so the numbers always
look right and have been wrong three separate times.

The phone is adb-paired. **adb lives at `C:\Android\Sdk\platform-tools`** — not on PATH, not under
`%LOCALAPPDATA%`. A working raw-socket CDP client is saved at
`~/.claude/projects/<this project>/memory/cdp.js`:

```bash
export PATH="/c/Android/Sdk/platform-tools:$PATH"
adb shell cat /proc/net/unix | grep -o 'webview_devtools_remote_[0-9]*'
adb forward tcp:9222 localabstract:webview_devtools_remote_<pid>
curl -s http://127.0.0.1:9222/json/list          # get the ws:// url
node cdp.js "<wsUrl>" "APPV"
```

A **cold start** is the only way to see launch behaviour — a reload runs with the window already
settled. `adb shell am force-stop com.edsolano.arcanum && adb shell am start -n com.edsolano.arcanum/.MainActivity`,
then re-forward, because the WebView process is new.

Clear the service worker over CDP before testing a new build, or the phone serves the old one.

---

## Traps

**1. The same CSS class is declared twice.** Far apart, and the later one wins. A new rule can have
no effect at all and it looks like the CSS "didn't apply". Hit three times in one session
(`.mk-row`, `.mk-inv`, `.mk-rt`). Before restyling anything that exists:

```bash
grep -n "^\.classname" index.html
```

Two hits means delete the stale one — do not reorder or raise specificity.

**2. There is no syntax check between an edit and the phone.** A broken file ships as a blank app.
Run this before every push:

```bash
node -e "
const fs=require('fs');const s=fs.readFileSync('index.html','utf8');
let i=0,n=0,bad=0;
while((i=s.indexOf('<script',i))>=0){const gt=s.indexOf('>',i),c=s.indexOf('</script>',gt);n++;
  try{new Function(s.slice(gt+1,c));}catch(e){bad++;console.log('block '+n+':',e.message);}i=c+9;}
let z=0;for(let j=0;j<s.length;j++){const c=s.charCodeAt(j);if(c===0||(c<9)||(c>13&&c<32))z++;}
console.log(z?'CONTROL BYTES: '+z:'no stray bytes');
console.log(bad?'FAILED':'all '+n+' blocks parse');"
```

The control-byte line is not decoration. An edit once wrote a **NUL byte where a space belonged**,
inside a string literal (`+'\0'+` instead of `+' '+`). Every block still parsed, because `'\0'` is
perfectly legal JavaScript — so the gate above passed it. What broke was the app: two strings that
were supposed to match never did. `grep` also stops working on the file the moment it contains a
NUL ("Binary file index.html matches"), and git starts treating it as binary. Check the bytes, not
just the syntax.

**3. Scripted edits mangle escapes.** Prefer the Edit tool with literal text. When a generator is
unavoidable, never write `'\\n'` inside a heredoc or `node -e` string — the shell and JS layers
each eat one level and it lands as a real newline inside a string literal, which is a syntax
error. Use `String.fromCharCode(92)+'n'`. Same for `\'`.

**4. Never put a NAME inside an `onclick=""` attribute.** Exercise and workout names carry
double quotes (and apostrophes), which close the attribute early and leave a half-parsed
handler behind. The tap then does nothing but bubble to the card, so it reads as "the
button just selects it". Pass the ID only and look the name up in the function. Shipped
broken once in v5.3 because the function was tested directly instead of by clicking the
rendered button — **click the real element, not the handler.**

**5. `hidden` loses to any author `display` rule.** `[hidden]` is `display:none` in the UA sheet
only. An element with `display:flex` in the stylesheet ignores it completely. Bit again in v5.115
(the week flip pill); the fix is a `.class[hidden]{display:none}` line beside the class.

**6. The `font:` shorthand with `var(--mono)` is silently dropped.** `font:500 10px var(--mono)`
did not apply at all in v5.147: chips fell back to 16px and the numbers beside them to 13px, the
exact inversion of the design. Write `font-family`, `font-weight` and `font-size` as longhands.

**7. `#bg > *` sets `inset:0` at id strength.** A `body.forge .bg-light{top:auto;bottom:-34vh}` rule
loses to it; positioning anything inside #bg needs the id in the selector (v5.141).

**8. A hidden preview tab freezes animation clocks.** Every animation reports running with
currentTime 0, and an entrance that starts at opacity 0 never becomes visible. Verify names and
pivots there, never timing; and never write an entrance from opacity 0 (the level-up plates start
at .3 for this reason).

**Trap 1 bit again on 1 Oct, in a form worth naming: the duplicate did not fight over the same
property.** `body.forge .timer-pill.ring2 .tbtn` set only `color`; `body.forge .timer-pill .tbtn`,
further down the file, set `background`. The first won the colour, the second won the fill, and
the GO pill came out as three black ovals. **Grepping for the class you are editing is not
enough: grep for the class you are editing INSIDE every state it can be in.**

**10. `saveDB()` WAS debounced (it writes at once now), and a write from the console could simply never land.** An open
session was deleted over CDP, read back as gone in the same call, and was still there after the
app restarted: the in-memory object had changed and the write had not been flushed. Follow any
scripted change to `DB` with `persistNow()`, and prove it by force-stopping the app and reading
it back, not by reading the variable you just set.

**9. On Wear, a layer-list item with a negative inset paints the whole frame.** The superset rail in
watch 1.7 came out as a solid violet block; pin a 3dp item with android:gravity instead.

---

## Vocabulary

Getting these wrong is what made the builder confusing, so they are settled:

| Term | Means |
|---|---|
| **Day** | A weekday. Seven exist, Sunday to Saturday. You cannot add one. Holds up to `DAY_MAX` (3) workouts. |
| **Workout** | The thing you build and place on a day. "Add" refers to this. |
| **Workout item** | One exercise inside a workout — its measure, sets and per-set rest. |
| **Workout builder** | The `#make` screen. Not "day builder". |

One exception: copy where "day" means *the day's session* stays — "this day stays open until you
finish it" is correct English about a different thing.

---

## Structure

### Screens
`#splash` (launch) → `#welcome` (first run only) → `#home` (the week) → `#session` (logging) /
`#make` (the workout builder). `#bg` is the ambient ground behind everything. Sheets are `.ovl`.

### Data
- `DB` — everything the user owns. `logs`, `active` (open sessions), `custom` (their workouts),
  `cex` (their exercises), `days` (weekday → workout ids), `extra` (the shelf), `exNotes`, `walks`.
  Persisted through `Store` (artifact storage → localStorage → memory).
- **The day-to-day invariant (v4.156): a workout id stands on at most ONE day.** `dayMap()`
  enforces it on every pass — a duplicate placement gets its day an independent copy via
  `wkCopy` (name kept, effective targets baked into rows, that weekday's logs re-pointed).
  Exempt: the built-in `rest` day, and whatever the builder holds open (creation fills the
  workout first; the split runs when the builder closes). `DB.up` (applied level-ups) now
  scopes to built-ins and swapped-in lifts only — custom rows carry their own targets, baked
  once under the `DB.upScoped` flag, and `R()` skips the table for custom workouts.
- **The two week program (v5.110).** `DB.two={on,anchor,live,view,other}`. `DB.days` is ALWAYS the board on show, so every reader of it is unchanged; the other week's board is `DB.two.other`. `twoSync()` (called from `dayMap`) compares the current week's parity against `anchor` and swaps the boards when the live week changes. `liveDays()` returns this calendar week's board even while the other is on show; use it wherever the meaning is THIS week (glow, turnover note, watch, Waiting pill). `twoFlip()` swaps boards to look at the other week; `twoToggle()` turns the program on or off, and off moves the other week's workouts to Saved. A workout may stand on both boards, and while the program is on it may stand on two days of ONE board too: dayMap skips the copy split when twoOn(), because A B A / B A B needs one A with one set of targets (v5.114). The wizard asks one week or two after the days question and builds A B A / B A B for three days, a copy of Week 1 otherwise.
- `EX` — the exercise library. `cardio:1` marks cardio; `inv:1` marks assisted (less weight is
  better, and grading, readiness and level-up all invert on it); `bw:1` marks bodyweight.
- `W` — workout definitions. `sections:[{title, ss, rows}]` where a row is `[exId,{sets,rest}]`.
- `MK` — the builder's working copy. **Flat `rows[]`**, not sections. Each row: `id, n, w, r,
  unit, lines[], rest, g` (group id), `k` (stable key for drag).

### The builder's model
- `sets` is one line per set, and lines may differ — `"135x10\n155x8\n175x6"` is a pyramid.
- `rest` is parallel: one value applies to all sets, a newline-joined list gives one per set.
  `restAt(rest, i)` is the only thing downstream that knows this.
- A **superset/circuit** is a shared `g` on consecutive rows, up to `SS_MAX` (6). Consecutive is
  load-bearing: it is the only way sections can express it.
- `mkBuild()` collapses the flat list back into `sections` on save, so nothing downstream changed.
- Units: `wr` (weight×reps), `reps`, `sec` for lifting; `min`, `cal` for cardio. The workout's
  `kind` (`lift`/`cardio`) decides which are offered.

### Saving
The workout is created first (name/kind/day), then filled. From creation onward every change
writes through — `mkTouch()`, debounced 500ms. There is no "unsaved" state in the builder.

---

## Open decisions

1. **One editor** (resolved, v4.146). Holding an exercise mid-session — or tapping ADD AN
   EXERCISE — opens the real builder on the real workout (`sessionEdit`); backing out returns
   to the session with the new shape live. The one question this creates is asked ONCE at
   Finish (`finishGate`): ADD PERMANENTLY or JUST TODAY (phrasing settled Aug 22 — the
   "permanently" family everywhere, "from now on"/"every week" retired) — just-today restores
   the pre-edit snapshot after sealing, so the log keeps what actually happened. Since v4.156
   "permanently" scopes to that one day. `mkFlush` exists because leaving the builder must
   not race the 500ms autosave. `exEditOvl` survives ONLY for built-in days (Pump Day),
   which have no custom copy to edit.
2. **Analysis features.** v1 shipped in v4.136 (per-exercise est 1RM, volume, line charts).
   v2 shipped in v4.146: "THE LAST 8 WEEKS" atop the Progress sheet — weekly weight-moved
   bars (gold = biggest week) plus plain this-week-vs-last rows for sessions, sets, and
   weight moved (`weekBuckets`/`weekStrip`). Marked-done days carry no sets and do not count
   as sessions. Full gap analysis against Hevy/Strong/Jefit exists as a published artifact.
   **The Progress button is shelved (owner's call, Aug 23):** `showProgress` and the sheet are
   intact but nothing on the home footer opens them. Do not report it as a bug, and do not
   polish the sheet's copy until the button comes back.
3. **Kilograms.** The toggle shipped in v4.141 as a display skin: storage stays pounds
   forever, the Units toggle (Settings) converts at render and converts input back exactly
   once. Session inputs carry the exact pound value in `data-lb` while showing kg — that is
   what stops a 145 lb target round-tripping through "66 kg" into a 145.5 phantom PR.

   **Committed: kg users are first-class, not a conversion afterthought.** They get the
   same experience as lb users and never do mental math to make their numbers fit. This is
   the standard approach across weight-measuring software (lifting apps, scales, health
   apps): one canonical unit internally, conversion only at the edges, and — the part that
   separates good from lazy — every number the app GENERATES is produced natively in the
   user's unit, so suggestions always read as round, natural values in their world.
   Build-out status:
   - **Unit choice stays in Settings** — decided (Aug 22): no first-run question. Switching
     is always safe because storage is canonical-lb; the toggle is a lens, never a migration.
     **Changed by the owner Nov 28 2026 (v5.330):** on a switch, targets he has never lifted
     are rounded to plates the new unit can load (`unitSnap`, called from `kgSet`), then a
     notice says so. Logged sets and weights he has really lifted are never altered.
   - **The generator speaks the unit** — shipped v4.144 (`natW`): kg-mode wizard weights land
     on 2.5 kg plates (45 lb bar → 20 kg bar), stored as exact pounds.
   - **Plate-math fallback is unit-aware** — shipped v4.144 (`plateNext`): level-up steps of
     2.5/5 kg in kg mode, landing on the kg lattice; learned machine lattices unchanged.
   - Storage stays canonical-lb throughout — no data migration, ever.
4. **Lift/cardio merged at the row level** (v4.144), and the creation-time "What kind"
   chooser removed outright in v4.148 — one build flow, no factions. `MK.kind` is now purely
   inferred (`mkKindOf` reads the rows): each row carries its own measure (`mkRowCardio` →
   `mkMeasures(r)`), the picker leads with the inferred half of the library and lists the
   other under its own heading, and the custom-exercise sheet asks lift/cardio (default =
   inferred flavor, frozen after creation).
   Level-ups were already safe: cardio lines pass through `levelPlan` unchanged and are
   filtered as no-ops.
5. **First-run wizard unpinned in v5.0** (Aug 26). `EZ_ON=true`: a first run gets the
   welcome question ("I know what I'm building" / "Build one for me") and the forging
   ritual (level, days, goal → a generated week), then the tour offer. The v5.0 rollout
   marks the start of the v5 cycle — people other than the owner now install it, so
   the fresh-install path is now a real surface, not a parked one. The sandbox replays it.
   Also retired from the home screen the same day: the "Log a walk" side button (cardio
   lives in workouts now; the walk sheet only resurfaces while a walk's clock is running,
   and walk history/streak still show in Progress) and the "hold a workout" week hint.

6. **The wizard asks about CONSTRAINTS, never PREFERENCES** (settled Sep 8). The generated
   week is the app's opinion of a balanced week, and it stays that way. The wizard may ask
   what the user *cannot* change — experience, days available, session length, goal, and (when
   the home pool lands) what equipment they own. It must never ask which muscles they want to
   train.

   The difference is what the answer does to the program. Equipment is a constraint: owning
   dumbbells instead of a machine changes which lift fills the squat slot, and the week stays
   balanced. Muscle is a preference: "arms only" deletes the rest of the body, and a new user
   asked that question will pick the mirror muscles every time and be handed a worse plan by
   an app that knew better. Owner's words: *we don't want to guide new users to just focus on
   one muscle group and disregard the rest.*

   Choosing by muscle is legitimate — it just belongs to somebody building a workout
   deliberately, which is the BUILDER, where the muscle filter lives (`MKFILT`, `mkFiltHit`,
   builder-only, no path from `ez*`). Keep that separation when adding to either.

## Changed by the owner, 28 Nov 2026 (v5.338)
These replace older rules above where they disagree.
- Nothing is locked. A workout finished this week says COMPLETE (no padlock) and a tap opens the workout itself with the logged sets ticked (`reopenW`). This replaces the v5.330 rule that a finished card opens Workouts finished, and the v5.112 per card Unlock, which is now "Do it again" (`unsealOne`).
- Same day, more sets join the same saved entry. On a later day the first set asks once ("This workout is complete") and new sets are saved as a new entry dated today with `extra:1`, not `sealed`. Extra entries never count toward level ups (`lastFor`, `lastForSlot`, `attemptsFor` skip them) or toward the week, and the original entry is never rewritten.
- Logging the last set brings up the "That was your last set" sheet (`#lastOvl`). A rest still counting when the last set lands is stopped.
- Idle chime: 5 minutes after the rest ends with no set logged, the rest alert plays once, headed "Still there?" with the workout and its sets under it (v5.470, notification id 8802, tag `arcanum-idle`). It re-arms only on the next logged set.
- Level ups show evidence (Target, You did, Next) with LEVEL UP or NOT YET per exercise, or LEVEL UP ALL. NOT YET records `DB.upSkip`; the old "Not this time" question (`skipLevelSoft` / `skipLevelHard`) and tap a number to edit a raise are gone.
- How to do it is the i button on the open exercise card, not a row in the three dot menu (v5.336).
- Full colour icons are swapped in at run time from the `FCI` table (v5.335). The switch back to the outlines is gone since v5.477 (`ICO_FC`, `icoSet`, `drawIcoRow`, `arc_fc`); the outlines stay in the source because the table is keyed on them.
- A tap on a COMPLETE card asks first (v5.339, `doneTap`): VIEW WORKOUT opens it with the logged sets ticked, DO WORKOUT AGAIN starts it fresh (`againNow`). Owner wording: plain American words, not "carry on".
- Colour icons are matched on the drawing **exactly as the page reads it back** (v5.341). The setup pictures that move (days ingots, length hourglasses, experience books, weeks gears) carry animation classes, and a catalogue copy written `<path .../>` reads back as `<path ...></path>`; both silently kept the old orange until the owner found them. A colour twin for a moving picture must keep its moving parts and their classes. The What do you have sheet (forge a day) uses setup's kit drawings, not the Pump Day lifters. The Pump Day lifters still have no colour version.
- The Last week card (DO IT TODAY on the new week question) **(GONE since v5.465, see its entry.)** has the drag handle like any card (v5.342, owner picked A). Dragging it changes only its own `DB.carry.items[].dk`; it never enters `DB.days`, has no day cap, never goes to Saved, and a finished one keeps no handle. Where a dropped planned card lands in a day counts only planned cards, not the carry or bonus cards drawn above them.
- **No stick figures anywhere** (v5.343, owner: we do not use stick figures any more). Pump Day's Upper, Lower and Full body tiles wear the lifter (`PKFIG`: dbohp, goblet, dead; owner picked B of three): the picked kind plays its lift at about 24 frames a second (v5.344: `PK_MS` 42, built in batches by `pkPlay`; the first cut drew 16 frames a rep, about 4 a second, and the owner saw the stutter), the others hold the middle of the rep, all still when motion is off. Any new picture of a person is the lifter, never a hand drawn figure. `WZ.pump` is no longer drawn anywhere.
- **(Stored frames: replaced by live drawing in v5.348, see below.) Swap list lifters play smooth** (v5.345, owner: frames on the swap page). One frame per `SW_MS`=42ms of the rep (90 for most lifts, about 24 a second), made every eighth first then the gaps (`swOrder`), so each lifter moves at once and fills in; the lift furthest behind is made next; 8ms of making per 20ms tick; `SW_CACHE`=10. Never go back to a fixed small frame count. Also paused under a sheet, a day or the builder: Forge's hearth light, the mark glow and today's day glow (their own rules outranked the old pause; the day glow repainted its shadow every frame).
- **Lifters always move** (v5.346, owner: the lifter is instructional, the rest is decorative). The how-to sheet, the swap list and Pump Day play their lifter whatever the Animation setting (Full, Low, Off) or the phone's reduced motion says. Animation Off is for decoration only: the background, the anvil stamp, screens sliding in. Never tie a lifter to `MOTION` or `FIGSTILL` again.
- **(Replaced by live drawing in v5.348, see below.) Lifters play on the screen's refresh, blended** (v5.347, owner: still slightly low frames). The swap list (`swPlay`) and Pump Day (`pkPlay`) play on `requestAnimationFrame` and mix the two neighbouring stored pictures by how far between them the moment is (`figBlend`: alpha then 'lighter', an exact mix, no ghost). The stored pictures stay at ~42ms; the swap list's `setInterval` (`swTick`) now only makes pictures. Do not go back to showing one stored picture per timer tick.
- **Lifters are drawn live, every refresh, at screen sharpness** (v5.348, owner picked C of three on his phone). The swap list (`swPlay`) and Pump Day (`pkPlay`) draw with `figLive(canvas, L, k, box?)`, which runs FIGLIB straight into the shown canvas at its own size (canvas = CSS size × devicePixelRatio, capped at 3) by putting the canvas scale under FIGLIB's setTransform for the one call. Stored pictures shrunk from the 480 square were the stutter: their edges landed differently in each one, so sub-pixel motion flickered at any frame rate (measured on the Fold: JS was fast, 120Hz held). The swap list draws as many visible rows as fit in 6ms a refresh (3ms while scrolling), round robin. Measured on the Fold: 120 a second held with three lifters drawn live. Never go back to stored, shrunk frames.
- **A tap on the Last week card asks first** **(GONE since v5.465, see its entry.)** (v5.349, owner picked B of three: it was a lot of steps to get rid of one). `carryTap` opens the ask sheet with the FROM LAST WEEK banner, the workout's name and "You did not get to it last week.": START IT opens it (`openW(id,'lw')`), LET IT GO runs `carryLetGo`, which takes only that entry out of `DB.carry.items`. The workout's own day, the plan and every log stay as they are. A copy already under way (sets logged) resumes with no question; a finished one still asks via `doneTap`. Tapping outside or Back only closes the sheet, nothing is let go.
- **UNDO after Let it go** **(GONE since v5.465, see its entry.)** (v5.350, owner picked A of three). `carryLetGo` shows the undo note (`#undoNote`, `undoOffer(msg, fn)`) at the bottom for 5 seconds, with a gold line running down; UNDO puts the same `DB.carry.items` entry back at the same place, same day, so nothing new is made and it still clears with the week. A later let go replaces the note. Owner rejected Duplicate as the way back: it makes a permanent "copy" workout in Saved with its own history.
- **UNDO after every delete** (v5.351, owner picked A of three: keep every question, add UNDO after). Same note as Let it go, raised to z-index 310 so it shows over History and the scrap heap (under askOvl 320). Covered: Delete this workout (`mkDelete`, `mkDeleteX`, via `wkUndo(id)` which keeps the workout, its day, Saved, its open shell, variation, scrap heap and key order), Delete for good (`scrapBurn`), a finished session (`deleteLog`, same log object back at the same index), a walk (`walkRm`, tombstone lifted too), Pump Day (`pumpHideAsk`), an exercise held in a workout (`exEdRemove`, both REMOVE PERMANENTLY and JUST TODAY), and a row in the editor (`mkDelRow`, only while the same editor is open). The two red questions no longer say "cannot be undone"; they say you get 5 seconds to undo.
- **Forge it for me asks what kind of day, then forges it on screen** (v5.352). Owner picked version 1 of the day picker and the alloy film. After the kit sheet (`dfForge`), `dfKind` asks "What kind of day?": Pick for me first with its reason always shown (`forgeWhy`, from `forgeCount`, which `forgeFocus` now wraps), then Push day / Pull day / Leg day / Full body day, trainer name first and muscles under it, each with its lift playing live (bench, pull, squat, dead via `figLive`/`pkBox`). Nothing for kit skips the question and forges a full body day. Forged days are named the trainer way (Push day, Pull day, Leg day, Full body day). `forgeDay(k,kit,focus,film)`: only the picker passes film; seed.js and anything else stay silent. `forgeFilm`: muscles drop into a crucible and pour an ingot, three hammer blows spread it wider and thinner (never bigger, owner) while pressing the lifter in and lighting one group each (`FFILM` per kind), the quench cools it to steel and the lifter starts moving, then the card flies to the real new card on the board. Full length every time (owner: forged every few weeks at most), 1.2x slower than the mockup. Decoration: Animation Off and reduced motion skip it, a tap ends it (overlay keeps catching the click 350ms). `figTo`/`ffBox` are figLive/pkBox for any view and lit map. `window.__FFIX` pins the film time for stills.
- **Swipe the week board for past weeks** (v5.353, owner's idea, picked Build this one). Swipe right on `#weekCards` for the week before, left to come forward, dots beside the label (`#pwDots`, five at most, tappable), BACK TO THIS WEEK under the board. `PW.off` is weeks back; `renderHome` draws this week then `pwApply()` replaces the board when `PW.off>0`, so any re-render keeps the past week. Past weeks wear the cool of the two week program (`body.wkpast`), show finished sessions on their dates (Done tag, sets, time, records) and Missed for a planned piece never done. Tap a finished day: that session opens in Workouts finished on its week (`pwOpen`). Look only, nothing binds holds or drags. Plans were never stored before, so `wplanSnap()` keeps `DB.wplan[weekStart]` = each day's [id,name,put time] (26 weeks); weeks before v5.353 show sessions only, no Missed, no REST labels. Swipe is capture phase on `#weekCards` (touch-action pan-y): >12px and 1.4x more sideways than down, cancels the card hold, swallows the following click, never during a grip drag (`CDRAG`). Away 10 minutes, it comes back to this week. Android's left-edge Back gesture still wins at the very edge.
- **Every weight step is 2.5 lb** (v5.354, owner, safety: lat pulldown at 90 was offered 120). The learned machine step (gcd of logged weights, `stackU`, paced by `paceU`) turned a history of 60 and 90 into rungs of 30. `stepFor` now returns 2.5 in pounds for every lift; `latticeNext` returns null and `offLattice` false (both kept in code, retired), so level ups, the number sheet plus and minus (`notchW`) and the break ease (`backDown`) all move 2.5 at a time. Dumbbells still take one real rack rung (`dbWalk`, 5 above 20). Kilograms keep plate math. A target already raised too high is not rewritten; he types it or uses minus. Owner also asked for a scroll wheel weight picker (Price is Right style): mockup first.
- **Avoid lines say the fix as a full instruction** (v5.355, owner). The coaching card labels the `m` text "Avoid", so a bare fix like Lat Pulldown's "Arms long, chest tall." read as "avoid long arms", the opposite of the cue "Let the arms fully lengthen". It now reads "Instead, sit tall and let the arms go fully straight at the top." Write any fix inside an `m` line so it cannot be read as the thing to avoid.
- **Forging film polished** (v5.356, owner: the hammer did not look like a hammer, the film looked unfinished). Every prop redrawn in `forgeFilm`: a London pattern anvil on a wooden stump (`anvil(a,g)`, horn left, hardy and pritchel at the heel, face lit by the metal), a graphite crucible with a pouring lip in a shank whose handle runs off the left edge, three metals falling as coloured nuggets (`DC` heats: copper, gold, white) with matching beads by their names, a cast iron ingot mould that splits and pulls apart, a forging hammer (`hammer()`, hickory handle, chamfered steel block, face glowing near the metal) that winds up, strikes flat at `HC` with a motion blur and a shadow closing in, a ring spreading on each blow, the quench cooling from the edges in with straw and blue temper bands (`quenchFront`), and white steam with a few wisps. Plate ends at 228 by 140 so it stays on the anvil face (CY 366). Same timings, same skip rules; 60 fps on a 4x slowed CPU.
- **The forging film runs at 1.8x the mockup, about 8 seconds** (v5.357, owner: way too fast at 1.2, about 5.4 seconds). `SLOW` in `forgeFilm` stretches every beat together; the lifter's own motion is divided back out by `SLOW`, so it still lifts at its normal pace.
- **Every watch handler answers with a push, even when it drops the message** (v5.358, for watch 1.29). The watch now waits about 8 seconds for a fresh state after a press and tells the owner "Your phone did not answer" if none comes, so `wearDoLog`, `wearPick`, `wearSkipRest` and `wearOpen` call `wearPush()` on every early return. A new handler must do the same, or the wrist will report a dead phone that is fine.
- **GONE since v5.475** (see there; kept for the reasons). **Reforge: two light sessions in a row bring a target down** (v5.362, owner's rule and name, picked A of three, 8 Dec; since v5.473 never for a weight the app itself raised, that is asked after the workout). When the last session of a lift was under its target and the first set today is under it again (lighter, the same, or climbing back but still short), `rfSoon` (called from `toggleSet`) asks once, 900ms after that set, on `#rfOvl`: the Ease in sheet's steel with a REFORGE banner, old weight to the set's new weight, LOWER TO / Keep. Never call it "level down" in the app (owner). `rfPlan` judges weight only, skips cardio, bodyweight, Pump Day and a late re-log, inverts for assisted, and skips a target written after that last session (`DB.upAt` by day, the `DB.upSet` provenance rule), so a level up taken at the finish is never met by Reforge on the next first set. LOWER writes through `lvlWrite` and removes the `upSet` record like `backGo`; every line moves by the same amount, so a pyramid keeps its shape. Keep stores `DB.rfKeep[wk|slot]={w,t}` and asks again only when he goes lighter than that or the target changes. Never shown over another open sheet. Tested in the preview on built in and custom workouts, eight quiet and asking cases plus a pyramid. **Not yet seen on the phone.** Owner wants it for every user, not just his data; his five stale targets (Lat Pulldown 120, Bench 150, Incline 55, V-Bar 72.5, Cable Curl 47.5) are left for it to catch.
- **Level up and Reforge wear crests** (Reforge and its film are gone since v5.475; the level up crest stays) (v5.363, owner's picks from the Forge crests mockup, 8 Dec). **Level up:** two thick swords (`#fxSw`, shared svg defs prefixed `fx`) slide in and clash behind the banner with sparks (`fxLayer`, one canvas per sheet), then each lift lands with the On the rack clank (`luRack`), its number counting from the old target to the new (`lvlCount`, with a timer backstop). Every row answers LEVEL UP or NOT YET with UNDO until DONE; LEVEL UP ALL answers the rest; **NOT NOW FOR ALL records nothing** and leaves them on the workout's arrow. LEVEL UP plays the light quench (`luQuench`, eased in over 160ms, owner found the old .40 in 30ms abrupt); NOT YET a thud. The old ask/list/one modes, `lvlCard`, `lvlRender` and `lvlLook` are gone; rows still show You did. **It opens by itself over the finish screen** (`lvlAutoOpen`, 900ms after the seal, never over any other sheet) unless `DB.lvlNoAuto`, set by the sheet's own Don't ask again (only shown when it opened by itself) and cleared by Settings, Preferences, Level ups (`drawLvlAutoRow`). **Reforge:** the Back in the fire crest; the cold sword strikes into the coals (380ms), embers and `luCoals`, heats from the tip over 1.5s, then the question fades in (`rfPlay`, `rfShow` also on a timer). A tap on either sheet skips its film; Animation Off and reduced motion skip both. `closeOvl` stops both films. Tested in the preview on a copy of his Dec 1 backup by clicking the real buttons. **Not yet seen or heard on the phone.**
- **Forge it for me starts a lift you have done at the weight you last did** (v5.364, owner: leave it light for beginners). `forgeKnown(sections)` runs at the end of `forgeDay`: any weighted line on a lift with history takes `forgeLastW(id)`, the weight most of `lastFor`'s sets used (lighter on a tie, so a pyramid starts at its working weight). Reps, sets and rest stay the forge's. A lift with no history keeps the level's numbers (`mult`, 0.6 for a beginner), so a new lifter still starts light. Checked in the preview on his Dec 1 data: preacher curl 100 (was 15), leg press 240, lat pulldown 85; machine row and shoulder press, never logged, kept the beginner numbers.
- **Ease in starts at two weeks off, then one more step every week** (v5.366, owner, correcting v5.365 which read him as one step per two weeks). `BACK_DAYS` 14, `backSteps(g)` = floor(days / 7) - 1, at least 1, counted from the lift's last logged day: 14 to 20 days is one step, 21 two, 28 three, with no top. His reason, his own October break: strength fell off sharply after the second week and took him about two months to rebuild. `BACK_LONG` is gone. `backDown`'s quarter cap still stops a long layoff from being a restart. Steps are 2.5 lb since v5.354. A lift done on purpose every other week will be offered one step each time; nobody's plan does that today.
- **The kettlebell handle's far side is thinner** (v5.365, owed since 23 Nov). `g9_kb` strokes the arch segment by segment, width by each point's true depth, down to half at the far end; square on, both sides match. Rebuilt with `node tools/figure-build.js`.
- **The app icon is the bronze breastplate** (v5.367 web, APK 1.7, 10 Dec 2026; owner picked it over the seal and the strong arm across four mockup rounds). A bronze muscle cuirass, nothing on the chest (he did not want the anvil stamped there), a broad V shape, a rolled rim all the way round from shoulder to shoulder, the bottom edge a gentle curve with a soft point like real Greek bronze armor (no flared wing tips), and NO glow on the metal: the only orange is the forge light behind it. Rejected on the way: a hot or glowing bottom rim (read as not part of the armor), a rim that stopped partway up the sides, an F, a hammer and hot seams on the chest. The source drawing is `finBP('p2', scale)` in the mockup scratch (`ic15/fin_bp.js`, with `kit.js`); the files were exported at scale 0.95 so the shoulders clear a round launcher mask. Web: `icons/arcanum-180/192/512/1024.png` keep their names, and the maskable entry in `manifest.json` is its own file, `arcanum-maskable-512.png`, the full 108 board so a circle mask never cuts the armor. The in-app anvil mark, the splash and the notification icon are unchanged: the anvil is still the brand inside the app.
- **The forge launch is the anvil film** (v5.368, 10 Dec 2026; owner picked it across twelve mockup rounds). A bronze ingot on the anvil takes three blows: the first spreads it wide (thick, not flattened), the second gives it the breastplate's outline with the thickness kept, the third brings up the detail. Then it flips up off the anvil and rises STRAIGHT into the app icon drawing (finBP 'p2'), no side to side turn, with FORGE in Marcellus and the launch's TAGPICK line under it. Each blow plays the hammer clip once (splashBlow); the third adds #splash.struck. The film is a 300x560 stage drawn as a pure function of time (`F.draw(d,t)`), fit by height with up to 18 units allowed off each side and stood on the bottom edge so the stump runs off it. dismissSplash holds until `#splash.__filmEnd` (about 4s, ceiling 7s), and the first-run welcome waits for splashGone instead of landing on top at 1.6s. Forge theme only; other themes keep the old one-blow mark. The anvil (v5.369, owner: much better) is the app's own anvil outline (ANV2: step down to the table, round horn on the left, waist curving in, flared feet) stood up in the same view as the face: one front face plus the face top, table and horn seen from above, all placed through the plate's own projection P(). The first one drew a high top view over a flat side view with a crescent horn, and read as weird. Motion Off draws the last frame and hands over. Rejected on the way: a WebGL 3D breastplate (too realistic, clunky), a raised back collar to show the neck opening (looked weird), a resting turn. **Backlog:** a breastplate with real depth (a neck a torso fits through, reads as chunky armor when it turns); the owner may have Fable render one. v5.370: the same outline is now the app's anvil everywhere (ANVIL and ANVIL_RAW: the header, the logo, the set tick, the finish mark, the quench), the hints read "Hold the three lines on a workout and drag it to another day." and "Press and hold an exercise's name to change its sets or rest.", and the Pump Day earned question carries the three kinds with the lock melting off the one just earned (pumpMelt, owner picked A). v5.371 (owner: accurate but a little chunky, picked A of three sleek versions): the app's anvil is now the sleek outline, with a thinner face, a narrower waist, a longer pointed horn and an arch between the feet. anvilAt and the quench recentre on it (51.3,53.7). The launch film's 3D anvil was rebuilt from the sleek outline in v5.373 (face mapped to screen x 93-230, so the long horn stays inside the middle 264 of the stage that a phone shows). v5.374: the film's armor is sculpted, not a picture (owner: it 'looked like a 3D picture on top of a flat piece of cardboard'). bpDepth(S,o) builds a height map from the approved outline and muscles (float blurs, no canvas filter) and the film lights it live in WebGL (glInit/glDraw: 16 bit normals blended by hand, parallax from the tilt angle, heat to polished bronze, a light sweep and a glint; 2D fallback draws one lit picture). The stacked flat plate layers (wall/inside/plate/MASK) are gone. STG steps toward the armor on every blow and never shrinks, the hammer is a smith's cross peen with bronze bands, and the horn ends in one point with no table notch. v5.375 (owner picked A, same size): the app icon is that same sculpted armor (bpDepth with deep 1.5, rim 2.8, thick 1.5 on the icon's forge light, armor at .78 of the icon; maskable .66; Android foreground .5 of the 108 board). The web icons and the phone and watch launcher files in Arcanum-Android were re-exported; the phone and watch show it only after a new app build is installed. finBP('p2') is now only the film's outline source. v5.376 (owner OK'd the before and after from the graphics sweep): the Forge it for me film (forgeFilm) wears the same smith's cross peen hammer as the launch film, and its anvil is brought in line with the sleek one: a horn drawn to one point, a thinner face slab, a narrow waist and an arch between the feet. The horn stays short there because the plate covers nearly the whole face. Rule from the sweep: the same object looks the same everywhere; showpiece moments may be rich, working screens stay flat. Level up swords and the Reforge crest were not checked. v5.372: finish screen E is built (finEPrep/finEPlay/finESkip, owner OK'd round 3, forge theme only). A bronze seal stamps down with the name and day in its own framed channel, a smith's hammer (cross peen, collar, leather grip, face glows on each strike) strikes the sets, minutes and records into its face, and one gold hallmark per record drops into the gap under it: one centred row up to five, two centred rows for six to ten, past ten nine marks and a +N plate. The card is the old plate minus the sets count and badge. Motion Off shows the end at once, a tap on the seal skips, and the level up waits for the film to end. The workout date is read as a local day (a bare ISO day parses as UTC).

- **v5.377, reps drum and achievements** (owner said build my picks from the backlog mockup). Reps open on the same drum as weight: edDrumOpen branches on edCtx.which, whole numbers from 1, LAST and PLAN marked, nothing written to edCtx.lb. Seconds keep the typed field. Achievements are a MARKS tab in Workouts finished (ACH, achStats, achHtml): eight gold hallmarks counted from DB.logs every draw, nothing stored, marked logs skipped, weeks in a row is the best run ever. The open workout notice from the same mockup was NOT built: the app already shows a Resume pill on an open workout's card, files a session left overnight by itself (reconcileActive, v5.281, owner picked) and asks before logging elsewhere, so a card saying a workout has been open since Tuesday can never be true.

- **v5.378, copy sweep.** Ten theme strings lost their em dashes (the unseal and close messages and the Forge theme blurb), and three British spellings went American (Color on the icon setting, practice, traveling). The lone dash shown for an empty value on the finish screen stays; it is a placeholder, not prose.

- **v5.379 + phone app 1.9, the home screen widget** (owner picked A: today, with a start button). The page decides what the widget says (widgetState, widgetPush) and sends four strings plus the date through the Wear plugin's widget call; ForgeWidget.kt only draws them and shows Open Forge once that date has passed. It is sent from wearPush, on coming to the front and 2.5 s after load, and only when it changed. A tap sets ForgeWidget.tapAt in MainActivity; widgetTapCheck reads it once and opens that workout, only from the home screen. The widget cannot refresh itself at midnight; it never reads the app's data.

- **v5.380, icon sweep** (owner OK'd the mockup). Every visible icon already had a full color twin in FCI. Two color twins were redrawn there, nothing else touched: the anvil and hammer art (WZ.xp1, on Forge it for me, Forge me a week, Forge me a workout, Build one for me and in setup) now uses the sleek ANVIL outline and the smith's cross peen hammer with bronze bands; the goal picker breastplate is recolored from blue steel to bronze. The Classic outline set is unchanged.

- **v5.381, shaded setup and goal art** (owner picked shaded over flat and sculpted; sculpted looked bad). Every color twin in FCI for WZ.xp1, xp2, xp3, days, weeks, len, kit and goal is wrapped in a drop shadow and its flat colors become light-to-dark gradients, all defined once in #artDefs at the top of body. Fills use shape-sized gradients; strokes use picture-sized ones (userSpaceOnUse), because a straight stroke has no height and a shape-sized gradient paints nothing on it, which is what hid the chain's middle link in the mockup. The goal breastplate is back in steel: sword, breastplate, belt and greaves are one set, blue steel with orange and gold trim, and the v5.380 bronze broke it. Rule: the intro is the one realistic moment; small icons stay flat; this middle art is shaded.

- **v5.382, the intro now plays on the phone.** The anvil film's runner only starts when <html> has the forge class at parse time. The head script only added it when nothing was stored, but the owner's phone still had baseline:theme = "plain" from the theme picker days, so no class, the runner stood down and the old short splash played every launch (read live off the phone over WebView debugging: #splash had no film class, no .spf). The head now always applies forge while themes are off, matching boot's ONE_THEME. Test the film with a stale stored theme, not just a clean profile.

- **v5.383, the phone weight and reps wheel follows the finger** (owner, 11 Dec: swiping up went the opposite way from every scrolling list). Swipe up still raises the number, as he asked in v5.361, but the bigger numbers now sit BELOW, so a swipe up pulls the next bigger number up into the window. Bigger above plus swipe up to raise made the wheel run against the finger. The watch drum still has bigger numbers above.

- **v5.384, an added lift starts where you are** (owner, through the Wallet chat: adding an exercise "starts me all over" and "doesn't add the current time that I usually have for resting"). `exUsual(id)` gives `mkAddEx` its sets and rest: the same lift in one of his own workouts first (the board on show, then the other week, then Saved; never the workout being edited), copied whole with per set rests and pyramids; otherwise the library's sets at `forgeLastW` (his last weight) with the library's rest. Before this every add used the library's numbers. The add flow and filters themselves are waiting on his picks (`add_flow`, `add_filter`, `add_mine` on the picks page).

- **v5.385, the wrist follows a workout changed mid session** (owner: lifts he added never reached the watch, which kept putting him on the hanging knee raises he was saving for last, and a level up he took did not show there). Coming back from the editor (`closeMake`'s session return) and accepting a level up (`lvlFinish`) now call `wearPush`; before, the watch only heard at the next logged set. A lift opened by hand on the phone (`sfTap`) aims the wrist there, the same `WEARFOCUS` a tap on the watch sets (`wearPick`), and it clears once that lift is done, so the running order resumes. The automatic move to the next lift after a finish is not a tap and does not aim. On the phone the raise already landed (checked in the preview), so the stale number was most likely the watch's. Checked in the preview with a counter on `wearPush`; **not yet seen on the watch.**
- **v5.386, the quench finish on the crest** (owner's picks of 13 Dec: quench film, crest, forest and bronze, bicep B, level up flow yes). `finEPrep` is rewritten: the workout's name on a ribbon across a green and bronze crest that comes in hot on tongs, goes into a water tub (steam, splash and bubbles on `#finFx`, fed per frame by `FINE.tick`, `sfxQuench` at the plunge) and lifts out cold. No hammer, hallmarks, sets, time or skipped line; under `fin-q` the plate is hidden and only DONE is left. Two buttons sit on the crest (`#finPR` records above the anvil, opens the bottom sheet `#finRecOvl`; `#finPL` level ups below it, `finRaise` opens the level up over the finish). Forge no longer plays `quenchAnvil` before the finish (one quench, not two) unless motion is off, and the level up no longer opens by itself (`lvlAutoOpen` is unused). Level up sheet: per lift LEVEL UP is green and smaller, an answered lift shows a green check with its new weight, NOT NOW FOR ALL became REMIND ME LATER (`lvlRemind`, `DB.lvlRem[wk]`), and `lvlRemindAsk` asks Level up now? at launch and on return to the app, then Remind you again? on a no; `DB.lvlNoAuto` now means do not remind (Settings: Level ups left for later). The level up badge everywhere is `BICEP` (`ARROW=BICEP`), adapted from Twemoji, CC BY 4.0, credited under the version in Settings; a finished day with level ups left still wears it.
- **v5.387, level up reminder waits for the opening film** (owner: found while recording the launch for the portfolio, 13 Dec) `lvlRemindAsk` fired three seconds after boot, and the anvil film runs about four, so "Level up now?" opened on top of the launch. It now holds until `splashGone` has been true for a full 1.2 s check (`LVLSPL`), then asks. Checked in a headless phone-size browser: the question arrives after Home is showing.
- **v5.388, add an exercise with muscle pictures** (owner said "Yes, build it" to the add exercise mockup, 13 Dec: flow A over the workout, muscle tiles with pictures, picture chips, recent first, tick and ADD n). One bottom sheet, `#axOvl`, now serves all three ways in: `exEdAdd` in a session (`axOpen('sess')` for his own workouts, `'built'` for built in days) and the builder's `mkPick` (`'mk'`). Tiles are `MUSCLE` with figures from `axFig`, drawn from `AX_BM` (body outlines adapted from react-native-body-highlighter, MIT, notice kept above the data and a credit line in Settings); a tile slides to its lifts, Arms and Legs narrow with `AX_SUB` chips that read `GRP`, never the lift's name. The list is his recent lifts first (`axRecent`, one pass over `DB.logs`, shows LAST weight and date), then A to Z. Lifts are ticked and added together with ADD n. In a session on his own workout `axToSession` takes the same snapshot `sessionEdit` does, then opens the builder, adds through `mkAddEx` (so `exUsual` still applies) and commits inside one turn, so he never leaves the workout and Finish still asks today or for good. Lifts already in the workout are shown ticked and locked, except in the builder where a lift may repeat. NEW EXERCISE OF YOUR OWN still goes through the builder's sheet. Back goes list to tiles before it closes the sheet (`BACK_RULES` 'the lift list'). The old `#exAddOvl` and `#mkPickOvl` markup stays unopened so existing `closeOvl` calls still land; `mkFiltDraw`/`mkFiltSet`/`exAddList`/`exAddPick` are now unused. Checked in the preview at phone size with a sample week: tiles, chips, search, all lifts, recent first, locked rows, ADD 2 into a running session, add from the builder. NOT checked: on his phone, the built in day path, the watch after an add.
- **v5.389, the watch gets the new lift list with a mid workout change** (owner: check the watch after adding lifts mid workout, 13 Dec). After an add, `closeMake`'s session return pushed the state without the workout's list (`wearPush()`), so the set screen and set count were right but a watch sitting on the workout overview kept the list it was sent earlier until it asked again. It is now `wearPush(CUR)`, so `detail` rides along and `showWorkout` on the watch takes it as `heldDetail`. Checked in the preview with a stand in for the Wear plugin: one push after ADD, open, same workout, `detail.rows` holds the new lift. On the real watch (1.42, 13 Dec): after the owner added Incline Dumbbell Press and Cable Crossover mid workout from the new picker, the watch's overview listed both with his usual weights (owner confirmed those were the adds). The moment of the change itself was not captured, the adb link to the watch dropped.
- **v5.390, the opening film is the drawn armor again, forged the long way and picked up** (owner, 14 and 15 Dec: the 3D armor does not match the app's drawn style; forge it along the length of the anvil, pick it up in one sweep, no left or right turn, shine once it faces you; keep the definition, make it thicker). The WebGL height map (bpDepth, glInit, glDraw, v5.374) is gone. The armor is finBP 'p2' as drawn: 26 strips of the drawing stood on an arc (`shell()`), with 7 units of metal stacked behind, through the same camera as the anvil. Square on, each strip lands where the drawing has it, so the end frame IS the drawing (an inline svg takes over at FLIP+SW). Front plate only, there is no back plate. The plate outline in `outline()` is turned a quarter so the neck points at the horn. Film 4.65s (was 3.65). The hammer and anvil are the approved v5.374 ones. Perf lessons: the first build as 280 CSS 3D elements hitched 200ms on the third blow, so the shell is one canvas fed by bitmaps baked before the film starts; strip lighting goes into the flat bitmap on whole pixels, since overlapping lit strips showed as pinstripes; the shell and its ground shadow are each drawn once, all but invisible, early on, because the first soft shadow alone cost 100ms. App icons are back to the drawn armor (the v5.367 files), replacing v5.375's sculpted ones.
- **v5.391, no question over the opening film** (owner: the missed workout question came up before the splash finished). `autoRun` now queues anything that comes due while the launch is up (`AUTOQ`) and `autoDrain` runs it, in order, one second after `splashGone` and `booting` are both clear. Every automatic launch notice goes through it, so none can land on the film. Checked in headless Chrome: the question went from 1.2s (over the film) to about 1.1s after the week appears.
- **v5.392, one look for everything: the style guide picks** (owner picked ten of eleven on the Forge style guide page, 15 Dec; the main button question, filled or outlined, has NO answer yet, so leave `.btn-go` / `.btn-prime` as they are). These bind new screens. **A picked option is a glowing outline, never filled** (`.preset.on`, `.pk-kit.on`, `.wc-yn-b.on`): filled orange means press me. **Menus are rows, icon and words, delete last** (`dsRow`, `dsRows`, `.xm-row`): the day sheet, a held workout, a saved workout, a bonus and the exercise menu; they still come up from the bottom, so they stay in thumb reach (he asked). `dsBtn` tiles remain only on the scrap heap and Go back to a day. This replaces the v5.234 icon tiles. **Delete is one button, red bin with words, full width at the bottom** (`.hdel`): finished workout, Pump Day, workout settings; row bins in the builder stay. **A sheet says what it is, with the lift under it** (plate calculator through `data-ttl`, Weight and Reps on the number sheet). **A lift's name wears Marcellus 16 in every list.** The add exercise sheet is a normal `.sheet` now (margin, corners, grab bar, drag to close; it shrinks for the keyboard through `--kb`). The builder shows the workout's name once, in the header, with WORKOUT SETTINGS beside it (`#mkSet`). The count box is off Scrap heap and Go back to a day. Reforge and Ease in buttons use the app's button font and shape, steel kept. Near twin sizes merged: type is 10, 11, 13, 15, 16, 20 and up, corners 8, 10, 12, 14, 18 and pill; do not add 10.5, 11.5, 12 or 12.5 type, or 9, 11 or 13 corners. Checked in headless Chrome by pressing the real buttons, 38 checks at 360 and 320 wide, back audit PASS. Not yet seen on his phone.
- **v5.393, the main button is filled on every sheet** (owner's answer on the style guide page, 15 Dec: A, filled everywhere; this closes the question v5.392 left open). `.btn-go` in `.sheet-btns` and `.mk-acts` now looks like `.btn-prime`: the orange fill with dark words, one per sheet, everything beside it a quiet outline. The safety screen's Continue fills once both questions are answered. **An answer that deletes, removes or restores over your data is never filled**: `askNow` gives any yes button starting DELETE, REMOVE or RESTORE the red outline by its word. Checked in headless Chrome at 360 wide. Not yet seen on his phone.
- **v5.394, the armor is gold** (owner's pick, Gold in the forge, 15 Dec; phone 1.11, watch 1.45). He found the bronze muted, was torn between gold and a brighter bronze, and wanted it vibrant and readable at icon size. Same drawing: `finGold()` turns `finBP('p2')`'s bronze to a saturated gold and keeps the light behind it Forge orange (`#ff5a10`), which is what keeps gold on brand. It is the one recipe for the opening film and every icon file (web, phone, watch, the watch glint), exported by `style-guide/logo/exp.js` in the memory folder. The app's own colors, the anvil and the buttons did not change.
- **v5.395, the second round of style guide picks** (owner, 15 Dec; eight of ten, all A). These bind new screens. **The bright orange edge means a workout and nothing else**: gone from `.fbtn` and `.ez-card`. **Cards in a list sit 8 apart.** **Anything that adds is the green plus and plain words** (`.mk-new`, `.mk-add`, `.ax-mk`, `.hadd`, 48 tall), never dashed. **One Back**: `.bkb`, a 38 round arrow at the top left, the same size as the X; Workouts finished uses `#histBk` (`histUp`) and `.hback` is gone, and `.hh.sub` hides the tabs so there is no hole. **A button that is not ready is a quiet outline** with readable words (`.ax-go.off`, `.wc-go:disabled`), so orange always means you can press it. **Big numbers are 24 in a list and 40 when the number is the point.** **A tip is a plain sentence** in the text font. NOT YET on the last set sheet is a real button, `shortDay` reads Dec 14, and one off text colors moved to the theme's own. **Still open:** small buttons (he asked for a different idea) and whether button words should be all capitals (he asked why they are). Checked in headless Chrome at 360 and 320 wide, back audit run. Not yet seen on his phone.

- **v5.396, plain words on buttons and 40 tall small buttons** (owner, 15 Dec: "why do we use all capitals?", then A and A). These bind new screens and end both questions v5.395 left open. **Every button says its words plainly**, first letter big and the rest small, in the text font: 16 at weight 600 and 48 tall for the buttons at the foot of a sheet, 15 for a choice or a lesser button, 13 for a small one beside a title. Capitals are only for small labels, stamps and banners, which are not pressed. Older notes above quote buttons in capitals (LEVEL UP, NOT YET, JUST TODAY); the words stand, the capitals do not. `askNow` still finds a delete by its first word, in either case. **Small buttons in the builder and the tabs on Workouts finished are 40 tall** (`.mk-adj`, `.mk-num`, `.mk-sr`, `.mk-sel`, `.hsegb`, `.hnav`). The level up list is shorter so both foot buttons stay in view. **The plate calculator is NOT settled**: he asked to reimagine it, so do not restyle it from the old picks. Checked in headless Chrome, 48 screens at 360 and nine at 320, back audit PASS. Not yet seen on his phone.
- **v5.477, why it came down, and color icons for everyone** (26 Dec, owner's answers on review round 29). Web only.
  His words on the level down sheet: "you have the goal in green set to 10 with a line. And then you can say minimum ... You should have a line of where they should get to on their reps to initiate the level up again." The bars (`lvYdHTML`) get a second line when `p.dn`: **Minimum**, in steel, at `hvMin(goal)`, the fewest reps that are not too few (7 of 10, 5 of 8, 8 of 12). It is `hvShort` read from the other side, so the picture and the rule can not drift apart. The green Goal line carries the level up's arm there: every set at the goal is what brings the level up back. The name stands under the bars, never beside Goal, because two names side by side do not fit at 320. Sets with goals of their own say Minimum and Goal without a number, like before. A level up sheet has no Minimum. Under 590px of height the bars stand closer, so Done stays on the screen.
  Icons, Color or Classic, is out of Settings: "The classic ones seem a little dated now". Who had picked Classic gets color at the next start.
- **v5.476, Level down: the level up turned around** (26 Dec, owner's answers on review round 28). Watch 1.58 brings its button to the wrist; the phone works without it.
  His notes: "should we match the energy that the level up gives? So it would have the down arrows. And then we can prompt it just like the level up, but in the opposite direction". On a button that named a weight: "we are assuming they're only dropping by 5 ... I think we would just tell the user, go lighter ... And then they would select a lighter weight." On being told at all: "some lifters don't like to be told what to do. So if we can have that as a toggle". On Keep: "Are you insinuating that that tip is gone forever?" In v5.475 it was, at that weight.
  **One machine, two directions** (`LVN`, `#lvNow`, class `dn`). Go lighter (`#glNow`, every `gl` function) and the question "Is 50 lb too heavy?" (`heavyDue`, `heavyAsk`) are gone; both moments are the level up button now, with steel arrows that fall. It names the lift and never a weight, because the next step of a machine is not always known. **Today:** after a set under the line (`hvFar`, 60%, as before), for the sets that are left (`dnToday`, `dnSets`); drafts, the plan stays, Finish asks nothing. In a superset after the round. **Next time:** after the last set of a lift that was too heavy two workouts in a row (`hvTwo` with the open workout as the newer one, `dnPlan`, `dnWrite`), everywhere the number stands.
  **After its five seconds** it is a tag, like the level up's: beside Add a set for the sets of today (`.lv-tag.td.dn` in `.as-r`, so no set moves), beside the name on a finished lift. It is worked out from the sets every time (`dnSet`), never stored, so it survives a reload and goes by itself when he takes less, puts the set right or does the next one. For next time it also stands on the finish (`#finPD`), on the week card (`.wd-lv.dn`), in the day menu and at the start of the next workout.
  **The sheet is the level up's number sheet in steel** (`lvOpen`, `lvFace`, `lvSave`): You did, then Next 2 sets or Next time; it opens on the weight he has and the green suggestion rolls there. The suggestion gives every set its own weight; another number moves them all by as much. Done on the weight he had is staying.
  **Staying starts the count over, it never silences a weight.** `DB.dnAt[key]` is the day of the workout he answered about, for a stay and for a level down alike, and `hvTwo` counts only what came after it. So 50, 45, and 50 again needs two new workouts that were too heavy, and then it is back. A level up is not offered off the workout he came down after (`dnHeld`).
  **Two switches**, Settings, Preferences: Level ups (`DB.lvOff`) and Level downs (`DB.dnOff`). The question after week one covers both. Level downs work from the first workout on, since a first weight is a guess; level ups wait for the question, as before.
  **Just today lost a level up** when the workout had been edited too: it put the old copy back whole. `snapLevel` writes the new number into that copy, up and down.
  **The watch** gets the offer in `st.gl` (`wearDown`) for as long as it stands, and answers on `/forge/fix` with `d:1` (`wearDnSet`): the suggestion, his own number, or staying.
  The look (cooled steel, like Ease in) is Claude's pick, shown to him in round 29 beside the same button in fire. `?demo=leveldown` opens a workout with the short set typed in.
  Checks: `logic76.js`, `dn76.js`, `nx76.js` (real presses, 320 to 412), `clip76.js`, his own saved data, the older list, and `tools/wear-sim/down.js` in the Android repo (the real watch code against this page).
- **v5.475, Go lighter, and Reforge is gone** (the button and the question are Level down since v5.476; the line, the weight and the plan on the log stand) (26 Dec, owner's answers on review round 27). Web only.
  He liked the button as shown ("This new version looks great") and asked "what is the metric to let you know if you should go lighter? Not just because you get below the goal, right? There's like a threshold right?" Of the other pick he wrote: "we can remove the whole reforged animation and window, and we can just keep it simple with the too heavy question mark".
  **The line** (`HV_REPS` .6, `hvShort`, `hvFar`). A set that gets 60% of its planned reps or fewer: 6 of 10, 4 of 8, 7 of 12. One to three short of ten is an ordinary set and says nothing. It is where the APRE chart (Bryan Mann) takes 5 to 10 lb off the next set of a ten rep day; at 7 or 8 reps it takes 0 to 5. Fewer reps because he took more weight does not count: 60 for 6 is the better set when the plan says 50 for 10 (`setScore`). The same line is used everywhere, never a second one.
  **The weight** (`hvFit`). What his reps say he can do for the reps he planned (Epley, `setScore` turned around), as a weight that exists (`notchW`): one real step at least, about a fifth at most, on fives from 50 lb up. A tie goes to the lighter one. 0 when there is nothing sensible under it.
  **Go lighter** (`glSoon`, `glPlan`, `glGo`, `#glNow`). 900 ms after such a set a button stands over the rest timer, in the place of the level up button. A tap lowers the sets of that lift that are left, today only, as drafts, with a note and Undo; the plan stays, so Finish asks nothing. No sound, never a question. It goes when the rest is over, when he picks a weight himself or puts the set right, and with no rest on the lift after ten seconds. A set that gets corrected while its rest runs is looked at again, on the phone or the watch (`glAgain`). In a superset it waits for the rest after the pair, carries the lift's name and takes the halves one at a time; a level up button of the pair goes first. Never for bodyweight, cardio, holds, assisted machines or a workout that is over.
  **One question, after the workout** (`hvTwo`, `heavyDue`, `heavyAsk`). "Is 50 lb too heavy?" comes once, after the second workout in a row in which a number was too heavy: not loaded at all, or loaded and far short. For every number now, raised, typed or guessed. Until v5.475 only raises were asked about here and Reforge asked about the rest as a workout opened. The words follow what happened: "You used 45 lb", "You went down to 45 lb", "You got 5 of 10 reps at 50 lb", always "the last two times". Go back brings it down everywhere the number stands (`hvRows`), keeps the reps, a pyramid's steps and any set he does make (`hvTo`). Keep is for good at that weight; an old Keep from Reforge (`DB.rfKeep`) is still heard. A number he went back from and then went up to again starts over.
  **A workout keeps its plan** (`planKeep`, `planOf`, `plan` on the log, `pl` on the open one). To say that a number was missed the log has to know what the number was. It is taken when the first set of a lift goes in, not at Finish: a level up right after the lift has written the next number by then. Old logs have none, and then nothing is said, except for a raise (`DB.upAt`). `easePlan` still covers numbers from a file.
  **Gone:** `#rfOvl`, every `rf` function, its film, crest and sounds (`luThud`, `luCoals`, `fxHeat`, `fxCoal`, `fxBlade`). `rfLow` lives on as `farUnder`, only for a lift added to a workout (`exUsual`). Ease in after two weeks off is the only thing that asks as a workout opens.
  Checks: `logic75.js` (the numbers), `gl75.js` (real presses at 320 to 412), `ask75.js` (the question in real launches), the older list, and his own saved data.
- **v5.474, the Undo note stands clear of the rest timer, and a lift that is in a workout twice is found** (26 Dec, both seen while the next review page was built). Web only.
  The rest timer is 78px high since it carries "Next: ..." (v5.330) and the note's place above it was still measured for the lower one, so for five seconds the note stood on that line. `body:has(.timer-pill.on) #undoNote` is at 108px now, 8px clear. The level up button measures both and moves along by itself (`lvnPlace`).
  A lift that is in a workout twice has a slot like `bench~2`, and `#sr-bench~2-0` is not a valid selector: Undo in the phone's notice threw and did nothing for it (`shadeDo`), and after the level up button's five seconds the next offer never came (`lvnRest`). Both look the id up in quotes now, `[id="..."]`. **Never build a `#` selector from a slot**; use `getElementById` or `[id="..."]`. Check: `one74.js` (bench twice, four sizes).
- **v5.473, what a workout trains stands behind its card, anybody can change it, and a raise is asked about in one place** (26 Dec, owner's picks on review round 26: Muscles, "Looks good, heart might be too big", and yes to choosing). Web only.
  **The picture** (`wpBack(k,tile)`, `.wbg` inside `wdCard`). The same body map as the small pictures (`axFig`), zoomed on the muscle, in hot metal, 220 by 130 px on the right of the card. Three masks end it before the name, behind the button, and before the three lines in the corner. `WP_BIG` is the middle and the zoom of each part, `WP_TILE` the same for the chooser's narrow tiles, and a part named there also reaches further left, so the name stops sooner beside it (`.wbg.w`). The heart is drawn at 3.3 here and stays at 5.4 in the small round ones. It heats up once when its day opens (`wpHeat`, class `hot`), never with motion off. It took the place of the small picture and its check on the big cards; `.wd-f` is only on Next up's rows now (`wnr`). A card carried over the week flies home to the picture (`wdPicOf`).
  **Changing it.** The row Picture in the workout's menu, after Edit, only for workouts of his own (`picOpen`, `picSet`, sheet `#mkActOvl`, tiles `.pict`). Eight tiles; what Forge would show is tagged "Forge's pick", and choosing that one deletes the choice, so the picture follows the workout again. Stored as `pic` on the workout: `wpPart` reads it first and `wpAuto` is the old rule, so the days, the month, past weeks, Next up and the watch all follow. `mkBuild`, `routineBlob`, `oneBlob` and `wkClean` carry it; `wpOk(k)` lets in the eight names only. The Vault shows no pictures, so there is no row there.
  **A raise is asked about in one place.** He asked "So what if the lift is too heavy after the first set?", and a real run showed that Reforge still asked about the same raise as the workout opened, again after the first set, and again next time, and that Keep in one place was not heard in the other. `rfPlan` returns null for a weight the app itself raised (`rfRaise`: `upAt` with `upSet` equal to the row). `easePlan` covers what Reforge used to see: loading less than the raise both times since it was made is enough, even when the score is close (45 for 10 is nine tenths of 50 for 10). Such a row has `shy` (1 the same weight twice, 2 not), goes to the heavier of the two, keeps a pyramid's steps, and says "You used 45 lb on Incline Dumbbell Press the last two times." Reforge was still there for numbers somebody typed and for a week Forge guessed (gone in v5.475).
  Also: the small print of the "Out of reach" box was 10 to 13px and is 14 to 16; a finished workout in Next up shows its whole name on two lines ("Shoulders + Abs" was cut to "Should"). A fact under a workout's name is never broken in two ("9 sets, 47" / "min"): `wdBits` keeps each one whole, every fact brings its dot along, and the dot at the start of a line falls outside what is shown. A finished walk says its minutes and no longer "1 set" (`wdDid` counts no cardio rows). At 350px and under the card is exactly as tall as it was, or Pyro's drag tip finds no room and steps aside.
- **v5.472, two days is recommended, short weeks do two sets, one question about backups, and "too heavy" is asked after the workout** (26 Dec, owner's five picks on review round 25). Web only.
  **Days.** Two days carries a gold tag, Recommended (`ezDays`, a 1 as fifth value, class `rec`). One day says "Your whole body in one workout. It works, just slower." Why: strength and health advice both start at two days a week (CDC, ACSM 2026), and once a week still works for somebody new to it (Steele 2023).
  **Two sets in a week of an hour or less** (`ezShort(len)`: one day of 30 or 45 minutes, two days of 30; never "Forge it for me", where `EZ.days` is null). Every lift gets two sets first, so more lifts fit, and a third set only fills time that is left (big lifts first, until the card would show the picked time). In half an hour of such a week the plank rests 45 seconds, which is what lets the calf raise in; for every other week it changed the lifts for no gain, so it stays 60. The owner picked it on one day of 45 and asked about one day of 30; two days of 30 is the lead's extension. Of 225 short weeks 215 changed, the other 900 weeks and the 324 single days did not. Calves fit now on one day of 45 for Get strong and Build muscle, on one day of 30 for most of Get strong, and on two days of 30 for Get healthier. They still wait in Build muscle on one day of 30 and in both on two days of 30. Two new rules in `tools/weeks-audit.js`.
  **One question about backups** (`bkAsk`, sheet `#bkqOvl`): "Where should your backup go?" My Google Drive, This phone, No backup, only what this phone can do. It comes once, when the finish screen of the first workout is left. `driveAsk` and `bkNudge` are gone; both of their keys (`arc_driveask`, `arc_bknudge`) are still read, so nobody who was asked is asked again. What was turned on is a note with a green check, not a box. A tap on the dark is no answer, the back button is No.
  **A raise that was too heavy** (`heavyDue`, `heavyAsk`). Owner: "when does it pop up? After a workout or when they're about to enter?" It came eight seconds after the app opened, so to somebody about to lift. Now it comes right after the workout that missed the raise for the second time, about the lifts of that workout only, one at a time: "Is 55 lb too heavy?", "Your best on Incline Dumbbell Press is 45 lb.", Go back to 45 lb, Keep 55 lb, Later. Go back writes it wherever the raise stands, keeps the reps and has an Undo. Keep is for good at that weight (`DB.hvySeen`, `slot:weight`). Later is after the next workout with the lift. `easeNotice` is only for numbers that came in with a file, and that one still comes when the app opens.
  **After a workout** `finLeft()` runs when the finish screen is left (Done or the back button): the backup question first, else the too heavy one, never both, and nothing else speaks by itself that opening (`AUTOSAID`). `FINDID` holds the workout and its lifts; the sample app never sets it.
  **Notes wait for each other.** With a backup on, "Every workout this week is done" was on for a sixth of a second before "Saved on this phone." took its place. `weekDoneNote` and `bkSaid` now wait while any note is up. `noteOk(msg)` is a note with the green check. A note may take two lines (it was cut with dots), and it stands over a question, so the Undo of the last answer can still be read.
  Rest alerts that the phone blocks: "Rest alerts are blocked", Turn them on, Not now. The words of every question are 15px (13 before).
- **v5.471, one notice when a rest is over, and two questions became notes** (25 Dec, owner's picks on review round 24: "One notice", "A small note", "A small note"). Goes with phone app 1.17.
  **The rest.** The workout card in the shade (`Shade.java`, id 8803) is the alert now: when the rest runs out it buzzes once, says "Rest over" over the coming set, and still has the numbers and Log set. "Rest over" (8801) used to be a second notice beside it. The page asks once what the phone can do (`ringAsk`, `ra.caps()` → `SHRING`): a phone app that can ring gets `ring:true` in `showTimer` and no 8801, an older one gets 8801 as before. `total` (the whole rest) goes along, so the bar is right after −15 and +15. **When a rest runs out by itself nothing may call `nativeTimerHide`**: the card is the alert, and it stays until the next set is logged, the rest is skipped, or the timer is stopped.
  There are two kinds of notice in Android's settings: "Rest over" (`REST_CH`, sound and buzz) and "Workout" (silent).
  **New week and whole week.** `weekHello` says "A new week. Last week is saved." and `weekDoneNote` (was `offerReopen`) says "Every workout this week is done" with a green check, both through `undoOffer` with nothing to undo. The second waits for a Pump Day question or an Undo that is up. One workout again is "Do workout again" on its card (`unsealOne`); opening the whole week again (`doUnseal`) is gone, and `runWipe` with its two looks has no caller left. Both notes set `AUTOSAID`, so no other question comes in the same opening.
- **v5.470, calves get a turn, biceps are counted right, notices say less** (25 Dec, owner on the one day, 30 minute Get strong week: "how did we decide to leave out biceps and calves?").
  **How a workout is filled:** the five big jobs go in first (squat, press, row, hips, middle), then the rest of the day's list by number for as long as the picked time lasts. Why: short on time, lifts that work several muscles come first, at least one for the legs, one push and one pull, and lifts for one small muscle add little strength (Iversen 2021); those five also cover every muscle group on the CDC's list.
  **A pull is half a set for the biceps** (`faWork`, also the finish screen's armor). It was a fifth, so a week of rows without a curl read as no biceps. Half is what fits growth best (Pelland 2026), and rows alone grew them about half as much as curls (Mannarino 2021).
  **`ezTurns(plan,built,goal,level)`** runs once all the days are built. Nothing else works the calves, so a week longer than an hour, or one day of an hour, with no calf lift gets one: the day that gives up the fewest big sets is built again with that job as a 1, never in place of the only work for the middle. The same for a beginner's hamstrings. `EZ_ONE` puts calves before the arms in a one day week, and before the shoulders for Get strong. Small lifts rest 45 seconds on 30 minute days (`q` on `iso`).
  Calves were still left out in the three shortest weeks (one day of 30 or 45 minutes, two of 30); v5.472 gives those two sets a lift and most get their calves. Two rules for all this are in `tools/weeks-audit.js`.
  **Notices:** "Still there?" is its own heading, with the workout and its sets under it (`idleMsg()`). "Legs is still open" has one line and two buttons, Log here and Go back to it; the phone's back button leaves without an answer. "Close Forge?" names the open workout or says nothing more. The flip button of a two week program has a line of its own: beside the label it pushed a 360 wide week sideways.
- **v5.469, the calves come in sooner** (25 Dec, lead, found by looking at the weeks one by one the way he will). Build muscle on three days of 45 minutes had no calf lift all week and passed every rule. `['calf','iso',4]` now stands in `duoB` and `duoS`, and `['calf','iso',3]` in `fullC`: from three days of 45 minutes for Build muscle, from three hours a week for Get strong. `fits` in `ezFit` takes a day up to the same border `estMins` rounds at (under 2.5 minutes over), so the card still says the picked time.
  What the shortest weeks left out then, on purpose, so the big lifts fit (see v5.472 for now): calves in 30 minute weeks, calves and a curl in one day weeks and in Get strong on one or two days. Get healthier's walks work the calves. Two rules for this were added to `tools/weeks-audit.js`.
- **v5.468, every kind of week does its whole job, no more clashing swords, and a new weight only where it matches** (25 Dec, owner's answers on review round 22).
  **Every kind of week** (owner: "when we have Get Moving, it doesn't actually recommend walking even though it says walking in there ... we're really going to have to get to the bottom of all the different kinds of workouts to ensure that everything is covered properly"). All 1,125 weeks and 324 single days the setup can build were held against a list of what a week has to do. The old builder had 6,998 marks by the rules that are kept: 2,107 workouts longer than the time he gave (five sets of five twice over is an hour and a quarter), 45 and 60 minutes building the same week nearly every time, weeks with no calves, hips, middle or rear shoulder, a one day card that promised walks nobody got. Now 0. **The check lives in `tools/weeks-audit.js`: run it after any change to the setup, it has to stay 0.**
  **How a day is built now.** `EZ_DAYS` is a flat list of jobs in the order they are done, each with how hard it is worked and when it comes in: `[role, class, 1 to 6]`. `ezFit` puts the 1s in at their fewest sets and then goes down the list a lift or a set at a time for as long as the shown minutes still fit (`ezMins` asks `estSecs`, so the setup and the card can never disagree, and it uses his own pace once there is one). `EZ_RX` has the fewest and the most sets. A pull gets its next set before a push, so back never falls behind chest. `EZ_SAME` stops the same move with other gear being a second lift. `EZ_BWR` has the reps for lifts with no weight, by lift and by level: a count worked out from the goal asked for thirty Nordic curls. `ezName` keeps names true: a Squat Day led by a leg press is a Leg Day, and there is an A only when there is a B. `ezTrim`, `ezRow2`, `bwReps` and the nested pairs are gone.
  **What a week has to do:** a squat, the hips, a push, a pull and the middle; chest, back, shoulders and legs on two days once there are two days to lift (Get strong on two days has the bench and the overhead press share it); back at least as much as chest; no big muscle hard two days running; arms from three days on for Build muscle; everything in an hour. Sources: ACSM 2026 position stand (sets, order, heavy for strength, 10 sets a week for size), Iversen 2021 (4 sets a week is the least that works, supersets halve the time), CDC (all muscle groups on two days plus walking).
  **Walks are for Get healthier and stand on the week.** On one or two lifting days the walk gets a day of its own beside them (`EZ_SLOTW`). Nothing is put in the Vault, and the other goals never mention a walk. 3, 4 and 5 days stay lift, walk, lift (he said "good").
  Honest limits, so nobody goes looking: with nothing but a floor there is no curl, no shoulder lift and no rear shoulder in the library. Somebody whose own pace is slow gets fewer small lifts, never under three lifts.
  Forge it for me on one day uses the same code. Without answers from setup it now fills 45 minutes, and Dumbbells means a bench too when he said at setup that he has one.
  **The clashing swords** ("an obscene amount of clashing swords"). Every sound asked for before the first touch waited for it and then all went off together, and two bests in the same moment rang on top of each other. Only the newest waiting sound plays, and only within 0.7 s (`SFXW`); a set and a best each ring once per moment (`sfxOnce`). The sword clip skipped `sfx()`, so a best logged from the watch rang out of his pocket against the v5.290 rule; it goes through it now.
  **A new weight goes to the sets after it that had the same weight** (`wCarry`; his pick, "Next sets too"). The phone used to push it onto all of them, so a pyramid lost its steps. The watch already did it this way and both use the one function.
- **v5.467, sets and lifts right on the workout, barrels that stop where they should, a move that stays, and three goals** (25 Dec, owner's notes on slides 4 to 7 of review round 20).
  **A barrel comes to rest once** (`barLand`, `barAt`; owner: "it looks like it is supposed to go to 10, but it clicks back to 9"). Where it lands is settled the moment the finger lifts, at least half a number further on the way it was going, and it rolls there and stops. It never coasts first and then takes the nearest number. The weight sheet, the builder and the quick timer all use it.
  **Every set in the builder is its own** (`mkPut`; owner: "we should just be independent on each one of them"). This replaces the v5.459 rule that the sets under it follow: `mkRun` and `s.g` are gone, never bring them back. On the workout screen a new weight goes to the sets after it that had the same weight (`wCarry`, v5.468, his pick).
  **A rest is typed as a time**: the box opens as 1:30 and every key keeps it a time, 0:01, 0:13, 1:30 (`qtType`, `o.fmt` on `barrel`).
  **Add, delete and remove, without the builder** (the block "sets and lifts, right on the workout"). A button under the sets adds one like the last and stays under the thumb (`ssnAdd`). Press and hold anywhere on a set, or the bin on its number sheet, deletes it (`SHOLD`, `setMore`, `setGone`, `edDel`, `ssnCut`). The lift's three dots have Remove this lift (`ssnDropAsk`). Each has an Undo that puts back exactly that. The plan of his own workout changes at once, with the snapshot Finish asks about (`ssnSnap`); a lift swapped today, half of a lift cut in two and a built in day have no line of their own, so their count is for today (`A.split.n`). Leaving with nothing logged keeps the change and says so (`ssnLeft`). The three dots say "Sets and rest, or hold the name", because he did not know about the hold.
  **Dragging a lift changes the workout itself** (`blkPut`, `edOrder`). It used to write an order beside the workout (`DB.dayEdit[wk].plan`), which the builder never saw, and with the same lift twice the others left the screen. Now Finish asks about a drag like any other change, and a drag there and back asks nothing (`wkWord` compares two workouts by what they say). An order stored before this goes into the workout the first time it opens (`edFold`). **Rows go by their slot, never by the lift's id** (`edKey`); `ssnPlaces` renames what is filed when slots move.
  **A finished workout that is opened again shows what was added just for that day** (`reFit`), and the exported text prints it. A workout opened while another was still sliding away used to be closed with it (`SESSN`).
  **Pyro's move stays where he put it** (`pyaDay`, `pyaWeek`, `pyaWeekBack`; owner: "it leaves it back at the original day, so it doesn't really show that it's moving"). Three days over when that day is free, the landing of a real drop, and the week is drawn as it is when it is your turn. Only the drawing changes: `DB.days` is swapped for the one call that draws, and `A.off(finger)` puts it back, after the finger is up when a touch ended it.
  **Three goals: Get strong, Build muscle, Get healthier** (key `health`; owner: "we could just say get healthier, and we can recommend walking on some days as a workout"). It replaces Lose weight, Heart health and Just get moving. Full body days with a Power Walk between them, never two lifting days in a row, whatever day it is set up on (`alt` in `ezForge`): 3 days are lift, walk, lift, 4 add a walk, 5 a third lift. No cardio machines, no minutes to reach. One or two days are all lifting, with the walk on a day of its own (since v5.468; it was in the Vault). Small lifts are paired unless he is new (`ezPairs`). `ezGoal` turns an answer kept from before into one of the three.
  **With no bench and no bar a week of four or five days is all full body** (`ezSplit`): a push day came out as push-ups and nothing else.
  **How long it takes**: the ratio for real life goes on the lifting only (`estSecs(wk,left,k)`), so a 40 minute walk says 40 min and not 50.
- **v5.466, the watch gets the week the way the phone shows it** (25 Dec, owner's five picks of review round 21, built as watch 1.57).
  **`days`** goes out in both messages: this week, Sunday first, `[{d:'Sun', w:[{i,n,p,f,x,r}]}]` (id, name, body part, the line under it, `x` done, `r` the one running). An empty `w` is a rest day, and what is left to do on a day comes first (`wearDays`). The body part is the one the week's pictures use (`wpPart`: chest back delt arms legs core cardio full). `saved` rows carry `p` and `f`; `detail` has `p`, the unit `u`, and rows with `p` and `st`, one step of the small drum (`wearStep`); the open message has `run` (`n,p,d,s`). The old `week` field stays, for a watch that has not been updated.
  **A finished day opened on the watch shows what was done, not next time's numbers beside a green check.** The watch asks `/forge/detail` with `"did":1`; `wearDid(id)` answers with this week's sealed log, lift by lift with its top set (`did:1`). A day that was only marked done gets its lifts with `did:2` and no numbers. `WEARASK={id,did,at}` remembers which of the two is being looked at, so a push that comes on its own keeps it (`wearLook`).
  Both ways round are checked: watch 1.56 with this page, and watch 1.57 with v5.465 (whole body picture everywhere, the rest works).
- **v5.465, one day at a time, Next up, a month with pictures, heart health, and nothing comes over from last week** (24 Dec, owner, slides 2 to 4 of round 20 and "I don't think pulling workouts from the previous week is a good idea, or even prompting it").
  **This entry replaces every older note about the week board:** the seven day boxes, the day column, the Last week and Moved cards, the violet Bonus card, the chain hoist, dragging between day boxes, no times on the week.
  **One day at a time** (`wdBoard`): seven circles on top (`.wd-s` > `.wd-d[data-day]` > `.wd-o`), the picture of what each day trains inside, green check when done, and under them one open day. It opens on today. A tap on a circle opens that day (`wdPick`), a sideways swipe on the open day turns the day, past Saturday or Sunday it turns the week, a swipe on the circles turns the week. The other `.daybox`es stay in the page and are not shown. The filled Start is today's own workout first, ahead of an earlier day's; Starts on other days are outlines.
  **`wdCard(o)` is the one card maker** (since v5.473 the picture stands behind the words): `planCard`, `calCard` ("This week only"), `bonusCard` (a workout done without being on the plan, shown like any finished one) and `pwCard` (past weeks). A finished one says sets and minutes, or "Done Wed Dec 23" when that is not the day it stands on (`wdDid`).
  **Drag**: the card stays, dimmed; its picture (`.wd-x`) goes with the finger to a circle. From the Vault too, and in Next up a row of days comes out for the drag (`.tray`).
  **Pictures** (`wpPart`, `wpPic`; since v5.473 one picked by hand comes first, and the rule here is `wpAuto`): the body part with the most sets, arms and shoulders counted at half because they come along on most days; `full` for a workout that trains all of it; the heart for cardio. **Two workouts on a day are one picture cut on the diagonal, showing both** (owner's idea); three show a number.
  **Next up** (`DB.wkv==='next'`, `wnBoard`, `wnList`): only the workout that comes next, big, and the rest in a list with Do next. `wnNext` stores `DB.wkq` for this week and never moves the plan. Settings, Preferences, Week view. **It is asked once**, seven days after the first workout (`wkAsk`, `#wkvOvl`, `DB.wkAsk`), never beside the level up question.
  **Month** (`calGrid`, `.calg.mp`): the same pictures in the muscle's own color, the workout's letter, a green check. **No walks on it** (owner: "this is a lifting app, not a walking app"); a walk is a card in Workouts finished.
  **Heart health** was the fifth goal in setup. **(Replaced in v5.467 by Get healthier, see its entry.)**
  **Nothing comes over from last week and nothing asks.** `DB.carry` is turned into one time adds once (`carryEnd`) and deleted; `carryAdd`, `carryCard`, `carryTap`, the hoist (`ho*`) and Move to this week are gone. Past weeks still say Skipped, look only, and opening an old workout still saves into its own day (v5.436).
  Demo links: `?demo=week`, `next`, `month`, `weekask`.
- **v5.464, the watch follows the phone, and any set can be put right from it** (24 Dec, owner at the gym: "When I make a change on the phone it doesn't usually reflect immediately on the watch" and "I can't go back and change reps just weight").
  **Whatever is saved shows on the watch.** The watch was told about a logged set and the rest and little else. `persistNow()` now calls `wearLive()`, which works out what the watch would show and sends it only when it differs from the last message (`WEARLV.sig`, taken before `ts`, `just` and `swap` go in). First change after 60 ms, a run of them 400 ms apart, the last one always. So a new feature that saves needs no `wearPush()` of its own; `wearPush()` stays for presses, because a press must always be answered. While no workout runs, the one the watch is looking at (`WEARASK`) goes along too.
  **Numbers typed on the phone before a set is logged** are in every list the watch gets (`wearTg`, the one place that knows them).
  **`/forge/fix {i,s,w,r}`** (`wearFix`, watch 1.54) puts one set right, already in or coming up: only the number that changed is sent, the lift is graded again, no aim moves, no rest starts. A set that is gone is answered with `just.g='none'`. The message carries every set already in, in running order: `dn` (`i,s,k,w,r`, the name once per run), `da` the one logged last, `dp` where the coming set stands.
  **A weight changed on the watch goes down the rest of the lift** (`wCarry`), as one typed on the phone does, but only to sets that had the same weight, so a pyramid keeps its steps.
  A set taken back shows the plan again (`boxPlan`), also when the screen was drawn while it was in.
- **v5.463, supersets on the watch** (24 Dec, owner at the gym: the watch said New best on set 1 and again on set 2, and did not show that set 2 was in). The phone had every set right; what the wrist was told was not.
  **One record per lift.** `setGrade` compared only with finished workouts, so every set at the same numbers was a record again. It now also has to beat the set that already holds the record in the workout under way (`recToday`); one that only ties it grades `up`, which reads and sounds just as gold. `gradeAgain(exId)` grades the whole lift again after a correction, a set taken back or a swap: never regrade one set alone. `histSetsOf` counts one record per lift, as the finish screen does.
  **One press is one message.** `wearPush()` only asks; `wearTell()` sends, once, in a microtask when the press is over (never a timer: a page in a pocket has its timers held back). The grade (`WEARJUST`) rides every message for 6 seconds, and the running workout's list (`st.detail`) goes with each one, so the list on the watch is never old.
  **Rest is per round** (`ssRounds`, `ssAfter`, `ssOpen`). Sets added to only the first half are done alone at the end, so they get a rest. Starting the next round before the rest is over ends that rest.
  **A swapped in lift does the sets planned there** (`rowFor`), at its own weight, and takes the planned rest when it has none. It used to bring the library's number while the count and the finish went by the plan.
- **v5.462, Pyro acts, and seven picks from round 19** (24 Dec, all the owner's).
  **A tip is a short act** (`PYRO ACTS`): he leaves his bubble, takes the real thing in both hands, does the move, puts it back and hops home, and the tag turns to YOUR TURN with a Replay. `pyaPlay(k)` runs `PYA_DO[k]` (`pyaGrip` carries the real card to another day, where it stays until your turn since v5.467, `pyaLog` presses the check, `pyaHold` holds a lift). **Nothing he does is kept**, and `pyaStop()` runs on the first touch, a hidden page or a resize: any new act must set `A.off` to put its thing back. He acts on Low and Full, not on Off (`pyaCan`). When the tip would sit on the very thing it points at, it stands at the top instead (`#hintBar.up`).
  **The first week lands card by card** (`wkLand`, then `wkSay` in `#wkPy`), no box over it. **Setup always starts on workout A**: the week used to hold A, B, C on Mon, Wed, Fri, so somebody who set up on a Thursday met C first.
  **The builder dims every lift but the one on the barrels** (`mkLit`, `#mkBody.one`). **Plates are tall and thin and both ends of the bar show** (`edpArt`).
  **Rewind to a day is a calendar** (`rwDraw`, `RWD`). `rwGo()` keeps today first and moves nothing if that fails, then `rwLeave` writes `arc_rw`, removes the `:bak` copy (it is believed when it holds more workouts) and reloads with no film (`RWBACK`); `rwHello` says where it is and holds the Undo.
  **Your data says safe or not** (`bkCard`), with a switch for each place (`bkTap('ph'|'dr')`). `bkSt(k)` is the one answer to can it, is it on, is it saving, when did it land, did it miss. **Saved is only ever said after the file or Drive answered.** A save that was cut off (`arc_drive_try` newer than `arc_drive_ok`) counts as missed. A second `drivePush` while one runs goes right after it (it was dropped). `keepAll(1)` is what a finished workout calls; its one line (`bkSaid`) waits until the finish screen is closed. `bkRetry` tries a missed copy again five seconds after launch. In the sample app the switches are pretend (`BKS`): never let one turn a real copy on.
  **Add a walk is three barrels** (`WKA`, `waDraw`) under the card it will make.
- **v5.461, adding a set in the middle of a workout** (24 Dec, owner in the gym: adding sets is a little glitchy). The builder opened from a workout (`sessionEdit`) now remembers the trip on `SESSEDIT`: `at` the lift, `top` where the page stood, `n` sets a lift had on the workout screen, `p` sets each row had in the plan. **It opens ON the lift that was held** (no 80 ms wait and jump), any level up button and fire is dropped on the way in, and letting go of the hold is not a tap on the set under the finger (`openHeld('make')`; a release used to open the barrels of another lift).
  **`sessionBack()` is the way back, never a bare `renderSession()`.** A lift he has started that now has more sets is the open one, its first new set lit, at the weight he last logged today. Without that the finished lift stayed folded with the new set in it, the next lift stood open, and a level up was offered on a lift that was not finished.
  **A swapped lift has its own number of sets for today** (`A.split.n[slot]`, see `splitOf`): it never read the row's number, so a set added in the builder did nothing on it. `sessionBack` adds the difference there, on the lift he held, else on the last one of the family (`mkFam('bench~x1')` is `bench`). `doSwap(null)` drops it again. The builder names the lift standing in (`mkToday`, the blue strip).
  **The week is not redrawn behind a workout** (`mkHome`): it was, half a second after every tap. `leaveSession` draws it.
- **v5.460, Settings and your data, tidied** (24 Dec, part 3 of the final check: the plain faults, no new looks). **Two kinds of control in Settings now, on purpose**: `.preset` picks one of a few (On, Off, lb, kg) and `.set-do` does something (turn rest alerts on, connect, replay). An action must never wear the dim look of a choice that is not picked. What is simply on or off in a row is `.swt`, a switch whose knob slides, set with `swtSet(el,on)`; the whole row is still the tap (`ydTile`). The old `.sfx-tog` look is gone.
  **Your data is plain rows across its card** (`.ydc`): no box in a box in a box, the two backups together, Rewind after them, and every name fits on one line at 360.
  **Hints are On and Off like every other row** (`hintsSet`), with a third button once one has been seen, "Show them all again" (`hintsReset`), which answers in its own place and never in a box. Turning the automatic backup on says so in its row; the box shows only when it was turned on from somewhere else.
  **A walk by hand lights the field it needs** (`fldNeed`) and takes no day to come. Every date box has `color-scheme:dark`, because the little calendar in it was black on black. The calendar's Move wears its own icon, `DSI.move`; it had borrowed the backup's phone.
  **Rewind lists days and counts in plain words.** `CHECKPOINT` was ours, not the lifter's; the entry still carries `db`, the list just does not say it. Long explanations were cut in the export, restore, rewind, first week and health answers; the health answer kept all three of its steps (show a doctor or trainer, build the week, start once they have seen it).
- **v5.459, the builder sets a set on barrels in three windows** (owner, 24 Dec, round 18: he picked Barrels below, "I want the pound section to be in one piece", reps and rest each their own, "little icons here next to it, not on the actual page", nothing may overlap, no room needed for four digits). **The page** is the workout screen's own card and table (`mkTable`, `.mkt`, rows `.mkt-r[data-r="lift:set"]`, cells `.mkt-c[data-f=w|r|t]`): plain numbers, no icons. **A tap on a number brings up `#mkDock`**, a panel over the page with three separate windows: pounds (the whole and the half behind one window), reps (the narrow one), rest. Each window has its name and one small icon (`MK_ICO`, outlines with color twins). `MKS` is the set whose barrels are up. (The sets under it followed it until v5.467; every set is its own now.) A weight he does not touch keeps its exact pounds (`w0`), so kilos never drift. Only the three dots on a lift hold what is rare: what it is counted in, a superset, removing it (`mkMoreOvl`). Add a set stays under the thumb (`hold` in `mkSetAdd`), and the bin has Undo that puts back only that set.
  **One barrel for the whole app: `barrel(el,o)`**, the quick timer's too. **An odd number has a stop only while the barrel rests on it** (owner: "the timer would look like it's broken if we have a bunch of random times"), so the usual steps never fill up with typed ones. Stops are 0 to 999 and 100 reps; typing goes to 2000 pounds, since a leg press sled gets past 1,000 where a barbell almost never does. Rest is typed like a microwave: 125 is 1:25.
  **With the panel up, whatever else floats stands on it** (`--dk` is its height, `--kb` the keyboard), `mkDockFit` gives the page room to scroll the last set clear, and `mkDockStay` keeps the set in sight when the keyboard comes. An Undo offered in the builder leaves with it (`undoOffer(msg,fn,true)`), because it can do nothing once the builder is shut. A row's own `w`, `r` and `n` are always its first set (`mkWrote`), which the superset list reads.
  **Lifts just added come forward and stay lit a moment** in the builder as they do in a workout (`axGlow`).
- **v5.458, a saved workout from a day's plus, the last time on a hook, Pyro's title** (owner, 24 Dec, round 18). The plus on a day has a third answer, **Use a saved one** (`dfVault`, `dfSaved`, `dfUse`), only when the Vault holds something, and holding an empty day offers it too. `dfFigs` draws only the lifters in view and stops after 6 ms a refresh, since a Vault can hold ten. **The last time he did a lift is one badge, `lastTag(rec,noDay)`**, hung under the name in the add list and the swap list. Pyro's title takes capitals: **the Heart of the Forge**. The Vault has one picture, `SV_VLT`, on its own button and on that card, with its color twin by `fcAdd`.
- **v5.457, a weight barrel stays where you stop it** (24 Dec). In `edDrumOpen` the speed at let go was read from the last 90 ms of moves, and a still finger sends none, so a barrel stopped on 163 rolled on to 166. It rolls on only when the last move is under 60 ms old, the rule `qtWheel` already had. Test a barrel both ways: stop then let go, and a flick. The Weight sheet keeps Done in view on a short screen (`max-height:590px`): a smaller bar picture, shorter barrels.
- **v5.456, dragging a workout works with a plain pull, Pyro asks the questions, lifters in the add list, an exact timer** (owner, 24 Dec, round 17). **Dragging:** it needed a still finger for 420 ms on a 29 by 44 spot and threw the touch away if it moved 8 px, so a normal pull did nothing. `gripBind(hd,wait,start,tap)` starts on a 7 px pull or a 260 ms still hold. Test a drag with a real finger and a quick pull, never only a hold. **Nothing on the week moves while a card is in the air** (`cardGrab`, `cardStart`, `cardFrame`, `cardApply`, `cardLand`): the day under the finger lights up, a day that already has workouts shows a lit seam (`cardLine`) and a full day is red. Room is made when it is let go, with the glide, the landing and the sparks. Do not bring back days that open under the finger, the aimed day moves away on a small phone. A touch the phone takes back, or one let go in under 300 ms, puts the card back. Hold anywhere on a card, then move, and the menu closes and the card comes along (`mkBindCards`). A tap on the lines makes the card hop and opens nothing. `openHeld` swallows the release of the hold that opened a sheet. The lifts inside a workout use `gripBind` with a 200 ms wait (`blkBind`). **Pyro asks** (his say: the mascot should ask, not the app): `pyroAsk(q,tip)` then `pyroSpeak(el)`, at the top, answers under him. The first run (`wcStage`), Forge me a week (`ezRender`, `EZ_STEPS` has no `s` line any more) and a day's plus (`dfSay`) all use it. New setup questions go through `pyroAsk`, never a heading. **Lifters in the add list:** `swPic(k)` in `axDraw`, played by the swap list's own player; `swWho()` says which list is on screen. A lift with no lifter shows its muscle (`axMusOf`). A tap on a row only changes its tick (`axTog(k,el)`), so nothing blinks. A search inside a muscle ends with OTHER MUSCLES. **Quick timer:** a tap on the middle number types it, 1:25 or 0:08 (`D.type`, `D.roll`); a typed number gets a stop of its own on the barrel. Five seconds is the least, ten minutes the most.
- **v5.455** (24 Dec). Dragging a workout over the week scrolls at the edges (`cardAuto`, the same idea as `blkAuto`). The days open up during a drag and add about 170px, so on a short screen Friday and Saturday could not be reached. It scrolls only while there is more week that way, and not from the spot the card was picked up in.
- **v5.454** (24 Dec). With animations off, lifting a skipped card showed no days and no question, because `hoTw` finishes at once and the timer that brings the week in looked for `HO.mode==='busy'`, which had already moved on. It looks for the `deep` class now. **Anything started by a timer beside `hoTw` must not test a mode that `hoTw` itself moves on.** Check the lift with animations on and off.
- **v5.453, building a workout, tidied** (24 Dec, final check part 2, faults found on a walk through every building screen). **A notice is headed by what it says:** `mkNote(msg)` with no title makes its first sentence the headline ("That day is full"), so write the first sentence to stand alone; "Hold on" is gone. A full Vault is `VAULT_FULL` everywhere. **Done and undone at the edge of the screen, not in a box:** `undoOffer(msg,fn)`; with no `fn` it is a plain note without Undo. Copy, move to the Vault, put back and bring in all use it. `wkSpot(id)` remembers a workout's days and its place in the Vault and gives back a function that restores them; use it for any new move. `mkRestore` puts the workout back when the Vault is full (it used to lose its place on the week). **A field that has to be filled:** `fldNeed(id)` lights it, puts the cursor in it and buzzes. Never a box over it. **A new workout** opens with the cursor in its name, Enter makes it, and with nothing in it yet Add an exercise is the orange button and Done is quiet (`.mk-add.go`, `.finishbtn.quiet`). **Which day** is one grid everywhere: `dayTiles(fn)` and `daySay(k)` (Free, 1 on it, Rest, Full). **The picker:** `axGoSay()` owns the bottom button (Pick a muscle, Tap lifts to add, Add 2, hidden when nothing matches); a search that finds nothing offers New exercise with the words already in its name (`axName`). **Icons:** `WZ.week` is the picture for a whole week, the hammer and anvil means one workout; `fcAdd(outline,color)` registers a color twin for a drawing made after the `FCI` table. The day sheet has an anvil and a moon, Edit this workout has the pencil (three lines mean drag). **Also:** the superset header reads left in purple (a `span:first-child` rule was landing on the lines), "Less is harder" on assisted lifts, forged into the Vault says how many and opens it, Animation Off skips the finish quench too, and `wkStr` strips < and > from a workout somebody sent.
- **v5.452** (24 Dec). The level up question only says Your first week is done when it is (`lvFirstAge()` under 14 days). Later it just names the lift.
- **v5.451, both ends of the bar, plates on the lift, a level up button that empties, one question after week one** (owner, 23 Dec, round 15). **The bar:** `edpArt(on,k,H,W)` draws both ends for a two sided bar or two pegs, one pile for one peg or plates in the hand, at the size it is given (74 tall on the Weight sheet, 46 on the lift). It never runs out of room: plates slim down first, then the biggest pile closes into one stack with a count, like 8x45. Every drawing makes its own gradient ids (`EDPN`), because two drawings that share ids both lose their fills when the first is hidden. Plate colors in `PL_COL` hold a white number at 4.5 to 1. **On the lift:** `plCards()` puts the bar over the sets for the set he is on (`plCur`); a tap opens that set's weight, and the Plates button at the end of the Last line puts it away (`DB.plHide=1`, only stored when away). It runs at the end of `sfApply` and `saveEdit`, only for lifts whose bar is not `none`, and never in the record editor (`A.old`). **The level up button** (`LVN_MS` 5 s) carries its words twice, and the filled copy on top is clipped from the right by a paused Web Animation that `lvnTick` keeps in step, so it stops while he cannot see it. With motion off it steps once a second. Its row's class is `still`, not `calm`: `.calm` is the Week and Month switch. **Level ups stay quiet until answered:** `levelPlan` returns nothing until `lvAsked()` (answered, turned off, or any level up ever taken). `lvFirst` asks once, on the week, when a lift is ready and the first workout is seven or more days old. Nothing at setup. Demo `?demo=firstweek`. The Week and Month switch wears the matching look.
- **v5.450, the level up button leaves by itself, and level ups can be turned off** (owner, 23 Dec, final check part 1). The button after a lift stays `LVN_MS` (10 s) with a ring running down round the arm (`lvnTick`); the time only counts while he can see it (not hidden, no sheet over it). Then `lvnRest` flies it to the finished lift and **Ready to level up** waits there (`lvnTags`, `.lv-tag.now`), beside the name in place of Done when the card is folded. `lvnTags` runs at the end of every `sfApply` and scrolls `#session` by any height it adds, so the open lift never moves under his thumb. `.lv-tag` without `.now` is still last time's offer on a lift not started. **Settings, Preferences, Level ups On or Off** is `DB.lvOff` (only stored when off); `levelPlan` returns nothing when it is set, and every offer in the app is asked of `levelPlan`, so keep it that way. The arm icon's box now holds its whole outline. Pyro says button, not pill; he kept the dark finish button.
- **v5.449, two fixes from the final check, part 1** (23 Dec). A tap that skips the finish film brings Pyro in after a quarter second; he used to wait out the film that was skipped (`pyroFinIn`, called by `finESkip`). The rest sheet says circuit when a group holds three or more.
- **v5.448, a walk card is one line, like a lift** (owner, 23 Dec: "the walks should only have min miles and cals on the first page and then the granular can have more info... Single line is the idea so it matches with the lifts"). `walkCard` is minutes, miles, cal and nothing else, so every card in Workouts finished is one line and the same height. Steps and heart rate live on `walkPage`, which also has **Pace** (`hPace`, minutes and seconds per mile or km, worked out from the walk's own time and distance) and the start time beside the day. Only a synced walk (`w.hc`) shows a time, because a typed one is stamped when it was saved. For pace a full bar is the FASTEST walk, so the bar runs on distance over time, not on the number shown. Rewind to a day is his pick now ("rewind to a day is fine").
- **v5.447, a walk and a workout are the same card** (owner's picks, 23 Dec: "icons on both", and before that "5 icons for each walk to describe it, one metric isnt bigger than the others"). Workouts finished lists workouts and walks together, newest first, all from `hCardHtml`: name left, day right, then `.hfx`, three facts across, each a color icon from `HFI` with its number (`hFact` leaves out a number that is not there). `histCard` is minutes, sets, records; `walkCard` was all five until v5.448. **`.hcd span` is `display:block` for the Marked done line, so `.hfx` is written `.hcd .hfx`, or the facts stack in one column.** A day with only a walk can be tapped in the week strip and in the month (`.hcell.wlk`, a quieter edge than a trained day). Sync walks and Add a walk sit under the list in `.hwb`. **The walks screen is gone** (`walksHtml`, `walkRowHtml`, `emberPill`, `hcSyncRow`, `HIST.wkAll`, mode `walks`): no week total, goal, streak or Every walk, his call. A tapped walk opens `walkPage(w)` through the same `histInto` rise a workout uses: a bar for each fact against the highest of any walk, gold for a new highest, never for heart rate. `HIST.walk` holds the walk itself, not its place in the list, because a sync or a delete moves the list. Going back to a day is now **Rewind to a day** (never Time Machine, which is Apple's trademark): `.vex` says what happens above the days, and the question names how many workouts and walks come off.
- **v5.446, the timer says only what is next and how much** (23 Dec, owner: "there's a lot of information that we don't actually
  need"). "Next: Machine Leg Press 240 lb" in place of the set count and reps, which are on the card. `restNextParts` gives the
  name and the amount: a weight, or seconds, minutes or calories; a lift with no weight is just its name. `restNextPaint` fills
  `#tNext` (the name shortens on a narrow screen, never the amount) and `restNextLine` is the same thing as text for the rest
  notices. The line went from 11 to 13 px.
- **v5.445, the level up picker in two boxes** (23 Dec, owner picked Two boxes over Soft, Tabs and no change). You did is one
  box; Next time is the other and holds Weight, Reps, Suggested, the barrels, plus and minus, and the warning line. The second box
  is `.lvsec`, a wrapper from `#lvTwo` to `#edWarnT`. It is `display:contents` for a set's own number, so that sheet is laid out as
  before. Under 400 px wide the barrels are slimmer so they stay inside the box. A width change (fold, turn) takes the kept sheet
  height again; a height change alone does not, because the keyboard causes those.
- **v5.444, level up right after the lift** (23 Dec). When the last set of a lift lands and every set met its goal, a filled
  `#lvNow` button comes up over the rest timer with a short rise of heat and arrows (`lvnHeat`, owner picked Heat of three).
  `levelPlan(wk,showAll,now)` judges that one row from the OPEN workout; nothing is pushed into `DB.logs`. `p.live` carries
  today's sets to the picker and today's date to `skipSig`, so an answer given mid workout still holds at the finish. It is an
  option, never a question: the next logged set clears it (`lvnOff`), the finish list still has it. Supersets wait for every half,
  then offer one at a time. No offer on the last lift of the day, a past workout or a reopened one. Animation Off: button only.
  Also: no marks on trained days in the week view (the month keeps them, it has no list), Machine steps is out of the lift menu
  (a saved `DB.mstep` is still followed), and the lines under Restore a backup and Hints are gone. Try it with `?demo=levelup`.
- **v5.443, Start skips a workout put on a day already gone** (23 Dec). When the week is rearranged midweek, a workout can land on a weekday that has passed. It took Start from the one that is really next. `nextUpDay` now runs a first pass that leaves those out (`dayEnded` and `wasThere`, the same test Skipped uses), then the old pass, so it still gets Start when nothing else is left. A workout that was on its day and was not done keeps Start, as before. Tested: put there late, there all along, the only one left, everything done.
- **v5.442, gym review batch four** (owner's picks, 23 Dec). Gone: the Copy my history row (`copyHistoryText`; My history as text stays), "It decides what can go on the day." on What do you have (`#dfSub:empty` hides), the two weeks explanation in Settings. Workout settings says Which day, not Where it lives. Sent back with notes: Workouts finished colors (*Why are the finished days highlighted?*), the walks screen (*could be improved*), and the machine step sheet (*I thought we removed these*: v5.421 removed only the question after a set, the sheet still opens from the lift's menu).
- **v5.441, gym review batch three** (owner's picks, 23 Dec). **A folded swapped lift says "Instead of Hack Squat" under its name** (`.ex-sw2` inside `.ex-n`, he picked B; the open card keeps the strip, `.ex-swp`; code reading `.ex-n` textContent gets both). **The workout on the day menu has the week's Start button** (`dsCard`; none for a finished day, a rest day, or the other week's board; Resume when under way). The last set sheet lost Not yet, the X does it. The swap sheet shows "Back to Hack Squat" only when there is a swap to undo. **Scrap heap is now called Deleted workouts everywhere he can read it**; the code keeps `scrap`. Open: the Workouts finished Week and Month switch. He turned down the home screen's brown on it: *a little too muted... week, Tuesday and demo chest all have kind of the same shade so it kind of gets lost*.
- **v5.440, gym review batch two** (owner's picks, 23 Dec). **A swapped lift wears a blue strip across the top of its card, "Instead of Hack Squat"** (`.ex-swp`, he picked C; the word SWAPPED is gone; hidden on a shut card and while rearranging). **A lift swapped in starts at the weight it was last done with** (`swLast`, called from `rowFor`): the library's reps stay, only the weight moves. A target taken for that lift since its last session stands instead, known by `DB.upLib[id]`, the time `lvlWrite` wrote `DB.up[id]`. **The quick timer is two barrels** (`qtWheel`, `qtSet`, `qtRead`; he picked C): minutes 0 to 10, seconds in fifteens, never under 0:15 or over 10:00, same physics and look as the weight barrel; a tap above or below rolls one. The heat column is gone. **Pump Day is out of release 1** (`PUMP_ON=false`, `pumpOn()`): no card, no earned message, no Settings row, not on the watch list. Nothing is deleted, its history still shows, and one under way keeps its card. Less text: superset picker ("Pick one or more."), Vault top line, Bring a workout in, new exercise.
- **v5.439, the next workout says Start, and seven tidy ups** (23 Dec, owner's picks on the "Forge gym reviews" page). **The next workout is lit and carries a filled Start** (`.card.upnext`, `.nxt`; the class had existed with no style at all). The whole card is the button. Never on a finished card, a rest day, a past week or one under way (that says Resume); with the whole week done nothing is lit, although `nextUpDay` still falls back to the first card. **The swap list opens with "You do these"**: comparable lifts he has done, latest first, with the set he last did (`swLastTxt`, from `axRecent`), and they leave the A to Z part. **A tap on the dark above any sheet closes it** through `sheetLeave`, one listener beside `sheetGrab` instead of an `onclick` on each sheet. Before, only the day sheet and level up did. The finger must go down on the dark too, the first 350ms do not count, and with the keyboard up the first tap only puts it away. `TAPASK` and `tapStay` hold the questions and any sheet with picks not saved: **a new sheet with unsaved picks goes in there** (or in `UNSAVED`, which asks). The quick timer opens at the last time started (`DB.qt`, 1:30 the first time). Superset partners read "160 lb × 8" (`mkSay`). The picture credits sit behind Credits in Settings (`creditsShow`; both licenses need them in the app). Delete Pump Day is under Start. The note sheet says "Shows every time you do this exercise." Copy rule from him: helper text that does not help him use the screen goes.
- **v5.438, the wrist is told what follows in a superset** (23 Dec, owner picked it, the hold timer and "open on phone" from the "Forge watch next batch" page; phone 1.16, watch 1.52). **`st.then`** (`wearThen`) is the lift the wrist goes to once the set on show is logged, sent only while that lift is in the same superset and never for a correction. It asks `wearNext(done)`, which treats that one set as logged, so the line and the next screen can never disagree; `WEARREDO`, `WEARFOCUS` and `WEARSET` are put back afterwards because `wearNext` may clear them. Never work the partner out on the watch. **The Android app now has one link, `forge://open`**, for the watch's OPEN ON PHONE button: `MainActivity.dropLink` removes it before Capacitor or the page can read it, so it only brings Forge to the front. The rule that Drive sign in must never come back through a link still stands.
- **v5.437, the phone's half of five watch upgrades** (22 Dec, owner picked them on the "Forge watch upgrades" page; phone 1.15, watch 1.51). Four new things cross to the wrist, and the watch never works any of them out. **`st.fin`** (`wearFin`, `wearFinOf`): the workout's name, sets and records, and its top three muscles, sent with the push that says the workout is over. It is kept for a minute after a finish (`WEARFIN`) because later pushes replace earlier ones before a watch reads. **`st.lt`** (`wearLast`): the best set of the last session plus the record, so the wrist can turn "Last time" gold as the numbers are dialed. The watch copies `setGrade`'s rule (higher score, never a lighter set); if that rule ever changes, change `score` and `syncLast` in SetActivity.kt too. **`WEARJUST.t`**: the set as words, for the New best moment. **`wearLaunch`** opens Forge on the watch through the Wear plugin's `openWatch`: for a workout planned today when it is opened, or at the first logged set of any other, once per workout per day (`arc_wlaunch`), and never for something the watch asked for (`WEARFROM`). Only looking at another day opens nothing.
- **v5.436, old workouts open and save to their own day** (22 Dec, owner: "I want it to feel consistent. I don't want it to feel blocked off"). A tap on any workout on a past week opens a small sheet, `#oldOvl` (`oldAsk`), with a calendar that springs out of its top: "This week has already passed", Open workout, and on a skipped one Move to this week. The small button on the skipped card still starts the hoist at once. `#lookOvl` and `pwOpen` are gone. **Open workout** (`oldGo`, `oldBuild`) is the ordinary session screen on a COPY under its own id, `OLDW='oldwk'` (a temporary `DB.custom` entry plus `DB.active.oldwk`, `A.old={id,date,i,nw,dk,snap,n}`), so it can never touch this week's plan or a running session of the same workout. Any code that lists open sessions must skip OLDW. In it: no rest timer, no minutes, no idle question, no Reforge, no level up tag, nothing on the watch, widget or notification; a press on the watch saves it and closes it (`oldShut`). `oldView` narrows `DB.logs` to before that day while the screen draws or grades, so Last, Best and gold are as they stood then. **Leaving saves** (`oldEnd`): the same log is rewritten, or a new one is put in date order, with an Undo; no set logged on a skipped one saves nothing. If the app dies, `reconcileActive` saves it at the next start. **`L.ed`** is the day a log was changed after its own day; the finished workout shows "Edited Tue Dec 22", Share says it too, and it rides in the Drive backup because that is the whole DB.
- **v5.435, Skipped lives on past weeks, and a hoist brings a workout forward** **(The hoist and bringing one forward are GONE since v5.465; Skipped stays.)** (22 Dec, owner's idea, then "This is perfect" on the playable mockup). **This week never says Skipped**, and the line counting open workouts is gone (`waitingCount` removed). On a past week `pwSkips(ws,off)` reads `DB.wplan` and draws what was planned and never done: Skipped, Moved (it is on this week now) or Complete with the date it was really done. Weeks before 6 Dec have no saved plan, so they show sessions only. **On a skipped card** the button Move to this week starts the hoist at once, no question first; a tap anywhere else opens `#lookOvl`, a look only list of its lifts (owner: the words did not look like a button, and he wants to see what the workout contained). **The hoist** (`#hoist`, `HO`, `hoOpen`, `hoDrop`, `hoUndo`, `hoFrame`): chains hook the card, it hangs over this week, he drags it or taps a day, it is lowered in. `fwdSave` runs only as it lands: an entry in `DB.carry` (this week only, stamped 'lw', the plan is untouched) and `DB.fwd[pastWeek@id]`. Put it back and the phone's Back undo it (`BACK_RULES`). Motion off jumps straight through. Demo: `?demo=skipped`.
- **v5.434, a workout off the plan stands on the day he did it** (22 Dec, owner: "why do i have 2 things on my wednesday?"). Last week's Wednesday workout, finished on Sunday 20 Dec after his split changed, showed as a Bonus on this Wednesday, a day that had not come yet. `bonusDay` now trusts the weekday stored on the session (`L.wk`) only while that day still plans the workout, and otherwise uses the date it was done. A planned workout done early still reads Complete on its own day. No log is changed.
- **v5.433, one line when reps jump** (22 Dec, owner asked if the missing warning was on purpose, saw the mockup and said "Add it"). On Reps in the level up picker, a goal more than `LV_RJUMP` (3) past his best set last time says "That is 4 more than your best set last time." in the same place as the ten percent line. `lvBestR(L)` finds that set: only sets whose number is shown, so a pyramid is judged by its top line. It is silent for holds, for a weight lighter than every set he did, and for going down. It never blocks Done, and Suggested never sets it off. The line's place is kept on every lift now, so the sheet stays still. `lvSync` calls `edWarn`, which covers typing, plus and minus, and Suggested. Try it at `?demo=reps`.
- **v5.432, Saved workouts is the Workout Vault** (22 Dec, owner: "Vault. I like armory, but it doesn't read to a noobie that it's where saved workouts are"). Words only: "Workout Vault" on the home button, the sheet and "Move to Workout Vault", "your Workout Vault" in a sentence, VAULT on small tags and on the watch list (watch 1.49). Code names stay (`savedOvl`, `DB.extra`, `savedTap`), and comments written before this still say Saved workouts. The other `vault*` code (`VAULT`, `openVault`, `arc_vault`) is the daily history in Your data, a different thing nobody sees called a vault, so never use the word there. Try it at `?demo=vault`. Naming rule: a newcomer has to know what it is from the name alone.
- **v5.431, an opened workout is bars** (22 Dec, owner picked C of three: "Bars is the way. Some visual is help faster than hella numbers"). `renderHist` draws each lift as `.hbr` with a `.hbs` bar per set: length is reps against that lift's best set of the day, gold is a stored record (`s.pr`) and nothing else. The name is the title, one line under it has the day, the time (tap to fix) and the sets, and delete is a small bin under the X. `histOpen` flies the tapped card's name up to the title; `histRise` brings the lifts in and grows the bars. A lift whose exercise was deleted no longer stops the workout from opening. Try it at `?demo=workout`.
- **v5.430, a picked day takes over the list** (22 Dec, owner: a coloured border "isn't polished enough and feels half assed"). On Workouts finished, tapping a day fades the other workouts and floats that day's to the top (`histFocus`); Whole week, or the same day again, fades the rest back in. The list is not redrawn for it, so fast taps pick up from what is on screen. A month day opens its week the same way. Marks (achievements) is PARKED: no button opens it, `achHtml` and `ACH` stay for later. Polish rule from this: a state change should move, not just change a border colour.
- **v5.429, demo links** (22 Dec, owner: "that test takes me to the start of the app, I'm not going to build a whole ass workout to test it"). `?demo=level` opens the level up screen and `?demo=finished` opens Workouts finished, on made up lifts (`demoSeed`, `demoStart`) inside the sandbox, so nothing is saved and the film is skipped. Reload starts over, Leave goes to the plain app. Any new screen he is asked to try gets a demo link that opens ON that screen; the plain Forge link is empty in a browser.
- **v5.428, You did is bars with a green goal line** (22 Dec, owner picked B, his note: "we can just use a green line and text above it that just says goal and the number"). `lvYdHTML`, CSS `.lvy*`: a bar a set, one green line through them all, "Goal 10" in green right above it, gold past the goal. It replaces the tiles of v5.426.
- **v5.426 and v5.427, level up and Workouts finished rebuilt from his cuts** (22 Dec, .427 only makes the phone's back step out of marks and walks, owner took both apart piece by piece on the two cleanup pages). **Level up list:** a row is the lift, its number and the button (`lvlRowHTML`); after a pick it shows every number that moved (`lvlMoved`), so a reps only level up no longer reads "25 lb to 25 lb". **Picker** (`lvOpen`, `lvShow`, `lvSync`, `lvSave`): the lift's name is the title, You did is a tile a set (`lvYdHTML`, gold = past the goal), weight and reps sit side by side and BOTH are saved, Suggested (`lvGo`) rolls the barrels there. Sheet class `lvpick`, plus `lv2` which keeps weight and reps the same height. The ten percent line is measured from what he really lifted when that is past the goal. A pick writes `DB.upSkip` for the new target, so the tag stays quiet until the lift is done again. **Barrels** (`edDrumOpen`): two of them, whole numbers then 0 or 5, tap the number to type, everywhere a weight is set. `EDD.go(lb)` rolls, `EDD.land()` stops. A weight nobody moved keeps its exact pounds, an odd one (46.3) keeps its own stop. **Workouts finished:** one fixed size (nothing moves on any day, week or month), Week and Month only, cream for the picked one, marks behind a medal button, tapping a day lights its card (`histCard`, `histLit`), a month day opens its week (`histGo`), all walks are one line that opens the walks, Share only inside an open workout. Cut for good: All, week totals, the anvil stamp, the day breakdown, and every Missed and Not done, here, on past weeks on Home and on the calendar day page. Do not bring them back.
- **v5.425, heat bars under the armor** (22 Dec, owner picked C of three on the finish words page). The finish film ends with the top three muscles by sets (ties by `work`), each a bar that fills hot with its count climbing; eight sets is a full bar, the heat of the bar is `work` (helpers included) through the same curve as the armor. More than three muscles adds "and N more muscles"; cardio adds "20 min cardio" (or "plus 20 min cardio" after the more line). A cardio only day keeps the old "Cardio N min" line. Bars run off `T.end` (`E-1200+i*150` to `E-400+i*150`) so a skip or a still draw shows them full. Sized in `cqw` off `#finStage` (now `container-type:inline-size`), as on the page he picked from.
- **v5.424, a weaker set no longer turns violet** (22 Dec). Owner saw his 150x4 bench (last time 150x8) come up violet, the matched colour. The grade on the set was right (`under`); the CSS was wrong: violet sat on `.srow.done`, so every logged set that was not gold looked matched. `.ismatch` had no style of its own. Now plain `.done` is the ungraded look (cream numbers, a filled tan anvil, `--txt2`), violet is `.done.ismatch` only, gold stays `.ispr`. Tested in the browser with 150x4, 150x8 and 155x8 against a best of 150x8, live and after reopening. The watch was already right (`SetActivity` checks `g=="match"`).
- **v5.423, the Drive backup's real cause, and no more missed workout question** (21 Dec). **The cause:** `sw.js` cached EVERY successful GET with its query string cut off, Google Drive's API included. Drive asks different questions at the same address (`/files?q=`, `/files/ID?alt=media`), so the folder search was answered with an old list of backup files, his phone saved the backup FILE's id as its folder (`arc_drive_dir`), and Drive refused to make a file inside a file. Read on his phone and reproduced with the old page and worker against a stand in Drive (403 every time); the new one sends every time, also from that bad state. **The worker now touches only the app's own files and the two font hosts. Never widen that: anything with an account behind it must go straight to the network.** `drivePut` also looks the folder up again after any refusal, not only a 404. The file from 2 Dec holds ten old test sessions the phone no longer has, so Forge leaves it alone and starts `forge-backup-DATE.json` beside it, as designed in v5.289. **Missed workouts** (owner: "it's really obnoxious and it makes me feel worse about missing workouts"): the new week never names one or asks about one again; it only says the week has been reset. Swiping back to last week still shows it. Copies already carried over still draw until their week ends.
- **v5.422, a failed Drive backup no longer switches itself off** (found 21 Dec). His phone's own record: last good copy 2 Dec 22:26, a failure 18 Dec 22:02, and the switch reading off. `driveStart` turned the switch off after ANY failed try, right after telling him it would try again after the next workout, so it never did, and Settings then read a plain Off. Now only closing Google's window the first time counts as a no (`driveNo`, `driveNever`). Any other failure stays on, keeps its reason in `arc_drive_why`, says it in plain words (`driveWhy`), and a tap on the tile tries again right then. Off after a failure says when the last copy went up. What caused the 18 Dec failure itself, and why nothing went up between 2 and 18 Dec, is not known: nothing recorded it before this.
- **v5.421, a level up is a quiet tag, and he picks the number** (owner, 20 Dec, at the gym: "I'm hating the step up questions. Maybe we should just have a you are ready to level up", then "we should just have the ability to enter the weight or have the barrel"). **Never put a level up question back.** Gone: the sheet before the first set (`lvlStart`), Level up now? and Remind you again? (`lvlRemindAsk`), the machine step question after a set (`msSoon`; the step is still set in the lift's menu), Level up all, and the Level ups left for later setting. Ease in and Reforge still ask, because they make a lift lighter. **The tag** (`.lv-tag`, `lvTag`) sits on the open lift under Last: Ready to level up. The plan does not move until he taps it. It opens the number sheet (`lvOpen`, `edCtx.lv`, `LVP`) on the number he is on now: the barrel, a Suggested button that turns the wheel to it, and Type it. Done with no change means stay and the tag goes quiet until the lift is done again; a change is written by `lvSave` and can be undone for 5 seconds. More than 10 percent up is allowed and says so (`edWarn`). The finish pill, a card's arm and its menu open the same list as before, now with one Pick weight / reps / time button a row. **The suggestion** (`lvSuggest`, used by `levelPlan`) follows the ACSM 2009 paper, 2 to 10 percent, less for small muscles: 2.5 lb for small muscles, up to 5 for chest and back, up to 10 for legs, each only when it is 5 percent or less; a dumbbell or a machine with a known step uses its own next weight. When one step is over 10 percent it suggests 2 more reps instead, up to 15, then the jump with the reps brought down. **Reps, seconds, minutes and calories are typed** with the keyboard up at once, plus and minus under it (owner: they never go crazy high, most likely he enters the number); the reps wheel of v5.377 is gone, and only weight has the barrel. Tested in a headless phone size browser by tapping the real buttons on a copy of his 8 Dec data; not yet seen on the phone.
- **v5.420, the armor glows by how hard each muscle was hit** (owner, 20 Dec: a full body day is a dimmer version; on push day chest is the focus, triceps next, biceps barely). `finArmorOf` also returns `work`: a set is 1 for the muscle it is for, .5 for one that helps a lot and .2 for one that helps a little, read off the lifter's own `lit` (`FA_LIT`, `faWork`). `FA_FULL` 8 is full glow, under `FA_MIN` 1 stays iron, and the scale is absolute on purpose, so a full body day is dim all over instead of its top muscle always blazing. Cardio adds 1 to 3 to its muscles by minutes; the heart is only ever drawn for cardio (the picture he saw had a rower in it). Past five pieces the armor goes in as up to four big halves (front and back, top and legs), each muscle keeping its own brightness, because he prefers one plate going up over twenty little ones. The trained line still counts direct sets only.
- **v5.419**, 20 Dec 2026, three faults in the armor finish, found by running all 29 versions of it (every muscle alone, the usual days, every cardio machine, mixes, whole body) through the real app frame by frame. (1) The trained line ran under the records and level up buttons on a whole body day: with more than five sections `#finSum` gets `.many` (smaller, higher, cardio on the same line). (2) A one or two piece film ended before the last puff of steam did and froze it on screen: `T.end` is never under 3400. (3) Barbell Shrug (group `traps`) lit nothing: `FA_SEC.traps` is back. A session of only stretches, or only lifts with no muscle set, still shows plain iron and no tub.
- **v5.418**, 20 Dec 2026, machine steps (owner, mid leg day: Ease in took his leg press from 240 to 235 and the stack goes by 20, "this is not the first time"; he asked for help deciding and picked "Build both" on: each lift remembers its machine step). `DB.mstep[exId]` is the step in pounds, set only by him, never learned from the log (the v5.354 lesson). `mStep`/`mNext` sit beside `stepFor`; when a step is set, `backDown` (Ease in), the level plan, `notchW` (number sheet plus and minus, the weight wheel) and the watch `step` all move by it, snapped to that machine's rungs (multiples of the step): 240 eased is 220, 235 raised is 240. Not set, nothing changes. `msSoon` (called from `toggleSet` after `rfSoon`) asks once per lift, 1.3 s after a logged set whose weight is not the plan's, never over another sheet; `DB.msAsk[exId]` marks it asked, so Not sure never asks again. The lift menu has a Machine steps row (`msOpen`), which also clears it. Dumbbells, bodyweight and cardio are left out (`mStepOk`). Choices 2.5, 5, 10, 15, 20 lb or 1, 2.5, 5, 10 kg. Tested in headless Chrome: the math, a real off plan set raising the sheet, the pick saved, the menu row.
- **v5.417**, 19 Dec 2026, the armor finish (owner: in release 1, it finishes the quench film that was never finished; six mockup rounds at claude.ai/artifact/4VUckd2T8FSSfomuiFZXsY, then "Build it"). The bronze crest film is gone. `finEPrep` now draws the lifter from the body map (`AX_BM`), front and back, all dark iron. `finArmorOf(A)` (called from `summarize`, so `s.grp`, `s.cmin`, `s.cx`) folds each lift group into eleven sections (`FA_SEC`, regions in `FA_RG`) and counts sets. Each trained section and view is one piece: it sits over a wooden tub, dips, steams, then flies onto the figure, one at a time; the section with the most sets is `faGoldHi` with a warm glow. Cardio is a heart on the breastplate (primary), and `FA_CARDIO` lights the muscles each machine works as plain gold, never the hottest (owner left the table to us). The head is a plain human head, no helmet and no face (owner, after six helmet styles), sized from the FRONT head in both views because the back map only draws a skull cap. The name is a gold ribbon (`#finRib`), the trained line (`#finSum`) and the records and level up pills sit under the figure, side by side when both show. Every frame is still `draw(t)`, so a tap skips and Motion Off draws the end; `sfxQuench` plays at the dip. Region sizes are measured once in a hidden svg (`faBoxes`) because the finish is not on screen when it is built. Tested in headless Chrome: push, legs, run, push and run, full body, skip, Motion Off, 360 and 390 wide, no errors.
- **v5.416**, 19 Dec 2026, British wording sweep (owner: keep searching for those). Go round again is Go around again (the end of week question and its button), the pedals go around, all the way around, Lighter overall, and the superset note reads Pick as many as you want in one round. A grep of every quoted string for the usual British spellings and phrases found nothing else; a round of a circuit and a full stop between reps are American too and stay.
- **v5.415**, 19 Dec 2026, reordering in the workout builder glides (owner: the movement of items does not look buttery or clean, it looks very jerky). The old drag moved rows in the page as the finger went: nothing happened until the finger passed the middle of the next card, then a whole card jumped, and the held card never followed the finger. Now `mkDragStart` measures every block once in content coordinates (rect plus the scroller's scrollTop), the held block follows the finger with `translateY` (a little lift and shadow), the others slide aside on a .22s transform transition (`.mk-dragging > [data-k]`), a swap happens when the held card's CENTRE passes a neighbour's middle, and nothing in the page moves until release, when the held card settles into its slot over 180ms and the order is rebuilt from the DOM as before. Edge scroll (`mkDragEdge`) and the document listeners from v5.414 are kept. Motion Off drops the slides, not the following. **Option B is built but off**: `MK_FOLDDRAG=1` folds every card to its name line while sorting (`.mk-sorting`) and puts the moved card back under the finger after (`mkDragAnchor`); it waits on his pick on the before and after page. Tested in headless Chrome by touch and by mouse: one row up and down, a superset moving as a block past two rows with edge scroll, a tap with no move, Motion Off. **Not felt on the phone.**
- **v5.414**, 19 Dec 2026, the release checklist fixes (computer chat as lead; five checking agents had marked 68 lines failing, 38 of them were the list being wrong, corrected in RELEASE-CHECKLIST.md). App fixes, each tested in headless Chrome by pressing the real control: a card dropped on a full day or a full Saved shelf is refused with a note (`d.overFull` in `cardApply`/`cardEnd`; it used to land on whatever day the slot sat in last). Builder drag listens on the document (`mkDragUp`), because moving a row UP dropped the grip's pointer capture and the drag never ended; it also scrolls when a row nears the top or bottom edge (`mkScroller`, `mkDragEdge`). Back on One thing before you start returns to the two safety questions. A tap on the launch skips the film to its last frame and hands over half a second later (`splashTap`, `sp.__skipFilm`). Wizard: a question just drawn ignores taps for 250ms (`EZ.calm`), so a Motion Off double tap no longer skips one. The rest pill's Up next and the number sheet read cardio in minutes or calories (`edCtx.cu`). The weight wheel only offers real weights (`edRange`: assisted from 0, dumbbells 2.5 to 200, kettlebells 5 to 110, barbell lifts from the bar). Tapping outside the day sheet or the level up sheet closes it. Back on the note sheet redraws the card (`SHEET_LEAVE` now also on back). Save this workout opens Saved workouts. Clearing the add exercise search goes back to the tiles (`AX.bySearch`). A builder rest set to 0:00 stays none (`mkSetRestOpen` only offers 90 sec on OPENING). Changing a row's unit starts the new unit fresh. The SAVED tile takes the workout off its days at once (`mkSlotClear`). Motion Off: no board entrance and a still hearth glow. Hints wait for a screen's slide in (`SLIDE_UNTIL`). The week dots are 24 by 40 tap boxes side by side. The Superset button in exercise changes is the builder's 44px pill. Records count once per LIFT (`prs=prList.length`; three lifts beaten on every set had said 10 records). Pyro on the finish says Good work today when sets were skipped, and stops asking for raises once they are answered. The Undo note moves to the top while a sheet is up. Wording: comes around, maximize, Add it for one workout. Pyro sits on the name's right end on the hold the name tip, clear of the i. **Not seen on the phone.**
- **v5.413**, 19 Dec 2026, two Pyro fixes found by the computer chat's frame by frame check. (1) On the level up sheet the top of his flame was cut off by the sheet edge at the peak of cheer and party: `#lvlOvl .lvl-py` moved down and made a little smaller (left 8, top 28, 44 by 46) and `pyJolt`, `pyCheer`, `pyParty` peaks shortened so every peak stays inside the sheet (measured, at least 7 px clear). This also moves his hand away from the left sword tip. (2) The left hand never pointed in real use, because he always sat at the target's top left: `hintFly` now perches him on the right end of a target that sits in the left half of the screen and is wider than 90 px (`lf`), and sets `pl` so the left hand points back at it. The anvil tip is unchanged (right hand).
- **v5.412**, 18 Dec 2026, Pyro gets hands (owner's idea, approved from real screen mockups: "Build the hands"). Two small loose flames float beside him, drawn by `hand()` inside `pyroSvg()` in the same sticker style (classes `py-h`, `py-hl`, `py-hr`), bobbing on `pyHand`, each on its own beat. On a tip, `hintFly` sets class `pl` on `#hintFly` when the lit thing is left of him, and the hand on that side reaches and pokes (`pyPoint` right, `pyPointL` left). Motion calm and off hold the pointing pose still. Our own drawing, not a copy of any game character.
- **v5.411**, 18 Dec 2026, Pyro acts out the level up (owner approved the recording of the real sheet: "They all look good, but I don't necessarily like the whole head flip"). He stands in the top left of the level up sheet (`#lvlPy`) and says nothing there. `pyroAct(id,act,ms)` plays one short act and puts him back: `jolt` when the swords clash, `hop` as each lift lands, `cheer` on Level up, `nod` on Not yet, `party` on Level up all. **He never flips or spins**: `party` is three tall jumps with his flame stretching, no rotation. Motion Off: no acts. Checked in headless Chrome on a real finished workout, four lifts, each answer tried, no errors. For this owner, mock motion as a recording of the real screen (Playwright `recordVideo`, trimmed with ffmpeg), not as a drawing. Gate not run (cloud session).
- **v5.410**, 18 Dec 2026, Pyro floats to what a tip is about (owner's note on the mockup page: "yes build it and make him float around during the tutorial to add attention to the notes where we need attention drawn"). The tutorial is the three hints; the sixteen step tour went in v5.273. While a hint has its ring lit, `hintFly(r)` (called from `hintAim`) takes him out of the bar and glides him to the top left corner of the lit thing (`#hintFly`, fixed, no touches, a .7s transform); his place in the bar stays empty meanwhile (`#hintBar.fly`). Ring gone, sheet up or Got it: `hintFlyOff` and he is back in the bar. Motion Off: he jumps, no glide, no bob. Checked in headless Chrome: on the log hint he lands on the anvil of the next set, and Got it clears him, no errors. The grip hint on the board was not seen in that run (it did not raise), so his flight there is unchecked. Built on the owner's word without a mockup of the flight. Gate not run (cloud session).
- **v5.409**, 18 Dec 2026, Pyro gives the tips and reads out the finish (owner, after calling the toy mockups lame: "We only want pyro to teach and be there for big moments, during the workout he should go away unless he's teaching about one of the features. He will show up when you finish the workout"; approved on real screenshots). **That is the rule for him: teaching and big moments only, never a companion during sets.** (1) The hint bar is his: `#hintPy` holds `pyroSvg()` at the left, the label says PYRO where it said TIP, same three `HINTS`, same Got it and No hints. (2) `pyroFin(sum,name)` puts one line under the finish crest (`#finPy`, in `#exportOvl`) once the film is over (`finELeft`): the workout's name, any new records, and how many lifts are ready to go up with a pointer to the pill. He does not follow into the level up sheet or the records list yet. Checked in headless Chrome on a forged week, all 14 sets logged: the tip bar and the finish line both draw, no errors. Mock real screens for this owner, with screenshots of the app itself, not simplified drawings. Gate not run (cloud session).
- **v5.408**, 18 Dec 2026, Pyro the mascot rides along on setup (owner picked the plain three layer flame, named him Pyro, and picked intro B: no new screen, he sits on each setup card with one short tip). `pyroSvg` draws him (sticker look: dark outline, cream keyline, three flat layers of `PYRO_W`), `pyroRow(tip)` is him plus a speech bubble, `pyroSpeak(root)` types the line with a soft blip every third letter (`sfxPyro`, through `sfx`) while his mouth moves. He is one row above the cards on the start question (`wcAsk`, where he introduces himself) and on every wizard step (`p:` on each `EZ_STEPS` entry, drawn in `ezRender`). **The setup cards themselves are untouched; never restyle them for him.** He is NOT on the two safety questions, on purpose. Low motion keeps him still but blinking; Off shows the line at once with no blips. Not built yet, backlog by the owner's word: his moods in a workout (set logged, resting), a tour, and the avatar extras (flame grows with the streak, smith ranks, earned gear). Checked in headless Chrome: a first run shows him on the start question and all eight wizard steps, the week forges, no errors. The blips were not heard by anyone yet. Gate not run (cloud session).
- **v5.407**, 18 Dec 2026, muscle strands on the add exercise tiles (owner: "start making the muscle upgrades to the other sections"). The lit muscles on the `axFig` body pictures now carry the same fiber look as the lifter: `axDefs` adds six line patterns (`axfv`, `axfh`, and left and right pairs for diagonal and chest) and four half body clips (`axcfl` and so on) so slanted strands mirror across the middle; `AX_FB` says which way each muscle runs, anything not listed runs down the limb. Resting muscles are unchanged. Checked: all 15 tile pictures in the preview at phone width, no errors. **Not seen on the phone.**
- **v5.406**, 17 Dec 2026, real muscle shapes on the lifter (owner picked C, with fibers). The ovals are gone: `ANAT` in `tools/figure-rig.js` holds each muscle as an outline on the body's surface, [how far along the part, angle round it], with its strands, and `drawAnat` draws them. Resting muscles are a quiet gray, helpers pale orange, working ones shaded orange with fibers. The shoulder cap follows the shoulder, not the elbow; from the side the front of the trunk comes round toward the eye so abs show in a crunch; from the head end the chest is drawn as a rim. `P.mus` now only draws palms and the face skins. Side plank also lights the upper side as a helper. Checked: all 212 views draw, every view compared with the old ovals for how much working muscle shows, swap list and how to sheet in both modes, about 1.1 ms a frame against 0.7. Known thin views: pushdown from the front and hip thrust from the front hide the working muscle behind the body, the other view shows it. **Not seen on the phone.**
- **v5.405**, 17 Dec 2026, the last plain faults from the 27 Nov audit. (1) Session header stays one line: after the first set it says only the time left (the ring already has the count), so the cards no longer jump 15px. (2) The builder's open rest editor takes a line of its own (`.mk-ps-row.resting`); beside the weight it squeezed 110 down to "11". (3) Cancel on a workout's delete question lands back on the day sheet, and Cancel on the two week question stays in Settings: the sheet underneath closes on the yes, never before the question. (4) The level up arrow and REST keep their size and gain about 10px of touch room (`::before`). Checked and already fixed by older builds: missed days can be tapped, Unlock refreshes the day sheet, level ups no longer leap. A timed hold leveling from what was held, not the plan, is deliberate.
- **v5.404**, 17 Dec 2026, owner's picks from the one by one review. (1) (gone since v5.475) **Reforge says what it noticed, then offers drop or stay**: `rfAsk` builds one sentence and both button names; "Start at what you lifted last time?" above a lower weight did not add up to him. (2) **The rest notification leads with what is coming** (`nativeTimer`, `nextFresh`, `LASTROW`), not the lift just done. (3) **Logging from the notification** (phone app 1.12, `Shade.java`): `shadePush` sends the next set from `wearPush`, presses are kept in a native list and fetched by `shadeTake`, and land through `wearDoLog`. A press made while the app was closed is written when Forge next opens, never twice, and starts no rest if it is over a minute old. Older phone apps refuse the calls and nothing happens. (4) The watch is told `nf` (new exercise) for its 1.47 rest screen.
- **v5.403, no rest notice left behind** (owner, 16 Dec: workout finished, app closed, the home screen still said the last rest was over). `nativeCancel` only dropped alerts still to come; `nativeClear` now also takes down one already showing, whenever the timer stops (finishing, skipping, the next set) and when the app opens. Same for the Still there notice. The whole notification is due an overhaul, picks in the review page.
- **v5.402, waiting level ups are asked about before the first set** (owner, 16 Dec: he skipped one, trained at the old weight and only met it at the finish). `lvlStart` opens the level up sheet when a workout opens with nothing logged, after Ease in and Reforge and never about a lift they just asked about, once a day per workout (`active.lvAsk`). The second button there says Not today and keeps it waiting. Not yet stays a real answer, quiet until the lift is logged again, and the Settings switch turns this off with the finish sheet.
- **v5.401, a target far under what he lifts is caught** (since v5.475 only when a lift is added, `farUnder`; Reforge's sheet is gone) (owner, 16 Dec: added a workout and preacher curl started at 15, he lifts 105). Cause: a Pull day forged before v5.364 still had 15x15 saved, and `exUsual` copied a saved workout's weight over the log. `rfLow` (a quarter or more under the last session's working weight, `RF_LOW`) now lifts the weight when an exercise is added, and Reforge's sheet before the first set offers to raise it (`up:true` in `rfPlans`), eased first after a break. Keep is remembered as before. Nothing saved is changed without his tap.
- **v5.400, bigger numbers on top of the phone weight and reps wheel** (owner, 16 Dec: the scrolling is perfect, but going higher on the wheel the numbers went down). Replaces the order in v5.383 and the swipe in v5.361: the wheel still follows the finger, so pulling DOWN now raises the number. Never bring back bigger above with swipe up to raise, the wheel then runs against the finger. The watch wheel already has bigger above, but its drag still raises on a swipe UP (1.31): match it to the phone in the next watch build, and leave the bezel and crown as they are.
- **v5.399, Reforge asks before the first set** (gone since v5.475; what it says about Ease in stands) (owner, after it caught Lat Pulldown mid workout: right call, but proactive, not reactive). `rfStart` runs from `openWNow` right after `backAsk`, only when Ease in had nothing to ask and nothing is logged yet. `rfPlans` collects every lift whose last session came up `RF_SHORT` (10%) or more under its target, or under it two sessions running, and one sheet asks about all of them: last session's top weight, Change all or Keep my weights. It goes through `rfPlan`, so every older guard still holds (untried targets, Keep in `DB.rfKeep`, bodyweight, cardio, assisted). One session a little light is NOT asked about at the start; `rfSoon` after the first set stays as the backstop for that. `RFPLAN` is now always an array. A break just answered by Ease in is not asked about again. **Ease in (`backPlan`) now eases from the last weight lifted when that was under the target**, not from the target (Lat Pulldown 120 with 90 in the log went to 117.5). 16 checks in headless Chrome on a copy of his 8 Dec backup. A workout started from the watch alone does not show it until the phone opens the workout. Not yet seen on his phone.
- **v5.398, the calendar** (owner's picks on the mockup page: A a month with the day under it, B all its days at once). Week and Month sit over the board; every opening is on Week. `CAL`, `calDraw`, `calGrid`, `calPanel`. **It is not a second schedule**: months ahead are drawn from the week board (`calBoard`, both boards by parity), days behind from `DB.logs` and `DB.wplan`. The only thing stored is `DB.calx`, one time changes by date (`{off:[ids],add:[ids]}`, pruned after three weeks). **Read the live week through `liveDays()` or `boardIds(dk)`, never `DB.days` directly**, or a workout taken off this Friday comes back; `weekPlan()` also has what was added for this week (watch and widget). `liveRaw()` is the board untouched, for code that writes. An added workout draws `calCard`, its session is stamped `lw` like a carried over one, and `calDone` answers for it. Add a workout picks the workout, then `calRep` takes all its days with a live preview (`calSpread` runs on a copy for the preview and on `DB` for Save). On one week, each further day gets its own copy (`wkCopy`) and the original stays on a day it already had; Every other week turns the two week program on and says so. Moving or taking off asks Just this one or Every Friday. Every change goes through `calChange`, which offers Undo and takes back the copies too. Back leaves a move, then the month. Checked in headless Chrome on a copy of his 8 Dec backup at 360 by 780 and 320 by 640. Google Calendar sync is NOT built (he picked B, at the time you train): scope `calendar.app.created`, its review tier still to be confirmed. Not yet seen on his phone.
- **v5.397, the plates live on the weight wheel and the plate calculator is gone** (owner picked A of three working demos, 15 Dec; his note on the old one: "Something still feels off about it"). This replaces every older rule here about `#plateOvl`, `openPlates`, `plFly`, the donuts and `plLand`; about 600 lines came out. Strong, Hevy and StrongLifts all start from the weight and answer with the plates, so the weight sheet now does: `edpArt` (one end of the bar), `edpWords` (what goes on each side, and how short these plates are), then the wheel, then one row for the bar (`edpRow`, `edpSet`). Changing the bar never moves the weight. Done writes `DB.exBar`, Cancel does not. **Who sees it:** barbell, Smith, leg press and hack lifts straight away (`edpBar`); any other lift that could take plates gets one quiet row, Show the plates; dumbbell, cable, kettlebell, band, pushdown and assisted lifts get nothing (`edpFor`). New first guesses: a Smith lift opens on `smi` (15 lb, big plates, not the 1 inch set), a T-bar on one peg. Also fixed: Type it left the wheel on screen, because `.ed-drumwrap` set display and beat `hidden` (Trap 5). Checked in headless Chrome at 360 by 780 and 320 by 640, pounds and kilograms. Not yet seen on his phone.
- **Watch 1.42, weight and reps side by side** (Android repo, no web change). Owner picked B on the picks page: the two number tiles share one row near the top of the set screen, so LOG SET never covers them; reps fills the row when a set has no weight. Roll direction unchanged (owner: already right). Installed and orientation checked; the set screen itself still needs a look on the wrist.
- **Watch 1.41, opening glint** (Android repo, no web change; checked on the watch with animator_duration_scale 10 and screencap, restored after; 1.41 fixes 1.40, whose layer drew no streak; 1.40 keeps the shine on the lit metal by brightness, not an outline, which read as glass; 1.39 draws its own sharp 512px armor, drawable-nodpi/glint_armor.png, instead of the 96px launcher icon that looked blurry; 1.36 and 1.37 crashed on open from a Kotlin scoping slip, a bare end() inside ValueAnimator.apply, caught on the watch before handing over). Owner picked D, sweep and star, every time Forge opens on the watch: about a second on a fresh open only; returning to a running Forge skips it. The phone never opens the watch app itself: it pushes the week as a DataItem the watch keeps ready, a running workout puts a one-tap chip on the watch face, and a workout ending on the phone closes Forge on the watch (since 1.28). Just closing the phone app without a workout running leaves the watch app alone.
