# Intent design system

The design system of Intent, an app that keeps what you want, how it works and what is next. It is made of goals, relations and parts. It has no fixed colours: a theme gives a few values and everything else follows from them.

Read the guide at <https://victorfrederiknielsen.github.io/intent-design/>, or open `index.html` in a browser. Each change on `main` goes to that page by itself. To compare typefaces, add `?try` to the address: every page then wears another set.

## Install a part

For an app with its own toolchain, React and TypeScript. The [shadcn](https://ui.shadcn.com/docs/cli) command copies a part into it, with its styles and the parts it needs. Then the copy is yours.

```sh
npx shadcn@latest add https://victorfrederiknielsen.github.io/intent-design/r/button.json
```

```tsx
import { Button } from '@/components/intent/button'
```

The page of each part in the guide has its command. Output, Diff and Icon have no page: they are `output` and `icon`.

- **Where it goes:** `components/intent`, so it is never in the way of a button that you have already.
- **Tailwind** is not needed, and does no harm. The styles are plain CSS that names only its own classes. They win from a utility class on the same part, so change the CSS of your copy instead.
- **Your colours:** change the first lines of `theme.css`. Each value has `--in-` in front, so it does not meet one of yours. The parts take their face from your page, and `--in-mono` in `theme.css` is the one for code.
- **Light or dark:** as `color-scheme` on your page says, or the class or `data-theme` `dark`.
- **On a server**, as in Next.js, each part can be drawn. A `Markdown` with `html` gets its words in the browser, as only that can read them.
- **What changed since:** add `--diff` to the command, and it shows how your copy differs.

The command needs a `components.json`. An app with Tailwind gets one from `npx shadcn@latest init`. Without Tailwind, write this one, and let `@/` point to `src/` in `tsconfig.json` and `vite.config.ts`. When your `tsconfig.json` only refers to others, as in a new Vite app, write `paths` in it as well: the command reads no other, and else makes a folder with the name `@`.

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "new-york",
  "rsc": false,
  "tsx": true,
  "tailwind": { "config": "", "css": "src/index.css", "baseColor": "zinc", "cssVariables": true },
  "aliases": { "components": "@/components", "ui": "@/components/ui", "lib": "@/lib", "utils": "@/lib/utils", "hooks": "@/hooks" }
}
```

## Use it in an app without a build step

Add this repository as a submodule, so the app stays on a version until you move it:

```sh
git submodule add https://github.com/victorfrederiknielsen/intent-design.git design
```

Then load `system.css`, React 18, and `components.js`, which gives you `window.Intent`. Your app needs no build step for that. A theme is a handful of CSS variables; make one on the Themes page and copy it. Keep its `color-scheme` line: raised parts use it to know a dark theme.

| File | What it holds |
| --- | --- |
| `theme.js` | The relations between colours, the pairs that must stay readable, and the themes |
| `system.css` | The same relations as CSS, and the look of every part, built from `src/`. Do not change it by hand |
| `fonts/` | IBM Plex Sans, Serif and Mono, under the licence in `fonts/OFL.txt`, so an app works offline |
| `src/` | The parts, in React. `src/ui` has one TypeScript file for each, with its CSS beside it, `src/lib` what they share, and `src/css` the theme and what belongs to more than one |
| `components.js` | All of them in one file, built from `src/`. Do not change it by hand |
| `content.js` | The words of the guide: goals, foundations, a page for each part, and the draft screens |
| `registry.mjs` | Writes what the shadcn command copies, from `src/`. The guide is published with it, under `r/` |
| `src/css/alone.css` | Only for installed parts: what they put back when a page styles every button itself |
| `build.mjs`, `vite.config.mts` | How `components.js` and `system.css` are built |
| `check.mjs`, `check-registry.mjs`, `check-pages.cjs`, `check-keys.cjs` | The checks |
| `check-pictures.mjs` | Compares two versions of the guide, by picture and by computed style. Not a part of `npm run check` |
| `site.js`, `site.css`, `index.html` | The guide itself. An app does not need them |

`Dialog`, `Menu`, `Popover` and `Palette` are drawn in place when you give them only their content, as the guide does. They become real when an app controls them:

```js
h(Intent.Dialog, { open: asking, onClose: stopAsking, title: 'Drop this project?', actions: [...] }, ...)
h(Intent.Menu, { label: 'Project', trigger: h(Intent.IconButton, {...}), items: [{ label: 'Copy brief', onSelect: copy }] })
h(Intent.Palette, { open: finding, onOpen: find, onClose: stopFinding, groups: [{ label: 'Projects', items: [{ label: 'Invite links', href: '#/invite-links' }] }] })
```

`LargePicture` shows only while a picture is open, but leave it in place. `at` is the picture that `onOpen` of `Pictures` gave you, and `onAt` gets the next one, or null.

```js
h(Intent.LargePicture, { items: pictures, at: opened, onAt: setOpened })
```

They need a browser from 2024 or later, for `<dialog>` and `popover`.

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
- Change a part in `src/`, then run `npm run build` and commit `components.js` and `system.css` with it. The check fails when they differ.
- A part is a file in `src/ui`, with types for what it takes and its CSS beside it. CSS that more than one part needs goes in `src/css/shared.css`.
- After a change in `registry.mjs` or the CSS of a part, run `npm run check:install`. It installs every part in two new apps and compares them with the guide. A new part goes in `check-install.jsx`. It needs a network.
- After a change that nobody should see, such as another way to write the CSS, run `npm run build` and then `npm run check:pictures`. It takes about ten minutes, so it is not a part of `npm run check`. It compares every page with the version where your branch left `origin/main`, light and dark, wide and on a phone, also under the pointer, pressed, with the focus, disabled and opened. It looks only at 1440 and 390 pixels wide, so a change at a width between them is not found. What differs goes to `shots/differs/`. For a few pages add `-- --only=button,menu`, and for two commits `-- <before> <after>`.
- If you change a relation in `theme.js`, change the same line in `src/css/theme.css`. The check fails when they differ.

```sh
npm install && npx playwright install chromium
npm run check
```

The check looks at the types, measures the contrast of every theme, tries what the parts promise in a browser, opens every page at three widths, and uses the dialog, the menu, the palette and the large picture with the keyboard.

## Still open

- The parts of a project are first proposals. The screens in `content.js` are drafts.
- `Menu` has one level. A menu in a menu is left out until a screen needs it.

## License

[MIT](LICENSE). The text goes with every installed part, at the top of `theme.css`. The fonts have their own license, in `fonts/OFL.txt`, and so do the icons, in `NOTICE`.
