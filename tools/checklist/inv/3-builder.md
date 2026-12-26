## Saved workouts shelf (savedOvl)
How to get there: the "Saved workouts" plate at the bottom of the home screen; also opens after you drag a card onto it, after a bonus workout is saved, and after the Pump Day reward ("Show me").
- Title reads "Saved workouts" (or the app's themed word) with a plus button and a close X at the top right.
- The plus button opens the "Add a workout" chooser (dfOvl).
- The X closes the shelf.
- A small hint, "Not part of the week. Open one whenever you want it.", shows only when at least one workout is saved.
- The Pump Day card is always first. It shows locked with a progress bar until a kind is earned, shows a level up arrow when ready, shows "Resume x/y" if open, and is hidden if the owner removed it.
- Tapping an unlocked Pump Day card opens it.
- Tapping a locked Pump Day card should explain how to earn it, and the three progress bars (upper, lower, full) should read correctly.
- Each saved workout is a card with its name, a grip on the right, and a pill: "Resume x/y" if started, "done" if finished this week, or a level up arrow if ready.
- Tapping a saved card opens that workout's session.
- Tapping the level up arrow on a card opens the level up sheet and does not open the workout.
- Holding a card (not on the grip) opens its menu (mkActOvl).
- Holding the grip about half a second then dragging lifts the card; the shelf closes and the card floats over the week, and dropping it on a day places it there.
- Dropping onto a full day should be refused and the card should return.
- Empty state: a "Forge me a week" card plus the line "Your own workouts sit here too, once you build one."
- Tapping the empty state "Forge me a week" card closes the shelf and starts the week forge wizard.
- Tip at the bottom: "Hold the lines on one, then drag it to a day."
- A "Scrap heap (n)" button appears only when something has been deleted, and opens the Scrap heap.
- Shelf cards should show done and resume states correctly and the shelf should refresh after anything moves in or out.
- Going over the 10 workout limit shows "Saved workouts is full at 10. Delete one first." wherever it can happen (taking a workout off a day, duplicating, calendar removal).
- Starting a workout or opening the builder from here closes the shelf first.

## Add a workout chooser (dfOvl)
How to get there: the plus in Saved workouts; the plus on an empty or non full day; "Add another workout" in a day's menu; "Forge it for me" and "I'll build it" on an empty day sheet.
- Heading is "Add a workout" with "Where does it come from?" (from Saved) or the weekday name with "What goes on it?" (from a day), plus a close X.
- Card "I'll build it" opens the new workout builder (to Saved, or onto that day).
- Card "Forge me a week" (Saved version only) closes this and opens the week forge wizard.
- Card "Forge me a workout" (Saved version only) asks "Which day?" with seven day buttons.
- In the day picker, full days show "full" and are greyed and dead; a free day closes the shelf and goes to the forge steps.
- Card "Bring one in" (Saved version only) opens Bring a workout in.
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
How to get there: the "Scrap heap (n)" button inside Saved workouts (only visible when something was deleted).
- Heading "Scrap heap" with a close X and the hint "Workouts you deleted. Put one back and it lands in Saved workouts." (hold)
- Empty state: "Nothing in it. A workout you delete waits here."
- Each entry shows the workout name, "Deleted today / yesterday / n days ago / date", and how many exercises it had.
- "Put it back" returns the workout to Saved workouts (never straight onto a day), closes the heap and shows "[name] is back in Saved workouts. Hold the lines on it, then drag it to a day."
- "Put it back" when Saved is full shows "No room for it" and changes nothing.
- A restored workout should keep its exercises and not clash with an existing one.
- "Delete for good" asks "Gone for good", then removes it and offers a 5 second UNDO bar that puts it back in the same spot.
- The heap keeps 20 at most, dropping the oldest.
- The count on the Scrap heap button should update after each action.

## Workout menu (mkActOvl)
How to get there: hold a week card, hold a saved card, hold a bonus card, the "Change" button or tapping a planned workout in the month calendar, or "Do workout again" from a locked card. Title is the workout name, and the same sheet has a close X.
- Week card hold menu in this order (each only when relevant): "Show the level up", "Lower targets", "Edit", "Duplicate", "Add another workout" (only if that day has fewer than 3), "Move to Saved workouts" / "Take it off [day]" / "Take it off the week", and "Delete" (only for your own workouts).
- Built in workouts have no Delete and no Move to Saved (the removal wording differs).
- "Show the level up" appears only if a raise was declined earlier, and reopens that sheet.
- "Lower targets" appears only if targets are out of reach, and opens the ease sheet.
- "Edit" opens the builder on that workout.
- "Duplicate" makes "[name] copy" in Saved workouts (not on a day); it is refused if Saved is full.
- "Add another workout" opens the Add a workout chooser for that day.
- "Move to Saved workouts" takes it off that day only and lands it on the shelf; refused with a message if a session is open on it.
- Saved card hold menu: "Do workout again" (only if locked this week, asks to confirm), "Show the level up", "Lower targets", "Edit", "Duplicate", "Send" (share the workout), "Delete".
- "Delete" from either menu asks "Delete [name]? It goes to the scrap heap, and sessions you already logged stay in your history." with Delete and Cancel.
- After delete a 5 second UNDO bar restores the workout, its day and its place.
- Delete is refused with a message if a session is open on it.
- Bonus card hold menu: subtitle "A bonus, not on this week's plan."; "Open the session" and "Save this workout" (only if not already kept).
- "Save this workout" sends it to Saved workouts and opens the shelf.
- Calendar version: subtitle shows the date; "Move to another day", "Set its days" (not for a one off day), "Take it off".
- Calendar "Move to another day" puts the calendar into move mode (see calendar section).
- Calendar "Take it off" asks "Take [name] off [date]?" with "Just this one", "Every [weekday]" and Cancel.
- A workout with an open session shows a "move busy" message instead of the calendar menu.
- Buttons are dead for a moment after a long press and then work.

## Workout builder screen (full screen, no overlay id; id "make")
How to get there: "I'll build it" from a chooser or an empty day, the plus in Saved workouts, "Edit" in a hold menu, the calendar "Make a new one", or editing a session's exercises.
- The header has a back arrow, a title following the workout's name (starts "New workout"), a subtitle ("Give it a name" while creating, then "n sets"), and a "Workout settings" button once the workout exists.
- Stage 1 (creating): a "Name" field, a "Where it lives" note ("It goes on [day]." or "It goes to Saved workouts."), and "Create this workout".
- If the builder was opened from the bare entry with no day chosen, "Where it lives" shows eight tiles: seven weekdays and SAVED.
- Weekday tiles show "Free", "n on it" or "Full"; a full day says "That day is full. Move something off it first." and cannot be selected.
- Tapping weekday tiles toggles several days; tapping SAVED clears them all.
- On an existing workout, tapping a day tile places it right away, and refuses if a session is open on it.
- "Create this workout" with no name shows "Name the workout first. It goes on the card."
- After Create the screen moves to the work list and the workout is already saved.
- Back arrow before creating, with a typed name, asks "Leave without creating?"; after creating it just leaves, since changes save as you go.
- Back arrow from Workout settings returns to the work list.
- Workout settings screen: Name field, a "This workout" row of toggles, the day tiles, "Done", and a red "Delete workout" (own workouts only).
- Toggle "Mark done / Done this week" marks the workout finished for the week without logging; tapping again undoes it.
- Toggle "Required" is ticked by default; unticking makes the workout optional, and re ticking restores it.
- "Duplicate" (own workouts only) makes a copy in Saved.
- Work list: heading "The work"; empty state "Nothing here yet. Add your first exercise."
- Each exercise card shows a grip (not shown when inside a superset), the name, and a remove (bin) button.
- Dragging the grip reorders; a superset or circuit moves as a block.
- Removing an exercise with typed numbers or logged sets asks "Remove [name]? Its sets go with it." with Remove or Keep.
- Any removal shows a 5 second UNDO bar that restores the exercise and its superset links.
- A dropdown on each exercise chooses what a set counts in: Weight and reps, Reps only, Seconds for lifts; Minutes, Calories, Seconds for cardio.
- Changing the unit resets the numbers to a sensible starting value (45 sec, 20 min, 200 cal, 10 reps).
- Assisted machines show a tag "assisted, less is more".
- Each set has its own line "Set 1, Set 2 ...", with weight and reps boxes for weight work or one box with a unit word for other kinds.
- Weight box is limited to 2000 and reps to 999; negative or zero reps are corrected.
- Each set has a clock button for its own rest (shows "none" or a time like 1:30); tapping opens minute and second boxes (0 to 30 min, 0 to 59 sec) with OK.
- A minus and plus stepper under the sets changes the set count from 1 to 12 (minus is disabled at 1, plus at 12); plus copies the last set.
- A "Superset" button on each exercise not already in a run opens the superset picker.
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
- Tapping a tile slides to that muscle's lifts and the title becomes the muscle name; Arms, Legs and others show a row of picture chips with "All" first, to narrow further.
- "All N lifts" link under the tiles shows every lift.
- "New exercise of your own" link (also at the foot of every list) closes the picker and opens Add your own exercise; it is not offered when adding to a live session day ("built" mode).
- The list has "YOUR RECENT LIFTS" (with "LAST weight x reps · date") and "EVERYTHING ELSE · A TO Z"; with nothing recent the heading is "A TO Z"; no matches shows "NOTHING MATCHES".
- Lifts you have not done show "starts [first set]"; lifts already in the workout show "Already in this workout".
- Tapping a lift ticks it; tapping again unticks; several can be ticked at once. In the builder, lifts already in the workout can still be ticked again; in other modes they are locked.
- Custom exercises show a pencil that opens them for editing, without ticking the row (builder only).
- Bottom bar reads "Tap lifts to add" (greyed) until something is ticked, then "Add N".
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
- A folded "ADVANCED muscle and equipment, both optional" row with a caret; opening shows a Muscle row of chips (pick one, tap again to clear) and a "What it needs" row of equipment chips (pick several), plus a footnote about tagging.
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
- Title "Run [exercise] with", plus the line "They run back to back, sharing one rest at the end. Pick as many as go round before you are back at the start."
- Lists every other exercise in the workout with its first set line; ones already in another group are greyed with "Already running with another".
- Tapping a row ticks it with a check mark; tapping again unticks.
- Empty state: "Add another exercise first. There is nothing to run this with yet."
- A seventh pick is refused with "A superset holds six at most. Save the rest for the next one."
- The green button is hidden until something is ticked, then reads "Superset them" (one pick) or "Make a circuit of N" (more).
- Confirming moves the picks to sit directly under the first exercise, links them, and the builder redraws with a group header.
- "Cancel" closes with nothing changed.

## Bring a workout in (bringOvl)
How to get there: "Bring one in" on the Add a workout chooser (which is on the plus in Saved workouts).
- Title "Bring a workout in" with "It lands in Saved workouts, ready to put on a day. Your week, your logs and your records are untouched."
- A "Just tap the file" explainer shows only when the app can be handed files by the phone, otherwise it should not show.
- "Find the file myself" opens the phone file picker for a workout file (json).
- "Paste a code" switches to a paste view with a large text box "Hold here and paste", plus "Bring it in" and "Cancel" (Cancel goes back to the list).
- "Bring it in" with an empty box shows "Nothing pasted"; a bad code shows "Could not read it"; a good code closes the sheet and asks "Add N workouts?" naming up to four, then adds them to Saved without changing existing ones.
- "Send my week instead" asks whether to send as a file or as text, and does the share.
- A file with no workouts shows "That week has no workouts in it."
- There is no close X on this sheet; the only way back from the first view is the dark area or hardware back (check this).

## Reforge / eased target question (rfOvl), GONE since v5.475
How to get there: appears by itself when you start a workout whose lift was lighter than planned last time (and again today), or when planned targets sit well under what you lifted, only when nothing else is open and not in the tour.
- Title "Reforge" with the exercise name, or "N exercises" when several are affected.
- An animation: a cold sword is struck into the coals and heats from the tip (about 2.5 seconds); tapping the sheet skips to the question. Reduced motion or a calm setting skips straight to the question.
- A sentence starting "We noticed..." explains what happened and offers a choice.
- Single exercise shows old weight, an arrow and the new weight with the unit.
- Several exercises show a list, one row per exercise (name, old weight, arrow, new weight).
- Main button reads "Drop to [weight]", "Change to [weight]", "Move to [weight]" or "Drop both / all N" and writes the new targets.
- Second button reads "Stay at [weight]" (or "Stay where I am") and remembers the choice so it is not asked again for the same session.
- A note "Level ups bring it back up, one small step at a time." shows except when every row is a raise.
- Afterwards the home screen and any open session refresh, and a level up sheet may follow after a short delay.
- Assisted machines word things as help rather than weight.
- Closing the sheet should stop the animation.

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
- Taking it off every weekday sends it to Saved, or refuses if Saved is full.