# Forge release checklist (inventory, 19 Dec 2026)

Every screen, popup and interaction, in plain words. The owner checks these off on the checklist page; this file is the source the page was built from.

# Stage 1-main

## Launch screen (splash)
How to get there: Open the app cold. It plays before everything else.
- The anvil film plays: a hot ingot on the anvil is struck three times by a cross peen hammer and shaped into a bronze breastplate that rises, then the word Forge and one random tagline fade in.
- Tapping anywhere on the launch screen skips the film to its last frame, holds there about half a second, then hands over.
- The launch screen ends by fading out, then the week board arrives with a short staggered entrance.
- Nothing speaks over the film. Any note or question it brings up by itself (new week, finished week, backup question, numbers from a file, level ups left for later) waits until the launch has been gone for about a second.
- Only one automatic question appears per app opening, and none appears while a sheet is open or a workout is running.
- With Motion set to Off the board appears without its entrance and the hearth glow holds still; the film should be skipped or shortened (check).
- A second tagline copy sits under the FORGE word on the home screen and should match the one said on the launch screen.

## First run welcome (welcome)
How to get there: First launch with no program (after the launch screen), or Settings, Sandbox. Back (phone back button) behaves per stage.
- Screen one shows the logo mark, the title "Welcome to Forge", and "Glad you are here. Two quick questions first".
- Question one: "Any injury, pain, or medical condition that currently limits how you move or exercise?" with No and Yes buttons.
- Question two: "Has a doctor ever told you to avoid or limit exercise?" with No and Yes buttons.
- Tapping No or Yes lights that answer in place without replaying the screen entrance. Tapping the other one switches it.
- The Continue button starts disabled and says "Answer both to go on". Once both are answered it enables and says "Both answered".
- The small print says Forge is not medical advice and has working Terms of use and Privacy policy links that open in a new tab.
- Continue records the answers and the date. The phone back button does nothing on this screen.
- If either answer was Yes, a second screen "One thing before you start" appears advising to show the plan to a doctor or trainer, with an orange Understood button. Back from it returns to the two safety questions.
- If both answers were No, Continue goes straight to the start question.
- The start question "Where do you want to start?" shows Pyro with a speech bubble: "I'm Pyro. I keep the fire going while you train. Where do we start?" The words type out letter by letter with little blips and his mouth moving.
- Choice one "I know what I'm building / Start with an empty week" closes the welcome and lands on an empty week board.
- Choice two "Build one for me / Answer a few questions, get a week" opens the setup wizard.
- Choice three "I have a backup / Bring your history back from a Forge file" first asks "Restore a backup?" (Choose a file / Cancel); only Choose a file opens the file picker. Cancelling leaves the welcome standing.
- Phone back from the start question returns to the two safety questions with the answers still lit.
- Each card shows its own drawn picture and presses visibly.

## Setup wizard, "Build one for me" (ez)
How to get there: Welcome choice two, or Workout Vault then "Forge me a week" (builds into the Vault instead of onto days).
- A back arrow sits top left and a row of progress dots fills as you move through the questions.
- Back arrow on the first question returns to the welcome, or, if opened from Workout Vault, simply closes to the board.
- Back arrow on later questions steps back one question, skipping any question that was skipped going forward.
- Every question shows its title, an optional grey line, Pyro with a typed out speech bubble, then big picture cards with a bold name and a small description.
- Tapping a card lights it and animates its picture for a moment (about a third of a second) before moving on. With Motion Off it moves on instantly.
- Rapid double taps must not advance twice or build twice.
- Question 1 "Have you followed a training plan before?" Answers: Never, Less than 6 months, More than 6 months. Pyro says: "No wrong answers here. I just need to know where you're starting from."
- Question 2 "Do you know the weights you normally use?" Grey line: "Roughly what you use on your main exercises, without checking anywhere." Answers: No I don't track, For a couple of lifts, Yes for most.
- Question 3 "The last three months, honestly?" Answers: Not training right now, On and off, Twice a week or more.
- Question 4 "How many days a week can you train?" Answers: One day ("It works, just slower"), Two days with a gold Recommended tag, Three days, plus Four days and Five days. A beginner (the three experience answers add to two or less) only sees One, Two and Three.
- Question 5 "One week, or two that alternate?" has a grey line explaining A B A and B A B. Answers: One week, Two weeks (gets a second board to flip to). It is only asked of someone with more than six months of experience who is training now. Everyone else silently gets one week.
- Question 6 "How long is a session?" Answers: 30 minutes (the big lifts, in and out), 45 minutes (more sets, plus a few smaller lifts), 60 minutes (the most sets and the most lifts). No workout it builds says more minutes than that.
- Question 7 "What do you train with?" Answers: A gym, A barbell at home, Dumbbells and a bench, Just dumbbells, Nothing but a floor.
- Question 8 "What is it for?" Answers: Get strong, Build muscle, Get healthier (lifting plus walks). Pyro says "Last one. Tap it and I'll forge your week."
- Tapping the last answer builds the week. The wizard closes, the board shows the new workouts on the right days, and a forging sound plays.
- No separate forging animation or film was found in the wizard code. Since v5.462 each workout drops into its day, then Pyro says "Your week is ready".
- Building twice (double tap, or tapping a different goal quickly) must not create duplicate workouts.
- Get healthier on one or two days: the lifting days, and a Power Walk on a day of its own. Nothing goes into the Vault. The other goals have no walk.
- Get healthier: full body days with a Power Walk between them. 3 days are lift, walk, lift. 4 days are lift, walk, lift, walk. 5 days are lift, walk, lift, walk, lift. Never two lifting days in a row, whatever day it is set up on. The walk is 30, 40 or 50 minutes by the time answer, and its card says the same number.
- Just dumbbells or nothing but a floor, on four or five days: every day is Full Body, A to E. No day has only one lift.
- Choosing Two weeks creates a second board, and the board shows a "Flip to week 2" button.
- Opened from Workout Vault, the built week goes into Workout Vault (blocked with a message if the Vault is nearly full) and the days are untouched.
- Floor only or limited equipment weeks come out shorter by design, with unavailable slots dropped.

## Home screen header (home)
How to get there: Launch, or back out of any screen.
- The FORGE mark and word sit top left and the mark glows or breathes.
- The one line tagline under the word matches the one from the launch screen and does not change while you stay on the screen.
- The gear button top right opens Settings.
- A small grey note appears under the header only when storage is synced ("Synced storage") or memory only ("Session only. Save the file and open it directly to keep history"). It is hidden for the normal case.
- A Week and Month switch sits under the header, with Week selected by default. Switching to Month shows the month calendar and switching back shows the week board. The page jumps to the top on each switch and a tick sound plays.
- The home screen has no bottom or top tab bar. Navigation is the gear, the Week/Month switch, the two footer plates and the phone back button.
- The background has a faint anvil watermark, embers and wind lines that move. They should not block taps and should be still with Motion Off.
- If Away from the app for ten minutes or more while on Month, the app returns on Week. Away for ten minutes while looking at an older week, it returns to this week.

## Week, one day at a time (weekCards, weekLabel, weekFlip, pwDots, pwBack, pwSum)
How to get there: Home screen, Week selected. Try it: ?demo=week
- Seven circles sit on top, Sunday first, with the date under each. A circle shows the part of the body that day trains, a heart for cardio, the whole body for a full body day.
- A finished day has a green ring and a check. Today glows. The open day has a box around it. A rest day is an empty dashed circle.
- Two workouts on one day are one picture cut on the diagonal, showing both. Three show a number.
- One day is open under the circles. It opens on today and says "Today"; another day says its name and date.
- Tapping a circle opens that day. Swiping sideways on the open day goes to the next or the day before.
- Swiping past Saturday or before Sunday, or swiping on the circles, turns the week. Small dots beside the label show which week.
- A workout is one card: its name, how many lifts and about how long, Start, and behind them the muscles it trains, glowing like hot metal (v5.473). Today's workout has the filled Start, the others an outline.
- The picture never runs under the name, the three lines or the words. It heats up once when its day opens, and stands still with Motion Off. A walk has a heart on a dark body.
- A line under a name never breaks inside a fact (never "47" and then "min"), and no line starts or ends with a dot. A finished walk shows its minutes, not "1 set".
- Hold the card or tap the day's three dots, then Picture: eight to choose from, the one on now has a ring and a check, and the one Forge would show says "Forge's pick". A tap changes it on the card, the days, the month and the watch, and it stays after a copy, a move, an edit, a send and a restore.
- A workout under way says Resume. A flexing arm beside Start means a level up is ready; tapping it opens the level up sheet. A plate with a down arrow is a level down (v5.476).
- A finished one says its sets and minutes and Complete. Done on another day than planned, it says "Done Wed Dec 23".
- A workout added just for this week says "This week only".
- A day with nothing says Rest day, with Add a workout under it.
- The three dots beside the day open that day's sheet. Holding a card opens it too.
- Drag a card by its three lines: a round picture comes up under the finger, the card stays, dimmed. The circle under it lights. Let go and it is on that day, with Undo.
- A day with three workouts turns red and does not take a fourth. Dropping one on the other of the same day trades their places.
- Dragging from the Workout Vault onto a circle works the same way.
- A new week starts clean. Nothing from last week comes over and nothing asks about it.
- Past weeks are look only. A planned workout that was never done says Skipped. Try it: ?demo=skipped
- Tapping a workout on a past week says "This week has already passed" and offers Open workout. Log a set or add a note there, go back, and it says Saved to that day with Undo.
- In an old workout no rest timer starts and the watch shows nothing. A changed one says Edited and the date at the bottom of its finished page.
- A "Back to this week" button shows on a past week. Ten minutes away brings this week and today back.
- On a two week program a "Flip to week N" button sits beside the label.
- An empty week says "Pick a day and add a workout."

## Next up (Settings, Preferences, Week view)
How to get there: Settings, Preferences, Week view, Next up. Try it: ?demo=next
- One big card holds the workout that comes next, with Start.
- Under it the rest of the week in a list, each with Do next. Do next puts it on top; the plan does not move.
- Then what is done this week, as round pictures with the whole name under each, and what next week starts with.
- Dragging a card brings a row of days out on top to drop it on.
- The home screen widget says Next up.
- A week after the first workout the app asks once how you want to see your week, with a picture of each. Try it: ?demo=weekask. Never on the same launch as the level up question.

## Month calendar (monthBox, cmMonth)
How to get there: Home screen, tap Month.
- A header shows the month name and year with previous and next arrows. Arrows disable at the earliest month with history and twelve months ahead.
- Swiping sideways on the grid changes month.
- Weekday letters S M T W T F S head the grid, and each date is a tappable square.
- Each day shows the picture of what it trains, in that muscle's own color, with the workout's letter (A, B, C). Finished days have a green check. Two on a day are cut on the diagonal, three show a number. Try it: ?demo=month
- Walks are not on the month. They are in Workouts finished.
- Today is ringed and the chosen date is highlighted.
- Tapping a date selects it and shows its panel below with the full date, and "Today" if so.
- A past date lists finished sessions (name, sets, time, records, Done pill). Tapping one opens it in Workouts finished.
- A past date with nothing shows "Nothing that day." A future date with nothing shows "Nothing planned."
- A planned workout row shows "About N min" and, if only for that day, "this day only". Past days this week say "Do it any day this week."
- Start (or Resume) button on a today or earlier planned workout opens it.
- Change button (or tapping the row) on a today or later workout opens a menu: Move to another day, Set its days, Take it off.
- Add a workout button on today and later dates opens a picker of existing workouts plus Make a new one, and shows a message if that day is full.
- Move mode shows "Moving X, tap the day it should be on." with a Cancel button. Past dates are disabled. Moving to the same day cancels. Messages appear if it is already on that day, that day is full, or it was already moved into that week once.
- Moving a repeating workout asks "Just this one" or "Every Tuesday" style choices. Take it off asks the same.
- Set its days opens a sheet with seven day toggles, "Every week" and "Every other week" toggle, a preview month and a summary sentence. Save is disabled until at least one day is picked. A day at its limit shows a message.
- Every calendar change shows an Undo toast for about five seconds.
- Phone back leaves move mode first, then the month.

