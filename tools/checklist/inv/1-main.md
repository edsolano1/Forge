## Launch screen (splash)
How to get there: Open the app cold. It plays before everything else.
- The anvil film plays: a sword strikes in the coals, then the word Forge, a short rule and one random tagline appear.
- Tapping anywhere on the launch screen skips ahead, but it still waits for the hammer strike to land before handing over.
- The launch screen ends by fading out, then the week board arrives with a short staggered entrance.
- Nothing speaks over the film. Any automatic question (new week, finished week, backup nudge, Drive offer, lower targets offer, level ups left for later) waits until the launch has been gone for about a second.
- Only one automatic question appears per app opening, and none appears while a sheet is open or a workout is running.
- With Motion set to Off the film and entrance animations should be skipped or shortened (check).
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
- If either answer was Yes, a second screen "One thing before you start" appears advising to show the plan to a doctor or trainer, with an Understood button ("Take me to the start"). Back from it returns to the question screen.
- If both answers were No, Continue goes straight to the start question.
- The start question "Where do you want to start?" shows Pyro with a speech bubble: "I'm Pyro. I keep the fire going while you train. Where do we start?" The words type out letter by letter with little blips and his mouth moving.
- Choice one "I know what I'm building / Start with an empty week" closes the welcome and lands on an empty week board.
- Choice two "Build one for me / Answer a few questions, get a week" opens the setup wizard.
- Choice three "I have a backup / Bring your history back from a Forge file" opens the restore file picker. Cancelling it leaves the welcome standing.
- Phone back from the start question returns to the two safety questions with the answers still lit.
- Each card shows its own drawn picture and presses visibly.

## Setup wizard, "Build one for me" (ez)
How to get there: Welcome choice two, or Saved workouts then "Forge me a week" (builds into Saved instead of onto days).
- A back arrow sits top left and a row of progress dots fills as you move through the questions.
- Back arrow on the first question returns to the welcome, or, if opened from Saved workouts, simply closes to the board.
- Back arrow on later questions steps back one question, skipping any question that was skipped going forward.
- Every question shows its title, an optional grey line, Pyro with a typed out speech bubble, then big picture cards with a bold name and a small description.
- Tapping a card lights it and animates its picture for a moment (about a third of a second) before moving on. With Motion Off it moves on instantly.
- Rapid double taps must not advance twice or build twice.
- Question 1 "Have you followed a training plan before?" Answers: Never, Less than 6 months, More than 6 months. Pyro says: "No wrong answers here. I just need to know where you're starting from."
- Question 2 "Do you know the weights you normally use?" Grey line: "Roughly what you use on your main exercises, without checking anywhere." Answers: No I don't track, For a couple of lifts, Yes for most.
- Question 3 "The last three months, honestly?" Answers: Not training right now, On and off, Twice a week or more.
- Question 4 "How many days a week?" Answers: One day, Two days, Three days, plus Four days and Five days. A beginner (the three experience answers add to two or less) only sees One, Two and Three.
- Question 5 "One week, or two that alternate?" has a grey line explaining A B A and B A B. Answers: One week, Two weeks (gets a second board to flip to). It is only asked of someone with more than six months of experience who is training now. Everyone else silently gets one week.
- Question 6 "How long is a session?" Answers: 30 minutes (big lifts only), 45 minutes, 60 minutes (everything including a burner at the end).
- Question 7 "What do you train with?" Answers: A gym, A barbell at home, Dumbbells and a bench, Just dumbbells, Nothing but a floor.
- Question 8 "What is it for?" Answers: Get strong, Build muscle, Lose weight (paired exercises, cardio finisher, daily walk), Just get moving (lighter, shorter, daily walk). Pyro says "Last one. Tap it and I'll forge your week."
- Tapping the last answer builds the week. The wizard closes, the board shows the new workouts on the right days, and a forging sound plays.
- No separate forging animation or film was found in the wizard code. The only thing that follows is the sound and the "Your week is forged" popup after about a second (the popup is an overlay, covered by others). The owner should confirm whether a film was expected here.
- Building twice (double tap, or tapping a different goal quickly) must not create duplicate workouts.
- A one day week, Lose weight and Just get moving each also add a "Power Walk" workout into Saved workouts.
- Choosing Two weeks creates a second board, and the board shows a "Flip to week 2" button.
- Opened from Saved workouts, the built week goes into Saved workouts (blocked with a message if Saved is nearly full) and the days are untouched.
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

