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
- **Tailwind** is needed: the parts get their look from its classes. The command writes the names for our values in your page styles, in `@theme inline`, and the states of our parts, as `@custom-variant`. Each name has `in-` in front, such as `bg-in-fill` or `p-in-2`, and each state `part-`, so none meets one of yours. If you copy the files yourself, add `clsx` and `tailwind-merge`, and import `names.css` after Tailwind, without `layer(...)`, as Tailwind allows no `@custom-variant` in a layer.
- **Your own class wins** from one of the part that says the same: `<Button className="px-6">`. If you join classes with your own `cn()`, give it our names, and all of `NAMES`: `extendTailwindMerge(NAMES)`, from `lib/names.ts`. What a part still says in a `.css` stands in a layer, so your class wins from that too.
- **The look for an element of your own**, such as the link of a router or a tab. Take the classes that the part uses itself, from its own file or from `window.Intent`, and give the element the `data-slot` of the part too:

  | Part | Classes | `data-slot` |
  | --- | --- | --- |
  | `Button` | `buttonLook({ variant, size })` | `in-btn` |
  | `TextButton` | `TEXT_BUTTON` | `in-textbtn` |
  | `Row` | `rowLook({ current })`: one you can press, or the one you look at. You add its sides and columns | `in-row` |
  | `Segmented` | `SEGMENTED.box`, and in it `SEGMENTED.item` with `SEGMENTED.on` or `SEGMENTED.off`. For the size `xs`: `SEGMENTED.xs.box` and `SEGMENTED.xs.item`, with the same two. `SEGMENTED.count` for a number after the word | `in-seg`, `in-seg-item` |
  | `Tabs` | `TABS.box`, and in it `TABS.item` with `TABS.on` or `TABS.off` | `in-tabs-row`, `in-tab` |
  | `Menu` | `MENU.box` with `MENU.list`, and in it `MENU.item` | `in-menu`, `in-menu-item` |
  | `Source` with words, and `AgentLink` | `SOURCE.small`, and in it `SOURCE.mark` for the mark, of 14, and `SOURCE.word` | `in-source`, and `in-source-word` for the words |
  | Quiet words beside a name | `ROW_META`. You add the room, such as `ml-in-2` | `in-row-meta` |

  ```tsx
  <Link to="/labs" data-slot="in-row" className={cn(rowLook({ current }), 'grid-cols-[1fr_auto] px-in-6')}>Labs</Link>
  ```
- **Your own state wins too:** `hover:`, `active:`, `focus-visible:`, `disabled:` and `aria-pressed:` win from everything that the part says of the same property in any state. So `hover:bg-red-600` also holds while it is pressed, until you give `active:` too, and on a disabled button, unless you write `enabled:hover:`.
- **A class without a state is for rest.** With only `bg-red-500` the part's own hover still comes under the pointer. Give both: `bg-red-500 hover:bg-red-600`. On a touch screen `hover:` does nothing, so after a tap it stays `bg-red-500`. A `dark:` that goes by a class, as shadcn writes it, weighs as much as a state and does hold under the pointer, so there give `dark:hover:` too.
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

## Updating an open Canvas

Keep the same `Canvas` mounted for one board. Pass a new `revision` with the
new screens and notes, using each filename as its stable screen `id`. Local
rearrangements within a version leave the camera alone. A revision preserves
zoom and the position of the screen nearest the center. If that screen goes
away, `onScreenRemoved(id, replacement)` names the nearest surviving screen in
the old layout, now centered, or `null` for the overview. Announce that change
briefly in the viewer toolbar. Unmount on close to forget the view.

Use `onInteraction(busy)` to defer switching the viewer while dragging,
moving with keys, editing or saving. Return save promises from the callbacks.
Canvas holds its current version until idle and then shows the latest props.
A rejected note edit stays visible for retry on blur. The app owns conflict
resolution and should supply a version that includes saved changes.

## Use it in an app without a build step

Add this repository as a submodule, so the app stays on a version until you move it:

```sh
git submodule add https://github.com/victorfrederiknielsen/intent-design.git design
```

