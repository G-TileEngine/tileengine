# AI helper rule

Intended repo path: `docs/maker/ai-helper-rule.md`.

Status: **ruled 28 Nov 2026 London.** The CEO set this rule in the Chief Of Staff's chat. It applies to every editor in the maker. The AI helper itself is a later layer and is not scheduled.

## The rule

Every editor in the maker is a form that saves plain data. The engine is what runs that data. The person is not writing a script.

That covers the stage editor (the map), the unit editor, Sprite Studio, the Effect Designer, the bake recipes in `tools/art-bake/`, a future quest board, the House builder, and any editor added later.

The data is checked against what already exists. For example, a bake recipe is refused if it breaks the palette.

A future AI helper for each editor fills in the same form from a plain prompt. Both the hand editor and the AI write the same kind of record. The AI can only do what the hand editor can do. The person can open the result afterwards and change it by hand. The AI edits data; it does not take over the game.

## Why

The prototype had a basic version and an advanced version of the stage maker and Sprite Studio. Basic still had a learning curve, and it limited what a person could really do. An AI helper means someone can prompt the editor to do things, so long as those things already exist in the engine.

## How it works

By hand, a person fills in a form the way they place a barrel. Those answers are saved as records. One request can add a short chain, the same way one request can place a whole area. Underneath it is still a list of records, not a story pasted into the game.

Example: "Add a quest to bring the shrine keeper ten blossoms from the grove by the river" becomes one quest record: the keeper is the giver, the objective is ten blossoms, the place is that grove, and the deadline, the tier and the reward are whatever the form allows. The roadmap's quest board (step 19) has a deadline, a tier and an optional run. The overhaul plan lists Quests 19 as a later ☰ row (`docs/maker/ux/maker-overhaul-plan.md` L28).

If there is no grove, no keeper and no blossom, the quest is refused until those are placed. The same check applies to every editor: the AI is refused when what it refers to does not exist yet.

The AI cannot invent a new kind of victory the engine does not know, and it cannot hide extra rules in the quest text, or in any other free-text field. If the hand editor has no field for something, the AI cannot add it either.

After the AI writes a record, the person can still open it and change a number, a deadline or a reward, just as they would if they had filled in the form themselves.

## For later guides

Each future editor guide should:

- define its form as data
- say how that data is checked, including that it names only things that already exist
- give the AI no capability that exists only on the AI path

This rule changes nothing in the current build order. The overhaul plan still runs F2b after ART1b, then ART2 (`docs/maker/ux/maker-overhaul-plan.md` L87). ART1c is proposed after ART1b and before ART2; until the CEO rules where it sits among F2b, that order stands (L89). ART1c, F2b and the steps after them are unchanged.
