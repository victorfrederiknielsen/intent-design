/* The parts of the Intent system, on plain controls. */
(function () {
  var R = window.React, h = R.createElement, useState = R.useState, useRef = R.useRef, useEffect = R.useEffect, useLayoutEffect = R.useLayoutEffect;
  var ICONS = {"bold":[["path",{"d":"M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8"}]],"italic":[["path",{"d":"M19 4h-9M14 20H5M15 4 9 20"}]],"heading":[["path",{"d":"M6 12h12M6 20V4M18 20V4"}]],"list":[["path",{"d":"M3 5h.01M3 12h.01M3 19h.01M8 5h13M8 12h13M8 19h13"}]],"code":[["path",{"d":"m16 18 6-6-6-6M8 6l-6 6 6 6"}]],"download":[["path",{"d":"M12 15V3M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5"}]],"app-window":[["rect",{"x":"2","y":"4","width":"20","height":"16","rx":"2"}],["path",{"d":"M10 4v4M2 8h20M6 4v4"}]],"select":[["path",{"d":"M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z"}],["path",{"d":"M5 3a2 2 0 0 0-2 2M19 3a2 2 0 0 1 2 2M5 21a2 2 0 0 1-2-2M9 3h1M9 21h2M14 3h1M3 9v1M21 9v2M3 14v1"}]],"circle-half":[["circle",{"cx":"12","cy":"12","r":"10"}],["path",{"d":"M12 6a6 6 0 0 1 0 12z","fill":"currentColor"}]],"activity":[["path",{"d":"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]],"arrow-up":[["path",{"d":"m5 12 7-7 7 7"}],["path",{"d":"M12 19V5"}]],"arrow-right":[["path",{"d":"M5 12h14"}],["path",{"d":"m12 5 7 7-7 7"}]],"ban":[["circle",{"cx":"12","cy":"12","r":"10"}],["path",{"d":"M4.929 4.929 19.07 19.071"}]],"check":[["path",{"d":"M20 6 9 17l-5-5"}]],"chevron-down":[["path",{"d":"m6 9 6 6 6-6"}]],"chevron-right":[["path",{"d":"m9 18 6-6-6-6"}]],"circle":[["circle",{"cx":"12","cy":"12","r":"10"}]],"circle-alert":[["circle",{"cx":"12","cy":"12","r":"10"}],["line",{"x1":"12","x2":"12","y1":"8","y2":"12"}],["line",{"x1":"12","x2":"12.01","y1":"16","y2":"16"}]],"circle-help":[["circle",{"cx":"12","cy":"12","r":"10"}],["path",{"d":"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{"d":"M12 17h.01"}]],"copy":[["rect",{"width":"14","height":"14","x":"8","y":"8","rx":"2","ry":"2"}],["path",{"d":"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]],"external-link":[["path",{"d":"M15 3h6v6"}],["path",{"d":"M10 14 21 3"}],["path",{"d":"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}]],"file-text":[["path",{"d":"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{"d":"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{"d":"M10 9H8"}],["path",{"d":"M16 13H8"}],["path",{"d":"M16 17H8"}]],"folder-git-2":[["path",{"d":"M18 19a5 5 0 0 1-5-5v8"}],["path",{"d":"M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5"}],["circle",{"cx":"13","cy":"12","r":"2"}],["circle",{"cx":"20","cy":"19","r":"2"}]],"git-branch":[["path",{"d":"M15 6a9 9 0 0 0-9 9V3"}],["circle",{"cx":"18","cy":"6","r":"3"}],["circle",{"cx":"6","cy":"18","r":"3"}]],"git-pull-request":[["circle",{"cx":"18","cy":"18","r":"3"}],["circle",{"cx":"6","cy":"6","r":"3"}],["path",{"d":"M13 6h3a2 2 0 0 1 2 2v7"}],["line",{"x1":"6","x2":"6","y1":"9","y2":"21"}]],"git-merge":[["circle",{"cx":"18","cy":"18","r":"3"}],["circle",{"cx":"6","cy":"6","r":"3"}],["path",{"d":"M6 21V9a9 9 0 0 0 9 9"}]],"inbox":[["polyline",{"points":"22 12 16 12 14 15 10 15 8 12 2 12"}],["path",{"d":"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11"}]],"layers":[["path",{"d":"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{"d":"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{"d":"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]],"loader-circle":[["path",{"d":"M21 12a9 9 0 1 1-6.219-8.56"}]],"menu":[["path",{"d":"M4 5h16"}],["path",{"d":"M4 12h16"}],["path",{"d":"M4 19h16"}]],"message-square":[["path",{"d":"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}]],"moon":[["path",{"d":"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]],"panel-right-close":[["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}],["path",{"d":"M15 3v18"}],["path",{"d":"m8 9 3 3-3 3"}]],"panel-right-open":[["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}],["path",{"d":"M15 3v18"}],["path",{"d":"m10 15-3-3 3-3"}]],"maximize-2":[["path",{"d":"M15 3h6v6"}],["path",{"d":"m21 3-7 7"}],["path",{"d":"m3 21 7-7"}],["path",{"d":"M9 21H3v-6"}]],"minimize-2":[["path",{"d":"m14 10 7-7"}],["path",{"d":"M20 10h-6V4"}],["path",{"d":"m3 21 7-7"}],["path",{"d":"M4 14h6v6"}]],"panel-left-close":[["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}],["path",{"d":"M9 3v18"}],["path",{"d":"m16 15-3-3 3-3"}]],"panel-left-open":[["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}],["path",{"d":"M9 3v18"}],["path",{"d":"m14 9 3 3-3 3"}]],"pencil":[["path",{"d":"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{"d":"m15 5 4 4"}]],"pause":[["rect",{"x":"14","y":"3","width":"5","height":"18","rx":"1"}],["rect",{"x":"5","y":"3","width":"5","height":"18","rx":"1"}]],"play":[["path",{"d":"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]],"columns":[["path",{"d":"M6 5v11"}],["path",{"d":"M12 5v6"}],["path",{"d":"M18 5v14"}]],"minus":[["path",{"d":"M5 12h14"}]],"plus":[["path",{"d":"M5 12h14"}],["path",{"d":"M12 5v14"}]],"radio":[["path",{"d":"M16.247 7.761a6 6 0 0 1 0 8.478"}],["path",{"d":"M19.075 4.933a10 10 0 0 1 0 14.134"}],["path",{"d":"M4.925 19.067a10 10 0 0 1 0-14.134"}],["path",{"d":"M7.753 16.239a6 6 0 0 1 0-8.478"}],["circle",{"cx":"12","cy":"12","r":"2"}]],"route":[["path",{"d":"M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15"}],["circle",{"cx":"18","cy":"19","r":"3"}],["circle",{"cx":"6","cy":"5","r":"3"}]],"search":[["path",{"d":"m21 21-4.34-4.34"}],["circle",{"cx":"11","cy":"11","r":"8"}]],"settings":[["path",{"d":"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{"cx":"12","cy":"12","r":"3"}]],"square":[["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}]],"square-pen":[["path",{"d":"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"}],["path",{"d":"M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"}]],"sun":[["circle",{"cx":"12","cy":"12","r":"4"}],["path",{"d":"M12 2v2"}],["path",{"d":"M12 20v2"}],["path",{"d":"m4.93 4.93 1.41 1.41"}],["path",{"d":"m17.66 17.66 1.41 1.41"}],["path",{"d":"M2 12h2"}],["path",{"d":"M20 12h2"}],["path",{"d":"m6.34 17.66-1.41 1.41"}],["path",{"d":"m19.07 4.93-1.41 1.41"}]],"target":[["circle",{"cx":"12","cy":"12","r":"10"}],["circle",{"cx":"12","cy":"12","r":"6"}],["circle",{"cx":"12","cy":"12","r":"2"}]],"terminal":[["path",{"d":"M12 19h8"}],["path",{"d":"m4 17 6-6-6-6"}]],"undo-2":[["path",{"d":"M9 14 4 9l5-5"}],["path",{"d":"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]],"x":[["path",{"d":"M18 6 6 18"}],["path",{"d":"m6 6 12 12"}]],"link-2":[["path",{"d":"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{"d":"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{"x1":"8","x2":"16","y1":"12","y2":"12"}]],"milestone":[["path",{"d":"M12 13v8"}],["path",{"d":"M12 3v3"}],["path",{"d":"M18.172 6a2 2 0 0 1 1.414.586l2.06 2.06a1.207 1.207 0 0 1 0 1.708l-2.06 2.06a2 2 0 0 1-1.414.586H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z"}]],"rocket":[["path",{"d":"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"}],["path",{"d":"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09"}],["path",{"d":"M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z"}],["path",{"d":"M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05"}]]};
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }
  // A choice is a word, or { value, label } when the app's word differs from the one you read.
  function choice(o) { return typeof o === 'object' ? o : { value: o, label: o }; }
  // A link without an address does nothing but call back.
  function follow(p, call) { return { href: p.href || '#', onClick: function (e) { if (!p.href) e.preventDefault(); call && call(e); } }; }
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

  /* Tools where a text may be kept. The address alone says which: nothing is asked of them. The marks are from Simple Icons. */
  var PLACES = [
    { name: 'Linear', host: 'linear.app', d: 'M2.886 4.18A11.982 11.982 0 0 1 11.99 0C18.624 0 24 5.376 24 12.009c0 3.64-1.62 6.903-4.18 9.105L2.887 4.18ZM1.817 5.626l16.556 16.556c-.524.33-1.075.62-1.65.866L.951 7.277c.247-.575.537-1.126.866-1.65ZM.322 9.163l14.515 14.515c-.71.172-1.443.282-2.195.322L0 11.358a12 12 0 0 1 .322-2.195Zm-.17 4.862 9.823 9.824a12.02 12.02 0 0 1-9.824-9.824Z' },
    { name: 'GitHub', host: 'github.com', d: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12' }
  ];
  /* { name, mark } of an address, or null when it is not a page on the web. */
  function placeOf(url) {
    try { var u = new URL(url); } catch (e) { return null; }
    if (!/^https?:$/.test(u.protocol)) return null;
    var host = u.hostname.toLowerCase(), known = PLACES.filter(function (x) { return host === x.host || host.slice(-x.host.length - 1) === '.' + x.host; })[0];
    return { name: known ? known.name : host, mark: known ? known.d : null };
  }
  function placeMark(at, size, name) {
    if (!at.mark) return h(Icon, { name: 'link-2', size: size, label: name });
    return h('svg', { viewBox: '0 0 24 24', width: size || 16, height: size || 16, fill: 'currentColor', className: 'in-icon in-place', 'aria-hidden': name ? undefined : true, role: name ? 'img' : undefined, 'aria-label': name }, name && h('title', null, name), h('path', { d: at.mark }));
  }
  function Place(p) { var at = placeOf(p.url); return at && placeMark(at, p.size, 'Kept in ' + at.name); }
  /* The way to a text that is kept elsewhere. */
  /* The way to where something is kept. With words inside, such as web#412, it is small enough for the end of a line. */
  function Source(p) { var at = placeOf(p.url); return at && h('a', { className: cx('in-source', p.children && 'is-small'), href: p.url, title: p.title, target: '_blank', rel: 'noopener noreferrer' }, placeMark(at, p.children ? 14 : 16), h('span', null, p.children || 'Open in ' + at.name)); }

  // Actions
  function Button(p) {
    var el = p.href ? 'a' : 'button';
    return h(el, Object.assign({ type: p.href ? undefined : 'button' }, rest(p, ['variant', 'size', 'icon', 'className', 'children']), { className: cx('in-btn', 'in-btn-' + (p.variant || 'default'), 'in-btn-' + (p.size || 'md'), p.className) }),
      p.icon && h(Icon, { name: p.icon, size: p.size === 'xs' ? 14 : 16 }), p.children);
  }
  function TextButton(p) { return h('button', Object.assign({ type: 'button' }, rest(p, ['className']), { className: cx('in-textbtn', p.className) })); }
  function IconButton(p) { return h('button', Object.assign({ type: 'button' }, rest(p, ['label', 'icon', 'className']), { 'aria-label': p.label, title: p.label, className: cx('in-iconbtn', p.className) }), h(Icon, { name: p.icon })); }

  // Status
  /* An agent works at this moment. It moves only as long as that is true. `label` is read out; leave it out when a word beside it says the same. */
  function Working(p) { return h('span', { className: 'in-working', role: p.label ? 'img' : undefined, 'aria-label': p.label, 'aria-hidden': p.label ? undefined : true }, h('i'), h('i'), h('i')); }
  /* The page itself waits for something. It shows after a second, so what is quick never blinks. */
  function Loading(p) {
    var s = useState(false);
    useEffect(function () { var t = setTimeout(function () { s[1](true); }, 1000); return function () { clearTimeout(t); }; }, []);
    return h('div', { role: 'status', className: 'in-loading' }, (s[0] || p.now) && h(R.Fragment, null, h(Icon, { name: 'loader-circle', size: 14, className: 'in-spin' }), p.children || 'Loading'));
  }
  function Badge(p) { return h('span', { className: cx('in-badge', 'in-badge-' + (p.tone || 'idle'), p.className) }, p.works && h(Working), p.children); }
  /* With an `href` or `onClick` it is a link to what it says. */
  function Status(p) { var go = p.href || p.onClick; return h(go ? 'a' : 'span', Object.assign({ className: cx('in-status', 'in-tone-' + (p.tone || 'idle')) }, go && follow(p, p.onClick), p.label && { 'aria-label': p.label }, p.card && { 'data-card': p.card }), p.tone === 'running' ? h(Working) : h('span', { 'aria-hidden': true, className: 'in-dot' }), h('span', { className: 'in-status-word' }, p.children)); }
  function Progress(p) {
    var pct = p.total > 0 ? Math.min(100, Math.round(p.done / p.total * 100)) : 0;
    return h('span', { className: 'in-progress' },
      h('span', { role: 'progressbar', 'aria-label': p.label || 'Progress', 'aria-valuemin': 0, 'aria-valuemax': p.total, 'aria-valuenow': p.done, className: 'in-progress-track' }, h('span', { className: cx('in-progress-bar', p.done >= p.total && 'is-done'), style: { width: pct + '%' } })),
      h('span', { className: 'in-progress-text' }, p.done + ' of ' + p.total));
  }

  var BLOCK = [['done', 'merged'], ['open', 'open'], ['doing', 'in progress'], ['todo', 'planned']];
  /* items: [{ state }], one for each pull request, in the order of the plan. */
  function Blocks(p) {
    var said = BLOCK.map(function (b) { var n = p.items.filter(function (i) { return i.state === b[0] || b[0] === 'doing' && i.state === 'working'; }).length; return n && n + ' ' + b[1]; }).filter(Boolean);
    var name = p.items.length + (p.items.length === 1 ? ' PR: ' : ' PRs: ') + said.join(', ');
    return p.items.length ? h('span', { role: 'img', 'aria-label': name, title: name, className: 'in-blocks' }, p.items.map(function (i, n) { return h('i', { key: n, className: 'is-' + (i.state === 'working' ? 'doing' : i.state) }); })) : null;
  }

  // Forms
  function Field(p) {
    var id = R.useId();
    return h('div', { className: 'in-field' }, h('label', { htmlFor: id }, p.label),
      p.multiline ? h('textarea', Object.assign({ id: id, rows: 3 }, rest(p, ['label', 'hint', 'error', 'multiline']), { className: 'in-input in-textarea', 'aria-invalid': p.error ? true : undefined, 'aria-describedby': (p.hint || p.error) ? id + 'h' : undefined }))
        : h('input', Object.assign({ id: id }, rest(p, ['label', 'hint', 'error', 'multiline']), { className: 'in-input', 'aria-invalid': p.error ? true : undefined, 'aria-describedby': (p.hint || p.error) ? id + 'h' : undefined })),
      (p.error || p.hint) && h('span', { id: id + 'h', className: cx('in-hint', p.error && 'is-error') }, p.error || p.hint));
  }
  /* Fields, then what can be done with them. The main action comes first and is what Enter does. */
  function Form(p) {
    return h('form', { className: 'in-form', 'aria-label': p.label, onSubmit: function (e) { e.preventDefault(); if (!p.busy) p.onSubmit && p.onSubmit(e); }, onKeyDown: function (e) { if (e.key === 'Escape' && p.onCancel && !e.nativeEvent.isComposing) { e.stopPropagation(); e.preventDefault(); p.onCancel(); } } },
      p.children, p.error && h('p', { role: 'alert', className: 'in-hint is-error' }, p.error),
      h('div', { className: 'in-form-actions' }, h(Button, { type: 'submit', size: p.size || 'sm', disabled: p.disabled || p.busy }, p.submit || 'Save'), p.onCancel && h(Button, { variant: 'ghost', size: p.size || 'sm', onClick: p.onCancel }, p.cancel || 'Cancel')));
  }
  function Select(p) {
    return h('span', { className: cx('in-select', p.quiet && 'is-quiet') }, h('select', Object.assign({}, rest(p, ['options', 'label', 'quiet']), { 'aria-label': p.label }), p.options.map(function (o) { o = choice(o); return h('option', { key: o.value, value: o.value }, o.label); })), h(Icon, { name: 'chevron-down' }));
  }
  function Switch(p) {
    var s = useState(!!p.defaultChecked), on = p.checked === undefined ? s[0] : p.checked;
    return h('label', { className: cx('in-switch', p.disabled && 'is-off') }, h('input', { type: 'checkbox', role: 'switch', checked: on, disabled: p.disabled, onChange: function (e) { s[1](e.target.checked); p.onChange && p.onChange(e.target.checked); } }), p.children);
  }
  function Segmented(p) {
    var s = useState(p.defaultValue || choice(p.options[0]).value), v = p.value === undefined ? s[0] : p.value;
    return h('div', { role: 'group', 'aria-label': p.label, className: 'in-seg' }, p.options.map(function (o) {
      o = choice(o);
      return h('button', { key: o.value, type: 'button', 'aria-pressed': v === o.value, onClick: function () { s[1](o.value); p.onChange && p.onChange(o.value); } }, o.label);
    }));
  }
  /* Something you turn on or off, with what it is. text: what it does. meta: what more there is to know. */
  function Setting(p) {
    return h('div', { className: 'in-setting' }, h('div', { className: 'in-setting-words' }, h('strong', null, p.title), p.text && h('p', null, p.text), p.meta && h('span', { className: 'in-row-meta' }, p.meta)),
      h(Switch, { checked: p.checked, defaultChecked: p.defaultChecked, disabled: p.disabled, onChange: p.onChange }, h('span', { className: 'in-heard' }, p.title)));
  }
  /* What fits what you typed: first what begins with it, then what has it somewhere. */
  function fitting(choices, typed) {
    var q = typed.slice(1).toLowerCase(), rank = function (c) { var n = c.name.slice(1).toLowerCase(), at = n.indexOf(q); return at < 0 ? 3 : at === 0 ? 0 : n[at - 1] === ':' ? 1 : 2; };
    return choices.map(function (c, i) { return [rank(c), i, c]; }).filter(function (x) { return x[0] < 3; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }).map(function (x) { return x[2]; });
  }
  /* choices: [{ name, says }], what you can type after a slash. They show as soon as you type one.
     `about` says what the words are about, and `onDropAbout` lets you leave that out.
     tools: what you choose along with the words, such as a model. onStop and onGo, when there is something to stop or to let go on.
     onSend may return a promise. The text then stays until it is kept, and comes back into your hands when it is not. */
  function Composer(p) {
    var s = useState(p.defaultValue || ''), b = useState(false), box = useRef(null), at = useState(0), shut = useState(null), id = R.useId(), list = useRef(null);
    var text = p.value === undefined ? s[0] : p.value, ready = !!text.trim() && !b[0];
    var fits = p.choices && /^\/\S*$/.test(text) && shut[0] !== text ? fitting(p.choices, text) : [], on = Math.min(at[0], fits.length - 1);
    useEffect(function () { var el = list.current && list.current.querySelector('.is-on'); if (el) el.scrollIntoView({ block: 'nearest' }); }, [on, text]);
    function pick(c) { set(c.name + ' '); box.current && box.current.focus(); }
    function set(t) { at[1](0); shut[1](null); s[1](t); p.onChange && p.onChange(t); }
    function send(e) {
      e.preventDefault();
      if (!ready) return;
      box.current && box.current.focus();
      var kept = p.onSend && p.onSend(text.trim());
      if (!kept || !kept.then) return set('');
      b[1](true);
      kept.then(function () { set(''); b[1](false); }, function () { b[1](false); });
    }
    function hear(e) {
      if (fits.length && !e.nativeEvent.isComposing) {
        var k = e.key, step = k === 'ArrowDown' ? 1 : k === 'ArrowUp' ? -1 : 0;
        if (step) { e.preventDefault(); at[1]((on + step + fits.length) % fits.length); return; }
        // Written in full it is ready to go.
        if (k === 'Tab' && !e.shiftKey || k === 'Enter' && !e.shiftKey && fits[on].name !== text) { e.preventDefault(); pick(fits[on]); return; }
        if (k === 'Escape') { e.preventDefault(); e.stopPropagation(); shut[1](text); return; }
      }
      if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) send(e);
    }
    var note = (p.about || p.note) && h('div', { className: 'in-composer-about' }, h('span', { className: 'in-composer-note' }, p.about || p.note), p.about && p.onDropAbout && h(IconButton, { icon: 'x', label: 'Leave out: ' + p.about, onClick: function () { p.onDropAbout(); box.current && box.current.focus(); } }));
    return h('form', { className: 'in-composer', onSubmit: send, onClick: function (e) { if (e.target === e.currentTarget || e.target.classList.contains('in-composer-foot')) box.current && box.current.focus(); } },
      fits.length > 0 && h('div', { ref: list, id: id, role: 'listbox', 'aria-label': 'What you can run', className: 'in-menu in-composer-choices' }, fits.map(function (c, i) {
        return h('button', { key: c.name + i, id: id + i, type: 'button', role: 'option', 'aria-selected': i === on, tabIndex: -1, onMouseMove: function () { if (i !== on) at[1](i); }, onClick: function () { pick(c); }, className: cx('in-menu-item', i === on && 'is-on') }, h('code', null, c.name), h('span', { title: c.says }, c.says));
      })),
      h('textarea', { ref: box, 'aria-autocomplete': p.choices ? 'list' : undefined, 'aria-controls': fits.length ? id : undefined, 'aria-activedescendant': fits.length ? id + on : undefined, 'aria-label': p.label || 'Message', rows: p.rows || 1, placeholder: p.placeholder, value: text, readOnly: b[0], onChange: function (e) { set(e.target.value); }, onKeyDown: hear }),
      h('div', { className: 'in-composer-foot' }, p.tools, note, h('span', { className: 'in-spacer' }),
        p.onStop && h('button', { type: 'button', 'aria-label': p.stop || 'Stop', title: p.stop || 'Stop', onClick: p.onStop, className: 'in-send is-quiet' }, h(Icon, { name: 'square', size: 14, className: 'is-full' })),
        p.onGo && h('button', { type: 'button', 'aria-label': p.go || 'Go on', title: p.go || 'Go on', onClick: p.onGo, className: 'in-send is-quiet' }, h(Icon, { name: 'play', size: 14, className: 'is-full' })),
        h('button', { type: 'submit', 'aria-label': 'Send', title: 'Send (Enter)', disabled: !ready, className: 'in-send' }, h(Icon, { name: 'arrow-up' }))));
  }

  /* Where something begins with your own words: one question, and the field under it. `text` says what comes of it.
     groups: [{ title, items: [{ id, text, action }] }], other ways in, or what has to be there first. */
  function Start(p) {
    return h('div', { className: 'in-start' }, h('h2', null, p.title), p.children, p.text && h('p', { className: 'in-start-text' }, p.text),
      (p.groups || []).filter(function (g) { return g && g.items.length; }).map(function (g) {
        return h('section', { key: g.title, className: 'in-start-group' }, h('h3', null, g.title), h('ul', null, g.items.map(function (x, i) { return h('li', { key: x.id || i }, h('span', null, x.text), x.action); })));
      }));
  }
  /* A page that cannot be read from here. Its words can still come along: children are the field for them. */
  function Unread(p) {
    return h('section', { className: 'in-unread', 'aria-label': p.title }, h('div', { className: 'in-unread-head' }, h(Place, { url: p.url }), h('strong', null, p.title), h('span', { className: 'in-spacer' }), p.action), p.text && h('p', null, p.text), p.children);
  }

  // Layout
  var TONE_WORD = { running: 'works', you: 'needs you', done: 'done', fail: 'failed' };
  function Shell(p) {
    // On a phone the sidebar starts folded, and open it takes the whole width until you choose.
    var phone = usePhone(), kept = useKept(p.remember, !!p.folded), open = useState(false), folded = phone ? !open[0] : kept[0];
    function fold(v) { if (phone) open[1](!v); else kept[1](v); p.onFold && p.onFold(v); }
    function item(it) {
      var name = [it.label, TONE_WORD[it.tone], it.count].filter(Boolean).join(', ');
      // What has an `onSelect` opens something here. The rest are places.
      return h(it.onSelect ? 'button' : 'a', { key: it.href || it.label, type: it.onSelect ? 'button' : undefined, href: it.onSelect ? undefined : it.href || '#', onClick: function (e) { if (!it.href) e.preventDefault(); open[1](false); it.onSelect ? it.onSelect(it) : p.onNavigate && p.onNavigate(it.label, it, e); }, 'aria-current': it.current ? 'page' : undefined, 'aria-label': name, title: folded ? name : undefined, className: 'in-nav-item' },
        it.icon ? h(Icon, { name: it.icon }) : it.tone ? h('span', { className: cx('in-nav-dot', 'in-tone-' + it.tone) }, it.tone === 'running' ? h(Working) : h('span', { className: 'in-dot' })) : null,
        folded ? !it.icon && h('span', { 'aria-hidden': true }, it.label[0]) : h('span', { className: 'in-nav-label' }, it.label), !folded && it.count ? h('span', { className: 'in-nav-count' }, it.count) : null);
    }
    return h('div', { className: cx('in-shell', folded && 'is-folded') },
      h('aside', { 'aria-label': 'Sidebar', className: 'in-sidebar' },
        h('div', { className: 'in-brand' }, !folded && h('span', { className: 'in-brand-name' }, p.brand), h(IconButton, { icon: folded ? 'panel-left-open' : 'panel-left-close', label: folded ? 'Show the sidebar' : 'Hide the sidebar', 'aria-expanded': !folded, onClick: function () { fold(!folded); } })),
        h('nav', { 'aria-label': 'Main', className: 'in-nav' }, p.groups.map(function (g, i) {
          return h('div', { key: i, role: 'group', 'aria-label': g.label, className: 'in-nav-group' }, g.label && !folded && h('span', { 'aria-hidden': true, className: 'in-nav-title' }, g.label), g.items.map(item));
        }))),
      h('main', { className: 'in-main', tabIndex: -1 }, p.children));
  }
  function PageHeader(p) {
    return h('header', { className: 'in-header' },
      p.up ? h(R.Fragment, null, h('a', Object.assign({ className: 'in-crumb' }, follow({ href: p.upHref }, p.onUp)), p.up), h('span', { 'aria-hidden': true, className: 'in-slash' }, '/'), h('h1', { className: 'in-crumb-title' }, p.title)) : h('h1', { className: 'in-title' }, p.title),
      p.children, h('span', { className: 'in-spacer' }), p.right);
  }
  function SectionBar(p) {
    return h('div', { className: cx('in-bar', p.className) }, h('h2', { className: 'in-bar-title' }, p.title, p.count !== undefined && h('span', { className: 'in-bar-count' }, p.count)), p.children, p.right !== undefined && h(R.Fragment, null, h('span', { className: 'in-spacer' }), h('span', { className: 'in-bar-right' }, p.right)));
  }
  function BarDetails(p) {
    var kept = useKept(p.remember, !!p.defaultOpen), open = p.open === undefined ? kept[0] : p.open;
    function turn(e) { if (e.target !== e.currentTarget) return; var now = e.currentTarget.open; if (now !== kept[0]) kept[1](now); p.onToggle && p.onToggle(now); }
    return h('details', { open: open, onToggle: turn, className: 'in-details' }, h('summary', { className: 'in-bar' }, h(Icon, { name: 'chevron-right', size: 14, className: 'in-chevron' }), h('span', { className: 'in-bar-title' }, p.title, p.count !== undefined && h('span', { className: 'in-bar-count' }, p.count)), p.note && h('span', { className: 'in-bar-note' }, p.note)), p.children);
  }
  function Inset(p) { return h('div', { className: 'in-inset' }, p.children); }
  function LineNote(p) { return h('div', { role: p.tone === 'fail' ? 'alert' : p.tone ? 'status' : undefined, className: cx('in-linenote', p.tone && 'in-linenote-' + p.tone) }, h('span', null, p.children), p.action); }
  function WithAside(p) { return h('div', { className: 'in-withaside' }, h('div', { className: 'in-withaside-main' }, p.children), h('aside', { 'aria-label': p.label, className: 'in-aside' }, p.aside)); }
  function AsideSection(p) { return h('section', { className: 'in-aside-section' }, p.title && h('h3', null, p.title), p.children); }
  function Table(p) {
    return h('div', { className: 'in-table-wrap' }, h('table', { className: 'in-table' }, h('thead', null, h('tr', null, p.columns.map(function (c, i) { return h('th', { key: i, scope: 'col' }, c); }))), h('tbody', null, p.rows.map(function (r, i) { return h('tr', { key: i }, r.map(function (c, j) { return h('td', { key: j }, c); })); }))));
  }
  function Row(p) {
    return h('a', Object.assign(follow(p, p.onClick), { 'aria-current': p.current ? 'true' : undefined, className: 'in-row' }),
      h('span', { className: 'in-row-main' }, h('span', { className: 'in-row-title' }, p.title), p.meta && h('span', { className: 'in-row-meta' }, p.meta)),
      p.status && h('span', { className: 'in-row-status' }, p.status), p.reason && h('span', { className: cx('in-row-reason', p.failed && 'is-fail') }, p.reason), p.age && h('span', { className: 'in-row-age' }, p.age));
  }
  /* items: [name, value]. A fact without a value is left out. */
  function Facts(p) {
    return h('dl', { className: 'in-facts', 'aria-label': p.label }, p.items.filter(function (f) { return f && f[1] !== null && f[1] !== undefined && f[1] !== false && f[1] !== ''; }).map(function (f) { return h('div', { key: f[0] }, h('dt', null, f[0]), h('dd', null, f[1])); }));
  }
  /* One thing on a board. With `card` it is work that goes on, and the whole of it opens it. Without, it is a line with a mark.
     over: where it belongs. mark: a word about its state. text: what goes on now. waits: what has to come first. blocks: its pull requests. ask: { label, href }, what only you can do. */
  function BoardItem(p) {
    var c = p.item, k = c.icon || STEP[c.state] || STEP.ready, ask = c.ask && h(Status, { tone: 'you', href: c.ask.href, onClick: c.ask.onClick, card: c.title ? undefined : c.id, label: c.ask.label + (c.title ? ': ' + c.title : '') }, c.ask.label);
    if (c.card) return h('li', { className: 'in-board-card' },
      (c.over || c.mark) && h('div', { className: 'in-board-over' }, c.over && h('span', null, c.over), c.mark),
      c.title && h('a', Object.assign(follow(c, c.onClick), { className: 'in-board-link', 'data-card': c.id }), c.title),
      c.text && h('div', { className: 'in-board-text' }, c.text),
      c.blocks && c.blocks.length > 0 && h(Blocks, { items: c.blocks }),
      p.prs && c.blocks && c.blocks.length > 0 && h(Plan, { small: true, label: 'PRs of ' + c.title, tickets: c.blocks }),
      c.more, ask);
    return h('li', { className: cx('in-path-step', 'is-' + (c.state || 'ready')) }, mark(k),
      h('span', { className: 'in-path-main' }, h('a', Object.assign(follow(c, c.onClick), { className: 'in-path-title', 'data-card': c.id }), c.title),
        c.over && h('span', { className: 'in-path-waits' }, c.over), c.text && h('span', { className: 'in-path-waits' }, c.text), c.waits && h('span', { className: 'in-path-waits' }, 'Waits for ', c.waits), ask, c.more));
  }
  function BoardList(p) {
    // What goes on comes first, with more room.
    return [true, false].map(function (card) { var l = p.items.filter(function (i) { return !!i.card === card; }); return l.length > 0 && h('ol', { key: String(card), className: card ? undefined : 'in-path' }, l.map(function (i, n) { return h(BoardItem, { key: i.id || n, item: i, prs: p.prs }); })); });
  }
  /* lanes: [{ id, title, href, right, items, done, asks }]. Every lane has the same width; the board scrolls when they do not fit. `done` is a closed bar that says how much is in it.
     tiles: { title, items } stands above the lanes, for work that goes on in all of them. Then a lane is a state, not a project.
     prs: show the pull requests under the blocks. On a phone there is one lane at a time; `chosen` and `onChoose` let the app keep which. */
  function Board(p) {
    var phone = usePhone(), own = useState(null), box = useRef(null), held = useRef(null), tiles = p.tiles && p.tiles.items.length ? p.tiles : null;
    var all = (phone && tiles ? [Object.assign({ id: 'tiles' }, tiles)] : []).concat(p.lanes), want = p.chosen === undefined ? own[0] : p.chosen;
    var one = phone && (all.filter(function (l) { return l.id === want; })[0] || all[0]), shown = one ? [one] : p.lanes;
    var grid = { gridTemplateColumns: phone ? 'minmax(0, 1fr)' : 'repeat(' + shown.length + ', var(--lane))' };
    // What moves to another lane is a new element. The focus goes with it.
    useLayoutEffect(function () {
      if (!held.current || document.activeElement !== document.body) return;
      var el = Array.prototype.filter.call(box.current.querySelectorAll('[data-card]'), function (x) { return x.dataset.card === held.current; })[0];
      if (el) el.focus();
    });
    function key(e) {
      var step = { ArrowDown: [0, 1], ArrowUp: [0, -1], ArrowRight: [1, 0], ArrowLeft: [-1, 0] }[e.key];
      if (!step || !e.target.dataset.card || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      e.preventDefault();
      var by = Array.prototype.map.call(box.current.querySelectorAll('[data-lane]'), function (l) { return Array.prototype.filter.call(l.querySelectorAll('[data-card]'), function (x) { return x.checkVisibility(); }); });
      var x = by.map(function (l) { return l.indexOf(e.target) >= 0; }).indexOf(true), to;
      if (step[1]) to = by[x][by[x].indexOf(e.target) + step[1]];
      else {
        do { x += step[0]; } while (by[x] && !by[x].length);
        var top = e.target.getBoundingClientRect().top, off = function (el) { return Math.abs(el.getBoundingClientRect().top - top); };
        to = by[x] && by[x].reduce(function (a, b) { return off(b) < off(a) ? b : a; });
      }
      if (to) { to.focus({ preventScroll: true }); to.closest('li').scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
    }
    function lane(l) {
      return h('section', { key: l.id, 'data-lane': l.id, 'aria-label': l.title, className: 'in-board-col' }, h(BoardList, { items: l.items || [], prs: p.prs }),
        l.done && l.done.length > 0 && h(BarDetails, { title: 'Done', count: l.done.length }, h(BoardList, { items: l.done })));
    }
    return h('div', { ref: box, className: 'in-board', onKeyDown: key,
        onFocus: function (e) { held.current = e.target.dataset.card || null; }, onBlur: function (e) { if (e.target.isConnected) held.current = null; } },
      one && h('div', { className: 'in-board-pick' }, h(Select, { label: p.pick || 'Show', value: one.id, onChange: function (e) { own[1](e.target.value); p.onChoose && p.onChoose(e.target.value); }, options: all.map(function (l) { return { value: l.id, label: l.title + (l.asks ? ', needs you' : '') }; }) }),
        one.right, (one.href || one.onClick) && h('a', Object.assign(follow(one, one.onClick), { className: 'in-iconbtn', 'aria-label': 'Open ' + one.title, title: 'Open ' + one.title }), h(Icon, { name: 'arrow-right' }))),
      !phone && tiles && h('section', { 'aria-label': tiles.title, 'data-lane': 'tiles' }, h(SectionBar, { title: tiles.title }), h('ol', { className: 'in-board-tiles' }, tiles.items.map(function (i, n) { return h(BoardItem, { key: i.id || n, item: i, prs: p.prs }); }))),
      h('div', { className: 'in-board-wide' },
        !phone && h('div', { className: 'in-board-heads', style: grid }, shown.map(function (l) { return h('div', { key: l.id, className: cx('in-board-head', !p.tiles && 'is-lane') }, h('h2', null, l.href || l.onClick ? h('a', follow(l, l.onClick), l.title) : l.title), l.right); })),
        h('div', { className: 'in-board-cells', style: grid }, shown.map(lane))));
  }
  /* What a project has, and where each part stands. groups: [[{ id, label, href, icon or state, end, current }]], or { label, items } for a group with a name. `end` is a place, or what it asks of you. */
  function Contents(p) {
    return h('nav', { 'aria-label': p.label || 'This project', className: 'in-contents' }, p.groups.map(function (g) { return g.items ? g : { items: g }; }).filter(function (g) { return g.items.length; }).map(function (g, i) {
      return h('div', { key: i, role: g.label ? 'group' : undefined, 'aria-label': g.label, className: 'in-contents-group' }, g.label && h('div', { 'aria-hidden': true, className: 'in-nav-title' }, g.label), g.items.map(function (it) { return h('a', Object.assign(follow(it, it.onClick), { key: it.id || it.label, 'aria-current': it.current ? 'page' : undefined, className: 'in-nav-item' }), it.icon ? h(Icon, { name: it.icon, size: 14 }) : mark(STEP[it.state] || STEP.ready), h('span', { className: 'in-nav-label' }, it.label), it.end); }));
    }));
  }
  /* Three columns that scroll by themselves: `menu`, what you read, and `panel`, who works on it. On a phone they stand one under the other. A new `at` starts the middle at its top.
     panel: { at, head, body, foot }, a conversation: the head stays above it and the foot under it, and it opens and stays at its end, unless you went back to read. `still`: it holds facts, so it is smaller and stays where it is.
     With `head` and `foot` the middle itself is such a conversation.
     whole: the middle and the panel fill the window, over everything else of the app. onLeave when Escape asks for the way back. */
  function Workspace(p) {
    var mid = useRef(null), side = useRef(null), all = useRef(null), phone = usePhone(), g = p.panel, leave = useRef(null); leave.current = p.onLeave;
    useEffect(function () {
      if (!p.whole || !all.current) return;
      // What lies under it cannot be reached. A dialog lies over it.
      var under = [];
      for (var el = all.current; el && el !== document.body; el = el.parentElement) Array.prototype.forEach.call(el.parentElement.children, function (x) { if (x !== el && !x.inert && !/^(SCRIPT|STYLE|DIALOG)$/.test(x.tagName) && !x.hasAttribute('popover')) { x.inert = true; under.push(x); } });
      function key(e) { if (e.key !== 'Escape' || e.defaultPrevented || document.querySelector('dialog[open], :popover-open') || e.target.closest && e.target.closest('.in-work-aside, input, textarea')) return; e.preventDefault(); leave.current && leave.current(); }
      document.addEventListener('keydown', key);
      return function () { document.removeEventListener('keydown', key); under.forEach(function (x) { x.inert = false; }); };
    }, [p.whole]);
    useEnd(mid, p.at, !!p.foot, phone); useEnd(side, g && g.at, !!g && !g.still, false);
    function parts(x) { return h(R.Fragment, null, x.head && h('div', { className: 'in-work-head' }, x.head), h('div', { className: 'in-work-flow' }, x.body), x.foot && h('div', { className: 'in-work-foot' }, x.foot)); }
    return h('div', { ref: all, className: cx('in-work', p.whole && 'is-whole') }, p.menu && !p.whole && h('div', { className: 'in-work-menu' }, p.menu),
      h('div', { ref: mid, tabIndex: -1, className: cx('in-work-main', p.foot && 'has-foot') }, p.foot ? parts({ head: p.head, body: p.children, foot: p.foot }) : p.children),
      g && h('aside', { ref: side, 'aria-label': p.label || 'Agents', className: cx('in-work-aside has-foot', g.still && 'is-still') }, parts(g)));
  }
  /* Keeps a column at its end while more comes. `whole`: it is the page that scrolls. */
  function useEnd(box, at, on, whole) {
    var end = useRef(true), was = useRef(0), scroller = function () { return whole ? document.documentElement : box.current; };
    useLayoutEffect(function () { if (box.current) { if (!whole) box.current.scrollTop = 0; end.current = true; } }, [at]);
    function near() { var s = scroller(); return !!s && s.scrollHeight - s.scrollTop - s.clientHeight < 40; }
    function stick() { var s = on && end.current && scroller(); if (s) { s.scrollTop = s.scrollHeight; was.current = s.scrollTop; } }
    useEffect(function () {
      if (!on || !box.current) return;
      var el = whole ? window : box.current, foot = box.current.querySelector(':scope > .in-work-foot'), tall = foot && foot.offsetHeight; was.current = 0;
      // Only the person going back counts as leaving the end. The browser goes back too, when the foot changes its height.
      function f() { var s = scroller(); if (!s) return; if (near()) end.current = true; else if (s.scrollTop < was.current && (!foot || foot.offsetHeight === tall)) end.current = false; was.current = s.scrollTop; }
      // The foot and the window change without anything new in the flow. When all of it fits again you are at the end, and nothing scrolls to say so. What you open in the flow itself stays where it is.
      var sizes = new ResizeObserver(function () { tall = foot && foot.offsetHeight; if (near()) end.current = true; stick(); });
      sizes.observe(box.current); if (foot) sizes.observe(foot);
      el.addEventListener('scroll', f, { passive: true }); return function () { el.removeEventListener('scroll', f); sizes.disconnect(); };
    }, [on, whole, at]);
    useLayoutEffect(stick);
  }

  // Overlays. Drawn in place they are samples. Dialog and Palette become real with `open`, Menu with a `trigger`.

  /* The browser's own modal: the page behind cannot be reached, and the focus goes back where it was.
     `loose` also closes when you press beside it. */
  function Modal(p) {
    // Where you were is read before anything is drawn: a field with autoFocus has the focus before the effect runs.
    var ref = useRef(null), close = useRef(null), from = useState(function () { return document.activeElement; })[0];
    close.current = p.onClose;
    useLayoutEffect(function () {
      var el = ref.current, back = from, leaving = false, began = false;
      function ask() { close.current && close.current(); }
      // The app decides whether it closes, so its state and the screen stay the same.
      function cancel(e) { if (e.target === el) { e.preventDefault(); ask(); } }
      function closed(e) { if (e.target === el && !leaving) ask(); }
      function tab(e) {
        if (e.key !== 'Tab' || e.defaultPrevented) return;
        var all = Array.prototype.filter.call(el.querySelectorAll('a[href], button, input, select, textarea, summary, [tabindex]'), function (n) { return !n.disabled && n.tabIndex >= 0 && n.getClientRects().length; });
        if (!all.length) return e.preventDefault();
        var at = document.activeElement, edge = e.shiftKey ? all[0] : all[all.length - 1];
        if (at === edge || !el.contains(at) || at === el) { e.preventDefault(); (e.shiftKey ? all[all.length - 1] : all[0]).focus(); }
      }
      function beside(e) { var b = el.getBoundingClientRect(); return e.target === el && (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom); }
      // Both ends of the press, so that selecting text out of the box does not close it.
      function down(e) { began = beside(e); }
      function press(e) { if (p.loose && began && beside(e)) ask(); }
      el.addEventListener('cancel', cancel); el.addEventListener('close', closed); el.addEventListener('keydown', tab); el.addEventListener('pointerdown', down); el.addEventListener('click', press);
      el.showModal();
      // At the side the way out comes first, so the focus goes on to what you came to fill in.
      var field = p.fields && el.querySelector('input, textarea, select');
      if (field) field.focus();
      return function () { leaving = true; if (el.open) el.close(); if (back && back.isConnected && back !== document.body) back.focus(); };
    }, []);
    return h('dialog', { ref: ref, 'aria-label': p.label, className: p.className }, p.children);
  }
  function dialogParts(p) { return [h('h2', { key: 'h' }, p.title), h('div', { key: 'b', className: 'in-dialog-body' }, p.children), p.actions && h('div', { key: 'a', className: 'in-dialog-actions' }, p.actions)]; }
  /* open, onClose. Without `open` it is drawn in place. `side` lets it stand at the side of the page, with room to read, and `over` says what it belongs to. */
  function Dialog(p) {
    var look = cx('in-dialog', p.side && 'is-side'), parts = dialogParts(p);
    if (p.side) parts.unshift(h('div', { key: 'x', className: 'in-dialog-out' }, p.over && h('span', { className: 'in-row-meta' }, p.over), h('span', { className: 'in-spacer' }), h(IconButton, { icon: 'x', label: 'Close', onClick: p.onClose })));
    if (p.open === undefined) return h('div', { role: 'dialog', 'aria-label': p.title, className: look }, parts);
    return p.open ? h(Modal, { label: p.title, onClose: p.onClose, fields: p.side, className: look }, parts) : null;
  }

  /* What stands under a heading, up to the next rule or heading, is one group. */
  function menuGroups(items) {
    var out = [], now = null;
    items.forEach(function (it, i) {
      if (it === '-') { now = null; out.push({ rule: true, key: i }); }
      else if (it.heading) { now = { heading: it.heading, items: [], key: i }; out.push(now); }
      else { if (!now) { now = { items: [], key: i }; out.push(now); } now.items.push(it); }
    });
    return out;
  }
  function menuBody(p, live, choose) {
    return menuGroups(p.items).map(function (g) {
      if (g.rule) return h('div', { key: g.key, role: 'separator', className: 'in-menu-sep' });
      var list = g.items.map(function (it, i) {
        return h('button', { key: i, type: 'button', role: it.checked === undefined ? 'menuitem' : 'menuitemradio', 'aria-checked': it.checked, 'aria-disabled': it.disabled || undefined, tabIndex: live ? -1 : undefined, onClick: function (e) { choose(it, e); }, className: cx('in-menu-item', it.danger && 'is-danger') }, h('span', { className: 'in-menu-mark' }, it.checked ? h(Icon, { name: 'check', size: 14 }) : it.icon && h(Icon, { name: it.icon, size: 14 })), h('span', { className: 'in-menu-name' }, it.label), it.hint && h('kbd', null, it.hint));
      });
      return g.heading ? h('div', { key: g.key, role: 'group', 'aria-label': g.heading }, h('div', { 'aria-hidden': true, className: 'in-menu-label' }, g.heading), list) : h(R.Fragment, { key: g.key }, list);
    });
  }
  /* Lies beside its button in the top layer, so nothing on the page can cut it off. A press beside it closes it. */
  function usePlaced(ref, p, begin) {
    useLayoutEffect(function () {
      var el = ref.current, button = p.button;
      function place() {
        var b = button.getBoundingClientRect(), w = el.offsetWidth, ht = el.offsetHeight, gap = 4;
        var left = p.align === 'end' ? b.right - w : b.left, under = b.bottom + gap, over = b.top - gap - ht;
        el.style.left = Math.max(gap, Math.min(left, document.documentElement.clientWidth - w - gap)) + 'px';
        el.style.top = (under + ht > window.innerHeight - gap && over >= gap ? over : Math.max(gap, Math.min(under, window.innerHeight - ht - gap))) + 'px';
      }
      function outside(e) {
        if (el.contains(e.target) || button.contains(e.target)) return;
        p.close();
        // What you pressed gets the focus. If it takes none, the trigger has it back.
        setTimeout(function () { if (!document.activeElement || document.activeElement === document.body) button.focus(); }, 0);
      }
      if (el.showPopover) el.showPopover();
      place(); begin();
      document.addEventListener('pointerdown', outside, true); window.addEventListener('resize', place); window.addEventListener('scroll', place, true);
      return function () { document.removeEventListener('pointerdown', outside, true); window.removeEventListener('resize', place); window.removeEventListener('scroll', place, true); };
    }, []);
  }
  function PopoverBox(p) {
    var ref = useRef(null);
    usePlaced(ref, p, function () { var first = ref.current.querySelector('button, a[href], input, textarea, select'); (first || ref.current).focus(); });
    function key(e) { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); p.button.focus(); p.close(); } }
    // The way out goes back to the page, not to its end, where the top layer stands.
    function leave(e) { if (e.relatedTarget && !ref.current.contains(e.relatedTarget) && e.relatedTarget !== p.button) p.close(); }
    return h('div', { ref: ref, id: p.id, role: 'dialog', 'aria-label': p.label, popover: 'manual', tabIndex: -1, className: 'in-menu in-popover', onKeyDown: key, onBlur: leave }, p.children);
  }
  /* A few words and one thing to do, beside the button that opens it. trigger: a Button or IconButton. Without one it is drawn in place. */
  function Popover(p) {
    var s = useState(false), id = R.useId(), wrap = useRef(null), t = p.trigger;
    if (!t) return h('div', { role: 'group', 'aria-label': p.label, className: 'in-menu in-popover' }, p.children);
    return h('span', { ref: wrap, className: 'in-menu-anchor' },
      R.cloneElement(t, { 'aria-haspopup': 'dialog', 'aria-expanded': s[0], 'aria-controls': s[0] ? id : undefined, onClick: function (e) { t.props.onClick && t.props.onClick(e); if (s[0]) e.currentTarget.focus(); s[1](!s[0]); } }),
      s[0] && h(PopoverBox, { id: id, label: p.label, align: p.align, button: wrap.current.querySelector('button, a'), close: function () { s[1](false); } }, p.children));
  }
  /* One, several or all of something, where a select would let you choose only one. It says what is chosen.
     value: what is chosen, and nothing means `all`, which is also the words for it. many: the words for more than two. action: what stands under it. */
  function Several(p) {
    var v = p.value, named = p.options.map(choice).filter(function (o) { return v.indexOf(o.value) >= 0; }).map(function (o) { return o.label; });
    var says = !named.length ? p.all : named.length < 3 ? named.join(' and ') : named.length + ' ' + p.many;
    function turn(o) { return function (on) { p.onChange(on ? v.concat(o.value) : v.filter(function (x) { return x !== o.value; })); }; }
    // Enter turns it too, and does not send the form around it.
    function key(e) { if (e.key === 'Enter' && e.target.type === 'checkbox') { e.preventDefault(); e.target.click(); } }
    return h(Popover, { label: p.label, trigger: h('button', { type: 'button', className: 'in-several', 'aria-label': p.label + ': ' + says }, h('span', null, says), h(Icon, { name: 'chevron-down' })) },
      h('div', { className: 'in-several-list', onKeyDown: key }, h(Switch, { checked: !named.length, disabled: !named.length, onChange: function () { p.onChange([]); } }, p.all), p.options.map(function (o) { o = choice(o); return h(Switch, { key: o.value, checked: v.indexOf(o.value) >= 0, onChange: turn(o) }, o.label); })), p.action);
  }
  /* The list that a trigger opens. */
  function MenuList(p) {
    var ref = useRef(null), typed = useRef({ text: '', at: 0 });
    function items() { return Array.prototype.slice.call(ref.current.querySelectorAll('[role^="menuitem"]')); }
    function go(i) { var all = items(); if (all.length) all[(i + all.length) % all.length].focus(); }
    usePlaced(ref, p, function () { go(p.from); });
    function key(e) {
      var all = items(), at = all.indexOf(document.activeElement), k = e.key;
      if (k === 'Tab') { p.button.focus(); p.close(); return; }
      if (k === 'ArrowDown') go(at + 1);
      else if (k === 'ArrowUp') go(at < 0 ? -1 : at - 1);
      else if (k === 'Home') go(0);
      else if (k === 'End') go(-1);
      else if (k === 'Escape') { p.button.focus(); p.close(); }
      else if (k.length === 1 && k !== ' ' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        var t = typed.current, now = Date.now();
        t.text = (now - t.at < 700 ? t.text : '') + k.toLowerCase(); t.at = now;
        // The same letter again goes to the next one that starts with it.
        var same = t.text.split('').every(function (c) { return c === t.text[0]; }), want = same ? t.text[0] : t.text, from = same ? at + 1 : Math.max(at, 0);
        for (var i = 0; i < all.length; i++) { var n = (from + i) % all.length; if (all[n].querySelector('.in-menu-name').textContent.toLowerCase().indexOf(want) === 0) { go(n); break; } }
      } else return;
      e.preventDefault(); e.stopPropagation();
    }
    return h('div', { ref: ref, id: p.id, role: 'menu', 'aria-label': p.label, popover: 'manual', className: 'in-menu', onKeyDown: key }, p.children);
  }
  /* trigger: a Button, TextButton or IconButton. An item takes onSelect, disabled. */
  function Menu(p) {
    var s = useState(null), id = R.useId(), wrap = useRef(null), live = !!p.trigger;
    function close() { s[1](null); }
    function button() { return wrap.current.querySelector('button, a'); }
    function choose(it, e) {
      if (it.disabled) return e.preventDefault();
      // The focus is back first, so a dialog that opens from here can return it too.
      if (live) { button().focus(); close(); }
      it.onSelect && it.onSelect(it); p.onSelect && p.onSelect(it);
    }
    if (!live) return h('div', { role: 'menu', 'aria-label': p.label, className: 'in-menu' }, menuBody(p, false, choose));
    var t = p.trigger;
    return h('span', { ref: wrap, className: 'in-menu-anchor' },
      R.cloneElement(t, { 'aria-haspopup': 'menu', 'aria-expanded': !!s[0], 'aria-controls': s[0] ? id : undefined,
        onClick: function (e) { t.props.onClick && t.props.onClick(e); if (s[0]) e.currentTarget.focus(); s[1](s[0] ? null : { from: 0 }); },
        onKeyDown: function (e) { t.props.onKeyDown && t.props.onKeyDown(e); if (!s[0] && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { e.preventDefault(); s[1]({ from: e.key === 'ArrowDown' ? 0 : -1 }); } } }),
      s[0] && h(MenuList, { id: id, label: p.label, align: p.align, from: s[0].from, button: button(), close: close }, menuBody(p, true, choose)));
  }

  function PaletteBox(p) {
    var s = useState(''), a = useState(0), id = R.useId(), list = useRef(null), moved = useRef(false), q = s[0].trim().toLowerCase(), n = 0;
    // An app that searches by itself gives the results that match, and sets `filter` to false. `busy` and `note` say why there are none.
    var groups = p.groups.map(function (g) { return { label: g.label, items: p.filter === false ? g.items : g.items.filter(function (i) { return i.label.toLowerCase().indexOf(q) >= 0; }) }; }).filter(function (g) { return g.items.length; });
    var all = groups.reduce(function (o, g) { return o.concat(g.items); }, []), on = Math.min(a[0], all.length - 1);
    useEffect(function () { var el = list.current.querySelector('.is-on'); if (el && moved.current) el.scrollIntoView({ block: 'nearest' }); moved.current = true; }, [on]);
    function choose(it) {
      if (!it) return;
      p.onClose && p.onClose();
      it.onSelect && it.onSelect(it); p.onSelect && p.onSelect(it);
      if (it.href) window.location.assign(it.href);
    }
    function key(e) {
      if (e.nativeEvent.isComposing) return;
      if (e.key === 'ArrowDown' && all.length) a[1]((on + 1) % all.length);
      else if (e.key === 'ArrowUp' && all.length) a[1]((on - 1 + all.length) % all.length);
      else if (e.key === 'Enter') choose(all[on]);
      else return;
      e.preventDefault();
    }
    var none = p.note || p.busy && h(Loading, null, 'Searching') || 'Nothing matches “' + s[0] + '”.';
    return h(R.Fragment, null,
      h('div', { className: 'in-palette-search' }, h(Icon, { name: 'search' }), h('input', { role: 'combobox', 'aria-label': p.label || 'Search', 'aria-expanded': all.length > 0, 'aria-controls': id, 'aria-autocomplete': 'list', 'aria-activedescendant': all.length ? id + on : undefined, autoComplete: 'off', spellCheck: false, placeholder: p.placeholder, value: s[0], onChange: function (e) { s[1](e.target.value); a[1](0); p.onQuery && p.onQuery(e.target.value); }, onKeyDown: key })),
      h('div', { ref: list, id: id, role: 'listbox', 'aria-label': 'Results', className: 'in-palette-list' }, groups.map(function (g) {
        return h('div', { key: g.label || '', role: g.label ? 'group' : undefined, 'aria-label': g.label }, g.label && h('div', { 'aria-hidden': true, className: 'in-menu-label' }, g.label), g.items.map(function (it) {
          var i = n++;
          return h('button', { key: i, id: id + i, type: 'button', role: 'option', 'aria-selected': i === on, tabIndex: -1, onMouseMove: function () { if (i !== on) a[1](i); }, onClick: function () { choose(it); }, className: cx('in-menu-item', i === on && 'is-on') }, it.state ? mark(STEP[it.state] || STEP.ready) : h('span', { className: 'in-menu-mark' }, it.icon && h(Icon, { name: it.icon })), h('span', { className: 'in-palette-hit' }, it.label, it.meta && ' ', it.meta && h('span', { className: 'in-row-meta' }, it.meta)), it.hint && h('kbd', null, it.hint));
        }));
      })),
      !all.length && h('p', { 'aria-hidden': true, className: 'in-palette-none' }, none),
      h('span', { role: 'status', className: 'in-heard' }, !all.length ? none : q ? all.length + (all.length === 1 ? ' result' : ' results') : ''));
  }
  /* An item takes a label, meta beside it, an icon or the state of a step, and a hint at the end, such as a key.
     open, onClose, and onOpen for Command or Control and K. Without `open` it is drawn in place. */
  function Palette(p) {
    var now = useRef(p); now.current = p;
    useEffect(function () {
      function key(e) {
        var q = now.current;
        if (!q.onOpen || e.key.toLowerCase() !== 'k' || !(e.metaKey || e.ctrlKey) || e.shiftKey || e.altKey) return;
        e.preventDefault();
        if (q.open) q.onClose && q.onClose();
        // A question that is open comes first.
        else if (!document.querySelector('dialog[open]')) q.onOpen();
      }
      window.addEventListener('keydown', key);
      return function () { window.removeEventListener('keydown', key); };
    }, []);
    if (p.open === undefined) return h('div', { className: 'in-palette' }, h(PaletteBox, p));
    return p.open ? h(Modal, { label: p.label || 'Search', onClose: p.onClose, loose: true, className: 'in-palette' }, h(PaletteBox, p)) : null;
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

  // The parts of a project
  /* An icon, the sign of an agent at work, or a dot where a colour has to say it. The word is read out. */
  function mark(k) { return h('span', { className: 'in-path-mark' }, k[0] ? k[0] === WORKS ? h(Working, { label: k[1] }) : h(Icon, { name: k[0], size: 14, label: k[1] }) : h('span', { role: 'img', 'aria-label': k[1], className: 'in-tone-' + k[2] }, h('span', { className: 'in-dot' }))); }
  /* `working` is `running` or `doing` with an agent on it at this moment. */
  var WORKS = 'works', STEP = { done: ['check', 'Done'], working: [WORKS, 'An agent works on it'], running: ['circle-half', 'In progress'], ready: ['circle', 'Ready'], proposed: ['circle', 'Planned'], blocked: ['ban', 'Waits'], you: [null, 'Needs you', 'you'], review: ['git-pull-request', 'In review'], confirm: ['git-pull-request', 'Finished'], dropped: ['x', 'Dropped'] };
  /* number: its place, for a plan of which nothing has begun. text: a line under the title. */
  function Path(p) {
    return h('ol', { className: 'in-path', 'aria-label': p.label || 'Path' }, p.steps.map(function (s, i) {
      if (s.milestone) return h('li', { key: i, className: 'in-path-milestone' }, h('span', null, s.milestone), s.note && h('span', { className: 'in-bar-note' }, s.note));
      var k = STEP[s.state] || STEP.ready;
      return h('li', { key: s.id || i, 'aria-current': s.current ? 'true' : undefined, className: cx('in-path-step', 'is-' + s.state) },
        s.number ? h('span', { 'aria-hidden': true, className: 'in-path-number' }, s.number) : mark(k),
        h('span', { className: 'in-path-main' }, s.href || s.onClick ? h('a', Object.assign({ className: 'in-path-title' }, follow(s, s.onClick)), s.title) : h('span', { className: 'in-path-title' }, s.title), s.says && h('span', { className: 'in-path-question' }, s.says), s.text && h('span', { className: 'in-path-waits' }, s.text), s.waits && h('span', { className: 'in-path-waits' }, 'Waits for ', s.waits), s.question && h('span', { className: 'in-path-question' }, s.question), s.actions && h('span', { className: 'in-path-actions' }, s.actions), s.detail && h('div', { className: 'in-path-detail' }, s.detail)),
        h('span', { className: 'in-path-proof' }, s.proof || (s.number || s.state === 'done' || s.waits || s.question || s.says ? null : k[1])));
    }));
  }
  /* The agent's own list, to look at. `note` is a word beside a title, `stands` where it is, `links` where to see it, `action` what only you can do, `stages` the way it goes, as Stages takes them.
     `wide` lets it run from side to side. `on` says that a pull request builds on the one before it, and `end` where it is, such as web#412.
     `small` is for a card or an earlier version: the titles, and their links. `why` and `when` say how it became this. */
  var TICKET = { todo: ['circle', 'To do'], working: [WORKS, 'An agent works on it'], doing: ['circle-half', 'In progress'], open: ['git-pull-request', 'PR open'], done: ['check', 'Done'], dropped: ['x', 'Left out'] };
  /* The stages that a piece of work goes through, on one line. stages: [{ name, state, times, aside }].
     state: `now`, `past`, or nothing for later. When none has a state it is only the way, without marks. times: how often it was there.
     `aside` is beside the way, and stands after the stage that sends work there. */
  var STAGE = { now: ['circle-half', 'Now'], past: ['check', 'Been'] };
  function Stages(p) {
    var live = p.stages.some(function (s) { return s.state; });
    return h('ol', { className: 'in-stages', 'aria-label': p.label || 'Stages' }, p.stages.map(function (s, i) {
      var m = STAGE[s.state] || ['circle', 'Later'];
      return h('li', { key: s.name, 'aria-current': s.state === 'now' ? 'step' : undefined, className: cx('in-stage', s.state && 'is-' + s.state) },
        i > 0 && h('span', { 'aria-hidden': true, className: 'in-stage-way' }, s.aside ? '\u21C4' : '\u2192'), live && h(Icon, { name: m[0], size: 12, label: m[1] }), h('span', null, s.name),
        s.times > 1 && h('span', { className: 'in-stage-times' }, h('span', { 'aria-hidden': true }, s.times + '\u00D7'), h('span', { className: 'in-heard' }, s.times + ' times')));
    }));
  }
  /* How something goes, one line for each thing that you can set. rows: [{ id, title, number, note, choices, more, actions, detail }].
     choices: what you set, beside the name. more: { label, choice }, a second line for what happens otherwise. actions: moving it or taking it out.
     note: what you should know about what is set. detail: a form that opens under it. With numbers the order counts, and it is an ordered list. */
  function Setup(p) {
    var order = p.rows.some(function (r) { return r.number; }), ends = p.rows.some(function (r) { return r.actions; });
    return h(order ? 'ol' : 'ul', { className: cx('in-setup', order && 'is-order'), 'aria-label': p.label }, p.rows.map(function (r, i) {
      return h('li', { key: r.id || i, className: 'in-setup-row' }, h('div', { className: 'in-setup-name' }, order && h('span', { 'aria-hidden': true, className: 'in-setup-number' }, r.number), h('strong', null, r.title)),
        h('div', { className: 'in-setup-choices' }, r.choices), ends && h('div', { className: 'in-setup-actions' }, r.actions),
        r.more && h('div', { className: 'in-setup-more' }, h('span', null, r.more.label), r.more.choice), r.note && h('p', { className: 'in-setup-more' }, r.note), r.detail && h('div', { className: 'in-setup-detail' }, r.detail));
    }));
  }
  function Plan(p) {
    var list = h('ol', { className: cx('in-plan', p.small && 'is-small', p.wide && 'is-wide'), 'aria-label': p.label || 'Plan' }, p.tickets.map(function (t, i) {
      var on = !p.small && t.on && i > 0, next = p.tickets[i + 1];
      return h('li', { key: t.id || i, className: cx('is-' + t.state, on && 'is-on', !p.small && next && next.on && 'is-under') }, mark(TICKET[t.state] || TICKET.todo),
        h('div', { className: 'in-plan-main' }, h('span', { className: 'in-plan-title' }, on && h('span', { className: 'in-heard' }, 'Builds on the one before it: '), t.title, t.note && h('span', { className: 'in-row-meta' }, t.note)), !p.small && t.stands && h('p', { className: 'in-plan-stands' }, t.stands), !p.small && t.stages && h(Stages, { stages: t.stages }), t.links && h('div', { className: 'in-plan-links' }, t.links)),
        t.end && h('span', { className: 'in-row-meta' }, t.end),
        !p.small && t.action && h('div', { className: 'in-plan-action' }, t.action));
    }));
    return p.why || p.when ? h('div', null, h('p', { className: 'in-plan-why' }, p.why, ' ', h('span', { className: 'in-row-meta' }, p.when)), list) : list;
  }
  /* What was said, oldest first. mine: you said it. about: what it is about, such as a link. */
  function Talk(p) {
    return h('ol', { className: 'in-talk', 'aria-label': p.label || 'Conversation' }, p.messages.map(function (m, i) {
      return h('li', { key: m.id || i, className: m.mine ? 'is-mine' : undefined }, h('div', { className: 'in-talk-head' }, h('strong', null, m.who), h('span', { className: 'in-row-meta' }, m.when)), m.about && h('div', { className: 'in-talk-about' }, m.about), h('p', null, m.text));
    }));
  }
  /* Who works here, and who works for whom. Each of `groups` is { title, items }, and each item:
       { id, title, state, works, end, href, onClick, current, lead, items, past }
     works: at it now. state: 'idle', 'talk' (a conversation of your own), 'done', 'stopped' or 'failed'. end: a time, or what it asks of you. items: those that work for it. past: { label, items }, the ones that are finished, folded. */
  var TEAM = { idle: 'circle', talk: 'message-square', done: 'check', stopped: 'square', failed: 'circle-alert' };
  function Team(p) {
    function one(x) {
      return h('li', { key: x.id }, h('a', Object.assign(follow(x, x.onClick), { 'aria-current': x.current ? 'true' : undefined, className: cx('in-team-line', x.lead && 'is-lead') }),
        x.works ? h(Working, { label: 'Works' }) : h(Icon, { name: TEAM[x.state] || TEAM.idle, size: 14 }), h('span', { className: 'in-team-title', title: typeof x.title === 'string' ? x.title : undefined }, x.title), x.end && h('span', { className: 'in-row-meta' }, x.end)),
        (x.items && x.items.length > 0 || x.past) && h('div', { className: 'in-team-under' }, x.items && x.items.length > 0 && h('ul', { 'aria-label': 'Works for ' + x.title }, x.items.map(one)),
          x.past && h('details', { open: x.past.items.some(function (y) { return y.current; }) || undefined }, h('summary', { className: 'in-team-line' }, h(Icon, { name: 'chevron-right', size: 12, className: 'in-chevron' }), x.past.label), h('ul', { 'aria-label': x.past.label }, x.past.items.map(one)))));
    }
    return h('nav', { className: 'in-team', 'aria-label': p.label || 'Agents' }, p.groups.filter(function (g) { return g.items.length; }).map(function (g, i) { return h(R.Fragment, { key: i }, g.title && h('h3', null, g.title), h('ul', { 'aria-label': g.title }, g.items.map(one))); }));
  }
  /* Everything that happens while an agent works, in one flow, oldest first. Each of `items` is one of these:
       { mine, when, about, text }          what you said
       { says }                             what it says
       { icon, title, meta, tone, open, body, items }   what it does. now: it does this now. tone: 'fail'. body, or items such as those of a helper (label: their name), open under it
       { note, tone, action }               what happened to the session itself */
  function Flow(p) {
    return h('ol', { className: 'in-flow', 'aria-label': p.label || 'What happens' }, p.items.map(function (x, i) { return h('li', { key: x.id || i }, flowItem(x)); }));
  }
  function flowItem(x) {
    if (x.mine) return h('div', { className: 'in-flow-mine' }, h('div', { className: 'in-talk-head' }, h('strong', null, 'You'), h('span', { className: 'in-row-meta' }, x.when)), x.about && h('div', { className: 'in-talk-about' }, x.about), h('p', null, x.text));
    if (x.says) return h('div', { className: 'in-flow-says' }, x.says);
    if (x.note) return h(LineNote, { tone: x.tone || 'info', action: x.action }, x.note);
    var inner = x.items && x.items.length ? h(Flow, { label: x.label || 'What the helper does', items: x.items }) : x.body, name = cx('in-flow-line', x.now && 'is-now', x.tone === 'fail' && 'is-fail');
    var line = h(R.Fragment, null, x.now ? mark([WORKS, 'Now']) : h(Icon, { name: x.icon, size: 14 }), h('span', { className: 'in-flow-title' }, x.title), x.meta && h('span', { className: 'in-row-meta' }, x.meta));
    return inner ? h('details', { open: x.open || undefined, className: 'in-flow-act' }, h('summary', { className: name }, line, h(Icon, { name: 'chevron-right', size: 12, className: 'in-chevron' })), inner) : h('div', { className: 'in-flow-act' }, h('div', { className: name }, line));
  }
  /* What a program printed. */
  function Output(p) { return h('pre', { className: 'in-output', tabIndex: 0, 'aria-label': p.label || 'What it printed' }, p.text); }
  /* The lines of a change, each beginning with +, - or a space. */
  var DIFF = { '+': ['is-more', '+', 'Added: '], '-': ['is-less', '−', 'Removed: '] };
  function Diff(p) {
    return h('div', { className: 'in-diff', role: 'group', 'aria-label': p.label || 'What changed' }, p.lines.map(function (l, i) { var k = DIFF[l[0]] || [undefined, '', '']; return h('div', { key: i, className: k[0] }, h('i', { 'aria-hidden': true }, k[1]), h('span', null, k[2] && h('span', { className: 'in-heard' }, k[2]), l.slice(1) || '\u00a0')); }));
  }
  /* Something only you can answer: the claim or the question, and its two answers beside it. text: what helps you answer. children: more to fill in, in the same place. */
  function Ask(p) {
    return h('section', { className: 'in-ask', 'aria-label': p.label || 'Needs you' }, h('div', { className: 'in-ask-line' }, h('div', { className: 'in-ask-words' }, h('p', { className: 'in-ask-title' }, p.title), p.text && h('p', null, p.text)), p.actions && h('div', { className: 'in-ask-answers' }, p.actions)), p.children);
  }
  /* Its state and time stand above it when you give `when`. answer: what was decided, under its question. */
  function Decision(p) {
    return h('div', { className: cx('in-decision', p.open && 'is-open') }, p.when && h('div', { className: 'in-decision-head' }, p.open ? h(Status, { tone: 'you' }, 'Open') : h(Status, { tone: 'done' }, 'Decided'), h('span', { className: 'in-row-meta' }, p.when)), h('p', { className: 'in-decision-title' }, p.title), p.answer && h('p', { className: 'in-decision-suggestion' }, p.answer), p.suggestion && h('p', { className: 'in-decision-suggestion' }, h('span', null, 'The agent would choose: '), p.suggestion), p.why && h('p', { className: 'in-decision-why' }, p.why), p.replaces && h('p', { className: 'in-decision-why' }, 'Replaces: ', h('s', null, p.replaces)), p.actions && h('div', { className: 'in-decision-actions' }, p.actions), p.children && h('div', { className: 'in-decision-form' }, p.children));
  }

  /* A page that someone else made, as large as the place it gets. It is shut in: it can run, and reach nothing.
     picking: you choose a part of it, and onPiece({ path, text, html, tag, go }) hears which, or null for "leave it". `go` says that you are done choosing. keep: the mark on what you chose stays. wider: a number; one more goes to what is around it.
     The page has to take part: it holds a script that listens, and says `ready` when it does. */
  function Frame(p) {
    var ref = useRef(null); usePieces(ref, p);
    // With the keyboard you walk through the page itself.
    useEffect(function () { if (p.picking && ref.current) ref.current.focus(); }, [p.picking]);
    return h('iframe', { ref: ref, className: 'in-frame', title: p.title, src: p.src, sandbox: 'allow-scripts' });
  }
  /* What a page says is only believed while you choose, only from that page itself, and only as words. */
  function usePieces(ref, p) {
    var now = useRef(p); now.current = p;
    function tell() { var w = ref.current && ref.current.contentWindow, n = now.current; if (w) w.postMessage({ intent: 'pick', on: !!n.picking, keep: !!n.keep, z: n.z || 1, wheel: !!n.onWheel }, '*'); }
    useEffect(tell, [!!p.picking, !!p.keep, p.z]);
    useEffect(function () { if (p.wider && now.current.keep && ref.current) ref.current.contentWindow.postMessage({ intent: 'wider' }, '*'); }, [p.wider]);
    useEffect(function () {
      function hear(e) {
        var d = e.data, n = now.current; if (!ref.current || e.source !== ref.current.contentWindow || !d || typeof d !== 'object') return;
        if (d.intent === 'ready') return tell();
        if (!n.picking) return;
        if (d.intent === 'left') n.onPiece(null);
        else if (d.intent === 'wheel') n.onWheel && n.onWheel(d);
        else if (d.intent === 'piece') { var w = function (k, most) { return String(d[k] || '').slice(0, most); }; n.onPiece({ path: w('path', 1000), text: w('text', 400), html: w('html', 2000), tag: w('tag', 40), go: d.go === true }); }
      }
      window.addEventListener('message', hear); return function () { window.removeEventListener('message', hear); };
    }, []);
  }

  /* Words that you read, choose from, and write, one part at a time. blocks: { text, view }, what you write and how it looks. The app cuts the words into blocks and puts them together again.
     edits: press a part to write in it. onChange(index, text) when you leave it, with an index past the last one for a new part. picking: press a part, or Enter, to choose it. Without either you can still mark words.
     onPiece({ text, go }): what you chose, or null for "leave it". keep: the mark stays. empty: what stands there without a word. */
  function Document(p) {
    var box = useRef(null), on = useState(null), words = useState(''), go = useRef(null), chosen = useState(null), n = p.blocks.length, last = useRef(null), cut = useRef(null), told = useRef(''), now = useRef(p); now.current = p;
    var area = function () { return box.current && box.current.querySelector('textarea'); };
    function open(i, end) { cut.current = i; on[1](i); words[1](i < n ? p.blocks[i].text : ''); go.current = { at: i, end: end }; }
    function leave(focus) { var i = cut.current; if (i === null) return; cut.current = null; on[1](null); if (words[0] !== (i < n ? p.blocks[i].text : '')) p.onChange(i, words[0]); if (focus) go.current = { back: i }; }
    last.current = leave;
    useLayoutEffect(function () {
      var g = go.current, el = area(); if (el && !(window.CSS && CSS.supports('field-sizing', 'content'))) { el.style.height = 'auto'; el.style.height = el.scrollHeight + 'px'; }
      if (!g) return; go.current = null;
      if (g.then !== undefined) { var to = g.then < 0 ? n + g.then : g.then; if (to >= 0 && to < n) open(to); return; }
      if (g.back !== undefined) { var all = box.current.querySelectorAll('.in-doc-part'), b = all[Math.min(g.back, all.length - 1)]; if (b) b.focus({ preventScroll: true }); }
      else if (el) { el.focus({ preventScroll: true }); var at = g.end === false ? 0 : el.value.length; el.setSelectionRange(at, at); el.scrollIntoView({ block: 'nearest' }); }
    });
    useEffect(function () { if (!p.edits) last.current(); }, [p.edits]);
    useEffect(function () { if (!p.keep) { chosen[1](null); mark(null); told.current = ''; } }, [p.keep]);
    useEffect(function () { return function () { mark(null); }; }, []);
    useEffect(function () { if (p.picking) { var b = box.current.querySelector('.in-doc-part'); if (b) b.focus({ preventScroll: true }); } }, [p.picking]);
    /* Shows which words you chose, also after the focus went to where you write about them. */
    function mark(range) { if (!window.CSS || !CSS.highlights || !window.Highlight) return; if (range) CSS.highlights.set('in-chosen', new window.Highlight(range)); else CSS.highlights.delete('in-chosen'); }
    function marked() {
      if (p.edits || p.picking || !p.onPiece) return;
      var s = getSelection(), t = s && !s.isCollapsed && s.rangeCount ? s.toString().trim() : '', r = t && s.getRangeAt(0);
      if (!r || !box.current.contains(r.commonAncestorContainer)) return;
      chosen[1](null); mark(r.cloneRange());
      // A double press says the same words twice.
      if (told.current === t) return; told.current = t; now.current.onPiece({ text: t.slice(0, 4000) });
    }
    function pick(i, done) { chosen[1](i); mark(null); p.onPiece({ text: p.blocks[i].text.slice(0, 4000), go: done }); }
    /* Puts marks around what you have selected, or before its lines. */
    function form(kind) {
      var el = area(); if (!el) return;
      var a = el.selectionStart, b = el.selectionEnd, t = el.value, line = { heading: '## ', list: '- ' }[kind], put, from = a, to = b;
      if (line) {
        a = t.lastIndexOf('\n', a - 1) + 1; var end = t.indexOf('\n', b); b = end < 0 ? t.length : end;
        var rows = t.slice(a, b).split('\n'), has = rows.every(function (r) { return r.indexOf(line) === 0; });
        put = rows.map(function (r) { return has ? r.slice(line.length) : line + r.replace(/^(#{1,6}|[-*+])\s+/, ''); }).join('\n'); from = to = a + put.length;
      } else {
        var w = { bold: '**', italic: '*', code: '`' }[kind], mid = t.slice(a, b), n = w.length;
        // How many of its marks touch a place. Two of three are bold, and the third is italic.
        var has = function (i, step) { var c = 0; while (t[i] === w[0]) { c++; i += step; } return kind === 'bold' ? c > 1 : c % 2 === 1; };
        if (kind === 'link') { put = '[' + (mid || 'words') + '](https://)'; from = a + put.length - 1; to = from; }
        else if (has(a - 1, -1) && has(b, 1)) { a -= n; b += n; put = mid; from = a; to = a + mid.length; }
        else if (mid.length > 2 * n && has(a, 1) && has(b - 1, -1)) { put = mid.slice(n, -n); to = a + put.length; }
        else { put = w + mid + w; from = a + n; to = from + mid.length; }
      }
      el.focus(); el.setSelectionRange(a, b);
      // The browser remembers this one, so undo takes it back.
      if (!document.execCommand('insertText', false, put)) words[1](t.slice(0, a) + put + t.slice(b));
      el.setSelectionRange(from, to);
    }
    function keys(i) { return function (e) {
      var el = e.target, k = e.key, cmd = e.metaKey || e.ctrlKey; if (e.nativeEvent.isComposing) return;
      if (k === 'Escape' || k === 'Enter' && cmd) { e.preventDefault(); e.stopPropagation(); leave(true); }
      else if (cmd && !e.altKey && !e.shiftKey && { b: 1, i: 1, k: 1 }[k.toLowerCase()]) { e.preventDefault(); form({ b: 'bold', i: 'italic', k: 'link' }[k.toLowerCase()]); }
      else if (k === 'ArrowUp' && i > 0 && el.selectionStart === 0 && el.selectionEnd === 0 && el.value === p.blocks[Math.min(i, n - 1)].text) { e.preventDefault(); leave(); open(i - 1); }
      else if (k === 'ArrowDown' && i < n && el.selectionStart === el.value.length && el.value === p.blocks[i].text) { e.preventDefault(); leave(); open(i + 1, false); }
    }; }
    function writing(i) { return h('div', { key: 'w' + i, className: 'in-doc-write' }, h('textarea', { 'aria-label': i < n ? 'Part ' + (i + 1) : 'A new part', rows: 1, value: words[0], placeholder: 'Write here. Markdown works.', onChange: function (e) { words[1](e.target.value); }, onBlur: function () { leave(); }, onKeyDown: keys(i) })); }
    function part(b, i) {
      if (on[0] === i) return writing(i);
      var live = p.edits || p.picking;
      function press(e) { if (e.target.closest('a')) { if (p.picking) e.preventDefault(); else return; } if (p.edits) { var s = getSelection(); if (!s || s.isCollapsed) open(i); } else pick(i, true); }
      function key(e) {
        var way = { ArrowDown: 1, ArrowUp: -1 }[e.key];
        if (e.target !== e.currentTarget) return;
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (p.edits) open(i); else pick(i, true); }
        else if (way) { var all = box.current.querySelectorAll('.in-doc-part'), to = all[Array.prototype.indexOf.call(all, e.currentTarget) + way]; if (to) { e.preventDefault(); to.focus(); if (p.picking) pick(i + way); } }
        else if (e.key === 'Escape' && p.picking) { e.preventDefault(); e.stopPropagation(); p.onPiece(null); }
      }
      return h('div', Object.assign({ key: 'b' + i, className: cx('in-doc-part', live && 'is-live', chosen[0] === i && 'is-on') }, live && { role: 'group', tabIndex: 0, 'aria-label': (p.edits ? 'Press Enter to write in part ' : 'Press Enter to choose part ') + (i + 1), 'aria-current': chosen[0] === i || undefined, onClick: press, onKeyDown: key,
        // The one you were writing in may become more than one part, and then this one moves before the press is over.
        onMouseDown: function (e) { var was = cut.current; if (!p.edits || was === null || e.button || e.target.closest('a')) return; e.preventDefault(); leave(); go.current = { then: i < was ? i : i - n }; } }), h(Markdown, { size: 'part' }, b.view));
    }
    return h('div', { className: 'in-doc' },
      p.edits && h('div', { role: 'toolbar', 'aria-label': 'Form of the words', className: 'in-doc-tools' }, [['bold', 'Bold'], ['italic', 'Italic'], ['heading', 'Heading'], ['list', 'List'], ['code', 'Code'], ['link', 'Link']].map(function (t) { return h(IconButton, { key: t[0], icon: t[0] === 'link' ? 'link-2' : t[0], label: t[1], disabled: on[0] === null, onMouseDown: function (e) { e.preventDefault(); }, onClick: function () { form(t[0]); } }); }), h('span', { className: 'in-hint' }, on[0] === null ? 'Press a part to write in it' : 'Esc when you are done with this part')),
      h('div', { ref: box, className: cx('in-doc-words', p.edits && 'is-edited'), role: 'article', 'aria-label': p.label, onPointerUp: function () { setTimeout(marked, 0); }, onKeyUp: function (e) { if (e.shiftKey || e.key === 'Shift') marked(); } },
        !n && !p.edits && h('p', { className: 'in-hint' }, p.empty || 'Nothing is written here yet.'), p.blocks.map(part), on[0] !== null && on[0] >= n && writing(n),
        p.edits && on[0] !== n && h('button', { type: 'button', className: 'in-doc-more', onClick: function () { open(n); } }, h(Icon, { name: 'plus', size: 14 }), n ? 'Write on' : 'Write something')));
  }

  /* Things that lie where you put them, on a ground without an end.
     screens: { id, title, src, x, y, w, h }. notes: { id, text, who, x, y }. arrows: [from, to]. picked: the id of the one you chose.
     onPick(id or null), onMove(id, x, y), onNote({ id, text, x, y }) without an id for a new one, onDrop(id). Without onMove it can only be looked at. What they give back may be a promise; when that fails, the thing goes back.
     picking: you choose a part of a screen, and onPiece(id, piece) hears it as in Frame; keep: the id of the screen where the mark stays. tools: more for the bar at the bottom. */
  function Screen(p) { var ref = useRef(null); usePieces(ref, p); return h('iframe', { ref: ref, title: p.title, src: p.src, sandbox: 'allow-scripts', tabIndex: p.picking ? 0 : -1, loading: 'lazy' }); }
  var NOTE = 208, LINE = 20, KEYS = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] };
  function noteLines(text) { return Math.min(14, Math.max(3, text.split('\n').reduce(function (n, l) { return n + Math.max(1, Math.ceil(l.length / 24)); }, 0))); }
  function Canvas(p) {
    var box = useRef(null), eye = useState(null), at = useState({}), words = useState({}), fresh = useState(null), ends = useRef(null), timers = useRef({}), now = useRef({});
    var still = !p.onMove, view = eye[0] || { x: 0, y: 0, z: 1 }, notes = (p.notes || []).concat(fresh[0] ? [fresh[0]] : []);
    function placed(o, w, tall) { var a = at[0][o.id]; return { x: a ? a[0] : o.x, y: a ? a[1] : o.y, w: w, h: tall }; }
    /* Without onMove you can only look. But what you are writing when that begins, you can finish. */
    function text(n) { return words[0][n.id] === undefined ? n.text : words[0][n.id]; }
    var rects = {};
    (p.screens || []).forEach(function (s) { rects[s.id] = placed(s, s.w, s.h); });
    notes.forEach(function (n) { rects[n.id] = placed(n, NOTE, 48 + LINE * noteLines(text(n))); });
    now.current = { rects: rects, view: view };

    // What was kept needs no copy here.
    useEffect(function () {
      function kept(same) { return function (o) { var n = {}, ids = Object.keys(o); ids.forEach(function (id) { if (!same(id, o[id])) n[id] = o[id]; }); return Object.keys(n).length === ids.length ? o : n; }; }
      var all = {}; (p.screens || []).concat(p.notes || []).forEach(function (t) { all[t.id] = t; });
      if (!ends.current) at[1](kept(function (id, a) { return all[id] && all[id].x === a[0] && all[id].y === a[1]; }));
      words[1](kept(function (id, t) { return all[id] && all[id].text === t && !(document.activeElement && document.activeElement.closest('[data-note="' + id + '"]')); }));
    });
    function fit() {
      var all = Object.keys(rects).map(function (k) { return rects[k]; }), b = box.current.getBoundingClientRect();
      if (!all.length || !b.width) return eye[1]({ x: 40, y: 60, z: 1 });
      var l = Math.min.apply(null, all.map(function (r) { return r.x; })), t = Math.min.apply(null, all.map(function (r) { return r.y; })), w = Math.max.apply(null, all.map(function (r) { return r.x + r.w; })) - l, d = Math.max.apply(null, all.map(function (r) { return r.y + r.h; })) - t;
      // Room above for the titles, and under it for the bar.
      var z = Math.min(1, Math.max(.05, Math.min((b.width - 64) / w, (b.height - 124) / d)));
      eye[1]({ z: z, x: (b.width - w * z) / 2 - l * z, y: 48 + (b.height - 124 - d * z) / 2 - t * z });
    }
    useLayoutEffect(function () { fit(); }, []);
    /* Zooms around a point of the box, so that what is there stays there. */
    function zoom(by, x, y) {
      var b = box.current.getBoundingClientRect(); if (x === undefined) { x = b.width / 2; y = b.height / 2; }
      eye[1](function (v) { v = v || view; var z = Math.min(4, Math.max(.05, v.z * by)), k = z / v.z; return { z: z, x: x - (x - v.x) * k, y: y - (y - v.y) * k }; });
    }
    function roll(e) {
      var m = e.mode ? 20 : 1;
      if (e.zoom) zoom(Math.exp(-e.dy * m * .01), e.x, e.y);
      else eye[1](function (v) { v = v || view; return { z: v.z, x: v.x - (e.side && !e.dx ? e.dy : e.dx) * m, y: v.y - (e.side && !e.dx ? 0 : e.dy) * m }; });
    }
    /* While you choose, the pointer is in the screen, so the screen tells of the wheel. Its points are its own. */
    function rolled(id) { return function (d) { var r = now.current.rects[id], v = now.current.view, num = function (x) { return isFinite(x) ? Number(x) : 0; }; roll({ x: v.x + (r.x + num(d.x)) * v.z, y: v.y + (r.y + num(d.y)) * v.z, dx: num(d.dx), dy: num(d.dy), mode: d.mode, zoom: d.zoom, side: d.side }); }; }
    useEffect(function () {
      var el = box.current;
      function wheel(e) {
        // A long note scrolls by itself.
        if (e.target.tagName === 'TEXTAREA' && document.activeElement === e.target && !e.ctrlKey) return;
        e.preventDefault(); var b = el.getBoundingClientRect();
        roll({ x: e.clientX - b.left, y: e.clientY - b.top, dx: e.deltaX, dy: e.deltaY, mode: e.deltaMode, zoom: e.ctrlKey || e.metaKey, side: e.shiftKey });
      }
      // React listens passively, and then the page would zoom too.
      el.addEventListener('wheel', wheel, { passive: false });
      return function () { el.removeEventListener('wheel', wheel); if (ends.current) ends.current(); };
    }, []);
    function drag(e, move, done) {
      if (e.button) return;
      if (ends.current) ends.current();
      var x = e.clientX, y = e.clientY, moved = false;
      function go(m) { if (!moved && Math.abs(m.clientX - x) + Math.abs(m.clientY - y) < 4) return; moved = true; move(m.clientX - x, m.clientY - y); }
      function end() { window.removeEventListener('pointermove', go); window.removeEventListener('pointerup', end); window.removeEventListener('pointercancel', end); ends.current = null; if (moved && done) done(); }
      ends.current = end; window.addEventListener('pointermove', go); window.addEventListener('pointerup', end); window.addEventListener('pointercancel', end);
    }
    function forget(set, id) { set(function (o) { var n = Object.assign({}, o); delete n[id]; return n; }); }
    function tell(give, back) { if (give && give.then) give.then(null, back); }
    function put(id, x, y) { at[1](function (o) { var n = Object.assign({}, o); n[id] = [Math.round(x), Math.round(y)]; now.current.rects[id] = Object.assign({}, now.current.rects[id], { x: n[id][0], y: n[id][1] }); return n; }); }
    function keep(id) { if (id === 'new') return; var a = now.current.rects[id]; tell(p.onMove(id, a.x, a.y), function () { forget(at[1], id); }); }
    /* What moves a thing: its title, and the thing itself. */
    function hold(id) { return function (e) {
      if (e.button) return;
      e.stopPropagation(); p.onPick && p.onPick(id);
      var r = rects[id], z = view.z;
      if (!still) drag(e, function (dx, dy) { put(id, r.x + dx / z, r.y + dy / z); }, function () { keep(id); });
    }; }
    function keys(id) { return function (e) {
      var k = KEYS[e.key]; if (!k || still || e.metaKey || e.ctrlKey || e.altKey) return;
      e.preventDefault(); p.onPick && p.onPick(id);
      var r = now.current.rects[id], n = e.shiftKey ? 5 : 1; put(id, r.x + k[0] * n, r.y + k[1] * n);
      // One move, however often you press.
      clearTimeout(timers.current[id]); timers.current[id] = setTimeout(function () { keep(id); }, 500);
    }; }
    function add() {
      var b = box.current.getBoundingClientRect(); forget(at[1], 'new'); forget(words[1], 'new');
      fresh[1]({ id: 'new', who: 'You', text: '', x: Math.round((b.width / 2 - view.x) / view.z - NOTE / 2), y: Math.round((b.height / 2 - view.y) / view.z - 60) });
    }
    useEffect(function () { if (fresh[0]) { var el = box.current.querySelector('[data-note="new"] textarea'); if (el) el.focus({ preventScroll: true }); } }, [fresh[0]]);
    function write(n) { return function () {
      var t = text(n), id = n.id, r = now.current.rects[id];
      if (id === 'new' && !t.trim()) return fresh[1](null);
      if (t === n.text) return forget(words[1], id);
      if (!t.trim()) return tell(p.onDrop(id), function () { forget(words[1], id); });
      var give = p.onNote({ id: id === 'new' ? null : id, text: t, x: r.x, y: r.y });
      if (id === 'new' && give && give.then) give.then(function () { fresh[1](null); }, function () {}); else if (id === 'new') fresh[1](null);
      // Words that were not kept stay, so that you can try again.
    }; }

    function arrow(a, i) {
      var f = rects[a[0]], t = rects[a[1]]; if (!f || !t) return null;
      var aside = t.x >= f.x + f.w ? 1 : t.x + t.w <= f.x ? -1 : 0, d, e, x1, y1, x2, y2, m, g = 8;
      if (aside) { x1 = aside > 0 ? f.x + f.w + g : f.x - g; x2 = aside > 0 ? t.x - g : t.x + t.w + g; y1 = f.y + f.h / 2; y2 = t.y + t.h / 2; m = (x1 + x2) / 2; d = 'M' + x1 + ' ' + y1 + 'C' + m + ' ' + y1 + ' ' + m + ' ' + y2 + ' ' + x2 + ' ' + y2; e = 'M' + (x2 - 10 * aside) + ' ' + (y2 - 7) + 'L' + x2 + ' ' + y2 + 'L' + (x2 - 10 * aside) + ' ' + (y2 + 7); }
      else { var down = t.y >= f.y ? 1 : -1; x1 = f.x + f.w / 2; x2 = t.x + t.w / 2; y1 = down > 0 ? f.y + f.h + g : f.y - g; y2 = down > 0 ? t.y - g : t.y + t.h + g; m = (y1 + y2) / 2; d = 'M' + x1 + ' ' + y1 + 'C' + x1 + ' ' + m + ' ' + x2 + ' ' + m + ' ' + x2 + ' ' + y2; e = 'M' + (x2 - 7) + ' ' + (y2 - 10 * down) + 'L' + x2 + ' ' + y2 + 'L' + (x2 + 7) + ' ' + (y2 - 10 * down); }
      return h('path', { key: i, d: d + e });
    }
    function named(id) { var s = (p.screens || []).filter(function (x) { return x.id === id; })[0]; if (s) return s.title; var n = notes.filter(function (x) { return x.id === id; })[0]; return n ? 'the note “' + n.text + '”' : id; }
    function spot(id) { var r = rects[id]; return { left: r.x, top: r.y, width: r.w, height: r.h }; }
    return h('section', { ref: box, className: cx('in-canvas', p.picking && 'is-picking'), 'aria-label': p.label || 'Board', onPointerDown: function (e) { if (e.target.closest('.in-canvas-tools, .in-canvas-thing')) return; p.onPick && p.onPick(null); var v = view; drag(e, function (dx, dy) { eye[1]({ z: v.z, x: v.x + dx, y: v.y + dy }); }); } },
      h('div', { className: 'in-canvas-plane', style: { '--z': view.z, transform: 'translate(' + view.x + 'px,' + view.y + 'px) scale(' + view.z + ')', visibility: eye[0] ? undefined : 'hidden' } },
        h('svg', { 'aria-hidden': true, width: 1, height: 1 }, (p.arrows || []).map(arrow)),
        (p.screens || []).map(function (s) { return h('div', { key: s.id, className: cx('in-canvas-thing in-canvas-screen', p.picked === s.id && 'is-on'), style: spot(s.id), onPointerDown: hold(s.id) },
          h('button', { type: 'button', className: 'in-canvas-title', 'aria-pressed': p.picked === s.id, onKeyDown: keys(s.id), onClick: function () { p.onPick && p.onPick(s.id); } }, s.title),
          h(Screen, { title: s.title, src: s.src, picking: p.picking, keep: p.keep === s.id, wider: p.wider, z: view.z, onWheel: rolled(s.id), onPiece: function (x) { p.onPiece && p.onPiece(s.id, x); } })); }),
        notes.map(function (n) { return h('div', { key: n.id, 'data-note': n.id, className: cx('in-canvas-thing in-canvas-note', p.picked === n.id && 'is-on'), style: spot(n.id) },
          h('div', { className: 'in-canvas-note-top', onPointerDown: hold(n.id) }, h('button', { type: 'button', 'aria-label': 'Note by ' + n.who, 'aria-pressed': p.picked === n.id, onKeyDown: keys(n.id), onClick: function () { p.onPick && p.onPick(n.id); } }, n.who), !still && n.id !== 'new' && h('button', { type: 'button', className: 'in-canvas-drop', 'aria-label': 'Take this note away', onPointerDown: function (e) { e.stopPropagation(); }, onClick: function () { tell(p.onDrop(n.id)); } }, h(Icon, { name: 'x', size: 14 }))),
          h('textarea', { 'aria-label': 'Note', placeholder: 'Write a note', readOnly: still && n.id !== 'new' && words[0][n.id] === undefined, value: text(n), onFocus: function () { p.onPick && n.id !== 'new' && p.onPick(n.id); }, onChange: function (e) { var t = e.target.value; words[1](function (o) { var c = Object.assign({}, o); c[n.id] = t; return c; }); }, onBlur: write(n), onKeyDown: function (e) { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); e.target.blur(); } } })); })),
      (p.arrows || []).length > 0 && h('ul', { className: 'in-heard', 'aria-label': 'Arrows' }, p.arrows.map(function (a, i) { return h('li', { key: i }, 'From ' + named(a[0]) + ' to ' + named(a[1])); })),
      h('div', { className: 'in-canvas-tools' }, h(IconButton, { icon: 'minus', label: 'Smaller', onClick: function () { zoom(1 / 1.25); } }), h('span', { className: 'in-canvas-size' }, Math.round(view.z * 100) + '%'), h(IconButton, { icon: 'plus', label: 'Larger', onClick: function () { zoom(1.25); } }), h(Button, { size: 'sm', variant: 'outline', onClick: fit }, 'Show all'), !still && h(Button, { size: 'sm', variant: 'outline', icon: 'pencil', onClick: add }, 'Add a note'), p.tools));
  }

  window.Intent = { Frame: Frame, Document: Document, Canvas: Canvas, Icon: Icon, placeOf: placeOf, Place: Place, Source: Source, Blocks: Blocks, Contents: Contents, Workspace: Workspace, Popover: Popover, Several: Several, Ask: Ask, iconNames: Object.keys(ICONS), Button: Button, TextButton: TextButton, IconButton: IconButton, Badge: Badge, Working: Working, Loading: Loading, Status: Status, Progress: Progress, Field: Field, Form: Form, Facts: Facts, Select: Select, Switch: Switch, Setting: Setting, Segmented: Segmented, Composer: Composer, Start: Start, Unread: Unread, Shell: Shell, PageHeader: PageHeader, SectionBar: SectionBar, BarDetails: BarDetails, Inset: Inset, LineNote: LineNote, WithAside: WithAside, AsideSection: AsideSection, Table: Table, Row: Row, Board: Board, Dialog: Dialog, Menu: Menu, Palette: Palette, Markdown: Markdown, Command: Command, EventLog: EventLog, Path: Path, Stages: Stages, Setup: Setup, Plan: Plan, Talk: Talk, Team: Team, Flow: Flow, Output: Output, Diff: Diff, Decision: Decision };
})();