## Footer plates (foot)
How to get there: Bottom of the home screen.
- Two plates sit side by side: "Workout Vault" (themed "Kept pieces") and "Workouts finished" (themed "Pieces finished"). The first opens the Workout Vault sheet and the second opens Workouts finished.
- Below them in faint text is the app name and version number.

## Workout session screen (session)
How to get there: Tap a workout card on the board, Resume pill, a workout in the Vault, Start in the calendar, or View workout on a finished card.
- The screen slides in. The header has a Back arrow, the workout name, a status line under it, a progress ring, a quick timer button (stopwatch icon) and a gear (Settings).
- The Back arrow leaves the session and returns to the board. Sets already logged stay saved. A workout opened and never touched leaves nothing behind. The rest timer keeps running on the board.
- Phone back does the same.
- The status line reads "0 of N sets · 40 min" before starting, then only the time left (for example "25 min left") once under way, with the set count in the ring. A reopened finished workout reads "Finished today · 14 of 14 sets" or the weekday first.
- The progress ring fills as sets log, shows "3/12" in the middle and turns full colour when all sets are done.
- The quick timer button opens the quick timer sheet (overlay).
- A reopened finished workout shows its previous sets ticked and locked if from an earlier day (tapping one says "That set is already saved. It stays as it is." and the first new set asks where it will be saved).
- Exercises show as stacked cards but only one is open at a time. The others fold to a single line showing name and a summary (the plan like "3 sets, 135 lb × 8", then "1 of 3", then "Done").
- Tapping a folded card opens it and folds the previous one, with a smooth fold. The wrist and notification follow the open lift.
- When the last set of a lift is logged the card gets a stamped anvil seal with sparks and a small shake, then folds and the next unfinished lift opens and glows briefly, scrolling into view. If none are left ahead it goes back to a skipped one.
- An open card shows a drag handle, the exercise name and small tools: a bicep badge when a raise is ready, an "i" in a circle (How to) when instructions exist, and a three dot More button. The plan summary shows only on folded cards.
- The name shows a gold SWAPPED tag when the exercise was swapped.
- No links sit under the name: How to is the "i" button beside the name, and Your note and History (only once you have logged it before) are rows in the three dot More menu.
- An exercise coaching line (if any) and the user's own note (if saved) show on the open card.
- A "Last" line shows what you did last time.
- Column headers show weight unit (LB or KG) and REPS above the set rows.
- Each set row shows the set number, a weight box, a times sign, a reps box, and a round anvil button at the end. Boxes show the plan as faint ghost numbers until set or logged.
- Tapping the weight box or the reps box opens the number picker (wheel for weight and reps, typed field for seconds) as an overlay.
- Changing a weight carries it down to the later unlogged sets of that lift. Reps are not carried.
- The anvil button on a set logs it: the row shows done, a sound and vibration play, the anvil flares, the rest timer starts, and the numbers lock to what was used.
- Tapping the anvil again takes the set back (numbers return to the plan or your edited draft, a sound plays and the rest stops).
- A set beating last time or a record flares gold with a different sound and longer buzz. A first ever set stays quiet in sound but reads gold.
- The next set's anvil is the bright one. In a superset it takes turns between the two exercises.
- Tapping the anvil on a set with nothing in it shows "Nothing on this set yet. Tap the number, set what you did, then log it."
- Logging a first set in a workout while a different workout has sets open asks to close out the other one or go back to it.
- Logging the last set of the whole day does not start a rest timer and stops any running one.
- Timed exercises (planks, holds) show one wide box with the unit "sec" and a play button before the anvil.
- Tapping a hold's play button gives a 3, 2, 1 lead in with ticks, then counts up in the box with a buzz and sound when the target is reached. Tapping again pauses and keeps the time (button shows resume). Pressing play again continues, and the longest break is recorded. Logging the set stops the clock and keeps the time.
- Tapping a hold's play button while another timer runs stops the rest timer.
- Cardio rows (minutes or calories) show one wide box with "min" or "cal" and the anvil, no weight box and no play button.
- Bodyweight exercises (like crunches) show reps only, with no weight box.
- A foot line under the sets shows the rest (stopwatch icon, for example "REST 90 SEC") on the left and "Best 185×5" with a trophy icon on the right. The record only shows once you have one.
- Inside a superset the rest line reads "Straight to the next. Rest comes after the round" for all but the last exercise, and the last one shows the rest "after the round".
- A superset shows a section title with a chain icon (lettered A, B when there are several) and its exercises grouped together. The rest timer starts only after the last exercise in the group.
- Plain exercises get no "Straight sets" title by default. After a drag reorder a "STRAIGHT SETS" title can show above each run of plain exercises, so it may appear more than once.
- Pressing and holding an exercise card body (not a button or box) for about 0.7 seconds vibrates and opens the full workout builder on your own workout; on built in days like Pump Day it opens the exercise edit sheet (sets and rest).
- Pressing and holding the three line handle for half a second then dragging reorders exercises. The list collapses so the picked block can be moved, a line shows where it lands, and the list auto scrolls near the top and bottom edges. Letting go saves the order.
- The three dot More button opens a menu: History (only if there is one), Your note, Swap this exercise, Sets and rest ("or hold the name" beside it), and Remove this lift in red.
- Remove this lift takes it off at once with an Undo. With sets already logged it asks first.
- Under the sets is the button "Add a set". It copies the last set, says "Set 4 added." with an Undo, and stays under the thumb for the next press. No button at 12 sets.
- Press and hold a set, anywhere on it: a small sheet with the lift, "Set 2 of 4", its numbers and a red "Delete this set". The only set of a lift says "Remove this lift".
- The number sheet has a red bin beside its X that deletes that set.
- Drag a lift by its three lines: the builder shows the new order too, and Finish asks to keep the changes. Dragged back where it was, it asks nothing.
- The level up arrow on an exercise opens the level up sheet.
- At the end of the list is a dashed "Add an exercise" bar that opens the exercise picker.
- Next is a dashed "Add a note" bar. Tapping it turns it into a "Session notes" box that stays open and saves as you type. A day that already has a note opens it already showing.
- At the bottom is the big "Finish workout" button.
- Finish with nothing logged says "Nothing logged yet. Log a set first."
- Finish with sets left asks "Finish with N left?" explaining you can open it again later, with Finish and cancel.
- If the workout was edited during the session it asks "Keep the changes?" with "Save permanently" or "Just today" before finishing.
- Finish then plays a quench or seal film and opens the finish screen (an overlay, covered by others), and returns the board with the day marked Done.
- Finishing a reopened workout with nothing added just closes with nothing changed.
- When the last set is logged a "That was your last set" popup appears after a moment with options to finish, add an exercise or add a note.
- If nothing is logged for five minutes after the rest ends, an alert sounds and buzzes and a notice is posted: "Still there?" and under it the workout and its sets, like "Legs, 6 of 17 sets done" (v5.470).
- The same "Still there?" notification reaches the watch and buzzes it. The watch app draws nothing of its own for this: Android mirrors the phone's notification (it is not marked phone only, and the watch app does not turn mirroring off). Not yet seen on the real watch; check it in the phone test run, and check that Forge notifications are allowed for the watch in the Galaxy Wearable app.
- After a break away from training, a "Back after a break" ease in question appears about three quarters of a second after opening. Nothing else asks at that moment (v5.475).
- Opening a session never shows a hint over the new workout until it has settled.
- A session whose date has passed and that has sat idle four hours (both, not either) is auto closed at launch and its sets filed into history; a same day session stays open to resume.
- Screen scroll resets to the top when a fresh workout opens.

## Rest timer pill (timerPill)
How to get there: Appears at the bottom of the session screen after logging a set that has a rest. It stays while you peek at the board. It is hidden when no session screen is open.
- A flame animates in the pill and burns down as the rest runs out.
- The pill shows a countdown like 1:30, a minus 15 button, a plus 15 button and a Skip button.
- A line shows "Next: Exercise 135 lb"; for cardio it reads the minutes or calories instead, and a lift with no weight is just its name.
- Minus 15 and plus 15 move the clock (minimum one second left) and also move the Android alarm and notification, and the watch. Plus 15 flares the flame and plays a higher tick.
- Skip ends the rest at once and cancels the alarm, notification and watch chip. Logging the next set also ends the rest.
- When the rest ends the pill shows GO, rings, plays the rest bell and vibrates, then repeats once shortly after. Backgrounded, the workout card in the shade buzzes and says "Rest over" with the coming set, its numbers and Log set. One notice, not two (phone app 1.17; an older phone app posts "Rest over" beside the card).
- GO hides about four seconds after the app is in view, and at once if the app was away more than a couple of seconds, or ten minutes later.
- Returning to the app after a rest already ended just removes the pill quietly.
- First rest ever may ask for notification permission once (system prompt).
- The workout card in the shade counts the rest down and has -15, +15 and Skip. After "Rest over" it stays until the next set is logged. Android settings, Forge, Notifications: two kinds, "Rest over" and "Workout".
- Starting a hold timer or leaving for Settings should not leave a stale pill.
- Tapping a set's anvil during GO stops the alarm.

## Hint tips (hintBar, hintSpot, hintFly)
How to get there: They appear by themselves, one at a time, over the bottom of the screen.
- A bar at the bottom shows Pyro, the label PYRO, one sentence, and a "Got it" button.
- Hint "Tap the anvil to log a set." appears on the session screen on a first visit. It also has a "No hints" button (only on this hint) that turns all hints off and says briefly "They are in Settings if you change your mind."
- Hint "Hold the three lines on a workout and drag it to another day." appears on the board after at least one workout has been finished, not on an empty board or the month view, and not during the first ten minutes after finishing a workout.
- Hint "Press and hold an exercise's name to change its sets or rest." appears on the session screen once at least one workout is finished and the anvil hint is done.
- Each hint shows a glowing ring around the thing it points at (next anvil, exercise name or workout card) and dims the screen once per launch then relaxes. Pyro flies from the bar to the lit item and points with a hand.
- Doing the thing, or tapping Got it, retires the hint for good. Ignoring it retires it after it has been seen three times.
- Touching elsewhere (scrolling) removes the dim but leaves the ring and tip.
- Hints do not appear over the launch, welcome, wizard, builder, a popup, the sandbox, or off screen targets, and wait for a screen's slide-in to finish. They hide when you leave their screen.
- Hints can be turned back on in Settings.

## Pyro the mascot (outside popups)
How to get there: Welcome start question, every wizard question, hint bar and flying hint.
- Pyro is a flame character with two eyes, a smile and two small hands at his sides.
- In speech rows his mouth opens as the typed words appear and blips play. With Motion Off the whole line appears at once and no blips.
- The speech bubble text matches the aria label for accessibility.
- The hands should not overlap the face or get clipped at the edges of the bar or the flying hint.
- The flying Pyro keeps up with scrolling and the hand on the lit item side points.
- Pyro also appears inside the finish screen and level up sheets (overlays, covered by others).

## Toasts, banners and notices
How to get there: Appear over the screen.
- Undo toast: a small bar with a message and an Undo button that lasts about five seconds with a shrinking line. Used after calendar changes, letting go a last week workout and similar. A new one replaces the old one. Tapping Undo reverts.
- While a rest runs the note stands above the timer and covers none of it, not even the line that says what is next (v5.474).
- A lift that is in a workout twice: log a set of the second one, then press Undo in the phone's notice. That set is open again (v5.474).
- Sandbox banner: when the sandbox is open a bar at the top says "SANDBOX · nothing here is saved" with a Leave button. Leave throws away the sandbox and restores the real week and library, and closes any open welcome or wizard.
- Notices ("That day is full", "Your Workout Vault is full", "This workout is still open") use a small popup headed by the first sentence, with an OK button. Copied, moved to the Vault, put back and brought in are a note at the edge of the screen.
- No in app "update available" prompt was found in the page code. The Health Connect note in Settings says the Health Connect app needs an update. Updates come from the install source.