## Week board (weekCards, weekLabel, weekFlip, pwDots, pwBack, pwSum)
How to get there: Home screen, Week selected.
- The label above the board reads "Your Week" on a one week program.
- On a two week program the label reads "Week 1, this week", "Week 2, next week" and so on, and the board takes a cooler look on the other week.
- On a two week program a "Flip to week N" button sits beside the label. Tapping it folds the board over to the other week without jumping the page, and a sound plays.
- Seven day boxes are listed, Sunday first. Each has a left column with three letters over the date number.
- Today's column is lit and its box glows.
- A day whose workouts are all finished goes cool and dim.
- Tapping a day's left column (letters and date) opens that day's sheet.
- A completely empty board shows a line "Tap + on any day to fill it. Saved workouts, at the bottom, can forge you a whole week." and each empty day reads "Add a workout" with a plus.
- Once any workout exists, empty days show only a quiet plus and a small REST button.
- Tapping the plus on a day asks "What goes on it?" with I'll build it or Forge it for me (day builder popup is an overlay).
- Tapping REST turns that empty day into a rest day with a short vibration and tick. The rest day then shows as a slim rest row with the rest label.
- Three or more earlier workouts left open shows one calm line, "Three workouts from earlier this week are still open. Any of them, any day." and the Skipped tags are hidden.
- A workout card shows its name, any pills, and a three line drag grip on the right.
- Pill "Resume 3/12" shows on a workout with sets logged but not finished.
- Pill "Done" (themed word) plus a stamped seal appears on a finished workout.
- Pill "Skipped" appears on a past day's unfinished workout (still doable any day this week).
- A gold up arrow appears on a card when a level up is ready, and tapping it opens the level up sheet without opening the workout.
- The next workout up gets a glow.
- A workout marked Optional shows the word Optional under its name. A rest day card shows the user's rest label instead.
- Tapping a normal workout card opens the workout session screen.
- Tapping a finished card asks "View workout" (reopens with sets ticked) or "Do workout again" (starts fresh).
- Pressing and holding a workout card for about half a second (not on the grip) vibrates and opens that day's sheet.
- Pressing and holding a card on the Saved shelf opens its own action menu (Edit, Duplicate, Send, Delete and so on).
- Pressing and holding the three line grip for about 0.4 seconds picks the card up (vibrates). Dragging then moves it between days or into Saved (Saved only while that sheet is open). Releasing without moving does nothing.
- While dragging, the target day lights up. A day that already has the maximum workouts refuses the drop with a message, and the card goes back. A placeholder slot shows where it will land and slides.
- Dragging a card into a day above or below another sets its order within the day.
- Dragging the "Last week" card moves it to another day for this week only. It cannot go to Saved.
- A "Pump Day, OPEN" card appears at the top of the board while a Pump Day session is in progress, with a Resume pill and tap to continue.
- A "Last week" card (pill "Last week") appears on a day when "do it today" was chosen on the new week question. Tapping it asks Start it or Let it go. Let it go shows an Undo toast. A finished copy shows Done.
- A "This week only" card (pill) shows a workout added just for one date from the calendar. Tapping it opens it, or, on next week's board, shows a note that it is planned for next week.
- A "Bonus" card (pill) appears on a day when a workout was finished that the plan did not carry. Tapping it opens that session in Workouts finished. Holding it offers Open the session and Save this workout.
- On a two week program the other week's board is a plan only. Check what tapping a card does there (progress and Skipped states are not shown).
- Swiping the board sideways (right for earlier, left to come forward) moves between this week and up to two years of past weeks, with the board sliding off and the next one sliding in. Swiping is ignored mid card drag. A hold is cancelled by a swipe, and a swipe does not also tap a card.
- Small dots beside the label show position (five at most) and tapping a dot jumps to that week.
- A past week board shows its dates, finished sessions with sets, time and records, "Missed" for planned days not done, and REST for empty days. It cannot be edited. Tapping a finished day opens that session in Workouts finished.
- A summary line under the label on a past week reads like "Dec 6 to Dec 12, 3 of 4 done, 38 sets, 2 records".
- A "Back to this week" button appears while looking at a past week. The flip button is hidden then.
- Moving a card or drop on the wrong week should not be possible.
- Weeks from before the plan was remembered show finished sessions and no Missed tags.
- The week reset and the end of week question appear automatically (popup, covered by others).

## Month calendar (monthBox, cmMonth)
How to get there: Home screen, tap Month.
- A header shows the month name and year with previous and next arrows. Arrows disable at the earliest month with history and twelve months ahead.
- Swiping sideways on the grid changes month.
- Weekday letters S M T W T F S head the grid, and each date is a tappable square.
- Finished days show a tick and a short workout name. Planned days show a short name, with a plus when more than one.
- Today is ringed and the chosen date is highlighted.
- Tapping a date selects it and shows its panel below with the full date, and "Today" if so.
- A past date lists finished sessions (name, sets, time, records, Done pill). Tapping one opens it in Workouts finished.
- A past date from a kept plan shows "Missed" for undone planned workouts.
- A past date with nothing shows "Nothing that day." A future date with nothing shows "Nothing planned."
- A planned workout row shows "About N min" and, if only for that day, "this day only". Past days this week say "Not done yet. Do it any day this week."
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
- Two plates sit side by side: "Saved workouts" (themed "Kept pieces") and "Workouts finished" (themed "Pieces finished"). The first opens the Saved workouts sheet and the second opens Workouts finished.
- Below them in faint text is the app name and version number.

