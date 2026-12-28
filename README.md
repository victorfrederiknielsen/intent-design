# Intent design system

The design system of Intent, an app that keeps what you want, how it works and what is next. It is made of goals, relations and parts. It has no fixed colours: a theme gives a few values and everything else follows from them.

Read the guide at <https://victorfrederiknielsen.github.io/intent-design/>, or open `index.html` in a browser. Each change on `main` goes to that page by itself. To compare typefaces, add `?try` to the address: every page then wears another set.

## Install a part

For an app with its own toolchain, React, TypeScript and [Tailwind](https://tailwindcss.com/docs/installation) 4.3 or newer. The [shadcn](https://ui.shadcn.com/docs/cli) command copies a part into it, with its styles and the parts it needs. Then the copy is yours.

```sh
npx shadcn@latest add https://victorfrederiknielsen.github.io/intent-design/r/button.json
```

```tsx
import { Button } from '@/components/intent/button'
```

The page of each part in the guide has its command. Output, Diff and Icon have no page: they are `output` and `icon`.

- **Where it goes:** `components/intent`, so it is never in the way of a button that you have already.
- **Tailwind** is needed: the parts get their look from its classes, one part after the other. The command writes the names for our values in your page styles, in `@theme inline`. Each has `in-` in front, such as `bg-in-fill` or `p-in-2`, so none meets one of yours. If you copy the files yourself, add `clsx` and `tailwind-merge`, and import `names.css` after Tailwind.
- **Your own class wins** from one of the part that says the same: `<Button className="px-6">`. If you join classes with your own `cn()`, give it our names: `extendTailwindMerge(NAMES)`, from `lib/names.ts`. A part that still has a `.css` with rules in no layer is not there yet: change the CSS of your copy instead.
- **Page styles:** put what you say of every `button` or `a` in `@layer base`, as Tailwind does. CSS in no layer wins from every class. Preflight may be on or off.
- **The CSS files** of the parts name their layer themselves, so import them without `layer(...)`.
- **Your colours:** change the first lines of `theme.css`. Each value has `--in-` in front, so it does not meet one of yours. The parts take their face from your page, and `--in-mono` in `theme.css` is the one for code.
- **Light or dark:** as `color-scheme` on your page says, or the class or `data-theme` `dark`.
- **On a server**, as in Next.js, each part can be drawn. A `Markdown` with `html` gets its words in the browser, as only that can read them.
- **What changed since:** add `--diff` to the command, and it shows how your copy differs.

The command needs a `components.json`. You get one from `npx shadcn@latest init`. Or write this one, and let `@/` point to `src/` in `tsconfig.json` and `vite.config.ts`. When your `tsconfig.json` only refers to others, as in a new Vite app, write `paths` in it as well: the command reads no other, and else makes a folder with the name `@`.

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

Then load `system.css`, React 18, and `components.js`, which gives you `window.Intent`. Your app needs no build step and no Tailwind for that: `system.css` holds the classes that the parts use, and only those. A theme is a handful of CSS variables; make one on the Themes page and copy it. Keep its `color-scheme` line: raised parts use it to know a dark theme.

| File | What it holds |
| --- | --- |
| `theme.js` | The relations between colours, the pairs that must stay readable, and the themes |
| `system.css` | The same relations as CSS, and the look of every part, built from `src/`. Do not change it by hand |
| `fonts/` | IBM Plex Sans, Serif and Mono, under the licence in `fonts/OFL.txt`, so an app works offline |
| `src/` | The parts, in React. `src/ui` has one TypeScript file for each, with its CSS beside it, `src/lib` what they share, and `src/css` the theme and what belongs to more than one |
| `src/css/names.css`, `src/lib/names.ts` | What Tailwind calls the values of the theme, and the same names for `tailwind-merge` |
| `src/css/tailwind.css` | What Tailwind reads to make the classes in `system.css` |
| `components.js` | All of them in one file, built from `src/`. Do not change it by hand |
| `content.js` | The words of the guide: goals, foundations, a page for each part, and the draft screens |
| `registry.mjs` | Writes what the shadcn command copies, from `src/`. The guide is published with it, under `r/` |
| `src/css/alone.css` | Only for installed parts: what they put back when a page styles every button itself |
| `build.mjs`, `vite.config.mts` | How `components.js` and `system.css` are built |
| `check.mjs`, `check-registry.mjs`, `check-classes.mjs`, `check-parts.cjs`, `check-pages.cjs`, `check-keys.cjs` | The checks |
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
- A part is a file in `src/ui`, with types for what it takes. Its look is in Tailwind classes. Only what a class cannot do is in a CSS file beside it. The parts that are not converted yet have all of it there. CSS that more than one part needs goes in `src/css/shared.css`.
- After a change in `registry.mjs` or the CSS of a part, run `npm run check:install`. It installs every part in two new apps, with and without preflight, and compares them with the guide. A new part goes in `check-install.jsx`. It needs a network. With `-- --copy` it needs only npm, and copies the files without the shadcn command.
- After a change that nobody should see, such as another way to write the CSS, run `npm run build` and then `npm run check:pictures`. It takes about ten minutes, so it is not a part of `npm run check`. It compares every page with the version where your branch left `origin/main`, light and dark, wide and on a phone, also under the pointer, pressed, with the focus, disabled and opened. What differs goes to `shots/differs/`. For a few pages add `-- --only=button,menu`, and for two commits `-- <before> <after>`.
- If you change a relation in `theme.js`, change the same line in `src/css/theme.css`. The check fails when they differ.
- A new value in `theme.css` gets a name in `names.css`, and in `names.ts` if it is not a colour. The check fails when one is missing.

### Which CSS wins

The layers are `properties, theme, base, components, utilities`, and a later one wins. `system.css` and each CSS file of an installed part say so first, so it does not matter which file comes first.

| Where | What |
| --- | --- |
| no layer | The values of the theme, and the CSS of parts that are not converted yet |
| `utilities` | The classes in the parts |
| `components` | What a class cannot do. In an installed copy also what puts an element back, before its classes |
| `base` | `base.css`: what an element is before a part styles it |

CSS in no layer wins from every class. While old CSS is there, that is what we want: `.in-bar .in-iconbtn` still changes the button in a bar. It is safe because `base.css` is in a layer, and every other rule in no layer names a part. The check fails on one that does not.

### Convert a part to classes

1. Write the look as classes, and delete the old CSS in the same change. Use our names: `gap-in-2`, not `gap-2`. A relation without a name goes between brackets: `h-[calc(var(--unit)*5)]`. Never a fixed colour.
2. Write each class whole. Tailwind reads the source as text, so it does not find `bg-in-${tone}`. Use an object with a string for each tone, as `badge.tsx` does.
3. Join with `cx`, and put `className` last.
4. Give each element that the part draws a `data-slot` with its old class name: `data-slot="in-badge"`. It stays the same, as apps select it, and an installed copy needs it to put the element back first.
5. Keep the old class name too, as long as something looks for it. Search `src`, `site.css`, `site.js`, `content.js`, the checks, `.claude/skills` and the Intent app.
6. Look for CSS of other parts that names yours. In no layer it now also wins where it lost before, such as from a `:hover`. A rule in your CSS for a part that is not converted has to go to the CSS of that part, as `.in-badge > .in-working` did.
7. Keep each state exactly:
   - `hover:` works only with a pointer that can hover. For a plain `:hover`, write `[&:hover]:`.
   - The order in `className` means nothing. Tailwind puts `hover`, `active`, `disabled` and `aria-*` in that order, and what stands between brackets last. Let two states that can meet exclude each other: `[&:hover:not(:active)]:`.
   - A transition needs `ease-[ease]`, as Tailwind has another curve. To move, use `transform-[...]`: `translate-y-*` is another property, and the transition has to name it.
   - To end without a shadow, write `[box-shadow:none]`. `shadow-none` is a shadow that cannot be seen, and it jumps halfway through the transition. Between two shadows it is the other way round: both have to be a `shadow-...`, as Tailwind puts four empty ones in front.
8. What a class cannot do, such as `@keyframes`, a container query or what the part says of an element inside it, stays in the `.css`, in `@layer components { ... }`. Do not use `@apply`, as an app reads that file alone.
   There it loses from the classes of a part inside yours: `.in-bar .in-iconbtn` works only as long as it is in no layer. So give the part inside a class with `className`, or say it from yours: `[&_[data-slot=in-iconbtn]]:w-in-6`.
9. Run `npm run build`, `npm run check`, the pictures, and `npm run check:install`.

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