## Phone back button, overall
How to get there: Android back or browser back.
- Back closes things in order: launch screen, wizard, welcome stage, a night in history, the lift list, the top sheet, an open session, the builder, a calendar move, the month.
- Back on the plain week board asks "close the app?" with Close.
- Back on the welcome safety questions does nothing.

## Retired or hidden (may be retired)
- The "sides" bar with a Pump Day chip under the week board is retired. It draws nothing (may be retired).
- The quick timer button on the home header is gone. It lives only in the session header.
- The week guide line "hold a workout to edit it" (weekHint) is hidden (may be retired).
- The Progress button on the footer is shelved (may be retired).
- The whole week UNLOCK button is removed from the footer. Reopening one workout lives in the hold menu.
- The walk clock and walk chip are retired. Walks are now cardio rows (may be retired).
- The tour has been replaced by the three hints. The first run tour offer no longer exists.
- Theme picker and the other three themes (Arcanum, Moon, light) are off and only the Forge look runs (may be retired).
- The old first run path without the wizard is dead code (may be retired).
# Stage 2-workout

## Day sheet (dayOvl)
How to get there: Tap the day header (day name and date number) on a week board column, or press and hold a workout card on the week board.
- The header shows the three letter weekday, the date number and the full day name, with a close cross on the right.
- Tapping the close cross, swiping the sheet down or tapping outside closes it.
- Each workout planned for that day appears as a card with its name.
- A card shows a "Resume x/y" tag when sets are already logged for it today.
- A card shows a "COMPLETE" tag when it was finished this week and nothing is in progress.
- Tapping a workout card closes the sheet and opens that workout (starts or resumes the session).
- Under each card is a list of actions that applies to that workout.
- "Do again" appears only on a finished workout and unlocks it so it can be done once more.
- "Level up" appears only when the workout has lifts ready to go heavier (or a level up was postponed). It closes the sheet and opens the level up sheet.
- "Lower targets" appears only when a target is heavier than anything lifted or the machine has. It closes the sheet and opens the lower targets sheet.
- "Edit" closes the sheet and opens the workout in the builder.
- "Duplicate" closes the sheet and makes a copy of the workout.
- "Send" closes the sheet and shares that one workout.
- "Off the week" (built in workout) or "Move to Workout Vault" (your own workout) takes it off this day and confirms with a "Moved to your Workout Vault." note, without opening Workout Vault. The note shows only if it really landed in Saved.
- "Delete" appears only on workouts you made yourself and asks before deleting, with Cancel returning to this sheet.
- Any bonus workouts done that day are listed as cards tagged "Bonus"; tapping one opens its session.
- Holding a bonus card on the board opens a different small menu (Open the session, Save this workout), not this sheet.
- If the day has no workout, it says "Nothing on this day yet." and offers three rows: "Forge it for me" (auto builds a day), "I'll build it" (opens the builder for that day) and "This is a rest day".
- If the day has fewer than the maximum number of workouts (and is not the rest day slot), an "Add another workout" row appears at the bottom and opens the new day flow.
- Choosing an action row closes the sheet first, then does its job, except Delete and Do again, which keep the sheet open behind their question (Cancel returns to it).

## Set number editor (editOvl)
How to get there: Tap the weight box, the reps box, or the seconds box on any set row inside a workout session.
- The title says Weight, Reps or Seconds, with the exercise name and set number under it.
- A small line shows "Target for this set" with the planned numbers on lifts with no plate row (cables, reps); lifts that show plates hide it.
- A weight opens on two barrels: whole numbers, a point, then 0 or 5. Reps, seconds, minutes and calories open ready to type.
- Flicking or dragging a barrel coasts and settles, with a click and a short buzz at each number. Bigger numbers sit above.
- Tapping the big number turns it into a box to type in, and the barrel then rolls to what was typed (nearest half). Tapping the half flips it.
- It never settles on a weight the lift cannot be: under the bar, or 0 on a dumbbell or kettlebell (assisted lifts keep 0).
- Arrow keys and the mouse wheel also move the barrels.
- "LAST TIME" and "PLAN" or "LEVEL UP" chips sit above. The plan's number is orange on the barrel and last time's is steel.
- Done while a barrel is still rolling saves the number it is heading for. Done without a change keeps the exact weight.
- The plus and minus buttons step weight by one real step for that lift, reps by one and seconds by five. They play a tick, and weight will not step to zero.
- Typing accepts a decimal comma as a point, caps weight at 2000 and reps or seconds at 9999, and ignores empty or invalid input.
- Pressing Enter on a keyboard saves and closes.
- For barbell and plate machine lifts, a plate picture and a sentence show what plates go on each side (or on the peg), update as the number changes, and warn when the plates fall short or the weight is lighter than the bar.
- A bar row ("Show the plates" or the bar name with its weight) opens a list of bars plus "No plates". Picking one redraws the plates and is remembered for that lift only after Done.
- Lifts with dumbbells, cables, kettlebells, bands, assisted machines and cardio show no plate row.
- "Done" saves the number into the set box, and on a weight it also copies the new weight to the later unlogged sets of that lift. It never changes sets already logged.
- Done on a logged set updates the saved set and re-checks its grade, so a lowered number loses a record or gold mark.
- "Cancel" closes with no change.
- Closing with the back button or cross after changing the number asks "Keep the change?" with Save or Discard.
- Tapping a set already saved in a late added session says "That set is already saved. It stays as it is." and does not open.

## Exercise history (exHistOvl)
How to get there: Tap "History" under an exercise in a session, or choose History in the exercise More menu. It appears only after the exercise has been logged at least once.
- The big title reads "History", with the exercise name under it in smaller type.
- A best line shows your best set with the date.
- Each past session is a row with a date, the sets done and a marker.
- An up arrow marks a better session than the one before, a dash marks a tie, and the oldest row has no marker.
- If nothing is logged it says "Nothing on this one yet" (it may be unreachable since the link only shows with history).
- A close cross or swipe down closes it.

## Exercise More menu (exMoreOvl)
How to get there: Tap the three dots at the right of an exercise name inside a session.
- The title is the exercise name.
- "History" appears only if the lift has been logged before and opens its history.
- "Your note" opens the note sheet and shows a small "Saved" tag when a note exists.
- "Swap this exercise" opens the swap sheet for that exercise.
- "Edit this workout" opens the exercise changes sheet, or for your own workouts it leaves the session and opens the builder at that exercise.
- Choosing any row closes the menu first.
- A close cross or swipe down closes it.
- Separate buttons beside the dots: the "How to do it" circle (shown only if instructions or a figure exist) opens the instructions, and a level up arrow can appear that opens level up.

## Exercise note (exNoteOvl)
How to get there: Tap "Note" under an exercise in a session, or "Your note" in the More menu.
- The big title reads "Your note", with the exercise name under it in smaller type.
- A line explains the note is yours and stays on that exercise every time it comes around.
- The text box holds your note, with an example in grey when empty.
- The note saves itself shortly after typing stops, so none is lost.
- Clearing the box and leaving removes the note.
- A saved note shows on the exercise card in the session, and the "Your note" row in the More menu carries a "Saved" tag.
- The "Assisted machine" tick marks the lift as an assisted machine (lower number is stronger). It applies immediately and the box shows a check when on.
- The "Info" button explains what assisted machine means.
- "Done" closes the sheet and refreshes the session.
- Leaving the sheet by back button or cross also saves the note.

## Exercise changes (exEditOvl)
How to get there: Choose "Edit this workout" in the exercise More menu during a session on a built in workout.
- The title is the exercise name, with a small bin icon beside it.
- The bin asks to remove the exercise with a choice of "Remove permanently" or "Just today", and shows an Undo after.
- The bin is greyed out and cannot be used once sets are logged on that exercise today.
- Rest chips offer the preset rests, plus a Custom chip.
- The Custom chip opens minute and second boxes with an OK button, and shows the custom time on the chip once set.
- The current rest chip is highlighted.
- A sets counter has minus and plus buttons. Minus never goes below one set and plus adds a copy of the last set.
- A line shows the target for each set and, if in a superset, says rest and rounds apply to all the exercises in it.
- If the exercise sits in a superset or circuit, a list shows each member with its order number, an up and a down arrow to move it, and an "Out" button (circuits of three or more) to take it out while the rest stay linked.
- An "Unlink" link on that list breaks the whole superset into separate exercises.
- The sheet stays open while moving, ejecting or unlinking.
- If the exercise is alone and other blocks exist, a "Superset" button opens the partner picker.
- The question "Keep this change?" is followed by three buttons: "Cancel", "Just today" and "Save permanently".
- "Just today" applies to this session only. "Save permanently" changes the workout for future weeks too.
- Saving closes the sheet, refreshes the session and the home screen, and plays a click sound.
- The bin here takes an exercise out (see above); adding exercises is not done here (see Add an exercise note below).

## Superset partner picker (exJoinOvl)
How to get there: Tap "Superset" inside the exercise changes sheet (only when the exercise is not already in a superset).
- The title is "Superset it with" with a close cross.
- A line explains the two run back to back with one shared rest and that it lands right after the held exercise.
- Every other exercise or existing superset in the workout is listed, with its name and a second line (the group title, or "superset" with the other names).
- Tapping one joins them, closes this and the changes sheet, and refreshes the session.
- Nothing is selectable if there are no other exercises.

## Add an exercise (older list) (exAddOvl)
How to get there: (may be retired) Nothing opens it. The page comment says it stays only so close calls land; the live picker is a different sheet (axOvl) that "Add one more exercise" and the builder open.
- (may be retired) It would show a search box and a list of up to sixty library lifts not already in the workout.
- (may be retired) Tapping a lift would ask "Add it permanently?" with Add permanently or Just today.
- (may be retired) It would show "Nothing matches that." for an empty search.

## How to do it (instrOvl)
How to get there: Tap the "How to" link or the "How to do it" circle on an exercise in a session. It shows only for exercises that have written instructions or a moving figure.
- The big title reads "How to do it", with the exercise name under it in smaller type.
- Two moving lifter figures (front and side views) play automatically when the exercise has a figure, and stop when the sheet closes.
- The figures move regardless of the Animation setting.
- "Set up" shows one written sentence.
- "Do" shows a bulleted list of cues.
- "Avoid" shows the common mistake in italics.
- Exercises with only a figure show only the figures and hide the three written parts.
- A custom exercise with only a link you typed opens that link in the browser instead of this sheet.
- A close cross or swipe down closes it.

## Swap exercise (swapOvl)
How to get there: Choose "Swap this exercise" in the exercise More menu in a session.
- The title is "Swap exercise" with a close cross, and a line says "This swap is for today only."
- A search box filters the list by name as you type.
- With no search, a top row "Keep (exercise name)" with "remove any swap" undoes an earlier swap.
- "Comparable" lists lifts for the same muscle group, alphabetically, each with name, planned sets and a moving lifter picture when one exists.
- "Everything else" lists the rest alphabetically.
- Pump Day exercises only swap with other Pump Day exercises, and ordinary workouts never offer Pump Day ones.
- Lifter pictures animate only for rows currently on screen while scrolling.
- If the search matches nothing it says "Nothing matches that."
- Tapping a lift replaces the exercise for today only and closes the sheet.
- A swapped exercise shows a gold "SWAPPED" tag on its card.
- If sets were already logged, those sets stay with the original lift and the new lift appears right after with the remaining sets at its own suggested weight, with no question asked.
- If nothing was logged, the swap simply replaces it.

## Quick timer (timerOvl)
How to get there: Tap the stopwatch icon button in the top bar of the home screen.
- The title is "Quick timer".
- Two barrels: minutes 0 to 10, seconds 0, 15, 30, 45, with a tick at each step. Tap a number to type an exact time.
- A typed second like 25 is on the barrel only while it stands there. Roll off it and it is gone.
- The sheet opens on the last time you started.
- The Start button follows the barrels and what you type.
- Tapping Start closes the sheet and starts the rest timer with that time.

