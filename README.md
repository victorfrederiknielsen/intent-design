# Intent design system

The design system of Intent, an app that keeps what you want, how it works and what is next. It is made of goals, relations and parts. It has no fixed colours: a theme gives a few values and everything else follows from them.

Open `index.html` in a browser to read the guide.

## Use it in an app

Add this repository as a submodule, so the app stays on a version until you move it:

```sh
git submodule add https://github.com/victorfrederiknielsen/intent-design.git design
```

Then load `system.css`, React 18, and `components.js`, which gives you `window.Intent`. There is no build step. `system.css` loads nothing by itself: the app brings the fonts that its theme names, from a font service or from its own files. A theme is a handful of CSS variables; make one on the Themes page and copy it.

| File | What it holds |
| --- | --- |
| `theme.js` | The relations between colours, the pairs that must stay readable, and the themes |
| `system.css` | The same relations as CSS, and the look of every part |
| `components.js` | The parts, in React, and the icons |
| `content.js` | The words of the guide: goals, foundations, a page for each part, and the draft screens |
| `check.mjs`, `check-pages.cjs`, `check-keys.cjs` | The checks |
| `site.js`, `site.css`, `index.html` | The guide itself. An app does not need them |

`Dialog`, `Menu` and `Palette` are drawn in place when you give them only their content, as the guide does. They become real when an app controls them:

```js
h(Intent.Dialog, { open: asking, onClose: stopAsking, title: 'Drop this stream?', actions: [...] }, ...)
h(Intent.Menu, { label: 'Stream', trigger: h(Intent.IconButton, {...}), items: [{ label: 'Copy brief', onSelect: copy }] })
h(Intent.Palette, { open: finding, onOpen: find, onClose: stopFinding, groups: [{ label: 'Streams', items: [{ label: 'Invite links', href: '#/invite-links' }] }] })
```

They need a browser from 2024 or later, for `<dialog>` and `popover`.

## Change it

- Start from the goal a change serves. If no goal fits, talk about the goal first.
- Say how a value relates to the theme or to the thing beside it. Never write a fixed colour in a part.
- A new part gets its own page in `content.js`: its goal, what it is for and not for, how it relates, and how everyone can use it.
- If you change a relation in `theme.js`, change the same line in `system.css`. The check fails when they differ.

```sh
npm install && npx playwright install chromium
npm run check
```

The check measures the contrast of every theme, opens every page at three widths, and uses the dialog, the menu and the palette with the keyboard.

## Still open

- `Path` and `Decision` are first proposals. The screens in `content.js` are drafts.
- `Board` cannot change the order yet, not with the mouse and not with the keyboard.
- `Menu` has one level. A menu in a menu is left out until a screen needs it.