Then load `system.css`, React 18, and `components.js`, which gives you `window.Intent`. Your app needs no build step and no Tailwind for that: `system.css` holds the classes that the parts use, and only those. A theme is a handful of CSS variables; make one on the Themes page and copy it to after our CSS. Keep its `color-scheme` line: raised parts use it to know a dark theme.

```html
<link rel="stylesheet" href="design/system.css"><link rel="stylesheet" href="app.css">
```

If your app has a layer of its own that must lose, such as a reset, write the whole order before our CSS, with your layer first. A layer that is named later wins from all of these.

```css
@layer reset, properties, theme, base, components, utilities;
```

### If your app has Tailwind

Do not load `system.css`. Import `app.css` in the CSS file where you import Tailwind, 4.3 or newer and without a prefix, whether you load `components.js` or build the parts from the source:

```css
@import "tailwindcss";
@import "../design/src/css/app.css";
```

It is the same CSS without the ready-made classes. Your Tailwind makes those too, and puts them in order with yours. Two files with classes have no such order: a `flex` of yours would undo the `max-md:hidden` of a part.

With the command line tool, `npx @tailwindcss/cli`, also load the fonts in the HTML, after the file that it writes:

```html
<link rel="stylesheet" href="out.css"><link rel="stylesheet" href="design/fonts/fonts.css">
```

Vite and the PostCSS plugin correct the addresses of the fonts, but this tool copies them as they are. The browser then looks for the fonts beside `out.css`, finds none, and shows a font of the system. Of two faces that are the same the later one wins, so after `out.css` the right addresses are used, and the wrong ones are never asked for.

Without preflight, start with the order of the layers, or our `base` wins from every class:

```css
@layer theme, base, components, utilities;
@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/utilities.css" layer(utilities);
@import "../design/src/css/app.css";
```

A state in the class that you give wins from the one of the part. So `hover:bg-red-600` changes the ground of a `Button` under the pointer, and `hover:transform-none` keeps it from rising.

### Build it from the source

An app with a build of its own can import the parts from `design/src/index.ts`. The submodule has no `node_modules`, so the app brings what the parts import: React, `clsx` and `tailwind-merge`. Say so in three places, or the build and the types do not find them.

```sh
npm install clsx@^2.1.1 tailwind-merge@^3.7.0
```

```ts
// vite.config.ts
resolve: {
  alias: { '@design': fileURLToPath(new URL('./design/src/index.ts', import.meta.url)) },
  dedupe: ['react', 'react-dom', 'clsx', 'tailwind-merge'],
}
```

```json
// tsconfig.json, in compilerOptions
"paths": {
  "@design": ["./design/src/index.ts"],
  "react": ["./node_modules/@types/react"],
  "react/*": ["./node_modules/@types/react/*"],
  "react-dom": ["./node_modules/@types/react-dom"],
  "react-dom/*": ["./node_modules/@types/react-dom/*"],
  "clsx": ["./node_modules/clsx"],
  "tailwind-merge": ["./node_modules/tailwind-merge"]
}
```