## Workout session screen (session)
How to get there: Tap a workout card on the board, Resume pill, a Saved workout, Start in the calendar, or View workout on a finished card.
- The screen slides in. The header has a Back arrow, the workout name, a status line under it, a progress ring, a quick timer button (stopwatch icon) and a gear (Settings).
- The Back arrow leaves the session and returns to the board. Sets already logged stay saved. A workout opened and never touched leaves nothing behind. The rest timer keeps running on the board.
- Phone back does the same.
- The status line reads "0 of 12 sets" before starting, then "N of M sets" with an estimated time in minutes left once under way. A reopened finished workout reads "Finished today" or the weekday first.
- The progress ring fills as sets log, shows "3/12" in the middle and turns full colour when all sets are done.
- The quick timer button opens the quick timer sheet (overlay).
- A reopened finished workout shows its previous sets ticked and locked if from an earlier day (tapping one says "That set is already saved. It stays as it is." and the first new set asks where it will be saved).
- Exercises show as stacked cards but only one is open at a time. The others fold to a single line showing name and a summary (the plan like "3 sets, 135 lb × 8", then "1 of 3", then "Done").
- Tapping a folded card opens it and folds the previous one, with a smooth fold. The wrist and notification follow the open lift.
- When the last set of a lift is logged the card gets a stamped anvil seal with sparks and a small shake, then folds and the next unfinished lift opens and glows briefly, scrolling into view. If none are left ahead it goes back to a skipped one.
- An open card shows a drag handle, the exercise name, the plan summary, and small tools: a level up arrow when a raise is ready, a how to book icon when instructions exist, and a three dot More button.
- The name shows a gold SWAPPED tag when the exercise was swapped.
- Under the name are small links: How to (instructions or an outside link), Note, and History (only once you have logged it before).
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
- A foot line under the sets shows the rest (hourglass icon, for example "Rest 90 sec") on the left and "Best 185×5" with a cup icon on the right. The record only shows once you have one.
- Inside a superset the rest line reads "Straight to the next. Rest comes after the round" for all but the last exercise, and the last one shows the rest "after the round".
- A superset shows a section title with a chain icon (lettered A, B when there are several) and its exercises grouped together. The rest timer starts only after the last exercise in the group.
- Section titles like "Straight sets" appear once above their exercises.
- Pressing and holding an exercise card body (not a button or box) for half a second vibrates and opens the exercise edit sheet (sets and rest, changed for today only or for good).
- Pressing and holding the three line handle for half a second then dragging reorders exercises. The list collapses so the picked block can be moved, a line shows where it lands, and the list auto scrolls near the top and bottom edges. Letting go saves the order.
- The three dot More button opens a menu: History (only if there is one), Your note, Swap this exercise, Edit this workout.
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
- If nothing is logged for five minutes after the rest ends, a "Still there? Your workout is open." alert sounds and buzzes and a notification is posted.
- After a break away from training, a "Back after a break" ease in question appears about half a second after opening. A Reforge question appears if lifts came up well short last time. A level up question appears if raises are ready. Only one appears.
- Opening a session never shows a hint over the new workout until it has settled.
- A session auto closed after four hours or after midnight and left idle files its sets into history.
- Screen scroll resets to the top when a fresh workout opens.

## Rest timer pill (timerPill)
How to get there: Appears at the bottom of the session screen after logging a set that has a rest. It stays while you peek at the board. It is hidden when no session screen is open.
- A flame animates in the pill and burns down as the rest runs out.
- The pill shows a countdown like 1:30, a minus 15 button, a plus 15 button and a Skip button.
- A line shows "Up next: Exercise, set 2 of 3, 135 lb × 8".
- Minus 15 and plus 15 move the clock (minimum one second left) and also move the Android alarm and notification, and the watch. Plus 15 flares the flame and plays a higher tick.
- Skip ends the rest at once and cancels the alarm, notification and watch chip. Logging the next set also ends the rest.
- When the rest ends the pill shows GO, rings, plays the rest bell and vibrates, then repeats once shortly after. Backgrounded, a notification and a train of buzzes alert instead.
- GO hides about four seconds after the app is in view, and at once if the app was away more than a couple of seconds, or ten minutes later.
- Returning to the app after a rest already ended just removes the pill quietly.
- First rest ever may ask for notification permission once (system prompt).
- The rest notification shows a live countdown and has plus 30 and Skip buttons that act on the timer.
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
- Hints do not appear over the launch, welcome, wizard, builder, a popup, the sandbox, or off screen targets. They hide when you leave their screen.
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
- Sandbox banner: when the sandbox is open a bar at the top says "SANDBOX · nothing here is saved" with a Leave button. Leave throws away the sandbox and restores the real week and library, and closes any open welcome or wizard.
- Most notes ("That day is full", "Saved workouts is full at N", "This workout has a session open with sets in it. Finish it first.") use a small popup with an OK button (overlay, covered by others).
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