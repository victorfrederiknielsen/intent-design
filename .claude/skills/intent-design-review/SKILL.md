---
name: intent-design-review
description: Reviews UI against the Intent design system - its goals, relations and parts - and reports findings with evidence. Use when a screen, component, theme or diff built on intent-design is added or changed, or when asked for a design review, a design system check, or whether something follows the system. Also reviews the guide itself. Not for code correctness, or for inventing a new look.
---

# Intent design review

Checks that a screen or part does what the Intent system says. The rules are not in this file. They are in the design repository, and the scripts read them from there, so a review always uses the version that is checked out.

`$SKILL` is the folder of this file. The design repository is three folders up, also when it is a submodule of an app.

## Process

1. **Settle what is reviewed.** Named files, a URL, or the current diff (`git diff --merge-base main`, plus uncommitted files). For "everything" in the design repository, review every page: goals, foundations, parts and screens.
2. **Read the rules.** `node $SKILL/scripts/guide.mjs` prints every goal. `node $SKILL/scripts/guide.mjs Row Status` prints the pages of those parts. Read the page of each part the work uses, and of each part it could have used instead.
3. **Scan the source.** `node $SKILL/scripts/scan.mjs <files or folders>`. `BREAK` is a broken rule, `LOOK` needs your judgement. Open each line before you report it.
4. **Measure what is drawn.** `node $SKILL/scripts/inspect.cjs <url> --out <empty folder>` opens the page at three widths and in several themes, measures contrast, names, shapes (rounded and raised only for what the hand can use), headings, overlaps, broken words and cut-off text, and saves pictures. Use `--guide` in place of the URL for every page of the guide. It needs `npm install` in the design repository. If nothing can be run, say in the report that the drawn page was not seen.
5. **Look at the pictures.** Open them: one wide, one at 390, one dark. Start with the person in the loop: find what an agent made on this screen, and check that it is there in full, easy to read, and beside what the person can decide about it. Go through the goals in the order the guide gives and ask of each: does this screen deliver the goal's sentence for the person using it? Scripts cannot judge the first thing on the page, repeated words, honest states, or what happens without being asked.
6. **Try what the page promises.** Each "For everyone" line of a part, and each "How" of a goal, is a claim. Test the ones the work relies on in a browser: refuse the copy, press Send and see where the focus goes, reload and see whether a bar stayed open, read the names at 390 wide.
7. **Try to refute each finding.** Read the rule's exact words again, and check that the part does not already handle it. Drop what you cannot tie to a rule and to a line, a measurement or a picture.
8. **Report** in the form below. Change nothing unless asked. If asked to fix, run the scan and `npm run check` in the design repository afterwards.

## Whose fault is it

- **The work** departs from the system: fix the work.
- **The system** has no answer, contradicts itself, or a part does not do what its page says: fix it in the design repository, with the part's page. Do not suggest a workaround in the app.
- `no:` examples in `content.js` are wrong on purpose. Do not report them. Report one only if it no longer shows the mistake it names.
- The README's "Still open" list is known. Mention an item only when the reviewed work depends on it.

## Weight

- **Breaks:** a person cannot read, reach or trust something, or a written rule is plainly violated.
- **Weakens:** the goal is still met, but less well.
- **Open:** the system does not say. Put it as a question, with your recommendation.

<report>
**Verdict:** follows the system | follows it after the fixes below | does not follow it. One sentence why.

**Seen:** what was read, scanned and looked at; what was not.

### Breaks
1. **What is wrong, in one line.** `file:line`, or page, width and theme
   Rule: the goal or part, with the words it breaks
   Evidence: the line, the measurement, or what the picture shows
   Fix: the smallest change, naming the part, prop or token. Say if it belongs in the design repository.

### Weakens
### Open

**Holds:** goals checked with nothing to report, by name only.
</report>

Number findings through all three groups. Leave out empty groups. One cause in many places is one finding with a list of places.

## Common rationalizations

| Rationalization | Reality |
|---|---|
| "The scan is clean, so it follows the system" | The scan sees values and names. Most goals are about words, order and trust, which only a reader can judge. |
| "It is only one hex value, and it matches the theme" | It matches one theme. In Butter or Blueprint it is a stain. |
| "This padding looks a bit tight" | That is taste. Name the relation it departs from, or drop it. |
| "No part fits, so a custom one is fine" | Then the system has a gap. Report it as Open, so the part is made once. |
| "The guide does it this way, so it is right" | The guide can break its own rules. Judge it by the goal's sentence too. |
| "The state is coloured, so it is clear" | Colour never speaks alone, and the word must say something the colour did not. |

## Red flags

- A finding without a rule, or with a rule quoted from memory
- General advice ("improve hierarchy", "add whitespace") that would fit any product
- A verdict without a picture having been opened, and no mention of that
- Scan output pasted as findings without the lines having been read
- A `no:` example or a "Still open" item reported as news