For the CSS, import `design/src/css/app.css` [in your Tailwind](#if-your-app-has-tailwind), or `design/system.css` if your app has none.

### What is in it

| File | What it holds |
| --- | --- |
| `theme.js` | The relations between colours, the pairs that must stay readable, and the themes |
| `system.css` | The same relations as CSS, and the look of every part, built from `src/`. Do not change it by hand |
| `fonts/` | IBM Plex Sans, Serif and Mono, under the licence in `fonts/OFL.txt`, so an app works offline |
| `src/` | The parts, in React. `src/ui` has one TypeScript file for each, with its CSS beside it, `src/lib` what they share, and `src/css` the theme and what belongs to more than one |
| `src/css/names.css`, `src/lib/names.ts` | What Tailwind calls the values of the theme and the states of a part, and the same for `tailwind-merge` |
| `src/css/app.css` | The same as `system.css` for an app with Tailwind, without the classes. Built too, so do not change it by hand |
| `src/css/tailwind.css` | What Tailwind reads to make the classes in `system.css` |
| `components.js` | All of them in one file, built from `src/`. Do not change it by hand |
| `content.js` | The words of the guide: goals, foundations, a page for each part, and the draft screens |
| `registry.mjs` | Writes what the shadcn command copies, from `src/`. The guide is published with it, under `r/` |
| `src/css/alone.css` | Only for installed parts: what they put back when a page styles every button itself |
| `build.mjs`, `vite.config.mts` | How `components.js`, `system.css` and `src/css/app.css` are built |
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

A row of `PullRequests` with a `card` shows a `PullRequestCard` under the pointer, or with the focus on its title. Leave out what is not known, or give null. An empty list is “No checks”. In a low window it shows fewer checks, so that it never lies over the title.

```js
h(Intent.PullRequests, { items: [{ id: 104, title: 'Stop a link', href: '#/104', card: { state: 'open', size: { added: 212, removed: 38, files: 9 }, on: '#102', checks: [{ name: 'mail', state: 'failed', took: 360 }], more: 2, comments: 3 } }] })
```

A row of a `Plan` with `wide` can have a box to tick, and `asks` gives it the ground of what waits for you. `card` works there as on a row of `PullRequests`. `PlanName` stands right above it, with the name of the stack and one button. You keep what is ticked.

```js
h(Intent.PlanName, { title: 'Stack #12', about: 'web', asks: on }, h(Intent.Button, { size: 'xs', icon: 'check', disabled: !on, onClick: approve }, 'Approve')),
h(Intent.Plan, { wide: true, label: 'Stack #12', tickets: [{ id: 412, title: 'Stop a link', state: 'open', asks: on, tick: { checked: on, onChange: setOn, label: 'Approve web#412' } }, { id: 413, title: 'Tell the owner', state: 'todo', on: true }] })
```

A `TeamBar` puts the current conversation in one bar, named “Choose an agent: Lead” for a conversation named Lead, with its `Team` under it while open; `label` names the team, Agents by default. It starts closed, with only the name and a right chevron; `defaultOpen` starts it open. With `remember` the browser keeps whether it is open, so it stays as the person left it across visits; `open` with `onToggle` lets the app keep it instead, and `onToggle` is told on every press, Escape and chosen agent. A team item shows its model under its task with the maker’s mark, and `note` puts words before it, such as “Runs on …, not on …” or “Personal session”; the account is not shown in a Team row. Its state is carried by the timer’s colour and the alert. `Maker` with `company` names the company behind the model. A `ModelMenu` shows each model with the mark of its maker and its full version and variant, and keeps a value it does not know in full. `Composer` with `about` shows what the words are about in its own full-width band above the composer, and `aboutLabel` names it; `onDropAbout` adds a button that is named Clear selection, or as `dropAboutLabel` says.

```js
h(Intent.TeamBar, { label: 'Agents', name: 'Lead', maker: 'deepseek', right: newSession, groups: [{ items: [{ id: 1, title: 'Lead', lead: true, maker: 'deepseek', model: 'Flash V4.1', href: '#lead' }] }] })
h(Intent.ModelMenu, { value: model, options: [{ value: 'deepseek-flash-4.1', label: 'Flash V4.1', maker: 'deepseek' }], onChange: setModel })
h(Intent.Composer, { about: 'Stop a link', aboutLabel: 'About', onDropAbout: clearAbout, tools: h(Intent.ModelMenu, { value: model, options, onChange: setModel }) })
```

`PickRows` are rows of one height to open, to choose and to act on, and `PickBar` stands above them. You keep what is chosen. The box to choose a row takes no room: it comes in the place of its `icon`. `rest` is what the bar shows while nothing is chosen, such as the filters. Its height is the height of the bar, so the rows never move.

```js
h(Intent.PickBar, { label: 'Artifacts', count: chosen.length, onClear: () => setChosen([]), rest: filters }, h(Intent.Button, { size: 'xs', variant: 'outline', onClick: link }, 'Link to'))
h(Intent.PickRows, { label: 'Artifacts', picked: chosen, onPick: setChosen, items: [{ id: 'p3', title: 'Every screen of a link', icon: 'layers', kind: 'Board', places: [{ label: 'Invite links', icon: 'columns' }], age: '2 min', href: '#/p3', menu: [{ label: 'Rename', onSelect: rename }] }] })
```

`PickMenu` is a list to search and tick, from a button. Each tick calls `onPick` at once. Give back a promise, and the row waits for it. When it fails, the tick goes back and the message of the error is the reason that people read. `picked` has the new one by the time the promise is done. Give all that is chosen in `groups` too, or it cannot be taken away.

```js
h(Intent.PickMenu, { label: 'Link to', placeholder: 'Find a place', trigger: h(Intent.Button, { size: 'xs', variant: 'outline' }, 'Link to'), loading: !places, picked: linked,
  groups: [{ label: 'Projects', items: [{ id: 'invite-7q', title: 'Invite links' }] }],
  onPick: async (id, on) => { await save(id, on); setLinked((l) => on ? [...l, id] : l.filter((x) => x !== id)); } })
```

To open it from a choice in a menu, such as that of a row of `PickRows`, give it `open` and `onClose` and no `trigger`, as a `Dialog`. It stands at what had the focus, which is then the button of that menu, and the focus goes back there. When nothing had the focus, it opens in the middle of the window. Safari gives none to a button that you press with the mouse, so give `button` when a button of your own opens it. `button` is another element, or its ref. One for all rows is enough: give it the row as its `key`, so that what one row waits for is not shown at another.

```js
h(Intent.PickRows, { label: 'Artifacts', items: made.map((x) => ({ ...x, menu: [{ label: 'Link to', onSelect: () => { setRow(x.id); setOpen(true); } }] })) })
row && h(Intent.PickMenu, { key: row, label: 'Link to', align: 'end', open, onClose: () => setOpen(false), groups, picked: links[row], onPick: (id, on) => link(row, id, on) })
```

A `SuggestedProject` is a project that an agent suggests in a conversation. The app keeps all of it: `state` (`open`, `creating`, `failed`, `created` or `refused`), which artifacts are `picked`, and the `draft` while you change the words. `onDraft` gets the draft at the first press and after each letter, and null for the way back. `onWords` gets the new words. Then give them back as `title` and `text`, without a `draft`. While they are being saved, give the draft `busy`, and `error` when that failed. `text` is what was written, and the child is how it is read. `off` says why nothing can be pressed now.

```js
h(Intent.SuggestedProject, { title: s.title, text: s.text, artifacts: [{ id: 'p3', title: 'Somebody waits', kind: 'Board' }], picked, onPick: setPicked, summary: h(Intent.Markdown, { html: s.decided }),
  state: s.state, since: s.since, why: s.why, off: away && 'This exploration is put away.', href: '#/' + s.project, onCreate: create, onRefuse: refuse, onTakeBack: takeBack,
  draft, onDraft: setDraft, onWords: async (w) => { setDraft({ ...w, busy: true }); try { await save(w); setDraft(null); } catch (e) { setDraft({ ...w, error: e.message }); } } }, h(Intent.Markdown, { html: s.html }))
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
- A step, a pull request, a stage, an agent or a helper that has begun shows how long agents worked, in the place of its mark: give it a `timer`, with what `Timer` takes. Its colour says how it stands, so it needs no other mark. What has not begun gets none, and keeps its empty circle. Blue that moves means that an agent works, and red that it is stuck: words beside it say on what. What is in progress without a time has a dot in a ring, in the colour of the text: in `Process` with `within`.
- What people read is square, flat and still. Only what their hand can use is rounded, raised and moves. Use the shadows and corners of `system.css`, never your own.
- A new part gets its own page in `content.js`: its goal, what it is for and not for, how it relates, and how everyone can use it.
- Change a part in `src/`, then run `npm run build` and commit `components.js`, `system.css` and `src/css/app.css` with it. The check fails when they differ.
- A part is a file in `src/ui`, with types for what it takes. Its look is in Tailwind classes. Only what a class cannot do is in a CSS file beside it, in `@layer components`. CSS that more than one part needs goes in `src/css/shared.css`.
- After a change in `registry.mjs` or the CSS of a part, run `npm run check:install`. It installs every part in two new apps, with and without preflight, and compares them with the guide. A new part goes in `check-install.jsx`. It needs a network. With `-- --copy` it needs only npm, and copies the files without the shadcn command.
- After a change that nobody should see, such as another way to write the CSS, run `npm run build` and then `npm run check:pictures`. It takes about ten minutes, so it is not a part of `npm run check`. It compares every page with the version where your branch left `origin/main`, light and dark, wide and on a phone, also under the pointer, pressed, with the focus, disabled and opened. It looks only at 1440 and 390 pixels wide, so a change at a width between them is not found. What differs goes to `shots/differs/`. For a few pages add `-- --only=button,menu`, and for two commits `-- <before> <after>`.
- If you change a relation in `theme.js`, change the same line in `src/css/theme.css`. The check fails when they differ.
- A new value in `theme.css` gets a name in `names.css`, and in `names.ts` if it is not a colour. A size does not: there are only [a few](#the-few-sizes). What is the measure of one thing goes in the list `OWN` of `check-classes.mjs`. The check fails when one is missing.

### The few sizes

Tailwind has names for these and no others, so the parts look alike. The pixels are those of the standard theme. A theme with another text, unit or corner changes them all.

| What | Names | Pixels |
| --- | --- | --- |
| Text | `text-in-tiny`, `-small`, `-text`, `-prose`, `-prose-2`, `-prose-1` | 12, 13, 14, 18, 22.6, 28.2 |
| Line height | `leading-in-tight` for a label or a title, `-normal` for the app, `-wide` for reading | 1.3, 1.45, 1.65 times the text |
| Space | `p-in-0.5`, `-1`, `-2`, `-3`, `-4`, `-6`, `-8`, `-12`, also with `gap-`, `m-`, `w-` and so on | 2, 4, 8, 12, 16, 24, 32, 48 |
| Corner | `rounded-in-sm`, `-md`, `-full` | 6, 8, round |
| What you press | `h-in-control-xs`, `-sm`, `h-in-control` | 28, 32, 36 |
| Width of the container | `@max-in-narrow:`, `-middle`, `-wide` below it, `@in-narrow:` and so on from it | 476, 700, 854 for text of 14 |
| Width of the screen | `max-md:` for a phone, `md:` for the rest | 768 |

A size in between goes to the nearest one that fits. What has no scale stays as Tailwind says it: `p-0`, `w-full`, `w-1/2`, `m-auto`, `p-px`, `border-2`.

What is really a measure of its own, such as the width of a menu, stands between brackets, with the reason in a comment on the same line or right above it: `own measure`, the class, a colon, and why.

```tsx
// own measure w-[var(--sidebar)]: the menu of the app is as wide on every page, whatever is in it.
return <nav data-slot="in-side" className="w-[var(--sidebar)] p-in-2">
```

The check fails on every other size, such as `p-3`, `text-sm` or `p-[7px]`, and on a reason without its class.

### Which CSS wins

The layers are `properties, theme, base, components, utilities`, and a later one wins. `system.css`, `app.css` and each CSS file of an installed part say so first, so a layer keeps its place whichever file fills it.

Within one layer, of two classes that weigh the same, the later one wins. One Tailwind puts all its classes in order, so an app has one file with classes: `system.css`, or what its own Tailwind makes of the parts and the app together.

| Where | What |
| --- | --- |
| no layer | The values of the theme, also those that name a part, such as what a button in an `Ask` takes its colour from |
| `utilities` | The classes in the parts |
| `components` | What a class cannot do. In an installed copy also what puts an element back, before its classes |
| `base` | `base.css`: what an element is before a part styles it |

CSS in no layer wins from every class, also from those of an app. So no rule of a part stands there, and the check fails on one that does.

### Write a part in classes

1. Use our names: `gap-in-2`, not `gap-2`. A size without a name goes to the nearest of [the few](#the-few-sizes). Never a fixed colour.
2. Write each class whole. Tailwind reads the source as text, so it does not find `bg-in-${tone}`. Use an object with a string for each tone, as `badge.tsx` does.
3. Join with `cx`, and put `className` last. `cx` keeps the last of two classes that say the same, so the check fails when a part writes both itself. Choose one in the code: `on ? 'p-in-2' : 'p-in-3'`.
4. Give every element that the part draws a `data-slot`, also one without a class: `data-slot="in-badge"`. It stays the same, as apps select it, and an installed copy needs it to put the element back first. The check fails without it.
5. Keep a class such as `in-badge` too, as long as something looks for it. Search `src`, `site.css`, `site.js`, `content.js`, the checks, `.claude/skills` and the Intent app.
6. What has the sides of a page, such as a bar, takes them from what it is in: `px-[var(--gutter,var(--space-6))]`. A part that has other sides sets `--gutter`, as `Workspace` and `Board` do.
7. Keep each state exactly:
   - Write a state as Tailwind does, with `part-` in front: `part-hover:`, `part-disabled:`, `part-open:`, `part-aria-expanded:`. Then the `hover:` of an app wins from it. The check fails on a bare one in a part: `hover:`, `aria-pressed:`, `data-on:`, `has-checked:`, `first:`, `[&:hover]:`.
   - `part-aria-current:` is every kind of current item: a page, a step or true. An app that wants to change it writes `aria-[current]:`, as the `aria-current:` of Tailwind is only `true`.
   - `part-hover:` is a plain `:hover`, also after a tap. What moves asks for a pointer: `part-can-hover:part-hover:`. What a disabled one does not do: `part-not-disabled:part-hover:`. These two only narrow a state, and `cx` does not see them, so give a property one class for each state.
   - Give a `group` or a `peer` a name, or the `group` of an app reaches into the part: `group/row` on the parent, `group-part-hover/row:` on what is in it. `group-hover/row:` would ask for a pointer, and win from the app.
   - What is inside: `has-part-checked:`. What no state says weighs nothing: `[&:where(:has([data-slot=in-seg]))]:` or `[&:where([data-lifted])]:`. So every state wins from it.
   - A state that more than one part needs is a line in `names.css`, `part-` and the word of Tailwind for it. In an app that installed before it comes last, so it wins there from the hover.
   - The order in `className` means nothing. When two states meet, the later one in `names.css` wins: where it stands, what it is, and then what your hand does. So the hover wins from what is on or current. Where it should not, choose the class in the code: `on ? 'bg-in-raised' : 'part-hover:bg-in-fill'`.
   - A transition needs `ease-[ease]`, as Tailwind has another curve. To move, use `transform-[...]`: `translate-y-*` is another property, and the transition has to name it.
   - To end without a shadow, write `[box-shadow:none]`. `shadow-none` is a shadow that cannot be seen, and it jumps halfway through the transition. Between two shadows it is the other way round: both have to be a `shadow-...`, as Tailwind puts four empty ones in front.
   A row with a current item, a data attribute and a group:

   ```tsx
   <a data-slot="in-item" data-on={picked || undefined} aria-current={here ? 'page' : undefined}
     className="group/item flex gap-in-2 p-in-2 part-data-on:bg-in-hover part-aria-current:bg-in-fill part-aria-current:font-medium">
     <Icon name="target" className="text-in-ink-faint group-part-hover/item:text-in-ink group-part-aria-current/item:text-in-ink" />{title}
   </a>
   ```

8. What a class cannot do, such as `@keyframes` or what the part says of an element inside it, stays in the `.css`, in `@layer components { ... }`. Do not use `@apply`, as an app reads that file alone.
   There it loses from the classes of a part inside yours, so `.in-composer-about .in-iconbtn` would do nothing. Give the part inside a class with `className`, or say it from yours: `[&_[data-slot=in-iconbtn]]:w-in-6`.
   What depends on where a part stands or on what is in it, such as the padding of a bar with a small button, goes there too. As a class with a condition it would win from the `py-6` of an app, and `cx` does not see that they say the same.
   An element with classes takes its own name as `data-slot`, also when it has two, as `in-menu in-popover` does: then it is `in-popover`. Only what has no `data-slot`, as the words in a `Markdown`, is named in a comment after `registry:`, and an installed copy puts that back too.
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