## Pump Day (pumpOvl)
How to get there: Tap the Pump Day card in Workout Vault or on the home screen, or the Pump Day side tab, once at least one kind is unlocked and no Pump Day is in progress.
- If nothing is unlocked yet, no sheet opens and a note says when Upper, Lower and Full body open.
- If a Pump Day is already in progress, tapping goes straight to it with no sheet.
- The title is "Pump Day" with a line saying it is high reps, light weight, short rests, and that its numbers stay separate.
- Three kind buttons: Upper, Lower and Full body, each with a lifter picture.
- The picked kind is highlighted and its lifter animates; the others show a still.
- A locked kind is greyed and cannot be tapped, and shows a progress bar and "x of y".
- The sheet opens on the last used kind, or the first unlocked one.
- "What do you have today?" offers three choices: Gym, Dumbbells and Nothing. The picked one is highlighted and remembered.
- Tapping a kind or equipment choice plays a tick.
- "Delete Pump Day" asks "Delete Pump Day?"; confirming removes it from Workout Vault, closes the sheet and offers an Undo. Settings has a way to put it back.
- "Not now" closes the sheet.
- "Start" saves the kind and equipment choice, closes the sheet and starts a Pump Day workout.
- A close cross or swipe down closes it.

## Lower targets (easeOvl)
How to get there: From "Lower targets" in the day sheet or the workout menu, or by tapping "Show me" on the question asked at launch about numbers that came in with a file.
- It walks through one exercise at a time. The line under the title reads "One exercise to look at." or "Exercise 2 of 5."
- The title is "Out of reach" (heavier than your best). "Not on the machine" no longer appears, since every step is 2.5 lb now.
- The exercise name is shown with what it asks for and what your best is (or what the machine has).
- A line says where it stands, such as "in Push Day and Pull Day" or "in 3 of your workouts".
- "Use (best weight)" changes that lift everywhere it stands, keeping the same reps, plays a click and moves to the next exercise.
- "Keep (asked weight)" leaves it and moves to the next.
- "Stop for now" closes the sheet. Unviewed exercises come back at the next launch.
- After the last exercise the sheet closes by itself with a small buzz if any change was made, and the list stops coming back.
- The sheet does not open when nothing needs attention.

## Walk entry (walkAddOvl)
How to get there: In History, tap "Add a walk" (the button under the week).
- The title is "Add a walk".
- A date field starts on today.
- A minutes field starts empty.
- A steps field is optional and starts empty.
- "Add" saves the walk to history with a noon timestamp, sorts walks by date, closes the sheet and refreshes History.
- Missing minutes, a missing date or a day to come: that field lights up and gets the cursor. No box opens.
- "Cancel" closes with no change.
- Leaving the sheet after typing minutes asks "Keep the change?" with Save or Discard.
- It sits above the History sheet.

## Workout length (minsOvl)
How to get there: In History, open a finished workout and tap the time button ("Add the time" or the minutes shown). The button is missing on entries marked as not a real session.
- The title is "Workout length" and a line says "Leave it empty to take the time off."
- A number box (0 to 600) opens filled with the current minutes and focused with its text selected.
- "Save" stores the minutes (capped at 600) and refreshes History.
- Saving empty or 0 removes the time.
- A negative or invalid entry closes the sheet and changes nothing.
- "Cancel" closes with no change.
- It sits above the History sheet.

## Last set prompt (lastOvl)
How to get there: Appears by itself about one second after you log the final remaining set of a workout (a second and a half after a record or level up set). It does not appear when opening an already complete workout or if another sheet is open.
- The title is "That was your last set".
- "Finish workout" closes the prompt and opens the finish flow.
- "Add a note" closes the prompt, shows the workout note box and scrolls to it.
- "Add one more exercise" closes the prompt and opens the add an exercise picker.
- "Not yet" closes the prompt and leaves the workout open.
- If a set is unticked and logged again later, the prompt shows again.
- No rest timer starts after the last set.
# Stage 3-builder

