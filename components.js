/* The parts of the Intent system, on plain controls. Dialog, Menu and Palette do not handle focus and keys yet. */
(function () {
  var R = window.React, h = R.createElement, useState = R.useState;
  var ICONS = {"activity":[["path",{"d":"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]],"arrow-up":[["path",{"d":"m5 12 7-7 7 7"}],["path",{"d":"M12 19V5"}]],"arrow-right":[["path",{"d":"M5 12h14"}],["path",{"d":"m12 5 7 7-7 7"}]],"ban":[["circle",{"cx":"12","cy":"12","r":"10"}],["path",{"d":"M4.929 4.929 19.07 19.071"}]],"check":[["path",{"d":"M20 6 9 17l-5-5"}]],"chevron-down":[["path",{"d":"m6 9 6 6 6-6"}]],"chevron-right":[["path",{"d":"m9 18 6-6-6-6"}]],"circle":[["circle",{"cx":"12","cy":"12","r":"10"}]],"circle-alert":[["circle",{"cx":"12","cy":"12","r":"10"}],["line",{"x1":"12","x2":"12","y1":"8","y2":"12"}],["line",{"x1":"12","x2":"12.01","y1":"16","y2":"16"}]],"circle-help":[["circle",{"cx":"12","cy":"12","r":"10"}],["path",{"d":"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{"d":"M12 17h.01"}]],"copy":[["rect",{"width":"14","height":"14","x":"8","y":"8","rx":"2","ry":"2"}],["path",{"d":"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]],"external-link":[["path",{"d":"M15 3h6v6"}],["path",{"d":"M10 14 21 3"}],["path",{"d":"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}]],"file-text":[["path",{"d":"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{"d":"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{"d":"M10 9H8"}],["path",{"d":"M16 13H8"}],["path",{"d":"M16 17H8"}]],"folder-git-2":[["path",{"d":"M18 19a5 5 0 0 1-5-5v8"}],["path",{"d":"M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5"}],["circle",{"cx":"13","cy":"12","r":"2"}],["circle",{"cx":"20","cy":"19","r":"2"}]],"git-branch":[["path",{"d":"M15 6a9 9 0 0 0-9 9V3"}],["circle",{"cx":"18","cy":"6","r":"3"}],["circle",{"cx":"6","cy":"18","r":"3"}]],"git-pull-request":[["circle",{"cx":"18","cy":"18","r":"3"}],["circle",{"cx":"6","cy":"6","r":"3"}],["path",{"d":"M13 6h3a2 2 0 0 1 2 2v7"}],["line",{"x1":"6","x2":"6","y1":"9","y2":"21"}]],"git-merge":[["circle",{"cx":"18","cy":"18","r":"3"}],["circle",{"cx":"6","cy":"6","r":"3"}],["path",{"d":"M6 21V9a9 9 0 0 0 9 9"}]],"inbox":[["polyline",{"points":"22 12 16 12 14 15 10 15 8 12 2 12"}],["path",{"d":"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11"}]],"layers":[["path",{"d":"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{"d":"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{"d":"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]],"loader-circle":[["path",{"d":"M21 12a9 9 0 1 1-6.219-8.56"}]],"menu":[["path",{"d":"M4 5h16"}],["path",{"d":"M4 12h16"}],["path",{"d":"M4 19h16"}]],"message-square":[["path",{"d":"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}]],"moon":[["path",{"d":"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]],"panel-left-close":[["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}],["path",{"d":"M9 3v18"}],["path",{"d":"m16 15-3-3 3-3"}]],"panel-left-open":[["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}],["path",{"d":"M9 3v18"}],["path",{"d":"m14 9 3 3-3 3"}]],"pencil":[["path",{"d":"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{"d":"m15 5 4 4"}]],"plus":[["path",{"d":"M5 12h14"}],["path",{"d":"M12 5v14"}]],"radio":[["path",{"d":"M16.247 7.761a6 6 0 0 1 0 8.478"}],["path",{"d":"M19.075 4.933a10 10 0 0 1 0 14.134"}],["path",{"d":"M4.925 19.067a10 10 0 0 1 0-14.134"}],["path",{"d":"M7.753 16.239a6 6 0 0 1 0-8.478"}],["circle",{"cx":"12","cy":"12","r":"2"}]],"route":[["path",{"d":"M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15"}],["circle",{"cx":"18","cy":"19","r":"3"}],["circle",{"cx":"6","cy":"5","r":"3"}]],"search":[["path",{"d":"m21 21-4.34-4.34"}],["circle",{"cx":"11","cy":"11","r":"8"}]],"settings":[["path",{"d":"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{"cx":"12","cy":"12","r":"3"}]],"square":[["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}]],"square-pen":[["path",{"d":"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"}],["path",{"d":"M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"}]],"sun":[["circle",{"cx":"12","cy":"12","r":"4"}],["path",{"d":"M12 2v2"}],["path",{"d":"M12 20v2"}],["path",{"d":"m4.93 4.93 1.41 1.41"}],["path",{"d":"m17.66 17.66 1.41 1.41"}],["path",{"d":"M2 12h2"}],["path",{"d":"M20 12h2"}],["path",{"d":"m6.34 17.66-1.41 1.41"}],["path",{"d":"m19.07 4.93-1.41 1.41"}]],"target":[["circle",{"cx":"12","cy":"12","r":"10"}],["circle",{"cx":"12","cy":"12","r":"6"}],["circle",{"cx":"12","cy":"12","r":"2"}]],"terminal":[["path",{"d":"M12 19h8"}],["path",{"d":"m4 17 6-6-6-6"}]],"undo-2":[["path",{"d":"M9 14 4 9l5-5"}],["path",{"d":"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]],"x":[["path",{"d":"M18 6 6 18"}],["path",{"d":"m6 6 12 12"}]],"link-2":[["path",{"d":"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{"d":"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{"x1":"8","x2":"16","y1":"12","y2":"12"}]],"milestone":[["path",{"d":"M12 13v8"}],["path",{"d":"M12 3v3"}],["path",{"d":"M18.172 6a2 2 0 0 1 1.414.586l2.06 2.06a1.207 1.207 0 0 1 0 1.708l-2.06 2.06a2 2 0 0 1-1.414.586H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z"}]],"rocket":[["path",{"d":"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"}],["path",{"d":"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09"}],["path",{"d":"M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z"}],["path",{"d":"M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05"}]]};
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }
  function rest(p, omit) { var o = {}; for (var k in p) if (omit.indexOf(k) < 0) o[k] = p[k]; return o; }

  // What a person chose, kept for the next time. Without a name nothing is kept. Storage may be off; then it starts as given.
  function useKept(name, start) {
    var key = name && 'intent:' + name;
    var s = useState(function () { try { var v = key && localStorage.getItem(key); return v ? v === 'yes' : start; } catch (e) { return start; } });
    return [s[0], function (v) { s[1](v); try { if (key) localStorage.setItem(key, v ? 'yes' : 'no'); } catch (e) {} }];
  }
  var PHONE = '(max-width: 767px)';
  function usePhone() {
    var s = useState(function () { return matchMedia(PHONE).matches; });
    R.useEffect(function () { var m = matchMedia(PHONE), f = function () { s[1](m.matches); }; f(); m.addEventListener('change', f); return function () { m.removeEventListener('change', f); }; }, []);
    return s[0];
  }

  function Icon(p) {
    var nodes = ICONS[p.name] || [];
    return h('svg', { viewBox: '0 0 24 24', width: p.size || 16, height: p.size || 16, fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', className: cx('in-icon', p.className), 'aria-hidden': p.label ? undefined : true, role: p.label ? 'img' : undefined, 'aria-label': p.label },
      nodes.map(function (n, i) { return h(n[0], Object.assign({ key: i }, n[1])); }));
  }

  // Actions
  function Button(p) {
    var el = p.href ? 'a' : 'button';
    return h(el, Object.assign({ type: p.href ? undefined : 'button' }, rest(p, ['variant', 'size', 'icon', 'className', 'children']), { className: cx('in-btn', 'in-btn-' + (p.variant || 'default'), 'in-btn-' + (p.size || 'md'), p.className) }),
      p.icon && h(Icon, { name: p.icon, size: p.size === 'xs' ? 14 : 16 }), p.children);
  }
  function TextButton(p) { return h('button', Object.assign({ type: 'button' }, rest(p, ['className']), { className: cx('in-textbtn', p.className) })); }
  function IconButton(p) { return h('button', Object.assign({ type: 'button' }, rest(p, ['label', 'icon', 'className']), { 'aria-label': p.label, title: p.label, className: cx('in-iconbtn', p.className) }), h(Icon, { name: p.icon })); }

  // Status
  function Badge(p) { return h('span', { className: cx('in-badge', 'in-badge-' + (p.tone || 'idle'), p.className) }, p.spin && h(Icon, { name: 'loader-circle', size: 12, className: 'in-spin' }), p.children); }
  function Status(p) { return h('span', { className: cx('in-status', 'in-tone-' + (p.tone || 'idle')) }, h('span', { 'aria-hidden': true, className: 'in-dot' }), h('span', { className: 'in-status-word' }, p.children)); }
  function Progress(p) {
    var pct = p.total > 0 ? Math.min(100, Math.round(p.done / p.total * 100)) : 0;
    return h('span', { className: 'in-progress' },
      h('span', { role: 'progressbar', 'aria-label': p.label || 'Progress', 'aria-valuemin': 0, 'aria-valuemax': p.total, 'aria-valuenow': p.done, className: 'in-progress-track' }, h('span', { className: cx('in-progress-bar', p.done >= p.total && 'is-done'), style: { width: pct + '%' } })),
      h('span', { className: 'in-progress-text' }, p.done + ' of ' + p.total));
  }

  // Forms
  function Field(p) {
    var id = R.useId();
    return h('div', { className: 'in-field' }, h('label', { htmlFor: id }, p.label),
      p.multiline ? h('textarea', Object.assign({ id: id, rows: 3 }, rest(p, ['label', 'hint', 'error', 'multiline']), { className: 'in-input in-textarea', 'aria-invalid': p.error ? true : undefined, 'aria-describedby': (p.hint || p.error) ? id + 'h' : undefined }))
        : h('input', Object.assign({ id: id }, rest(p, ['label', 'hint', 'error', 'multiline']), { className: 'in-input', 'aria-invalid': p.error ? true : undefined, 'aria-describedby': (p.hint || p.error) ? id + 'h' : undefined })),
      (p.error || p.hint) && h('span', { id: id + 'h', className: cx('in-hint', p.error && 'is-error') }, p.error || p.hint));
  }
  function Select(p) {
    return h('span', { className: 'in-select' }, h('select', Object.assign({}, rest(p, ['options', 'label']), { 'aria-label': p.label }), p.options.map(function (o) { return h('option', { key: o, value: o }, o); })), h(Icon, { name: 'chevron-down' }));
  }
  function Switch(p) {
    var s = useState(!!p.defaultChecked), on = p.checked === undefined ? s[0] : p.checked;
    return h('label', { className: cx('in-switch', p.disabled && 'is-off') }, h('input', { type: 'checkbox', role: 'switch', checked: on, disabled: p.disabled, onChange: function (e) { s[1](e.target.checked); p.onChange && p.onChange(e.target.checked); } }), p.children);
  }
  function Segmented(p) {
    var s = useState(p.defaultValue || p.options[0]), v = p.value === undefined ? s[0] : p.value;
    return h('div', { role: 'group', 'aria-label': p.label, className: 'in-seg' }, p.options.map(function (o) {
      return h('button', { key: o, type: 'button', 'aria-pressed': v === o, onClick: function () { s[1](o); p.onChange && p.onChange(o); } }, o);
    }));
  }
  function Composer(p) {
    var s = useState(p.defaultValue || ''), ready = !!s[0].trim(), box = R.useRef(null);
    function send(e) { e.preventDefault(); if (ready) { p.onSend && p.onSend(s[0].trim()); s[1](''); box.current.focus(); } }
    return h('form', { className: 'in-composer', onSubmit: send },
      h('textarea', { ref: box, 'aria-label': p.label || 'Message', rows: p.rows || 1, placeholder: p.placeholder, value: s[0], onChange: function (e) { s[1](e.target.value); }, onKeyDown: function (e) { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) send(e); } }),
      h('div', { className: 'in-composer-foot' }, h('span', { className: 'in-composer-note' }, p.note), h('button', { type: 'submit', 'aria-label': 'Send', title: 'Send (Enter)', disabled: !ready, className: 'in-send' }, h(Icon, { name: 'arrow-up' }))));
  }

  // Layout
  var TONE_WORD = { running: 'in progress', you: 'needs you', done: 'done', fail: 'failed' };
  function Shell(p) {
    // On a phone the sidebar starts folded, and open it takes the whole width until you choose.
    var phone = usePhone(), kept = useKept(p.remember, !!p.folded), open = useState(false), folded = phone ? !open[0] : kept[0];
    function fold(v) { if (phone) open[1](!v); else kept[1](v); }
    function item(it) {
      var name = [it.label, TONE_WORD[it.tone], it.count].filter(Boolean).join(', ');
      return h('a', { key: it.label, href: it.href || '#', onClick: function (e) { if (!it.href) e.preventDefault(); open[1](false); p.onNavigate && p.onNavigate(it.label); }, 'aria-current': it.current ? 'page' : undefined, 'aria-label': name, title: folded ? name : undefined, className: 'in-nav-item' },
        it.icon ? h(Icon, { name: it.icon }) : it.tone ? h('span', { className: cx('in-nav-dot', 'in-tone-' + it.tone) }, h('span', { className: 'in-dot' })) : null,
        folded ? !it.icon && h('span', { 'aria-hidden': true }, it.label[0]) : h('span', { className: 'in-nav-label' }, it.label), !folded && it.count ? h('span', { className: 'in-nav-count' }, it.count) : null);
    }
    return h('div', { className: cx('in-shell', folded && 'is-folded') },
      h('aside', { 'aria-label': 'Sidebar', className: 'in-sidebar' },
        h('div', { className: 'in-brand' }, !folded && h('span', { className: 'in-brand-name' }, p.brand), h(IconButton, { icon: folded ? 'panel-left-open' : 'panel-left-close', label: folded ? 'Show the sidebar' : 'Hide the sidebar', 'aria-expanded': !folded, onClick: function () { fold(!folded); } })),
        h('nav', { 'aria-label': 'Main', className: 'in-nav' }, p.groups.map(function (g, i) {
          return h('div', { key: i, role: 'group', 'aria-label': g.label, className: 'in-nav-group' }, g.label && !folded && h('span', { 'aria-hidden': true, className: 'in-nav-title' }, g.label), g.items.map(item));
        }))),
      h('main', { className: 'in-main' }, p.children));
  }
  function PageHeader(p) {
    return h('header', { className: 'in-header' },
      p.up ? h(R.Fragment, null, h('a', { href: p.upHref || '#', className: 'in-crumb', onClick: function (e) { if (!p.upHref) e.preventDefault(); p.onUp && p.onUp(); } }, p.up), h('span', { 'aria-hidden': true, className: 'in-slash' }, '/'), h('h1', { className: 'in-crumb-title' }, p.title)) : h('h1', { className: 'in-title' }, p.title),
      p.children, h('span', { className: 'in-spacer' }), p.right);
  }
  function SectionBar(p) {
    return h('div', { className: cx('in-bar', p.className) }, h('h2', { className: 'in-bar-title' }, p.title, p.count !== undefined && h('span', { className: 'in-bar-count' }, p.count)), p.children, p.right !== undefined && h(R.Fragment, null, h('span', { className: 'in-spacer' }), h('span', { className: 'in-bar-right' }, p.right)));
  }
  function BarDetails(p) {
    var kept = useKept(p.remember, !!p.defaultOpen);
    return h('details', { open: kept[0], onToggle: function (e) { if (e.target === e.currentTarget && e.currentTarget.open !== kept[0]) kept[1](e.currentTarget.open); }, className: 'in-details' }, h('summary', { className: 'in-bar' }, h(Icon, { name: 'chevron-right', size: 14, className: 'in-chevron' }), h('span', { className: 'in-bar-title' }, p.title, p.count !== undefined && h('span', { className: 'in-bar-count' }, p.count)), p.note && h('span', { className: 'in-bar-note' }, p.note)), p.children);
  }
  function Inset(p) { return h('div', { className: 'in-inset' }, p.children); }
  function LineNote(p) { return h('div', { role: p.tone === 'fail' ? 'alert' : p.tone ? 'status' : undefined, className: cx('in-linenote', p.tone && 'in-linenote-' + p.tone) }, h('span', null, p.children), p.action); }
  function WithAside(p) { return h('div', { className: 'in-withaside' }, h('div', { className: 'in-withaside-main' }, p.children), h('aside', { 'aria-label': p.label, className: 'in-aside' }, p.aside)); }
  function AsideSection(p) { return h('section', { className: 'in-aside-section' }, p.title && h('h3', null, p.title), p.children); }
  function Table(p) {
    return h('div', { className: 'in-table-wrap' }, h('table', { className: 'in-table' }, h('thead', null, h('tr', null, p.columns.map(function (c, i) { return h('th', { key: i, scope: 'col' }, c); }))), h('tbody', null, p.rows.map(function (r, i) { return h('tr', { key: i }, r.map(function (c, j) { return h('td', { key: j }, c); })); }))));
  }
  function Row(p) {
    return h('a', { href: p.href || '#', onClick: function (e) { if (!p.href) e.preventDefault(); p.onClick && p.onClick(); }, 'aria-current': p.current ? 'true' : undefined, className: 'in-row' },
      h('span', { className: 'in-row-main' }, h('span', { className: 'in-row-title' }, p.title), p.meta && h('span', { className: 'in-row-meta' }, p.meta)),
      p.status && h('span', { className: 'in-row-status' }, p.status), p.reason && h('span', { className: cx('in-row-reason', p.failed && 'is-fail') }, p.reason), p.age && h('span', { className: 'in-row-age' }, p.age));
  }
  function Board(p) {
    return h('div', { className: 'in-board', style: { gridTemplateColumns: 'repeat(' + p.columns.length + ', minmax(15.5rem, 1fr))' } }, p.columns.map(function (c) {
      return h('section', { key: c.title, 'aria-label': c.title, className: 'in-board-col' }, h('div', { className: cx('in-board-head', c.yours && 'is-yours') }, h('h2', null, c.title, h('span', null, c.cards.length)), c.about && h('p', null, c.about)),
        c.cards.map(function (d, i) { return h('a', { key: i, href: '#', onClick: function (e) { e.preventDefault(); }, className: 'in-board-card' }, h('strong', null, d.title), d.text && h('span', null, d.text), d.badges && h('span', { className: 'in-board-badges' }, d.badges)); }),
        !c.cards.length && h('p', { className: 'in-board-empty' }, c.empty || 'Nothing here.'));
    }));
  }

  // Overlays. These are the surfaces only, without focus and keys.
  function Dialog(p) { return h('div', { role: 'dialog', 'aria-modal': p.inline ? undefined : true, 'aria-label': p.title, className: 'in-dialog' }, h('h2', null, p.title), h('div', { className: 'in-dialog-body' }, p.children), p.actions && h('div', { className: 'in-dialog-actions' }, p.actions)); }
  function Menu(p) {
    return h('div', { role: 'menu', 'aria-label': p.label, className: 'in-menu' }, p.items.map(function (it, i) {
      if (it === '-') return h('div', { key: i, role: 'separator', className: 'in-menu-sep' });
      if (it.heading) return h('div', { key: i, className: 'in-menu-label' }, it.heading);
      return h('button', { key: i, type: 'button', role: it.checked === undefined ? 'menuitem' : 'menuitemradio', 'aria-checked': it.checked, className: cx('in-menu-item', it.danger && 'is-danger') }, h('span', { className: 'in-menu-mark' }, it.checked ? h(Icon, { name: 'check', size: 14 }) : it.icon && h(Icon, { name: it.icon, size: 14 })), it.label, it.hint && h('kbd', null, it.hint));
    }));
  }
  function Palette(p) {
    var s = useState(''), q = s[0].toLowerCase();
    var groups = p.groups.map(function (g) { return { label: g.label, items: g.items.filter(function (i) { return i.label.toLowerCase().indexOf(q) >= 0; }) }; }).filter(function (g) { return g.items.length; });
    return h('div', { className: 'in-palette' }, h('div', { className: 'in-palette-search' }, h(Icon, { name: 'search' }), h('input', { 'aria-label': 'Search', placeholder: p.placeholder, value: s[0], onChange: function (e) { s[1](e.target.value); } })),
      groups.length ? groups.map(function (g, gi) { return h('div', { key: g.label, role: 'group', 'aria-label': g.label }, h('div', { className: 'in-menu-label' }, g.label), g.items.map(function (it, i) { return h('button', { key: it.label, type: 'button', className: cx('in-menu-item', gi === 0 && i === 0 && 'is-on') }, h('span', { className: 'in-menu-mark' }, it.icon && h(Icon, { name: it.icon, size: 14 })), h('span', { className: 'in-nav-label' }, it.label), it.meta && h('span', { className: 'in-row-meta' }, it.meta)); })); }) : h('p', { className: 'in-palette-none' }, 'Nothing matches “' + s[0] + '”.'));
  }

  // Content
  // Written text comes from people and agents, so nothing in it is trusted: it is read into a page that never runs,
  // and only the elements below are built again. Anything else keeps its words and loses its element.
  var TAGS = { H1: 'h2', H2: 'h2', H3: 'h3', H4: 'h4', H5: 'h4', H6: 'h4', P: 'p', UL: 'ul', OL: 'ol', LI: 'li', STRONG: 'strong', B: 'strong', EM: 'em', I: 'em', DEL: 'del', S: 'del', CODE: 'code', PRE: 'pre', BLOCKQUOTE: 'blockquote', BR: 'br', HR: 'hr', THEAD: 'thead', TBODY: 'tbody', TR: 'tr', TH: 'th', TD: 'td' };
  var DROPPED = /^(script|style|template|iframe|object|embed|noscript|svg|math|title|textarea|select|button)$/i;
  function safeHref(v) { try { return /^(https?|mailto):$/.test(new URL(v, 'https://relative.invalid/').protocol) ? v : undefined; } catch (e) { return undefined; } }
  function build(node, key) {
    if (node.nodeType === 3) return node.data;
    if (node.nodeType !== 1 || DROPPED.test(node.nodeName)) return null;
    var name = node.nodeName, kids = Array.prototype.map.call(node.childNodes, build);
    if (/^(TABLE|THEAD|TBODY|TR|UL|OL)$/.test(name)) kids = kids.filter(function (k) { return typeof k !== 'string' || k.trim(); });
    if (name === 'IMG') return node.getAttribute('alt') || null;
    if (name === 'A') { var href = safeHref(node.getAttribute('href') || ''); return node.hasAttribute('href') && href !== undefined ? h('a', { key: key, href: href, rel: 'noopener noreferrer' }, kids) : h(R.Fragment, { key: key }, kids); }
    if (name === 'TABLE') return h('div', { key: key, className: 'in-table-wrap' }, h('table', { className: 'in-table' }, kids));
    var tag = Object.prototype.hasOwnProperty.call(TAGS, name) && TAGS[name];
    if (tag === 'br' || tag === 'hr') return h(tag, { key: key });
    return tag ? h(tag, { key: key }, kids) : h(R.Fragment, { key: key }, kids);
  }
  function Markdown(p) {
    var made = R.useMemo(function () { return p.html ? Array.prototype.map.call(new DOMParser().parseFromString(p.html, 'text/html').body.childNodes, build) : null; }, [p.html]);
    return h('div', { className: cx('in-md', p.size === 'block' && 'in-md-block') }, made || p.children);
  }
  function Command(p) {
    var s = useState(''), code = R.useRef(null), timer = R.useRef(0);
    R.useEffect(function () { return function () { clearTimeout(timer.current); }; }, []);
    function say(v) { s[1](v); clearTimeout(timer.current); timer.current = setTimeout(function () { s[1](''); }, v === 'Copied' ? 2000 : 6000); }
    function copy() {
      Promise.resolve().then(function () { return navigator.clipboard.writeText(p.children); }).then(function () { say('Copied'); }, function () { if (code.current) getSelection().selectAllChildren(code.current); say('Not copied'); });
    }
    return h(R.Fragment, null, h('button', { type: 'button', className: 'in-command', 'aria-label': 'Copy ' + p.children, title: s[0] === 'Not copied' ? 'It is selected: copy it with your keyboard' : s[0] || 'Copy', onClick: copy }, h('code', { ref: code }, p.children), h('span', { className: 'in-command-do' }, h(Icon, { name: s[0] === 'Copied' ? 'check' : s[0] ? 'x' : 'copy', size: 16 }), s[0] === 'Not copied' && s[0])),
      h('span', { role: 'status', className: 'in-heard' }, s[0] === 'Not copied' ? 'Not copied. It is selected: copy it with your keyboard.' : s[0]));
  }
  function EventLog(p) {
    return h('ol', { className: 'in-log', 'aria-label': p.label || 'Events' }, p.events.map(function (e, i) {
      if (e.divider) return h('li', { key: i, className: 'in-log-divider' }, h('span', null, e.divider));
      return h('li', { key: i, className: cx('in-log-row', e.tone && 'in-log-' + e.tone) }, h('time', null, e.at), h(Icon, { name: e.icon || 'circle', size: 14 }), h('span', { className: 'in-log-text' }, e.text, e.code && h('code', null, e.code)), h('span', { className: 'in-log-end' }, e.end));
    }));
  }

  // The three parts of a stream (new for this app)
  var STEP = { done: ['check', 'Done'], running: [null, 'In progress'], ready: ['circle', 'Ready'], blocked: ['ban', 'Blocked'], you: [null, 'Needs you'], review: ['git-pull-request', 'In review'], confirm: ['circle-help', 'Merged. Is it live?'] };
  function Path(p) {
    return h('ol', { className: 'in-path', 'aria-label': p.label || 'Path' }, p.steps.map(function (s, i) {
      if (s.milestone) return h('li', { key: i, className: 'in-path-milestone' }, h('span', null, s.milestone), s.note && h('span', { className: 'in-bar-note' }, s.note));
      var k = STEP[s.state] || STEP.ready;
      return h('li', { key: i, className: cx('in-path-step', 'is-' + s.state) },
        h('span', { className: 'in-path-mark' }, k[0] ? h(Icon, { name: k[0], size: 14, label: k[1] }) : h('span', { role: 'img', 'aria-label': k[1], className: cx('in-dot-wrap', s.state === 'you' ? 'in-tone-you' : 'in-tone-running') }, h('span', { className: 'in-dot' }))),
        h('span', { className: 'in-path-main' }, h('span', { className: 'in-path-title' }, s.title), s.waits && h('span', { className: 'in-path-waits' }, 'Waits for ' + s.waits), s.question && h('span', { className: 'in-path-question' }, s.question)),
        h('span', { className: 'in-path-proof' }, s.proof || (s.state === 'done' || s.waits || s.question ? null : k[1])));
    }));
  }
  function Decision(p) {
    return h('div', { className: cx('in-decision', p.open && 'is-open') }, h('div', { className: 'in-decision-head' }, p.open ? h(Status, { tone: 'you' }, 'Open') : h(Status, { tone: 'done' }, 'Decided'), h('span', { className: 'in-row-meta' }, p.when)), h('p', { className: 'in-decision-title' }, p.title), p.suggestion && h('p', { className: 'in-decision-suggestion' }, h('span', null, 'The agent would choose: '), p.suggestion), p.why && h('p', { className: 'in-decision-why' }, p.why), p.replaces && h('p', { className: 'in-decision-why' }, 'Replaces: ', h('s', null, p.replaces)), p.actions && h('div', { className: 'in-decision-actions' }, p.actions));
  }

  window.Intent = { Icon: Icon, iconNames: Object.keys(ICONS), Button: Button, TextButton: TextButton, IconButton: IconButton, Badge: Badge, Status: Status, Progress: Progress, Field: Field, Select: Select, Switch: Switch, Segmented: Segmented, Composer: Composer, Shell: Shell, PageHeader: PageHeader, SectionBar: SectionBar, BarDetails: BarDetails, Inset: Inset, LineNote: LineNote, WithAside: WithAside, AsideSection: AsideSection, Table: Table, Row: Row, Board: Board, Dialog: Dialog, Menu: Menu, Palette: Palette, Markdown: Markdown, Command: Command, EventLog: EventLog, Path: Path, Decision: Decision };
})();
