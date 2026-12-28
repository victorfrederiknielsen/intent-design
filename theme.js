/* The system: relations that never change. A theme: the few values below. Works in a browser and in Node. */
(function (root) {
  // name, share of the first colour, first, second, what it is
  var RELATIONS = [
    ['band', 3, 'ink', 'ground', 'A band on the page: just off the ground.'],
    ['hover', 6, 'ink', 'ground', 'Under the pointer, and the ground of a quiet mark. Further off than a band.'],
    ['fill', 11, 'ink', 'ground', 'Where you are now, the empty part of a bar, and behind the word of a state at rest.'],
    ['lit', 14, 'ink', 'ground', 'What you press in a dark theme. It is nearer the light, so it is lighter than the page.'],
    ['lit-over', 20, 'ink', 'ground', 'The same, under the pointer. Also an icon button while you press it, in any theme.'],
    ['line', 13, 'ink', 'ground', 'Every rule between parts. Seen, not noticed.'],
    ['edge', 60, 'ink', 'ground', 'The edge of a field, the focus ring and a step to come. Clear on any ground.'],
    ['ink-faint', 68, 'ink', 'ground', 'Times, ids and hints: the quietest text there is.'],
    ['ink-soft', 80, 'ink', 'ground', 'Second rank: between main text and hints.']
  ];
  var STATES = { active: 'Work in progress. Also links and progress.', asks: 'Waits for a person.', done: 'Finished and true.', failed: 'Went wrong.' };
  Object.keys(STATES).forEach(function (s) {
    RELATIONS.push([s + '-ink', 52, s, 'ink', 'The word for this state. The state colour, pulled to the ink until it reads as text.']);
    RELATIONS.push([s + '-line', 32, s, 'ground', 'The edge of a mark in this state.']);
    RELATIONS.push([s + '-wash', 9, s, 'ground', 'Behind something in this state.']);
  });
  // A whole row or card that waits for a person carries the colour itself, so it needs more of it than something small does.
  RELATIONS.push(['asks-ground', 14, 'asks', 'ground', 'A row or a card that waits for you, and the word of a state that does.'],
    ['asks-over', 20, 'asks', 'ground', 'The same under the pointer.'],
    ['asks-fill', 26, 'asks', 'ground', 'A row that waits for you, when it is the one you are on.'],
    ['asks-icon', 75, 'asks', 'ink', 'The icon of a row that waits for you.'],
    ['done-ground', 14, 'done', 'ground', 'Behind the word of a state that is done.'],
    ['failed-ground', 14, 'failed', 'ground', 'Behind the word of a state that went wrong.'],
    ['active-ground', 14, 'active', 'ground', 'Behind the time of what works.'],
    ['active-over', 36, 'active', 'ground', 'The light that passes there.']);
  // The fill of a row takes most of a ground away in a dark theme, so there a state has as much of its colour as asks has where you are.
  ['done', 'failed', 'active'].forEach(function (s) { RELATIONS.push([s + '-fill', 26, s, 'ground', 'Behind the word or the time of this state, in the row you are on.']); });
  // The buttons of a dark theme. The main one is no longer the ink itself, and on a coloured ground both take that colour.
  RELATIONS.push(['main', 34, 'ink', 'ground', 'The main button in a dark theme: the lightest thing you press, and not white.'],
    ['main-over', 36, 'ink', 'ground', 'The same under the pointer.']);
  // Two amounts in one bar. This is as far from the ink as from the fill of the day you are on.
  RELATIONS.push(['second', 52, 'ink', 'ground', 'The second amount in a chart, days that have passed, and a mark that is neither good nor bad.']);
  RELATIONS.push(['turned', 46, 'ink', 'ground', 'In a dark theme: the knob of a switch, and its track once it is on.']);
  ['asks', 'failed'].forEach(function (s) {
    RELATIONS.push([s + '-main', 42, s, 'ground', 'The main button in a dark theme, where it stands on this colour.'],
      [s + '-main-over', 44, s, 'ground', 'The same under the pointer.'],
      [s + '-lit', 22, s, 'ground', 'What else you press there.'],
      [s + '-lit-over', 27, s, 'ground', 'The same under the pointer.']);
  });
  // The pairs that must hold in every theme: text, ground, least contrast.
  var CHECKS = [['ink', 'ground', 7], ['ink', 'fill', 7], ['ink-soft', 'ground', 4.5], ['ink-soft', 'hover', 4.5], ['ink-soft', 'fill', 4.5], ['ink-faint', 'ground', 4.5], ['ink-faint', 'band', 4.5], ['edge', 'ground', 3], ['edge', 'band', 3], ['edge', 'hover', 3], ['ink', 'lit-over', 7], ['ink-soft', 'lit-over', 4.5],
    // What stands in a step that goes on now: its words, a pull request in any state, and the marks.
    ['ink-soft', 'active-wash', 4.5], ['done-ink', 'active-wash', 4.5], ['failed-ink', 'active-wash', 4.5], ['asks-ink', 'active-wash', 4.5], ['edge', 'active-wash', 3], ['active', 'active-wash', 3]];
  Object.keys(STATES).forEach(function (s) { CHECKS.push([s + '-ink', 'ground', 4.5], [s + '-ink', 'band', 4.5], [s + '-ink', s + '-wash', 4.5]); });
  ['asks-ground', 'asks-over', 'asks-fill'].forEach(function (g) { CHECKS.push(['ink', g, 7], ['asks-ink', g, 4.5], ['asks-icon', g, 3], ['ink-soft', g, 4.5]); });
  // The word of a state on its own ground. At rest that is the fill, and the ground of the page in a row that has the fill itself.
  CHECKS.push(['done-ink', 'done-ground', 4.5], ['failed-ink', 'failed-ground', 4.5], ['done-ink', 'done-fill', 4.5], ['failed-ink', 'failed-fill', 4.5], ['active-ink', 'active-fill', 4.5]);
  // The mark of a state in the item where you are.
  CHECKS.push(['done-ink', 'fill', 3], ['failed-ink', 'fill', 3]);
  // The number of a limit, in a sidebar and under the pointer.
  CHECKS.push(['asks-ink', 'hover', 4.5], ['failed-ink', 'hover', 4.5], ['ink-faint', 'hover', 4.5]);
  // Marks and bars: on the page and in a bar, and the amounts also on the day you are on and beside each other.
  ['ground', 'band'].forEach(function (g) { ['done', 'failed', 'active', 'asks-icon'].forEach(function (m) { CHECKS.push([m, g, 3]); }); });
  ['ground', 'band', 'hover', 'fill', 'ink'].forEach(function (g) { CHECKS.push(['second', g, 3]); });
  // The pairs that only a dark theme draws.
  var DARK = [['turned', 'ground', 3]];
  // What else stands on a card or a step that waits: a state, pull requests, and the marks.
  ['asks-ground', 'asks-over'].forEach(function (g) { CHECKS.push(['active-ink', g, 4.5], ['done-ink', g, 4.5], ['failed-ink', g, 4.5], ['edge', g, 3], ['ink-faint', g, 3], ['active', g, 3]); });
  ['active-ground', 'active-over'].forEach(function (g) { CHECKS.push(['active-ink', g, 4.5]); });
  ['main', 'main-over', 'asks-main', 'asks-main-over', 'asks-lit', 'asks-lit-over', 'failed-main', 'failed-main-over', 'failed-lit', 'failed-lit-over'].forEach(function (g) { DARK.push(['ink', g, 4.5]); });
  // A line that tells something gives its own words to the button at its end.
  ['asks', 'failed'].forEach(function (s) { DARK.push([s + '-ink', s + '-lit', 4.5], [s + '-ink', s + '-lit-over', 4.5]); });
  var L = { active: '#155dfc', asks: '#d97706', done: '#16a34a', failed: '#dc2626' }, D = { active: '#6ea0fb', asks: '#f5b13d', done: '#4ade80', failed: '#f28587' };
  function t(id, name, dark, ground, ink, states) { return { id: id, name: name, dark: dark, values: Object.assign({ ground: ground, ink: ink }, states || (dark ? D : L)) }; }
  var THEMES = [
    t('zinc', 'Zinc', false, '#ffffff', '#09090b'),
    t('zinc-dark', 'Zinc dark', true, '#0f0f11', '#f7f7f8'),
    t('stroopwafel', 'Stroopwafel', false, '#fdf8f0', '#1c1206', { active: '#1f5fd0', asks: '#c2620a', done: '#4d7c0f', failed: '#c62f1d' }),
    t('stroopwafel-dark', 'Stroopwafel dark', true, '#17120b', '#faf3e8', { active: '#8fb4f5', asks: '#f0a63c', done: '#a3c95a', failed: '#f0907a' }),
    t('sage', 'Sage', false, '#f8fbf8', '#0a140e', { active: '#1d64c8', asks: '#b7700b', done: '#1c8a4c', failed: '#c53232' }),
    t('blueprint', 'Blueprint', true, '#0a2a5e', '#f2f7ff', { active: '#7cc4ff', asks: '#ffc83d', done: '#7ee2a8', failed: '#ffa3a0' }),
    t('butter', 'Butter', false, '#ffe88a', '#1f1700', { active: '#0b4fc4', asks: '#b03a00', done: '#0d6b35', failed: '#b3131f' }),
    t('contrast', 'High contrast', false, '#ffffff', '#000000', { active: '#0033a0', asks: '#7a3e00', done: '#005c2e', failed: '#a00000' })
  ];
  function lin(c) { return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
  function gam(c) { return c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055; }
  function rgb(h) { return [1, 3, 5].map(function (i) { return lin(parseInt(h.slice(i, i + 2), 16) / 255); }); }
  function lab(h) {
    var r = rgb(h), l = Math.cbrt(0.4122214708 * r[0] + 0.5363325363 * r[1] + 0.0514459929 * r[2]), m = Math.cbrt(0.2119034982 * r[0] + 0.6806995451 * r[1] + 0.1073969566 * r[2]), s = Math.cbrt(0.0883024619 * r[0] + 0.2817188376 * r[1] + 0.6299787005 * r[2]);
    return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
  }
  function hex(v) {
    var l = Math.pow(v[0] + 0.3963377774 * v[1] + 0.2158037573 * v[2], 3), m = Math.pow(v[0] - 0.1055613458 * v[1] - 0.0638541728 * v[2], 3), s = Math.pow(v[0] - 0.0894841775 * v[1] - 1.291485548 * v[2], 3);
    return '#' + [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s].map(function (c) { return Math.round(Math.min(1, Math.max(0, gam(Math.max(0, c)))) * 255).toString(16).padStart(2, '0'); }).join('');
  }
  function resolve(values) { var o = Object.assign({}, values); RELATIONS.forEach(function (r) { var a = lab(o[r[2]]), b = lab(o[r[3]]), p = r[1] / 100; o[r[0]] = hex(a.map(function (x, i) { return x * p + b[i] * (1 - p); })); }); return o; }
  function lum(h) { var r = rgb(h); return 0.2126 * r[0] + 0.7152 * r[1] + 0.0722 * r[2]; }
  function contrast(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function check(values) { var c = resolve(values); return CHECKS.concat(lum(c.ground) < lum(c.ink) ? DARK : []).map(function (k) { var n = contrast(c[k[0]], c[k[1]]); return { text: k[0], on: k[1], least: k[2], is: n, ok: n >= k[2] }; }); }
  var css = function () { return ':root, [data-theme] {\n' + RELATIONS.map(function (r) { return '  --' + r[0] + ': color-mix(in oklab, var(--' + r[2] + ') ' + r[1] + '%, var(--' + r[3] + '));'; }).join('\n') + '\n}\n'; };
  root.Theme = { RELATIONS: RELATIONS, STATES: STATES, CHECKS: CHECKS, DARK: DARK, THEMES: THEMES, resolve: resolve, contrast: contrast, check: check, css: css };
})(typeof window === 'undefined' ? globalThis : window);