## Workout Vault shelf (savedOvl)
How to get there: the "Workout Vault" plate at the bottom of the home screen; also opens after you drag a card onto it, after a bonus workout is saved, and after the Pump Day reward ("Show me").
- Title reads "Workout Vault" (or the app's themed word) with a plus button and a close X at the top right.
- The plus button opens the "Add a workout" chooser (dfOvl).
- The X closes the shelf.
- A small hint, "Not part of the week. Open one whenever you want it.", shows only when at least one workout is saved.
- The Pump Day card is always first. It shows locked with a progress bar until a kind is earned, shows a level up arrow when ready, shows "Resume x/y" if open, and is hidden if the owner removed it.
- Tapping an unlocked Pump Day card opens it.
- Tapping a locked Pump Day card should explain how to earn it, and the three progress bars (upper, lower, full) should read correctly.
- Each saved workout is a card with its name, a grip on the right, and a pill: "Resume x/y" if started, "COMPLETE" if finished this week, or a bicep badge if a level up is ready.
- Tapping a saved card opens that workout's session.
- Tapping the level up arrow on a card opens the level up sheet and does not open the workout.
- Holding a card (not on the grip) opens its menu (mkActOvl).
- Holding the grip about half a second then dragging lifts the card; the shelf closes and the card floats over the week, and dropping it on a day places it there.
- Dropping onto a full day is refused with a message and the card goes back.
- Empty state: a "Forge me a week" card plus the line "Your own workouts sit here too, once you build one."
- Tapping the empty state "Forge me a week" card closes the shelf and starts the week forge wizard.
- Tip at the bottom: "Hold the lines on one, then drag it to a day."
- A "Scrap heap (n)" button appears only when something has been deleted, and opens the Scrap heap.
- Shelf cards should show done and resume states correctly and the shelf should refresh after anything moves in or out.
- Going over the 10 workout limit shows "Your Workout Vault is full at 10. Delete one first." wherever it can happen (taking a workout off a day, duplicating, calendar removal).
- Starting a workout or opening the builder from here closes the shelf first.

## Add a workout chooser (dfOvl)
How to get there: the plus in Workout Vault; the plus on an empty or non full day; "Add another workout" in a day's menu; "Forge it for me" and "I'll build it" on an empty day sheet.
- Heading is "Add a workout" with "Where does it come from?" (from the Vault) or the weekday name with "What goes on it?" (from a day), plus a close X.
- Card "I'll build it" opens the new workout builder (to the Vault, or onto that day).
- Card "Forge me a week" (Vault version only) closes this and opens the week forge wizard.
- Card "Forge me a workout" (Vault version only) asks "Which day?" on seven tiles that say Free, 1 on it, Rest or Full.
- In the day picker, full days show "full" and are greyed and dead; a free day closes the shelf and goes to the forge steps.
- Card "Bring one in" (Vault version only) opens Bring a workout in.
- Day version has two cards: "I'll build it" and "Forge it for me".
- "Forge it for me" asks "What do you have?" with Gym, Dumbbells, Nothing. The remembered choice is highlighted.
- Choosing Nothing skips the kind question and forges a full body day.
- Gym or Dumbbells goes to "What kind of day?" saying "Built on [day], with dumbbells / for a gym."
- First card "Pick for me" gives a reason line for what the week is missing.
- Four kind cards each show a small animated lifter: Push day, Pull day, Leg day, Full body day, each with a muscle description.
- Picking a kind closes the sheet and plays the forge animation, then the day is filled.
- The lifter animations should stop when the sheet closes.
- The close X should close the sheet at every step.

## Scrap heap (scrapOvl)
How to get there: the "Scrap heap (n)" button inside Workout Vault (only visible when something was deleted).
- Heading "Scrap heap" with a close X and the hint "Workouts you deleted. Put one back and it lands in Workout Vault." (hold)
- Empty state: "Nothing in it. A workout you delete waits here."
- Each entry shows the workout name, "Deleted today / yesterday / n days ago / date", and how many exercises it had.
- "Put it back" returns the workout to Workout Vault (never straight onto a day), closes the heap and leaves a short note "[name] is back in your Vault."
- "Put it back" when the Vault is full shows "No room for it" and changes nothing.
- A restored workout should keep its exercises and not clash with an existing one.
- "Delete for good" asks "Gone for good", then removes it and offers a 5 second UNDO bar that puts it back in the same spot.
- The heap keeps 20 at most, dropping the oldest.
- The count on the Scrap heap button should update after each action.

## Workout menu (mkActOvl)
How to get there: hold a week card, hold a saved card, hold a bonus card, the "Change" button or tapping a planned workout in the month calendar, or "Do workout again" from a locked card. Title is the workout name, and the same sheet has a close X.
- Holding a week card opens the day sheet, not this menu. Its rows per workout read "Do again", "Level up", "Lower targets", "Edit", "Picture" (v5.473), "Duplicate", "Send", "Move to Workout Vault", "Delete", and "Add another workout" sits once at the foot of the day (only when it has room).
- Built in workouts have no Delete and no Move to Saved (the removal wording differs).
- On the day sheet the "Level up" row shows whenever a raise is ready and reopens the level up sheet. On the saved card menu, "Show the level up" should appear after a raise was declined (check).
- "Lower targets" appears only if targets are out of reach, and opens the ease sheet.
- "Edit" opens the builder on that workout.
- "Duplicate" makes "[name] copy" in Workout Vault (not on a day); it is refused if the Vault is full.
- "Add another workout" opens the Add a workout chooser for that day.
- "Move to Workout Vault" takes it off that day only and lands it on the shelf; refused with a message if a session is open on it.
- Saved card hold menu: "Do workout again" (only if locked this week, asks to confirm), "Show the level up", "Lower targets", "Edit", "Duplicate", "Send" (share the workout), "Delete".
- "Delete" from either menu asks "Delete [name]? It goes to the scrap heap, and sessions you already logged stay in your history." with Delete and Cancel.
- After delete a 5 second UNDO bar restores the workout, its day and its place.
- Delete is refused with a message if a session is open on it.
- Bonus card hold menu: subtitle "A bonus, not on this week's plan."; "Open the session" and "Save this workout" (only if not already kept).
- "Save this workout" sends it to Workout Vault and opens the shelf.
- Calendar version: subtitle shows the date; "Move to another day", "Set its days" (not for a one off day), "Take it off".
- Calendar "Move to another day" puts the calendar into move mode (see calendar section).
- Calendar "Take it off" asks "Take [name] off [date]?" with "Just this one", "Every [weekday]" and Cancel.
- A workout with an open session shows a "move busy" message instead of the calendar menu.
- Buttons are dead for a moment after a long press and then work.

## Workout builder screen (full screen, no overlay id; id "make")
How to get there: "I'll build it" from a chooser or an empty day, the plus in Workout Vault, "Edit" in a hold menu, the calendar "Make a new one", or editing a session's exercises.
- The header has a back arrow, a title following the workout's name (starts "New workout"), a subtitle ("Give it a name" while creating, then "n sets"), and a "Workout settings" button once the workout exists.
- Stage 1 (creating): a "Name" field, a "Where it lives" note ("It goes on [day]." or "It goes to Workout Vault."), and "Create this workout".
- If the builder was opened from the bare entry with no day chosen, "Where it lives" shows eight tiles: seven weekdays and SAVED.
- Weekday tiles show "Free", "n on it" or "Full"; a full day says "That day is full. Move something off it first." and cannot be selected.
- Tapping weekday tiles toggles several days; tapping SAVED clears them all.
- On an existing workout, tapping a day tile places it right away (refused if a session is open on it), and tapping SAVED takes it off its days at once.
- "Create this workout" with no name lights the name field and puts the cursor in it. No box.
- After Create the screen moves to the work list and the workout is already saved.
- Back arrow before creating, with a typed name, asks "Leave without creating?"; after creating it just leaves, since changes save as you go.
- Back arrow from Workout settings returns to the work list.
- Workout settings screen: Name field, a "This workout" row of toggles, the day tiles, "Done", and a red "Delete workout" (own workouts only).
- Toggle "Mark done / Done this week" marks the workout finished for the week without logging; tapping again undoes it.
- Toggle "Required" is ticked by default; unticking makes the workout optional, and re ticking restores it.
- "Duplicate" (own workouts only) makes a copy in Saved.
- Work list: one card a lift. An empty one has only its two buttons.
- Each exercise card shows a grip (not shown when inside a superset), the name, how to do it when there is a guide, and three dots.
- Dragging the grip up or down reorders and saves on release; a superset or circuit moves as a block, and the list scrolls when a dragged row nears the top or bottom edge.
- Three dots, Remove this lift: with typed numbers or logged sets it asks "Remove [name]? Its sets go with it." with Remove or Keep.
- Any removal shows a 5 second UNDO bar that restores the exercise and its superset links.
- Three dots, Count it in: Weight and reps, Reps only, Seconds for lifts; Minutes, Calories, Seconds for cardio. A change has Undo.
- Changing the unit resets the number to the new unit's starting value (45 sec, 20 min, 200 cal, 10 reps); Weight and reps to Reps only keeps the reps.
- Assisted machines say "Less is harder" under the name.
- Each set is one row: pounds, reps and rest, or one number and rest for other kinds.
- Tap a number: a panel comes up with that set on barrels, pounds with the half, reps, and rest, each in its own window with a small icon. Done or the back button puts it away.
- Turn a barrel, or tap the window and type. Weight goes to 2000, reps to 999, rest to 10:00 (125 is 1:25, 90 is 1:30).
- Sets right under it with the same number follow it. Sets above it stay.
- Add a set copies the last one and stays under your thumb, up to 12. The bin on the panel takes the set away, with Undo. The last set cannot be taken away.
- Three dots, Superset with another lift, opens the superset picker.
- A superset or circuit group shows a header "Superset · n" (or "Circuit · n" for three or more) with an "Unlink" link; unlinking a group down to one exercise dissolves it.
- "Add an exercise" at the end of the list opens the exercise picker (axOvl).
- The final button reads "Done" (or the save word) and closes the builder; saving with no name shows the naming message.
- Everything autosaves on each change, and the week and Saved lists should update behind the builder.
- The shelf, if open, is closed when the builder opens.

## Exercise picker (axOvl)
How to get there: "Add an exercise" in the builder, in a session's edit mode, or in a session's exercise editor (plus button).
- Header has a back arrow (to the muscle tiles), the title "Add an exercise", and a close X; tapping the dark area outside also closes it.
- A "Search" box shows "Search N lifts"; typing jumps to a Search results list and clearing it returns to the tiles.
- Muscle tiles with anatomy pictures and a lift count: Chest, Back, Shoulders, Arms, Legs, Core, Cardio, Mobility.
- Tapping a tile slides to that muscle's lifts and the title becomes the muscle name; only Arms and Legs show a row of picture chips with "All" first (Biceps, Triceps, Forearms; Quads, Hamstrings, Glutes, Calves).
- "All N lifts" link under the tiles shows every lift.
- "New exercise of your own" link (also at the foot of every list) closes the picker and opens Add your own exercise; it is not offered when adding to a live session day ("built" mode).
- The list has "YOUR RECENT LIFTS" (with "LAST weight x reps · date") and "EVERYTHING ELSE · A TO Z"; with nothing recent the heading is "A TO Z"; no matches shows "NOTHING MATCHES".
- Lifts you have not done show "starts [first set]"; lifts already in the workout show "Already in this workout".
- Tapping a lift ticks it; tapping again unticks; several can be ticked at once. In the builder, lifts already in the workout can still be ticked again; in other modes they are locked.
- Custom exercises show a pencil that opens them for editing, without ticking the row (builder only).
- Bottom bar reads "Pick a muscle" on the first page and "Tap lifts to add" in a list (greyed) until something is ticked, then "Add N". Nothing found: no bar.
- Adding in the builder appends each lift with its usual targets (your last weight if known) and scrolls to the new one.
- Adding to a live session day asks "Add it permanently?" with "Add permanently", "Just today" and Cancel; adding to a session in edit mode adds directly.
- Newly added exercises in a session flash briefly.
- Scroll position should hold while ticking.
- The old pickers mkPickOvl and exAddOvl exist but are not opened (see below).

## Old exercise picker (mkPickOvl)
How to get there: nothing opens it; it is kept only so close calls work.
- (may be retired) A sheet with search, muscle chips, list and a "New exercise" button that is never shown; confirm nothing in the app opens it.

## Add your own exercise (mkCexOvl)
How to get there: "New exercise of your own" in the picker; also the pencil beside a custom exercise in the picker (edit mode).
- Title "Add your own exercise".
- Two buttons choose Lifting or Cardio, with a line under them: "Counted in weight, reps or a timed hold." or "Counted in minutes or calories, like a machine counts." The kind defaults to the builder's kind.
- Explanatory text: "It joins the library and can be used on any day. Progress and personal bests track it like any other exercise."
- Fields: "Exercise name", "Setup note (optional)", "Link to a demo (optional)" (a web address; "https://" is added if missing).
- Toggle "Assisted machine" with an "Info" button that explains that a lower number means less help and grading runs backwards.
- A folded "Muscle and equipment, Optional" row with a caret; opening shows a Muscle row of chips (pick one, tap again to clear) and a "What it needs" row of equipment chips (pick several), plus one short line.
- In edit mode the Advanced fold opens by itself if tags are set.
- "Add" with an empty name shows "Give it a name first."
- A saved lifting exercise starts as 3 sets of 10 with 60 sec rest; cardio starts as 20 min.
- After "Add" the exercise joins the library and is added to the workout straight away as a new row.
- "Cancel" closes with nothing saved.
- Going Back (hardware) with a typed name asks "Keep the change?" with Save or Discard.
- In edit mode the title still reads "Add your own exercise", the kind buttons are hidden and replaced with a sentence, and the button still reads "Add" (check whether this wording should change); saving updates the name, note, link, assisted flag and tags and refreshes the list and builder.
- A cex made from a session edit hands back to the session.

## Superset picker (mkSSOvl)
How to get there: the "Superset" button on an exercise in the builder.
- Title is the exercise, with "Superset it with" under it.
- Lists every other exercise in the workout with its first set line; ones already in another group are greyed with "Already running with another".
- Tapping a row ticks it with a check mark; tapping again unticks.
- Empty state: "Add another exercise first. There is nothing to run this with yet."
- A seventh pick is refused with "A superset holds six at most. Save the rest for the next one."
- The orange go button is hidden until something is ticked, then reads "Superset them" (one pick) or "Make a circuit of N" (more).
- Confirming moves the picks to sit directly under the first exercise, links them, and the builder redraws with a group header.
- "Cancel" closes with nothing changed.

## Bring a workout in (bringOvl)
How to get there: "Bring one in" on the Add a workout chooser (which is on the plus in Workout Vault).
- Title "Bring a workout in" with "It lands in Workout Vault, ready to put on a day. Your week, your logs and your records are untouched."
- A "Just tap the file" explainer shows only when the app can be handed files by the phone, otherwise it should not show.
- "Find the file myself" opens the phone file picker for a workout file (json).
- "Paste a code" switches to a paste view with a large text box "Hold here and paste", plus "Bring it in" and "Cancel" (Cancel goes back to the list).
- "Bring it in" with an empty box shows "Nothing pasted"; a bad code shows "Could not read it"; a good code closes the sheet and asks "Add N workouts?" naming up to four, then adds them to Saved without changing existing ones.
- "Send my week instead" asks whether to send as a file or as text, and does the share.
- A file with no workouts shows "That week has no workouts in it."
- A close X sits at the top right of this sheet and closes it; the dark area or hardware back should also close it (check this).

## Level down (lvNow, editOvl, lvlOvl) (v5.476)
How to get there: ?demo=leveldown, then one tap on the anvil. Or in a workout log a set with far fewer reps than planned, like 5 of 10.
- 8 of 10 and 7 of 10: nothing shows. 6 of 10, 4 of 8, 7 of 12: about a second after the set, steel arrows fall and a steel button "Level down" with the lift's name stands over the rest timer. No weight on it.
- It empties to the left in five seconds, then waits as a small "Level down" beside Add a set. No set moves for it. Lock the phone: it stops.
- Tap either one: "Next 2 sets", the weight you have now, and a green "Suggested 45 lb". Tap that and the barrels roll. Done: the sets that are left change, with a note and Undo. The next workout has the old weight again.
- Any other weight works too, and every set that is left moves by as much. Done on the weight you had: nothing changes and the button is gone for that set.
- Take less by yourself, or put the reps right: it goes away.
- In a superset it comes in the rest after the pair, one lift at a time.
- The second workout in a row that is too heavy: the same button after the last set of that lift, for "Next time". Left alone, it stands beside the lift's name, on the finish screen as "1 level down", on the week card as a plate with a down arrow, and in the day menu.
- Done there changes the number in every workout that has it, with Undo. Staying starts the count over: two more workouts that are too heavy and it is back.
- Settings, Preferences: Level ups and Level downs, each On or Off. Off: no button, no tag, nothing on the finish or the week, nothing on the watch.
- A new lifter gets level downs from the first workout. The question after week one, "Should Forge tell you when to change a weight?", turns both on or both off.
- Watch 1.58: LEVEL DOWN on the rest screen. A tap opens the wheel, it rolls to the lighter weight by itself, turn it further if you like, OK. BACK leaves the button there.
- The sheet shows two lines through the bars: Goal in green with the arm, and Minimum in steel with its number (7 of 10, 5 of 8, 8 of 12). A set that was too few ends left of Minimum. A level up sheet shows only Goal (v5.477).

## Forge a day (see Add a workout chooser above): same overlay, id dfOvl.
- (Covered above.)

## Weigh-in (bwOvl)
How to get there: a "Log a weigh-in" row at the top of the Progress sheet. (may be retired) The Progress button is shelved in the footer and nothing found opens the Progress sheet, so this popup looks unreachable.
- Title "Log a weigh-in" with "One weight per day. Enter the same date again to replace it. Save it empty to remove it."
- A date field defaulting to today and a weight box with placeholder "Weight in [unit] · last [value]".
- "Save" stores one entry per day, replacing the same date, sorted by date; weights under 50 or over 1500 show "Check the number".
- "Save" with an empty weight removes that date's entry.
- A missing date shows "Not yet / Give it a date."
- "Cancel" closes; going back with a typed weight asks "Keep the change?".
- After saving, the Progress sheet reopens showing current weight, change vs previous, change vs 30 days ago, and a chart once there are two or more entries.

## Calendar day: add a workout (calPickOvl)
How to get there: month view of the home calendar, select today or a later date, then the "Add a workout" button in the day panel (hidden for past days).
- Title "Add a workout", subtitle is the chosen date, plus a close X.
- Refuses with "That day already has 3 workouts. Move one off first." when the day is full.
- List of every existing workout (from all weekdays, both weeks if two week mode, and Saved), each with a small label of its weekday or "Saved"; rest days are left out.
- Tapping one closes this sheet and opens "Which days?" for it.
- A button "Make a new one" closes this and opens the builder to make a new workout on that date's weekday (switching to the right week board if needed).

## Calendar day: which days (calRepOvl)
How to get there: from the calendar add list, or "Set its days" in a planned workout's menu.
- Title is the workout name with "Which days?" and a close X.
- A row of seven day buttons toggles which weekdays it repeats on; the selected day is pre ticked.
- Selecting a day that already has 3 workouts shows "That day already has 3 workouts. Move one off first."
- Two buttons: "Every week" and "Every other week" (every other week creates a two week program that starts out the same).
- A live sentence reads like "Mon, Wed and Fri, every week" or "Pick at least one day."; notes appear: "Each day keeps its own weights." (several days, one week program) or "This gives you two weeks that take turns. They start out the same."
- A small month preview shows how the choice will look on the calendar, updating as you toggle.
- "Save" is greyed until at least one day is chosen; saving closes the sheet, shows "[name] is on your calendar." and removes it from Saved if it was there.
- "Cancel" or X closes with nothing changed.

## Calendar move and take off flow (uses the menu above, no overlay of its own)
How to get there: "Move to another day" in the calendar workout menu.
- The day panel changes to "Moving [name]" with "Tap the day it should be on." and a Cancel button.
- Tapping a date moves it, with prompts: if it is already on that day, "[name] is already on that day."; if the day is full, the three workout message; if moved into a week once already, a refusal message.
- For a repeating workout it asks "Move [name] to [date]?" with "Just this one", "Every [weekday]" and Cancel.
- Tapping the original day cancels the move.
- "Take it off" confirms and shows an UNDO style note such as "[name] taken off [date]."
- Taking it off every weekday sends it to Saved, or refuses if the Vault is full.
# Stage 4-finish

## Workout finished film (exportOvl)
How to get there: finish a workout (Finish button, then confirm questions if sets are unlogged or the plan was edited). On Forge look it plays the film; on other looks or Animation Off it shows the plate with a short seal animation first.
- The film shows the lifter in dark iron armor, front and back, with the workout name in a gold ribbon above. Each muscle section you trained dips into a wooden quench tub, steams, and flies onto the figure as one gold piece; the section with the most sets glows hottest. Cardio puts a heart on the chest and lights the muscles that machine works in plain gold. The head is a plain iron head with no face. Tapping the film skips to its end.
- With Animation Off or phone reduce motion on, the film is skipped and the armored figure appears finished at once.
- A quench sound plays during the dunk (respects volume and mute).
- On the Forge look no "Session logged" heading shows; under the figure only the trained line, its pills, Pyro and Done appear, Animation Off included.
- Under the figure one line lists each trained section with its sets, most first (for example Chest 9 · Shoulders 5 · Triceps 4 sets), then Cardio N min when cardio was done.
- On the Forge look the workout name shows only on the gold ribbon over the figure (for example FULL BODY A), not as a large line below.
- On the Forge look no date or session length line shows under the figure, Animation Off included.
- On the Forge look no big sets done number (for example "10 of 10 sets") shows under the figure, Animation Off included.
- On the Forge look no records row shows under the figure; new records are reached only through the records pill.
- On the Forge look there is no records list to unfold; the records pill opens the Records list sheet, which lists each new best.
- Records pill under the figure (trophy and "N records" or "1 record") fades in after the film. Tapping it opens the Records list sheet. Hidden if no records.
- Level up pill under the figure (flexing arm and "N level ups" or "1 level up") fades in after the film. Tapping it opens the Level up sheet. When every one is answered it changes to a "Level ups done" look. Hidden if nothing to raise.
- With both a records pill and a level up pill, they sit side by side under the figure. With a level down as well there are three, in short words: 2 records, 2 up, 1 down (v5.476).
- On the Forge look no "Level up x N" row shows under the figure; the level up pill is the only way into the Level up sheet.
- On the Forge look no "You did not get to" box shows, even when lifts were skipped.
- Pyro (the mascot) speaks a line after the film ends: "[Name] is done.", "One new record." or "N new records.", "One lift is ready to go up. Tap the pill to raise it." or "Every set counted. Good work." if nothing else.
- The Done button closes the sheet, then may raise the "whole week complete" question (if every workout this week is done) and the Pump Day earned question.
- A note line under the card exists but is never shown (may be retired).
- A reopened workout finished again without new sets just leaves without showing this film.
- Level up used to open by itself here; that auto open is no longer used (may be retired).

## Machine steps (msOvl)
How to get there: log a set at a weight different from the plan on a machine lift (not dumbbells, bodyweight or cardio), or open the lift's menu and tap Machine steps.
- After a set logged off the plan, "How much does [lift] go up by?" opens once for that lift, with 2.5, 5, 10, 15 and 20 lb (1, 2.5, 5, 10 kg) and Not sure. It never opens over another sheet and never asks again for that lift.
- With a step set, level ups, easing back in after a break, and the number sheet plus and minus only offer weights on that step (for example 240 eases to 220 on a 20 lb stack).
- The lift menu shows Machine steps with the step or Not set; tapping it opens the same sheet, where the step can be changed or cleared.

## Records list (finRecOvl)
How to get there: tap the records pill under the finish film figure.
- Slides up from the bottom with a trophy, then "N records" or "1 record".
- Each row shows exercise name, the new best, and "was" the old best.
- The X in the corner closes it.
- Tapping the dark area outside closes it.

## Level up sheet (lvlOvl)
How to get there: the level up pill or row on the finish film; the flexing arm on a workout card on the week board; the flexing arm on an exercise in a session; the day menu "Level up" or "Show the level up"; Pump Day arm. It never opens by itself.
- Two swords slide in, clash with sparks, and a banner reads "Level up". Animation Off or reduced motion shows it all at once.
- Each row is the lift, its number now, and "Pick weight" or "Pick reps". Nothing else.
- After a pick the row shows each number that moved (old, arrow, new), Done, and Change. Left alone it says Staying.
- The picker: the lift's name, You did as one bar per set (gold is past the goal) with a green line and "Goal 10" above it, Weight and Reps side by side, a green Suggested button, then the barrels or minus and plus.
- Suggested rolls the barrels to the number instead of jumping. Weight and reps are both saved, whichever is on screen.
- Switching between Weight and Reps never moves the sheet. Over 10% more than he lifted, one red line says so.
- Reps more than 3 past his best set last time: one line says how many more. Nothing for fewer reps, a lighter weight or a timed hold. The sheet does not move when it shows. Try it: ?demo=reps
- The X closes it, and asks first if something was changed. After a pick from inside a workout an Undo is offered.
- Once answered, the tag stays away until the lift is done again.
- Empty state: title "Nothing to raise yet".

## Ease in sheet (backOvl)
How to get there: appears by itself before the first set of a workout when some lifts have not been done for weeks.
- Banner "Ease in" and a line like "3 exercises have waited 6 weeks" (or "N weeks or more").
- A list per exercise showing struck out old weight, a down arrow (up arrow for assisted machines), new lighter weight and unit.
- Note line "Just for getting going again. Level ups bring you back."
- Main button "Ease it" (one lift) or "Ease all N". Writes the lighter weights into this workout.
- "Keep my weights" button leaves everything as is.
- Nothing follows after it.

## Workouts finished / history (histOvl)
How to get there: "Workouts finished" button in the home footer (reads "Pieces finished" on the Forge look). Also opened by tapping a finished workout card. If no logs exist, a question "No history yet" appears instead (see Questions).
- One fixed size. The title, buttons and days never move, whatever day, week or month is on screen.
- Two tabs: Week and Month. The picked one is cream. No marks button (parked in v5.430).
- Back (top left) shows in an open workout or walk, and returns to where he was.
- Tapping a day fades the other workouts and that day's float to the top. Whole week, or the same day again, fades the rest back in. Fast taps never leave a gap or a stuck card.
- Week: arrows, the week's name, seven days (lit where he trained, today underlined). Tapping a lit day turns it cream and outlines its workout in the list.
- Workouts and walks share one card, newest first: name, day, then icons with numbers. A workout shows minutes, sets and records. A walk shows minutes, miles, steps, bpm and cal. A number it does not have is left out. Tapping a card opens it.
- Under the list: Add a walk, and Sync walks where Health Connect is connected.
- Month: days he trained are lit, days with only a walk have a quieter edge, and tapping either opens its week with that day lit.
- The arrows stop at the first workout or walk and at this week or month.
- Share shows only on an open workout. Nothing says Missed or Not done.
MARKS: parked, nothing on screen opens it.
SESSION DETAIL page (tap a session):
- The tapped card's name moves up to become the title, the other workouts fade, and the lifts come in with their bars growing. With Motion Off it just appears.
- One line under the title: the day, the time and the number of sets ("extra sets" if it was extra).
- The underlined time ("Add the time" or the length) opens the minutes editor sheet to correct the length (empty or 0 clears it; over 600 caps).
- Each exercise shows one bar per set: weight on the left, reps (or sec, min, cal) on the right. The longest bar is the most reps for that lift that day. Record sets are gold, nothing else is. "Swapped in" shows if swapped.
- Tapping a set turns it into number boxes with a Save button, and the list stays where it was; editing removes its gold.
- The session note shows if one was saved.
- The small bin under the X asks "Delete [name]?" (see Questions), then 5 seconds to undo.
WALK page (tap a walk):
- Titled Walk, with the day and a small bin. One bar for each number it has. A full bar is the highest of any walk. A new highest is gold, except heart rate.
- The bin asks "Delete this walk?", then goes back to the week with 5 seconds to undo.

## Progress (progOvl) (may be retired: nothing opens it)
How to get there: no current entry point; the Progress button was shelved. It would also open after saving a weigh in.
- Title "Progress", subtitle "N sessions logged . tap an exercise for its chart".
- A key: up arrow up, down arrow down, dot held.
- Empty state: weigh in and walks strips plus "Nothing logged yet. Finish a session and this fills in."
- "THE LAST 8 WEEKS" strip (only if any sets): bar chart of weight moved per week (this week highlighted, biggest week in gold), range labels, rows for sessions this week, sets this week, weight moved, each with an arrow against the week before, and a caption "Arrows compare against the week before..."
- BODYWEIGHT strip: "Log a weigh in" row (opens the weigh in sheet); if weigh ins exist, "Current (date)" with change, "Vs 30 days ago", a line chart (last 26), and range labels. With one weigh in no chart; message "Log one more session and a line appears here" style note does not show for it.
- WALKS strip (only if a walk in the last 30 days): streak at the target minutes, this week's minutes out of target with a percent, longest walk and total hours.
- "VS LAST SESSION" and "VS YOUR BEST EVER" lists: each exercise with its top set and an up, down or held arrow.
- Tapping an exercise row opens its chart (tap again to close): "EST 1RM best and latest" for weighted lifts, "ASSISTANCE" for assisted machines (down is good), "BEST reps or sec" for bodyweight and holds; a line chart with a dot per session; first date, session count, last date; volume last and best. With under two sessions: "Log one more session and a line appears here."
- The weigh in sheet (bwOvl, Back asks "Keep the change?") has date, weight box, Save; empty weight removes that day; a weight outside 50 to 1500 lb shows "Check the number"; missing date shows "Not yet".

## Settings (settingsOvl)
How to get there: gear icon on the home header and on the session header. Parts fold like an accordion, one open at a time; each header shows a short summary of what is chosen. First opens on the first part. Footer: version and name, "Terms" and "Privacy" links, and two credit lines (arm icon from Twemoji, muscle pictures from body highlighter).
- Theme row (hidden in this release): shows current theme with CHANGE; opens the theme picker (may be retired).
SOUND part (summary shows "Muted" at 0):
- Volume slider 0 to 10 with a number (or "MUTED" at 0). Dragging changes it quietly; letting go plays the rest alert sample. Controls every sound in the app.
- "Alert when rest ends" On and Off buttons. Off stops the rest alert sound only; the buzz still fires.
- "Rest alerts" row with "Turn rest alerts on" button and one line saying Android is blocking them: shows only on the Android app and only when Android is holding notifications back. Tapping opens Android's own notification screen. Hidden once alerts get through.
PREFERENCES part:
- Animation: Full, Low, Off. Low and Off reduce or remove motion; Off also skips the finish film and level up animation.
- Weight: lb or kg. Changing it re rounds untouched targets to the new plates and may show a note "Targets rounded to kilogram plates." or "...pound plates." Also follows into Distance until Distance has been chosen.
- Distance: mi or km.
- Level ups left for later: "Remind me" or "Don't remind". Don't remind stops the level up questions on app open and before sessions.
- Week: "One week" or "Two weeks", with a line explaining two weeks take turns by the calendar. Choosing the other asks a question (see Questions) and closes Settings on yes.
- Pump Day section appears only if Pump Day was deleted: "Put it back in Workout Vault" button.
WALKS part (Android only, hidden until Health Connect plugin exists; hides itself once connected):
- "Connect to Health Connect" button (or "Health Connect not available" with a note about update needed or not installed). The note says walks come in by themselves and Forge only reads them. The part says "Not connected" while shut. Tapping asks Android for permission, then syncs.
YOUR DATA part (summary "Backups, history, and starting over"; shows "A backup could not be made. Open this to see." if the last write failed):
- "Automatic backup" row (Android app only): a line under the name (what it does while off, "Starts after your next workout", "Saved [date], in Documents, Forge", or red "could not be written") and a switch. Tapping anywhere on the row slides it. Turning it on writes one at once and the row says so.
- "Rewind to a day" row (always, after the two backups), "The whole app goes back", with an Open button. Opens the Rewind to a day sheet.
- "Google Drive" row (only where Google sign in works): a switch with a line ("A copy in your own Drive after every workout", "Starts after your next workout", "Sent [date], in your Forge folder", or red failure line). Turning on starts Google sign in; turning off asks Pause or Disconnect.
- "A BACKUP YOU KEEP" group: "Make a backup" (everything in one file), "My history as text" (readable, cannot be restored). Each asks "Where should it go?" or says "Nothing to export" if no sessions. Make a backup on a phone with no sessions still works.
- "STARTING OVER" group: red "Restore a backup" (replaces everything). Flow: explain question, then phone file picker, then count and replace confirmation, then the app reloads.
LEARN part (summary "Hints are on" or "Hints are off"):
- Hints: On and Off. Once a hint has been seen there is also "Show them all again", which answers "They show up again as you go." in its place. No box opens.
- Practice run: "Replay the first run", with "Nothing is saved." under it, closes Settings and starts a sandbox copy of the first run; leaving throws it away.
- Not in Settings: Google Calendar, a watch switch, a standalone notification toggle, a sound on/off per effect.

## Theme picker (themeOvl) (may be retired)
How to get there: CHANGE on the Settings Theme row, which is hidden in this release (themes are switched off).
- Title "Choose a theme" and line "Each one is its own place, and changes everything: palette, lettering, and the sounds it makes."
- Four cards with icon, name and description: Obsidian, Tundra, Forge, Moonwell. Tapping one applies it; the current one shows "CURRENT".

## Rewind to a day (vaultOvl)
How to get there: Settings, Your data, "Rewind to a day" tile, "Open" button. If empty, a box says "Nothing to rewind to yet".
- Title "Rewind to a day" with X button (closes). A box says the whole app goes back, anything newer comes off, and today is saved first.
- A row per day, newest first (max 400): "Today", "Yesterday" or the date; "N workouts" in plain letters; and a "Rewind" button.
- Footnote when old days were merged: "Your N oldest days are no longer listed. Nothing you have now was lost."
- Rewind asks a confirm question (see Questions); on yes the app reloads on that day.

## Shared question box (askOvl)
How to get there: any confirmation, notice or choice in the app. It has a title, message, optional banner strip above the title, optional "i" info button that reveals a longer line, a main button (default "Confirm", or "OK" alone when it is just a notice), an optional alternate button, and Cancel (or a custom label; hidden for pure statements). Delete style questions use a red outline main button. Questions asked while another is open queue behind it; an identical one already waiting is dropped. Back button on the sheet cancels.
Questions the app can show (title, then buttons):
Finish and sessions
- "Nothing logged yet": "Log a set first." OK.
- "Finish with N left?": N sets still unlogged, can open again later. Finish / Cancel.
- "Keep the changes?": changed the workout during the session. Save permanently / Just today / Cancel.
- "This workout is complete": reopened finished workout, anything you log is saved under today. Log it today / Cancel.
- "Legs is still open" (v5.470): another workout still has sets. One line says where it closes. Log here / Go back to it; the phone's back button closes it and nothing is logged.
- "Nothing to log": "Nothing on this set yet. Tap the number, set what you did, then log it." OK.
- "Already saved" note: set from a reopened workout cannot change. OK.
- [Workout name] (reopen question for a finished day): "Finished today or [day], N of M sets." View workout / Do workout again / Cancel.
- "Do workout again": start fresh this week, history stays. Do workout again / Cancel.
- [Workout name] "You moved this here from a past week.": banner "MOVED HERE". Start it / Let it go.
- New week: a small note at the bottom, "A new week. Last week is saved.", gone after five seconds. No button, no question, once a week (v5.471).
- Last workout of the week done: a small note with a green check, "Every workout this week is done". After a Pump Day question, never over an Undo or another note, once a week (v5.471). With a backup on, "Saved on this phone." comes after it, not over it (v5.472).
Levels and ease
- "Level up now?": "[Workout] has N level ups waiting." YES / NO. NO leads to "Remind you again?" YES / NO (flexing arm opens it any time).
- A lift that was too heavy two workouts in a row is a Level down button now, not a question (v5.476).
- A week or a backup from a file with numbers you never lifted: "3 lifts look too heavy", once, about 8 seconds after the app opens. Show me / Keep them all / Later.
- The back button on any of these is Later.
- "Assisted machine": explains assisted machines and lower is better. Got it only.
Backups, files and restore
- "This was not saved": storage full, make a backup. OK.
- "Where should your backup go?" (v5.472): once, right after the first workout, when its finish screen is left. My Google Drive / This phone / No backup, only what this phone can do. Never for somebody who has a backup on or was asked before. The back button is No backup.
- After it: a small note with a green check, "Backup is on, in your Google Drive" or "Backup is on, on this phone". Google window closed: "Backup is off. You can turn it on in Settings."
- "Turn Drive backup off?": Pause / Disconnect / Cancel.
- "Could not reach Drive": OK.
- "Where should it go?": Save to phone / Send / Cancel. "Nothing to export" and "Nothing to copy" notices.
- "Copied instead": saving or sharing failed, copied to clipboard. OK.
- "Restore a backup?": Choose a file / Cancel.
- "Could not read it": file is not a Forge backup. OK. (Same title is reused for a wrong week file, a bad pasted workout, and a vault day that cannot be rebuilt.)
- "Restore N sessions?": shows the backup's session count and date, replaces current data, cannot be undone. Restore (red) / Cancel.
- "Rewind to [date]?": how many workouts and walks come off. Rewind / Cancel. Also "Nothing to rewind to yet" (empty, OK), "Try it again" (day moved while list was open, OK).
- "Rest alerts are blocked": Android is holding notifications back. Turn them on / Not now. Once.
- "Walks synced": result of manual sync. OK. "Could not sync": Health Connect did not answer. OK.
Sharing and importing workouts
- "Share this workout": Save to phone / Send / Cancel.
- "Share your week": Save to phone / Send / Cancel. "Send your week": As a file / As text / Cancel. "Nothing to share" notices (also from history Share).
- "Add N workouts?": lists names, goes to Workout Vault. Add them / Cancel. Then "Added" notice.
- "Nothing to add" (empty week file), "Nothing pasted", "Could not read it" (pasted code), "Could not read it" (week file) notices.
Workouts, plan and builder
- "Two week program": This week becomes Week 1. Switch to two weeks / Cancel.
- "One week program": other week's workouts move to Workout Vault. Switch to one week / Cancel.
- "It has its own copy now": one time note when a workout is put on a second day. OK.
- "Take [name] off [day]?": Just this one / Every [weekday] / Cancel. "Move [name] to [day]?": Just this one / Every [weekday] / Cancel (calendar view).
- "Delete this workout": the message reads "Delete [name]? It goes to the scrap heap, and sessions you already logged stay in your history." Delete (red outline) / Cancel (two places).
- "Gone for good": the message reads "Delete [name] for good? You get 5 seconds to undo it, then it is gone." Delete / Cancel.
- "Back from the heap" notice; "No room for it" notice (Workout Vault full).
- "Leave without creating?": new workout has a name but is not created. Leave / Cancel.
- "Remove [exercise]?": its sets go with it. Remove / Keep.
- "Remove [exercise]?" (in session): comes off this workout. Remove permanently / Just today / Cancel.
- "Add it permanently?" / "Add them permanently?": Add permanently / Just today / Cancel.
- "Keep the change?": unsaved edit on a sheet. Save / Discard.
- "Delete Pump Day?": Delete / Cancel (Settings can put it back).
- "You earned a Pump Day": banner "Unlocked". Show me / Later; the three Pump kinds melt under it.
- "Your week is ready": Pyro's bubble after the first week has landed. Got it only (v5.462, was a box called "Your week is forged").
- Notices (OK only, headed by their first sentence) for things like Workout Vault full, a day full, Targets rounded, Saved, Backup on, Backup not saved, Not disconnected.
History and walks
- "No history yet": "Finish a session and it will show up here." OK.
- "Delete [workout]?" in history detail: erases N sets from [date], 5 seconds to undo. Delete (red) / Cancel.
- "Delete this walk?": date and minutes, your workouts stay. Delete / Cancel (5 second undo).
- "Not yet" (weigh in missing date) and "Check the number" (bad body weight) notices.
App exit
- "Close Forge?": Close / Cancel (Android back button on the home screen). With a workout open it says which one stays open.

Watch 1.51 with the phone (v5.437, phone 1.15), not yet seen on the watch
- Start today's workout on the phone: Forge opens on the watch at the set. Only looking at another day opens nothing.
- Workout list on the watch: see watch 1.57 below, it looks different now.
- Set screen: "Last time 45×10" under the numbers, turning gold with "Beats last time" when the numbers beat it. No line for a lift with no history.
- A new best: gold sparks from the anvil, "New best" and the set, gone in about 2 seconds.
- Last set done: armor, "[workout] done", sets and records, up to three muscle bars. Closes by itself, on a tap, or when the wrist drops, and does not come back.

Watch 1.52 with the phone (v5.438, phone 1.16), not yet seen on the watch
- Superset on the watch: "THEN" and the next lift under the numbers. Log the set and that lift comes up. Nothing on the last set of the pair or on a single lift.
- A plank or other timed set: START, the rim fills, the count is big, a buzz and gold at the target, and it keeps counting. PAUSE, then KEEP GOING or LOG SET. The logged seconds match the count. The screen stays on while it runs.
- CHANGE TIME under the timer, or a tap on the number, opens the wheel.
- Close Forge on the phone, open it on the watch: after five seconds "Your phone is not answering" and OPEN ON PHONE. Forge comes up on the phone and the watch carries on by itself.
- A set with no weight: the bezel changes the reps.

Gym review batch one (v5.439), not yet seen on the phone
- Week: the next workout glows with Start. It moves on when that one is finished, and nothing glows once the week is done.
- Swap an exercise: "You do these" is first, with your last set for each.
- Tap the dark above any sheet: it closes. A question stays. A changed number asks first. With the keyboard up, the first tap only drops the keyboard.
- Quick timer opens at the time you used last.
- Superset partner list reads "160 lb × 8". Settings has a Credits link at the bottom. Delete Pump Day is under Start.

Gym review batch two (v5.440), not yet seen on the phone
- Swap a lift: a blue strip across the top of its card says "Instead of" and the planned lift. The weight boxes start at the weight you last used for it.
- Quick timer: two barrels, minutes and seconds. It opens at the last time used, never goes under 0:15 or over 10:00.
- Pump Day is out of this release: no card in Workout Vault, no message about earning one, nothing in Settings, not on the watch. The Pump Day checks above are parked. Old Pump Days still show in Workouts finished.

Gym review batch three (v5.441), not yet seen on the phone
- Swap a lift, then open another one: the folded row says "Instead of" and the planned lift under its name.
- Tap a day's date: the workout there has a Start button. Resume if it is under way, neither if it is finished.
- After the last set: Finish workout, Add a note, Add one more exercise. The X goes back to the workout.
- Swap list: "Back to" the planned lift is there only when something is swapped.
- What used to be called Scrap heap is Deleted workouts.

Gym review batch four (v5.442)
- Settings, Your data has no Copy my history row. Settings, Preferences has no two weeks text.
- What do you have has no line under the title. Workout settings says Which day.
Start after moving the week (v5.443)
- Move a workout onto a day that has passed. Start stays on the next workout from today on.

Level up right after the lift (v5.444)
- Finish a lift with every goal met: the button shows over the timer, the pick saves, Undo works, and the finish does not ask again.
- Log the next set without tapping it: the button goes away and the finish still lists it.

Level up picker in two boxes (v5.445)
- Open the picker: You did in one box, Next time in the other, barrels inside the box, Done in view.
- Switch Weight and Reps: the sheet does not jump. Fold or unfold with it open: no empty gap.
- Tap a set's own weight: that sheet has no boxes and looks as it did.

Walks and workouts share one card (v5.447)
- Workouts finished: a walk looks like a workout, icons line up three across, every card on one line (v5.448).
- Open a walk: time, distance, pace, steps, heart, calories. A synced walk shows when it started, a typed one does not (v5.448).
- Tap a day with only a walk: only that walk stays. Whole week brings the rest back.
- Open a walk, go back with the arrow and with the phone's back button: same spot in the list.
- Settings, Your data, Rewind to a day: the question names how many workouts and walks come off.

Weeks, sounds and a new weight (v5.468)
- Setup, any goal, 30 and then 60 minutes: the longer week has more lifts or sets, and every card says no more than the time picked.
- Setup, Build muscle, three days, 45 minutes, a gym: one of the three days has a calf raise (v5.469).
- Setup, Get strong, one day, 60 minutes, a gym: the day has a calf raise. With 30 minutes it is squat, bench, row, deadlift and plank (v5.470).
- Settings, two week program, on a narrow phone: the flip button is a line of its own and the week does not slide sideways (v5.470).
- Setup, two days: Full Body A and B. Four days: Upper A, Lower A, Upper B, Lower B. Five days: Push, Pull, Leg, Upper Body, Lower Body, with no letter.
- Get strong, four days, new after a break: Leg Day, Bench Day, Hip Day, Press Day, because machines lead them.
- Forge it for me, Dumbbells, Leg day: only leg lifts and the middle.
- Open a workout and log two bests quickly: the sword rings once, not on top of itself. Two bests a few seconds apart ring twice.
- Log a best from the watch with the phone in a pocket: the phone stays quiet.
- Three sets at 100, 100 and 90: change set 1 to 110. Set 2 follows, set 3 stays at 90.

Barrels, sets and goals (v5.467)
- Flick a barrel in the builder and in the weight sheet: it rolls once and stops. It never clicks back a number. Pull it, stop, let go: it stays on that number.
- Builder: change the weight of set 1, then the reps of set 2. Only those two numbers changed.
- Builder: tap the rest number in the middle of its barrel. It opens as 1:30. Type 2, 0, 0: it reads 0:02, 0:20, 2:00.
- Builder: hold a set, the same small sheet as on the workout.
- Reopen a workout finished today where a set or a lift was added just for today: it is there.
- Tips, show them again: Pyro carries the workout three days over, it lands with sparks, the day it came from is empty, he dusts his hands, and at YOUR TURN the week is back as it was. Touch the screen while it stands on the new day: the week is back and the touch still counts.
- Setup has three goals, each with its picture.

The watch looks like the phone (v5.466, watch 1.57), not yet seen on the watch
- The week: one day in the middle, the seven days and the Vault round the edge. Turn the edge to the right for the next day, swipe, or tap a circle.
- Each circle has the body part that day trains. Done is green with a check, a rest day is dashed. Two workouts on a day are one picture cut on the diagonal, and a tap on that day again shows the other one.
- START is on today, and on any day still to do. With a workout running it says CONTINUE and stands on that day.
- Tap the picture: the lifts of that workout. A finished day lists what was done, like "3 sets, 145×9".
- A workout under way: the ring round each lift fills set by set and turns green when the lift is done. CONTINUE stays at the bottom.
- Set screen: the next number stands above and the one before stands below, on both drums. Pull down or turn the edge to the right for more. The orange drum is the one the edge turns.
- Tap the weight: two barrels, whole pounds and .0 or .5. Tap the half to flip it. 146.5 lands on the phone as 146.5.
- Log a set: one hammer, one anvil, the lift and its numbers, then the rest. A tap sends it away.
- CHANGE SET: every set has the phone's anvil button. Filled is done, violet is matched.
- Vault: tap the safe, then OPEN. Every saved workout with its picture.

The watch follows the phone (v5.464, watch 1.52 or later)
- With a workout open on both, type a new weight for the next set on the phone. The watch shows it within a second. The same for reps.
- Correct a set already logged on the phone, swap a lift, and add a set in the builder. Each shows on the watch without logging anything.
- On the watch open the workout list, then move a workout to another day on the phone. The week on the watch has it on the new day.
- Change the weight of set 1 on the watch and log it. The sets after it that had the same weight show the new one on both.

Supersets with the watch (v5.463, watch 1.53)
- Log set 1 of the first lift on the watch. The hammer hits, with that lift, its numbers and "Set 1 of 3", then the partner comes up.
- Beat a record on set 1 and do set 2 at the same numbers. New best shows once, for set 1. Set 2 still buzzes gold.
- Start the next round while the rest is still counting. The rest ends, and the watch shows the partner's set and no countdown.
- Hold a lift in a superset and add two sets to that one only. After the last shared round each extra set starts a rest.
- Swap a lift that has 4 sets planned. The new one has 4 sets too, and the count at the top reaches the end.
- Stand on the workout list on the watch and log a set on the phone. The ring on that lift fills one step.

The picks from review round 19 (v5.462)
- Settings, Learn, Show them all again, then go to the week. Pyro leaves his bubble, lifts the workout by its three lines, carries it to another day and back, and the tip says YOUR TURN. Touch the screen while he is at it: everything is back at once.
- Do the same for logging a set and for holding a lift.
- Replay the first run on a Thursday or later. The workouts drop in one by one, the first one up is A, and Pyro says the week is ready.
- Builder: tap a weight. Only that lift is lit. Tap Done and they all are.
- Plates button on a 135 lb barbell and on a 1,000 lb leg press: tall thin plates, and both ends of the bar can be seen.
- Settings, Your data, Rewind to a day: pick a day with a light. It goes back in about a second, says which day, and Undo brings today back.
- Settings, Your data: turn a switch on. Saving, then a check with the time. In airplane mode the Drive one says Not saved and Try again.
- Finish a workout and close the finish screen. One line says where it was saved.
- Add a walk: roll the minutes, or tap a number to type it. The card on top changes with it.

Adding a set in the middle of a workout (v5.461)
- Finish every set of a lift. When the next lift opens, hold the finished one. The builder opens on it, with no fire over it.
- Tap Add a set, Done, then the back arrow. The same lift is open, the new set glows and is the lit one, and the rest timer names the same lift.
- Change today's weight on a lift, log it, then add a set. The new set has today's weight.
- Swap a lift, log one set, hold it, add a set. The builder card says which lift stands in today, and the workout shows one more set.
- Hold a lift with your finger over where a set will be, then let go. No barrels open.

Settings and your data, tidied (v5.460)
- Settings, Your data: plain rows, no boxes inside boxes. Tap the words "Automatic backup": the switch slides and the row says when it saved.
- Settings, Learn: On and Off for hints. After a hint has been seen, "Show them all again" is there too.
- Buttons that do something (Turn rest alerts on, Connect to Health Connect, Replay the first run) look like buttons, not like a choice you did not pick.
- Rewind to a day: no CHECKPOINT tags. Go back a day, look, then rewind again to today: everything is there.
- Add a walk: tap Add with nothing typed. The minutes box lights up. The calendar mark in the date box can be seen.
- Month, tap a workout, Change: "Move to another day" has a calendar on it.

The builder sets a set on barrels (v5.459)
- Open a workout to edit it: it looks like the workout screen, with pounds, reps and rest in a row for every set and no icons on the page.
- Tap a weight: three windows come up, Pounds with its half in one, Reps, Rest, each with a small icon. Nothing overlaps.
- Turn the pounds: the set you tapped and the same ones under it follow. Stop on a number and let go: it stays.
- Tap a window and type with the keyboard up: the set stays in sight over the panel.
- Tap Add a set four times without moving your thumb: four new sets, and the panel is on the last one.
- Bin, then Undo: the set is back where it was. Leave the builder: the Undo note goes too.
- Quick timer: type 25 seconds, then roll: 25 is gone and only 0, 15, 30, 45 are left.
- Add two lifts: both light up for a moment.

A saved workout from the plus, the last time on a hook (v5.458)
- Tap the plus on a day with something in your Vault: three answers, the last one Use a saved one. Pick a workout: it is on that day, with Undo. With an empty Vault there are two answers.
- Hold an empty day: Use a saved one is in that list too.
- Add an exercise, pick a muscle: a lift you have done wears a badge under its name with the weight, the reps and the date. Swap a lift: the same badge, without the date.
- First run: I'm Pyro, the Heart of the Forge.

A weight barrel stays where you stop it (v5.457)
- Tap a weight. Turn the barrel, hold still on a number, let go: it stays on that number. Flick it: it rolls on.
- On a small phone, Done on the Weight sheet is in view without scrolling.

Drag with a plain pull, Pyro asks, lifters, exact timer (v5.456)
- Workout Vault: put a finger on a workout's three lines and pull right away, no waiting. It lifts, the Vault slides away, the day under it lights up. Let go on a day: it lands with sparks and says which day, with Undo.
- Pull one between two workouts on the same day: a lit line shows where it will go. Over a day with 3 workouts: red, and it goes back.
- Hold anywhere on a workout until its menu opens, then move: the menu closes and the workout comes along. Let go without moving: the menu stays.
- Tap the lines: the workout hops and nothing opens.
- First run, Forge me a week, the plus on an empty day: Pyro asks at the top, answers under him, the phone's back button goes one question back.
- Add an exercise, Chest: every row has a lifter moving. Tap a few: no blinking. Type curl: OTHER MUSCLES.
- Quick timer: tap the seconds, type 25, Start says 1:25. Open it again: still 1:25. Spin a barrel: it goes back to 15, 30, 45.

Drag a workout to a day under the edge (v5.455)
- On a small phone, or with two workouts on a few days: hold a workout by its lines and take it to the bottom edge. The week comes up and Saturday can be reached. The top edge does the same the other way.
- On a phone where the whole week shows, nothing scrolls.

Moving a skipped workout with animations off (v5.454)
- Settings, Animation, Off. Go back a week, Move to this week on a skipped card: the seven days and Add to which day? are there. Tap a day and it lands.

Building a workout, tidied (v5.453)
- Plus on an empty day, I'll build it: the cursor is in the name. Create with no name: the field lights up. Type a name, press Enter: it opens with Add an exercise in orange.
- Add an exercise, search for something that is not there: New exercise carries your words into the name.
- Superset two lifts: the sheet is headed by the lift. The purple label sits right beside the lines.
- Duplicate, then Undo: the copy is gone. Move to Workout Vault, then Undo: it is back on the same day and place.
- Fill the Vault to 10 and move one more off the week: it says the Vault is full and the workout stays where it was.
- Vault, plus: Forge me a week and Forge me a workout have different pictures. Forge me a workout asks the day on seven tiles.
- Vault, Forge me a week, finish: it says how many workouts and Open the Vault opens it.

Plates on the lift, a button that empties, one question (v5.451)
- Open a barbell or plate machine lift: the bar sits over the sets. Log a set at another weight: the plates change. Tap the bar: that set's weight opens.
- Plates button: the bar folds away, and it is still away after you close and open Forge. Tap again: it is back.
- Weight sheet: both ends of the bar. Try 185, 495 and 1000: the numbers stay readable and nothing runs off.
- Hit every goal on a lift: the button starts full and empties to the left in five seconds, then waits on the lift. Lock the phone: it stops.
- New lifter: nothing about level ups in the first week. After that, once: Should Forge tell you when to change a weight. Yes shows level ups and level downs, No turns both off with Undo (v5.476).

Level up button and the off switch (v5.450)
- Hit every goal on a lift: the button shows. Wait five seconds: it moves to the finished lift as Ready to level up. The lift you are on does not move.
- Lock the phone while it is up: it stops and goes on when you come back.
- Settings, Preferences, Level ups, Off: no arm on the week, no tag, no button, nothing at the finish. On brings them back.

Final check, part 1 (v5.449)
- Finish a workout and tap the figure to skip the film: Pyro speaks right away.
- Rest sheet on a group of three: it says circuit.

Still to build, last on the release list
- Pictures behind the workout cards, one for each workout, with the heart one for cardio. See them before they go in.
