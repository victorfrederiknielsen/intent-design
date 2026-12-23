# Intent design system

The design system of Intent, an app that keeps what you want, how it works and what is next. It is made of goals, relations and parts. It has no fixed colours: a theme gives a few values and everything else follows from them.

Open `index.html` in a browser to read the guide. To compare typefaces, add `?try` to the address: every page then wears another set.

## Use it in an app

Add this repository as a submodule, so the app stays on a version until you move it:

```sh
git submodule add https://github.com/victorfrederiknielsen/intent-design.git design
```

Then load `system.css`, React 18, and `components.js`, which gives you `window.Intent`. There is no build step. A theme is a handful of CSS variables; make one on the Themes page and copy it. Keep its `color-scheme` line: raised parts use it to know a dark theme.

| File | What it holds |
| --- | --- |
| `theme.js` | The relations between colours, the pairs that must stay readable, and the themes |
| `system.css` | The same relations as CSS, and the look of every part |
| `fonts/` | IBM Plex Sans, Serif and Mono, under the licence in `fonts/OFL.txt`, so an app works offline |
| `components.js` | The parts, in React, and the icons |
| `content.js` | The words of the guide: goals, foundations, a page for each part, and the draft screens |
| `site.js`, `site.css`, `index.html` | The guide itself. An app does not need them |

## Review with it

`.claude/skills/intent-design-review` is a Claude Code skill that checks a screen, a part or a diff against this system. It reads the rules from the files above, so it cannot fall behind them. Here it works as it is: ask for a design review. In an app that has this repository as the submodule `design`, link it once:

```sh
mkdir -p .claude/skills && ln -s ../../design/.claude/skills/intent-design-review .claude/skills/intent-design-review
```

## Change it

- Start from the goal a change serves. If no goal fits, talk about the goal first.
- Say how a value relates to the theme or to the thing beside it. Never write a fixed colour in a part.
- What people read is square, flat and still. Only what their hand can use is rounded, raised and moves. Use the shadows and corners of `system.css`, never your own.
- A new part gets its own page in `content.js`: its goal, what it is for and not for, how it relates, and how everyone can use it.
- If you change a relation in `theme.js`, change the same line in `system.css`. The check fails when they differ.

```sh
npm install && npx playwright install chromium
npm run check
```

The check measures the contrast of every theme, tries what the parts promise in a browser, and opens every page at three widths.

## Still open

- `Path` and `Decision` are first proposals. The screens in `content.js` are drafts.
- `Dialog`, `Menu` and `Palette` are the surfaces only. Holding focus, arrow keys and Escape still have to be added.
