/* The parts of the Intent system, on plain controls. */
(function () {
  var R = window.React, h = R.createElement, useState = R.useState, useRef = R.useRef, useEffect = R.useEffect, useLayoutEffect = R.useLayoutEffect;
  var ICONS = {"git-pull-request-draft":[["circle",{"cx":"18","cy":"18","r":"3"}],["circle",{"cx":"6","cy":"6","r":"3"}],["path",{"d":"M18 6V5"}],["path",{"d":"M18 11v-1"}],["path",{"d":"M6 9v12"}]],"git-pull-request-closed":[["circle",{"cx":"6","cy":"6","r":"3"}],["path",{"d":"M6 9v12"}],["path",{"d":"m21 3-6 6"}],["path",{"d":"m21 9-6-6"}],["path",{"d":"M18 11.5V15"}],["circle",{"cx":"18","cy":"18","r":"3"}]],"rotate-ccw":[["path",{"d":"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{"d":"M3 3v5h5"}]],"sticky-note":[["path",{"d":"M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z"}],["path",{"d":"M15 3v4a2 2 0 0 0 2 2h4"}]],"save":[["path",{"d":"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7M7 3v4a1 1 0 0 0 1 1h7"}]],"history":[["path",{"d":"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{"d":"M3 3v5h5"}],["path",{"d":"M12 7v5l4 2"}]],"trash-2":[["path",{"d":"M10 11v6M14 11v6M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]],"arrow-down":[["path",{"d":"M12 5v14M19 12l-7 7-7-7"}]],"grip-vertical":[["circle",{"cx":"9","cy":"5","r":"1"}],["circle",{"cx":"9","cy":"12","r":"1"}],["circle",{"cx":"9","cy":"19","r":"1"}],["circle",{"cx":"15","cy":"5","r":"1"}],["circle",{"cx":"15","cy":"12","r":"1"}],["circle",{"cx":"15","cy":"19","r":"1"}]],"strikethrough":[["path",{"d":"M16 4H9a3 3 0 0 0-2.83 4M14 12a4 4 0 0 1 0 8H6M4 12h16"}]],"table":[["rect",{"x":"3","y":"3","width":"18","height":"18","rx":"2"}],["path",{"d":"M12 3v18M3 9h18M3 15h18"}]],"text-quote":[["path",{"d":"M17 5H3M21 12H8M21 19H8M3 12v7"}]],"list-ordered":[["path",{"d":"M11 5h10M11 12h10M11 19h10M4 4h1v5M4 9h2M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02"}]],"type":[["path",{"d":"M12 4v16M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2M9 20h6"}]],"bold":[["path",{"d":"M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8"}]],"italic":[["path",{"d":"M19 4h-9M14 20H5M15 4 9 20"}]],"heading":[["path",{"d":"M6 12h12M6 20V4M18 20V4"}]],"list":[["path",{"d":"M3 5h.01M3 12h.01M3 19h.01M8 5h13M8 12h13M8 19h13"}]],"code":[["path",{"d":"m16 18 6-6-6-6M8 6l-6 6 6 6"}]],"download":[["path",{"d":"M12 15V3M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5"}]],"app-window":[["rect",{"x":"2","y":"4","width":"20","height":"16","rx":"2"}],["path",{"d":"M10 4v4M2 8h20M6 4v4"}]],"select":[["path",{"d":"M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z"}],["path",{"d":"M5 3a2 2 0 0 0-2 2M19 3a2 2 0 0 1 2 2M5 21a2 2 0 0 1-2-2M9 3h1M9 21h2M14 3h1M3 9v1M21 9v2M3 14v1"}]],"circle-half":[["circle",{"cx":"12","cy":"12","r":"10"}],["path",{"d":"M12 6a6 6 0 0 1 0 12z","fill":"currentColor"}]],"activity":[["path",{"d":"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]],"arrow-up":[["path",{"d":"m5 12 7-7 7 7"}],["path",{"d":"M12 19V5"}]],"arrow-right":[["path",{"d":"M5 12h14"}],["path",{"d":"m12 5 7 7-7 7"}]],"ban":[["circle",{"cx":"12","cy":"12","r":"10"}],["path",{"d":"M4.929 4.929 19.07 19.071"}]],"check":[["path",{"d":"M20 6 9 17l-5-5"}]],"chevron-down":[["path",{"d":"m6 9 6 6 6-6"}]],"chevron-right":[["path",{"d":"m9 18 6-6-6-6"}]],"circle":[["circle",{"cx":"12","cy":"12","r":"10"}]],"circle-alert":[["circle",{"cx":"12","cy":"12","r":"10"}],["line",{"x1":"12","x2":"12","y1":"8","y2":"12"}],["line",{"x1":"12","x2":"12.01","y1":"16","y2":"16"}]],"circle-help":[["circle",{"cx":"12","cy":"12","r":"10"}],["path",{"d":"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{"d":"M12 17h.01"}]],"copy":[["rect",{"width":"14","height":"14","x":"8","y":"8","rx":"2","ry":"2"}],["path",{"d":"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]],"external-link":[["path",{"d":"M15 3h6v6"}],["path",{"d":"M10 14 21 3"}],["path",{"d":"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}]],"file-text":[["path",{"d":"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{"d":"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{"d":"M10 9H8"}],["path",{"d":"M16 13H8"}],["path",{"d":"M16 17H8"}]],"folder-git-2":[["path",{"d":"M18 19a5 5 0 0 1-5-5v8"}],["path",{"d":"M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5"}],["circle",{"cx":"13","cy":"12","r":"2"}],["circle",{"cx":"20","cy":"19","r":"2"}]],"git-branch":[["path",{"d":"M15 6a9 9 0 0 0-9 9V3"}],["circle",{"cx":"18","cy":"6","r":"3"}],["circle",{"cx":"6","cy":"18","r":"3"}]],"git-pull-request":[["circle",{"cx":"18","cy":"18","r":"3"}],["circle",{"cx":"6","cy":"6","r":"3"}],["path",{"d":"M13 6h3a2 2 0 0 1 2 2v7"}],["line",{"x1":"6","x2":"6","y1":"9","y2":"21"}]],"git-merge":[["circle",{"cx":"18","cy":"18","r":"3"}],["circle",{"cx":"6","cy":"6","r":"3"}],["path",{"d":"M6 21V9a9 9 0 0 0 9 9"}]],"inbox":[["polyline",{"points":"22 12 16 12 14 15 10 15 8 12 2 12"}],["path",{"d":"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11"}]],"layers":[["path",{"d":"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{"d":"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{"d":"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]],"loader-circle":[["path",{"d":"M21 12a9 9 0 1 1-6.219-8.56"}]],"menu":[["path",{"d":"M4 5h16"}],["path",{"d":"M4 12h16"}],["path",{"d":"M4 19h16"}]],"message-square":[["path",{"d":"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}]],"moon":[["path",{"d":"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]],"panel-right-close":[["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}],["path",{"d":"M15 3v18"}],["path",{"d":"m8 9 3 3-3 3"}]],"panel-right-open":[["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}],["path",{"d":"M15 3v18"}],["path",{"d":"m10 15-3-3 3-3"}]],"maximize-2":[["path",{"d":"M15 3h6v6"}],["path",{"d":"m21 3-7 7"}],["path",{"d":"m3 21 7-7"}],["path",{"d":"M9 21H3v-6"}]],"minimize-2":[["path",{"d":"m14 10 7-7"}],["path",{"d":"M20 10h-6V4"}],["path",{"d":"m3 21 7-7"}],["path",{"d":"M4 14h6v6"}]],"panel-left-close":[["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}],["path",{"d":"M9 3v18"}],["path",{"d":"m16 15-3-3 3-3"}]],"panel-left-open":[["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}],["path",{"d":"M9 3v18"}],["path",{"d":"m14 9 3 3-3 3"}]],"pencil":[["path",{"d":"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{"d":"m15 5 4 4"}]],"pause":[["rect",{"x":"14","y":"3","width":"5","height":"18","rx":"1"}],["rect",{"x":"5","y":"3","width":"5","height":"18","rx":"1"}]],"play":[["path",{"d":"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]],"columns":[["path",{"d":"M6 5v11"}],["path",{"d":"M12 5v6"}],["path",{"d":"M18 5v14"}]],"minus":[["path",{"d":"M5 12h14"}]],"plus":[["path",{"d":"M5 12h14"}],["path",{"d":"M12 5v14"}]],"radio":[["path",{"d":"M16.247 7.761a6 6 0 0 1 0 8.478"}],["path",{"d":"M19.075 4.933a10 10 0 0 1 0 14.134"}],["path",{"d":"M4.925 19.067a10 10 0 0 1 0-14.134"}],["path",{"d":"M7.753 16.239a6 6 0 0 1 0-8.478"}],["circle",{"cx":"12","cy":"12","r":"2"}]],"route":[["path",{"d":"M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15"}],["circle",{"cx":"18","cy":"19","r":"3"}],["circle",{"cx":"6","cy":"5","r":"3"}]],"search":[["path",{"d":"m21 21-4.34-4.34"}],["circle",{"cx":"11","cy":"11","r":"8"}]],"settings":[["path",{"d":"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{"cx":"12","cy":"12","r":"3"}]],"square":[["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}]],"square-pen":[["path",{"d":"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"}],["path",{"d":"M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"}]],"sun":[["circle",{"cx":"12","cy":"12","r":"4"}],["path",{"d":"M12 2v2"}],["path",{"d":"M12 20v2"}],["path",{"d":"m4.93 4.93 1.41 1.41"}],["path",{"d":"m17.66 17.66 1.41 1.41"}],["path",{"d":"M2 12h2"}],["path",{"d":"M20 12h2"}],["path",{"d":"m6.34 17.66-1.41 1.41"}],["path",{"d":"m19.07 4.93-1.41 1.41"}]],"target":[["circle",{"cx":"12","cy":"12","r":"10"}],["circle",{"cx":"12","cy":"12","r":"6"}],["circle",{"cx":"12","cy":"12","r":"2"}]],"terminal":[["path",{"d":"M12 19h8"}],["path",{"d":"m4 17 6-6-6-6"}]],"undo-2":[["path",{"d":"M9 14 4 9l5-5"}],["path",{"d":"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]],"x":[["path",{"d":"M18 6 6 18"}],["path",{"d":"m6 6 12 12"}]],"link-2":[["path",{"d":"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{"d":"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{"x1":"8","x2":"16","y1":"12","y2":"12"}]],"milestone":[["path",{"d":"M12 13v8"}],["path",{"d":"M12 3v3"}],["path",{"d":"M18.172 6a2 2 0 0 1 1.414.586l2.06 2.06a1.207 1.207 0 0 1 0 1.708l-2.06 2.06a2 2 0 0 1-1.414.586H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z"}]],"rocket":[["path",{"d":"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"}],["path",{"d":"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09"}],["path",{"d":"M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z"}],["path",{"d":"M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05"}]]};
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
  /* Something works at this moment. It moves only as long as that is true. `label` is read out; leave it out when a word beside it says the same.
     since: when it began, as Elapsed takes it. The time then stands after the sign and grows to the right, so nothing may follow it. In a row the sign stands in front of the name, and Elapsed at the end. */
  function Working(p) {
    var sign = h('span', { className: 'in-working', role: p.label ? 'img' : undefined, 'aria-label': p.label, 'aria-hidden': p.label ? undefined : true }, h('i'), h('i'), h('i')), time = elapsed(p.since);
    return time ? h('span', { className: 'in-works' }, sign, time) : sign;
  }
  /* How long something took, from milliseconds: 42s, 1m 5s, 3h 12m 45s. With `total`, for what is finished or a sum, there are no seconds from a minute on: 51m, 6h 24m, 3h. */
  function duration(ms, total) {
    if (typeof ms !== 'number' || !isFinite(ms)) return '';
    var s = Math.max(0, Math.floor(ms / 1000)), m = Math.floor(s / 60), hours = Math.floor(m / 60);
    if (!m) return s + 's';
    if (total) return [hours && hours + 'h', m % 60 && m % 60 + 'm'].filter(Boolean).join(' ');
    return (hours ? hours + 'h ' : '') + m % 60 + 'm ' + s % 60 + 's';
  }
  /* A moment in milliseconds, or null when it is not known. Text without a zone, such as 2026-12-23 18:49:36, is UTC. */
  function momentOf(v) {
    var t = /^(\d{4}-\d\d-\d\d)[ T](\d\d:\d\d(?::\d\d(?:\.\d+)?)?) ?(Z|[+-]\d\d:?\d\d)?$/i.exec(v);
    var ms = t ? Date.parse(t[1] + 'T' + t[2] + (t[3] || 'Z').toUpperCase()) : typeof v === 'number' || v instanceof Date ? +v : NaN;
    return ms > 0 && isFinite(ms) ? ms : null;
  }
  // One timer for every time on the page, at each whole second. It stops when none is shown, and is right at once when you come back to the page.
  var times = new Set(), beat = 0;
  function wait() { clearTimeout(beat); if (times.size && !document.hidden) beat = setTimeout(tick, 1000 - Date.now() % 1000); }
  function tick() { times.forEach(function (draw) { draw(); }); wait(); }
  function count(draw) {
    times.add(draw); if (times.size === 1) { document.addEventListener('visibilitychange', tick); wait(); }
    return function () { times.delete(draw); if (!times.size) { clearTimeout(beat); document.removeEventListener('visibilitychange', tick); } };
  }
  /* How long something has been working, and it goes on counting. since: milliseconds, or text in UTC. When that is not known there is nothing.
     It is not read out: what works says so in words, or by the `label` of Working. */
  function Elapsed(p) {
    var from = momentOf(p.since), known = from !== null, draw = R.useReducer(function (n) { return n + 1; }, 0)[1];
    useEffect(function () { if (known) return count(draw); }, [known]);
    // Both are cut to whole seconds, so that each beat is one more and none is left out.
    return known ? h('span', { 'aria-hidden': true, className: cx('in-time', p.className) }, duration((Math.floor(Date.now() / 1000) - Math.floor(from / 1000)) * 1000)) : null;
  }
  function elapsed(since, className) { return momentOf(since) === null ? null : h(Elapsed, { since: since, className: className }); }
  /* True once `on` has lasted a second, so that what is quick never blinks. */
  function useLate(on) {
    var s = useState(false);
    useEffect(function () { if (!on) return; var t = setTimeout(function () { s[1](true); }, 1000); return function () { clearTimeout(t); s[1](false); }; }, [on]);
    return on && s[0];
  }
  /* The page itself waits for something. It shows after a second, so what is quick never blinks. With `since`, the time takes the place of the word, which is then only read out. */
  function Loading(p) {
    var late = useLate(true), word = p.children || 'Loading';
    return h('div', { role: 'status', className: 'in-loading' }, (late || p.now) && h(R.Fragment, null, h(Working, { since: p.since }), momentOf(p.since) === null ? word : h('span', { className: 'in-heard' }, word)));
  }
  function Badge(p) { return h('span', { className: cx('in-badge', 'in-badge-' + (p.tone || 'idle'), p.className) }, p.works && h(Working), p.children); }
  /* With an `href` or `onClick` it is a link to what it says. What waits for you has no dot: its word stands on the colour. */
  function Status(p) { var go = p.href || p.onClick; return h(go ? 'a' : 'span', Object.assign({ className: cx('in-status', 'in-tone-' + (p.tone || 'idle')) }, go && follow(p, p.onClick), p.label && { 'aria-label': p.label }, p.card && { 'data-card': p.card }), p.tone === 'running' ? h(Working) : p.tone !== 'you' && h('span', { 'aria-hidden': true, className: 'in-dot' }), h('span', { className: 'in-status-word' }, p.children)); }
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
  /* A few answers, each with what it means. Exactly one is chosen: `value`, or without it what was pressed last, at first `defaultValue` or the first one. options: [{ value, label, text }]. onChange(value) is asked; with `value`, nothing changes until that does, and null chooses none.
     A choice can have consequences, so the arrow keys only look: they move the focus and stop at the ends. Space, Enter or a press chooses. Tab stops at the chosen one, and leaves from wherever the focus is. The inputs share no `name`, as a browser then has its own idea of where Tab stops; so they say their place themselves. */
  function Choices(p) {
    var s = useState(p.defaultValue === undefined ? choice(p.options[0]).value : p.defaultValue), v = p.value === undefined ? s[0] : p.value, id = R.useId(), f = useState(null), all = p.options.map(function (o) { return choice(o).value; });
    var stop = f[0] !== null && all.indexOf(f[0].on) >= 0 ? all.indexOf(f[0].on) : Math.max(0, all.indexOf(v));
    function choose(to) { s[1](to); p.onChange && p.onChange(to); }
    function key(e, i) {
      if (e.key === 'Enter') { e.preventDefault(); if (!e.repeat && all[i] !== v) choose(all[i]); return; }
      var by = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 }[e.key];
      if (!by || e.altKey || e.ctrlKey || e.metaKey) return;
      e.preventDefault(); var to = e.currentTarget.closest('[role=radiogroup]').querySelectorAll('input')[i + by]; if (to) to.focus();
    }
    return h('div', { role: 'radiogroup', 'aria-label': p.label, 'aria-disabled': p.disabled || undefined, className: cx('in-choices', p.disabled && 'is-off') }, p.options.map(function (o, i) {
      o = choice(o); var mine = id + i;
      return h('label', { key: o.value, className: 'in-choice' },
        h('input', { type: 'radio', 'aria-posinset': i + 1, 'aria-setsize': all.length, value: o.value, checked: v === o.value, disabled: p.disabled, 'aria-labelledby': mine + 'n', 'aria-describedby': o.text ? mine + 't' : undefined, tabIndex: i === stop ? 0 : -1, onFocus: function () { f[1]({ on: o.value }); }, onBlur: function () { f[1](null); }, onKeyDown: function (e) { key(e, i); }, onChange: function () { choose(o.value); } }),
        h('span', { className: 'in-choice-words' }, h('strong', { id: mine + 'n' }, o.label), o.text && h('span', { id: mine + 't' }, o.text)));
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
  /* Small pictures in a row, such as screenshots. items: [{ id, src, label, busy, since }]. src: an address that the app serves. busy: still on its way, so there may be no src yet. since: when that began.
     onOpen(id) makes a picture something to press, and LargePicture shows it large; without it you only look. onDrop(id) gives each one a button that takes it out. large: for a page, with a name under each. */
  function Pictures(p) {
    var items = p.items || [];
    return items.length > 0 && h('ul', { className: cx('in-pictures', p.large && 'is-large'), 'aria-label': p.label || 'Screenshots' }, items.map(function (x, i) {
      var nth = 'creenshot ' + (i + 1), name = x.label || 'S' + nth, press = p.onOpen && x.src && !x.busy;
      return h('li', { key: x.id, className: 'in-picture' },
        h(press ? 'button' : 'span', Object.assign({ className: 'in-picture-face' }, press && { type: 'button', 'data-picture': x.id, 'aria-label': 'Open s' + nth + ' of ' + items.length + (x.label ? ': ' + x.label : ''), onClick: function (e) { e.currentTarget.focus(); p.onOpen(x.id); } }),
          x.src && h('img', { src: x.src, alt: x.busy ? '' : name, draggable: false }),
          x.busy && h('span', { className: 'in-picture-wait' }, h(Working, { label: name + ' is on its way' }), elapsed(x.since))),
        p.large && h('span', { className: 'in-picture-name', 'aria-hidden': true }, name),
        p.onDrop && h('button', { type: 'button', 'aria-label': 'Take out s' + nth + (x.label ? ': ' + x.label : ''), title: 'Take out', onClick: function () { p.onDrop(x.id); }, className: 'in-picture-out' }, h(Icon, { name: 'x', size: 12 })));
    }));
  }
  function isPicture(f) { return /^image\//.test(f.type); }
  /* The words that came with copied files say nothing more: they are only the names of the files, or the address of a copied picture. */
  function onlyNames(files, text, html) {
    var lines = text.split(/[\r\n]+/).map(function (l) { return l.trim(); }).filter(Boolean), names = [], body;
    if (!lines.length) return true;
    if (html) {
      // A parsed document of its own loads nothing and runs nothing.
      body = new DOMParser().parseFromString(html, 'text/html').body;
      body.querySelectorAll('style, script, noscript').forEach(function (e) { e.remove(); });
      // Cells may hold a path that ends in the name a browser gives their picture.
      if (body.textContent.trim()) return false;
    }
    if (lines.length > files.length) return false;
    files.forEach(function (f) { var n = f.name.normalize(); names.push(n, n.replace(/(.)\.[^.]+$/, '$1')); });
    if (lines.every(function (l) {
      if (/^file:\/\//i.test(l)) try { l = decodeURIComponent(l); } catch (e) {}
      if (/^(file:\/\/|[~.]*[\\/]|[a-z]:[\\/])/i.test(l)) l = l.replace(/[\\/]+$/, '').split(/[\\/]/).pop();
      return names.indexOf(l.normalize()) >= 0;
    })) return true;
    return lines.length === 1 && /^https?:\/\/\S+$/i.test(lines[0]) && !!body && !!body.querySelector('img');
  }
  /* choices: [{ name, says }], what you can type after a slash. They show as soon as you type one.
     `about` says what the words are about, and `onDropAbout` lets you leave that out.
     tools: what you choose along with the words, such as a model. onStop and onGo, when there is something to stop or to let go on.
     onSend may return a promise. The text then stays until it is kept, and comes back into your hands when it is not.
     onAddPictures(files) takes what is pasted or dropped here: from a drop only pictures, of every kind, and from a paste any file. The app says which it refuses, and why. `pictures` are the items of Pictures.
     A drop that is taken here does not go on to the page. A page with a "drop here" sign clears it with a drop listener that captures: addEventListener('drop', clear, true).
     The app keeps them, and clears them after onSend. onDropPicture(id) takes one out, onOpenPicture(id) shows one large.
     picturesAlone: pictures can also go without words. onSend then gets ''. Clear them before its promise is kept, or they can go twice. */
  function Composer(p) {
    var s = useState(p.defaultValue || ''), b = useState(false), box = useRef(null), at = useState(0), shut = useState(null), id = R.useId(), list = useRef(null);
    var text = p.value === undefined ? s[0] : p.value, pics = p.onAddPictures && p.pictures || [], coming = pics.filter(function (x) { return x.busy; }).length, ready = (!!text.trim() || !!p.picturesAlone && pics.length > 0) && !b[0] && !coming;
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
    // Cells of a spreadsheet come as words and as a picture. Then the words are meant, unless they only name the files.
    function paste(e) {
      var c = e.clipboardData, found = Array.from(c.files);
      if (!found.length || !onlyNames(found, c.getData('text/plain'), c.getData('text/html'))) return;
      e.preventDefault();
      if (!b[0]) p.onAddPictures(found);
    }
    // Before you let go, a browser tells the kinds at most. What is not a picture is for the page.
    function over(e) {
      var t = e.dataTransfer;
      if (Array.from(t.types).indexOf('Files') < 0 || Array.from(t.items).some(function (x) { return x.kind === 'file' && x.type && !isPicture(x); })) return;
      e.preventDefault(); t.dropEffect = b[0] ? 'none' : 'copy';
    }
    // Also while sending: else the browser would leave the page to show the picture.
    function drop(e) {
      var files = Array.from(e.dataTransfer.files);
      if (!files.length || !files.every(isPicture)) return;
      e.preventDefault(); e.stopPropagation();
      if (!b[0]) p.onAddPictures(files);
    }
    var note = (p.about || p.note) && h('div', { className: 'in-composer-about' }, h('span', { className: 'in-composer-note' }, p.about || p.note), p.about && p.onDropAbout && h(IconButton, { icon: 'x', label: 'Leave out: ' + p.about, onClick: function () { p.onDropAbout(); box.current && box.current.focus(); } }));
    return h('form', Object.assign({ className: 'in-composer', onSubmit: send, onClick: function (e) { if (e.target === e.currentTarget || e.target.matches('.in-composer-foot, .in-pictures')) box.current && box.current.focus(); } }, p.onAddPictures && { onPaste: paste, onDragOver: over, onDrop: drop }),
      fits.length > 0 && h('div', { ref: list, id: id, role: 'listbox', 'aria-label': 'What you can run', className: 'in-menu in-composer-choices' }, fits.map(function (c, i) {
        return h('button', { key: c.name + i, id: id + i, type: 'button', role: 'option', 'aria-selected': i === on, tabIndex: -1, onMouseMove: function () { if (i !== on) at[1](i); }, onClick: function () { pick(c); }, className: cx('in-menu-item', i === on && 'is-on') }, h('code', null, c.name), h('span', { title: c.says }, c.says));
      })),
      h('textarea', { ref: box, 'aria-autocomplete': p.choices ? 'list' : undefined, 'aria-controls': fits.length ? id : undefined, 'aria-activedescendant': fits.length ? id + on : undefined, 'aria-label': p.label || 'Message', rows: p.rows || 1, placeholder: p.placeholder, value: text, readOnly: b[0], onChange: function (e) { set(e.target.value); }, onKeyDown: hear }),
      p.onAddPictures && h('span', { role: 'status', className: 'in-heard' }, pics.length > 0 && pics.length + (pics.length === 1 ? ' screenshot' : ' screenshots') + (coming ? ', ' + coming + ' on the way' : '')),
      h(Pictures, { items: pics, onOpen: p.onOpenPicture, onDrop: p.onDropPicture && !b[0] && function (x) { p.onDropPicture(x); box.current && box.current.focus(); } }),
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
      var name = [it.label, TONE_WORD[it.tone], it.count].filter(Boolean).join(', '), asks = it.tone === 'you';
      // What has an `onSelect` opens something here. The rest are places.
      return h(it.onSelect ? 'button' : 'a', { key: it.href || it.label, type: it.onSelect ? 'button' : undefined, href: it.onSelect ? undefined : it.href || '#', onClick: function (e) { if (!it.href) e.preventDefault(); open[1](false); it.onSelect ? it.onSelect(it) : p.onNavigate && p.onNavigate(it.label, it, e); }, 'aria-current': it.current ? 'page' : undefined, 'aria-label': name, title: folded ? name : undefined, className: cx('in-nav-item', asks && 'is-asking') },
        it.icon ? h(Icon, { name: it.icon }) : it.tone ? h('span', { className: cx('in-nav-dot', 'in-tone-' + it.tone) }, it.tone === 'running' ? h(Working) : asks ? h(Icon, { name: 'circle', size: 14 }) : h('span', { className: 'in-dot' })) : null,
        folded ? !it.icon && h('span', { 'aria-hidden': true }, it.label[0]) : h('span', { className: 'in-nav-label' }, it.label), !folded && asks && h('span', { className: 'in-nav-asks' }, 'Needs you'), !folded && it.count ? h('span', { className: 'in-nav-count' }, it.count) : null);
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
  /* A table whose rows open into the level below, as deep as it goes. The first column names the row, the others hold numbers. An empty one is for the page to say.
     label: what it shows, read out. columns: a name, or { label, group, strong, words }. group: a word over the columns beside each other that share it. strong: the number you look for first. words: it holds words, such as names of models, so it starts at the left.
     rows: { id, title, meta, href, onClick, cells, rows }. id: what is open goes by it, so one that stands under two rows opens in both. meta: quiet words after the title. cells: one text for each column after the first. Nothing is read as "none", and { unknown: why } or anything else shows a question mark that says why.
     defaultOpen: the ids that are open at first. After that the table keeps what you opened, also when `rows` are new. */
  function Breakdown(p) {
    var s = useState(function () { return new Set(p.defaultOpen); }), open = s[0], id = R.useId(), lines = [];
    var columns = p.columns.map(function (c) { return typeof c === 'object' ? c : { label: c }; }), grouped = columns.some(function (c) { return c.group; });
    // Columns beside each other with one group stand under one head. Every other column is a run of its own.
    var runs = columns.reduce(function (l, c, i) { var last = l[l.length - 1]; if (c.group && last && last.group === c.group) last.many++; else l.push({ group: c.group, at: i, many: 1 }); return l; }, []);
    // Each column is as wide as the widest text at any level, also where it is closed, so that nothing moves sideways when a row opens.
    var texts = R.useMemo(function () {
      var l = p.columns.map(function () { return new Set(); });
      (function walk(rows) { rows.forEach(function (r) { (r.cells || []).forEach(function (c, i) { if (l[i + 1] && (typeof c === 'string' || typeof c === 'number')) l[i + 1].add(c); }); if (r.rows) walk(r.rows); }); })(p.rows);
      return l.map(function (x) { return Array.from(x).join('\n'); });
    }, [p.rows, p.columns]);
    function turn(r) { s[1](function (was) { var now = new Set(was); if (!now.delete(r.id)) now.add(r.id); return now; }); }
    function look(i) { return cx(i === 0 && 'is-first', i === columns.length - 1 && 'is-last', columns[i].strong && 'is-strong', columns[i].words && 'is-words'); }
    function head(i) { return h('th', { key: i, scope: 'col', rowSpan: grouped && !columns[i].group ? 2 : undefined, 'data-widest': texts[i], className: look(i) }, columns[i].label); }
    function cell(c) {
      if (c === null || c === undefined || c === false || c === '') return h(R.Fragment, null, h('span', { 'aria-hidden': true }, '–'), h('span', { className: 'in-heard' }, 'none'));
      if (typeof c === 'string' || typeof c === 'number' && !isNaN(c) || R.isValidElement(c)) return c;
      // Whatever else comes is not known. One wrong cell never takes the page with it.
      var why = typeof c.unknown === 'string' && c.unknown || 'Nothing says why';
      return h(Popover, { label: 'Not known', align: 'end', trigger: h('button', { type: 'button', className: 'in-breakdown-unknown', 'aria-label': 'Not known: ' + why }, '?') }, h('p', null, why));
    }
    // The key is the way to the row, as one can stand under two others.
    function line(r, level, over) {
      var key = over + '/' + r.id;
      var opens = r.rows && r.rows.length > 0, goes = r.href || r.onClick, on = opens && open.has(r.id), name = id + lines.length;
      var title = goes ? h('a', Object.assign(follow(r, r.onClick), { id: name }), r.title) : r.title, icon = h(Icon, { name: 'chevron-right', size: 14, className: 'in-chevron' });
      function press(more, inside) { return h('button', Object.assign({ type: 'button', 'aria-expanded': on, onClick: function () { turn(r); } }, more), inside); }
      lines.push(h('tr', { key: key }, h('th', { scope: 'row', className: cx(look(0), !level && 'is-top', opens && !goes && 'is-opening'), style: { '--level': level } },
        h('div', { className: 'in-breakdown-name' },
          // A title that is a link keeps its own press, so the icon alone opens the row.
          opens && goes && press({ className: 'in-breakdown-turn', 'aria-labelledby': name }, icon),
          opens && !goes ? press({ className: 'in-breakdown-title' }, h(R.Fragment, null, icon, r.title)) : h('span', { className: cx('in-breakdown-title', opens && 'is-over') }, title),
          r.meta && h('span', { className: 'in-row-meta' }, r.meta), level > 0 && h('span', { className: 'in-heard' }, 'level ' + (level + 1)))),
        columns.slice(1).map(function (c, i) { return h('td', { key: i, className: look(i + 1) }, cell(r.cells && r.cells[i])); })));
      if (on) r.rows.forEach(function (x) { line(x, level + 1, key); });
    }
    p.rows.forEach(function (r) { line(r, 0, ''); });
    return h('div', { className: 'in-breakdown' }, h('table', { 'aria-label': p.label }, runs.map(function (g) { return h('colgroup', { key: g.at, span: g.many }); }),
      h('thead', null, h('tr', null, runs.map(function (g) { return g.group ? h('th', { key: g.at, scope: 'colgroup', colSpan: g.many, className: cx('in-breakdown-group', g.at + g.many === columns.length && 'is-last') }, h('span', null, g.group)) : head(g.at); })),
        grouped && h('tr', null, columns.map(function (c, i) { return c.group && head(i); }))),
      h('tbody', null, lines)));
  }
  /* A moment as people write it: 24 Dec, 16:44. It is the time where you are. The year is only there when it is not this one. */
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function dayOf(ms) { var d = new Date(ms), y = d.getFullYear(); return d.getDate() + ' ' + MONTHS[d.getMonth()] + (y === new Date().getFullYear() ? '' : ' ' + y); }
  function clockOf(ms) { var d = new Date(ms); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); }
  function sameDay(a, b) { return new Date(a).toDateString() === new Date(b).toDateString(); }
  function lengthOf(ms) { return ms < 1000 ? '<1s' : duration(ms, true); }
  function sentence(t) { return /[.?!]$/.test(t) ? t : t + '.'; }
  /* The times under a line, as { at, text }: both ends, and between them round times of the smallest step that has room for its words. room: how many letters fit. */
  function ticksOf(from, to, open, room) {
    var DAY = 1440, span = (to - from) / 60000, d = new Date(from), one = sameDay(from, to), y = d.getFullYear(), m = d.getMonth(), day = d.getDate();
    function end(ms) { return one ? clockOf(ms) : span > 3 * DAY ? dayOf(ms) : dayOf(ms) + ', ' + clockOf(ms); }
    var first = { at: 0, text: end(from) }, last = { at: 1, text: open ? 'now' : end(to) };
    // Where a text begins and ends, in letters. The ends stand inside the line, the others in the middle of their time.
    function left(t) { return t.at * (room - (t === last ? t.text.length : 0)) - (t === first || t === last ? 0 : t.text.length / 2); }
    function clear(a, b) { return left(a) + a.text.length + 2 <= left(b); }
    if (first.text === last.text || !clear(first, last)) return [first];
    var steps = [1, 2, 5, 10, 15, 30, 60, 120, 180, 360, 720].map(function (n) { return [n, function (k) { return new Date(y, m, day, 0, k * n); }]; })
      .concat([1, 2, 7, 14].map(function (n) { return [n * DAY, function (k) { return new Date(y, m, day + k * n); }]; }), [1, 3, 6, 12, 60, 240].map(function (n) { return [n * 30 * DAY, function (k) { return new Date(y, m + k * n, 1); }]; }));
    for (var i = 0; i < steps.length; i++) {
      if (span / steps[i][0] > 8) continue;
      var list = [];
      for (var k = 0, at; (at = +steps[i][1](k)) < to; k++) if (at > from) list.push({ at: (at - from) / (to - from), text: steps[i][0] < DAY && clockOf(at) !== '00:00' ? clockOf(at) : dayOf(at) });
      list = list.filter(function (t) { return clear(first, t) && clear(t, last); });
      if (list.every(function (t, n) { return !n || clear(list[n - 1], t); })) return [first].concat(list, last);
    }
    return [first, last];
  }
  /* What to draw of stretches. One of 4 pixels or more is as wide as it lasted. One that is shorter alone keeps 2 pixels, over what is beside it.
     Where shorter ones follow each other, each 3 pixels show the kind that takes most of them, so that a thousand never make the line longer. at: the stretch that a press chooses. */
  function marksOf(list, from, span, width) {
    var marks = [], run = [];
    function px(ms) { return (ms - from) / span * width; }
    function flush() {
      if (!run.length) return;
      var a = list[run[0]].from, b = list[run[run.length - 1]].to, n = Math.max(1, Math.floor((px(b) - px(a)) / 3)), next = 0;
      for (var c = 0; c < n; c++) {
        var l = a + (b - a) * c / n, r = a + (b - a) * (c + 1) / n, sums = new Map(), best = null, many = 0;
        while (next < run.length && list[run[next]].to <= l) next++;
        for (var j = next; j < run.length && list[run[j]].from < r; j++) {
          var x = list[run[j]], took = Math.min(x.to, r) - Math.max(x.from, l), s = sums.get(x.kind) || { sum: 0, top: 0 };
          s.sum += took; if (took > s.top) { s.top = took; s.at = run[j]; } sums.set(x.kind, s); many++; if (!best || s.sum > best.sum) best = s;
        }
        if (best) marks.push({ from: l, to: r, at: best.at, many: many, thin: px(r) - px(l) < 3 });
      }
      run = [];
    }
    list.forEach(function (x, i) { if (px(x.to) - px(x.from) >= 4) { flush(); marks.push({ from: x.from, to: x.to, at: i, many: 1 }); } else { if (run.length && list[run[run.length - 1]].to < x.from) flush(); run.push(i); } });
    flush(); return marks;
  }
  var NOT_KNOWN = { words: 'Not known', look: 'unknown' };
  /* When something happened, on a line from its beginning to its end, and what each kind of time adds up to.
     label: what it shows, read out. from, to: moments as Elapsed takes them. Without `to` it goes on, and `now` says until when the data counts. A `to` that cannot be read is an end that is not known. took: how long all of it was, as text.
     kinds: { key, words, look, shown }, in the order to show them. look: plan, work, test, check, machine, wait, you or nothing. shown: its sum as text, or { unknown: why }.
     pieces: { from, to, kind, why, shown }. A moment has one kind. What no piece covers, or has no kind of the list, is "Not known".
     name: the word before the line. meanwhile: { name, words, shown, text, pieces }, with `shown` as a kind has it, a second line for what waited for a person at the same time. text: more about it.
     unknown: why nothing is known of its time. notes: what else to know, a sentence each. A length that has no text is worked out. */
  function Timeline(p) {
    var from = momentOf(p.from), given = momentOf(p.to), open = p.to === undefined || p.to === null, id = R.useId(), line = useRef(null);
    var room = useState({ width: 600, letters: 80 }), pick = useState(null), all = useState(false), known = from !== null;
    useLayoutEffect(function () {
      var el = line.current; if (!el) return;
      function measure() { var w = el.clientWidth; if (w) room[1](function (was) { return was.width === w ? was : { width: w, letters: w / parseFloat(getComputedStyle(el).fontSize) / .6 }; }); }
      measure(); var sizes = new ResizeObserver(measure); sizes.observe(el); return function () { sizes.disconnect(); };
    }, [known]);
    var why = p.unknown ? sentence(p.unknown) : null;
    if (!known) return h('div', { className: 'in-timeline', role: 'group', 'aria-label': p.label }, h('p', null, h('b', null, 'Not known when it began.'), why && ' ' + why));
    var ends = open ? momentOf(p.now) : given;
    // An end that cannot be read is not known. The line then goes as far as the data does.
    if (ends === null) ends = (p.pieces || []).reduce(function (n, x) { return Math.max(n, momentOf(x.to) || 0); }, 0) || momentOf(p.now) || Date.now();
    ends = Math.max(from, ends); var span = Math.max(1, ends - from), one = sameDay(from, ends);
    var kinds = (p.kinds || []).filter(Boolean), also = p.meanwhile && Object.assign({ look: 'you' }, p.meanwhile), lanes = [{ name: p.name, list: cut(p.pieces, true) }];
    if (also && (also.pieces || []).length) lanes.push({ name: also.name, thin: true, list: cut(also.pieces, false) });
    lanes = lanes.filter(function (l, i) { return !i || l.list.length; });
    // In order, inside the line and never two at once. `whole`: what is left between them is not known.
    function cut(pieces, whole) {
      var at = from, out = [];
      (pieces || []).map(function (x) { var a = momentOf(x.from), b = x.to === null || x.to === undefined ? ends : momentOf(x.to); return { from: a, to: b, given: x }; }).filter(function (x) { return x.from !== null && x.to !== null; }).sort(function (a, b) { return a.from - b.from; }).forEach(function (x) {
        var a = Math.max(at, x.from), b = Math.min(ends, x.to); if (b <= a) return;
        if (whole && a - at >= 1000) out.push({ from: at, to: a, kind: NOT_KNOWN });
        out.push({ from: a, to: b, why: x.given.why, shown: x.given.shown, kind: whole ? kinds.find(function (k) { return k.key === x.given.kind; }) || NOT_KNOWN : also }); at = b;
      });
      if (whole && ends - at >= 1000) out.push({ from: at, to: ends, kind: NOT_KNOWN });
      return out;
    }
    function sum(list) { return list.reduce(function (n, x) { return n + x.to - x.from; }, 0); }
    // The only stretch of a kind says what its sum says: two roundings of one length would differ.
    function long(x, list) { return x.shown || typeof x.kind.shown === 'string' && x.kind.shown && list.filter(function (y) { return y.kind === x.kind; }).length === 1 && x.kind.shown || lengthOf(x.to - x.from); }
    function when(a, b) {
      function text(ms) { return one ? clockOf(ms) : dayOf(ms) + ', ' + clockOf(ms); }
      if (open && b === ends) return text(a) + ' until now';
      return text(a) === text(b) ? 'at ' + text(a) : text(a) + ' to ' + (sameDay(a, b) ? clockOf(b) : text(b));
    }
    function told(x, list) { return x.kind.words + ' ' + long(x, list) + ', ' + when(x.from, x.to) + '.' + (x.why ? ' ' + sentence(x.why) : ''); }
    var main = lanes[0].list, chosen = pick[0] && lanes[pick[0].lane] && lanes[pick[0].lane].list.findIndex(function (x) { return x.from === pick[0].from; }), is = pick[0] && chosen >= 0 && lanes[pick[0].lane].list[chosen];
    function choose(lane, i) { var x = lanes[lane].list[i]; pick[1](x ? { lane: lane, from: x.from } : null); }
    // The sums: the kinds that are there, and what is not known of the line itself.
    var lost = main.filter(function (x) { return x.kind === NOT_KNOWN; }), sums = kinds.map(function (k) { var mine = main.filter(function (x) { return x.kind === k; }); return [k, k.shown && typeof k.shown === 'object' ? 'not known' : k.shown || (mine.length ? lengthOf(sum(mine)) : '')]; }).concat([[NOT_KNOWN, lost.length ? lengthOf(sum(lost)) : '']]).filter(function (s) { return s[1]; });
    // Two that follow each other for different reasons are one time in which nothing happened.
    var still = main.reduce(function (l, x) { var last = l[l.length - 1]; if (x.kind.look !== 'nothing') return l; if (last && last.to === x.from) { last.to = x.to; last.of.push(x); } else l.push({ from: x.from, to: x.to, of: [x] }); return l; }, []).reduce(function (a, b) { return a && a.to - a.from >= b.to - b.from ? a : b; }, null);
    // One reason stands alone. Of several each has its own length, so that none seems to have taken all of it.
    var whys = still && Array.from(still.of.reduce(function (m, x) { var t = x.why || 'Not known why'; return m.set(t, (m.get(t) || 0) + x.to - x.from); }, new Map())).sort(function (a, b) { return b[1] - a[1]; });
    var reasons = whys && whys.map(function (w) { return whys.length === 1 ? sentence(w[0]) : w[0].replace(/\.$/, '') + ' (' + lengthOf(w[1]) + ').'; }).join(' ');
    var stillFor = still && (still.of.length === 1 ? long(still.of[0], main) : main.filter(function (x) { return x.kind === still.of[0].kind; }).length === still.of.length && typeof still.of[0].kind.shown === 'string' && still.of[0].kind.shown || lengthOf(still.to - still.from));
    function lead() {
      var took = h('b', null, p.took || lengthOf(ends - from)), today = sameDay(from, Date.now());
      if (open) return h('p', null, 'Running for ', took, ', since ' + (today ? clockOf(from) + ' today' : dayOf(from) + ', ' + clockOf(from)) + '.');
      if (given === null) return h('p', null, 'It began ' + dayOf(from) + ', ' + clockOf(from) + '. ', h('b', null, 'Not known when it ended.'), p.took && ' It took ' + p.took + '.');
      return h('p', null, 'It took ', took, one ? ', from ' + clockOf(from) + ' to ' + clockOf(ends) + (today ? ' today' : ' on ' + dayOf(from)) : ', from ' + dayOf(from) + ', ' + clockOf(from) + ' to ' + dayOf(ends) + ', ' + clockOf(ends), '.');
    }
    function lane(l, n) {
      var list = l.list, at = is && pick[0].lane === n ? chosen : -1, marks = marksOf(list, from, span, room[0].width);
      function key(e) {
        var to = { ArrowRight: at + 1, ArrowUp: at + 1, ArrowLeft: at < 0 ? list.length - 1 : at - 1, ArrowDown: at < 0 ? list.length - 1 : at - 1, PageUp: at + 10, PageDown: at < 0 ? list.length - 1 : at - 10, Home: 0, End: list.length - 1 }[e.key];
        if (e.key === 'Escape' && at >= 0) { e.preventDefault(); e.stopPropagation(); return pick[1](null); }
        if (to === undefined || e.altKey || e.ctrlKey || e.metaKey) return;
        e.preventDefault(); choose(n, Math.max(0, Math.min(list.length - 1, to)));
      }
      // A finger covers about 24 pixels, so within 10 of a smaller stretch the nearest one wins. Well inside a larger one that never happens. A mouse is exact and gets help only with the thinnest.
      function press(e) {
        var b = e.currentTarget.getBoundingClientRect(), x = e.clientX - b.left, mouse = e.nativeEvent.pointerType === 'mouse', reach = mouse ? 4 : 10;
        function px(ms) { return (ms - from) / span * b.width; }
        function off(m) { return Math.abs((px(m.from) + px(m.to)) / 2 - x); }
        var under = marks.find(function (m) { return x >= px(m.from) && x <= px(m.to); });
        var on = marks.filter(function (m) { return px(m.to) - px(m.from) < 24 && (m === under || (m.thin || !mouse) && x >= px(m.from) - reach && x <= px(m.to) + reach); }).sort(function (a, b) { return off(a) - off(b); })[0] || under;
        if (on) choose(n, on.at === at ? -1 : on.at);
      }
      function style(a, b, thin) { var x = (a - from) / span * 100, w = (b - a) / span * 100; return thin ? { left: 'min(' + x + '%, 100% - 2px)', width: 2 } : { left: x + '%', width: 'calc(' + w + '% - 1px)' }; }
      return h(R.Fragment, { key: n }, h('span', { className: 'in-timeline-name', 'aria-hidden': true }, l.name),
        h('div', Object.assign({ className: cx('in-timeline-line', l.thin && 'is-thin') }, list.length && { role: 'slider', tabIndex: 0, 'aria-label': [p.label, l.name].filter(Boolean).join(', ') || 'Time', 'aria-valuemin': 0, 'aria-valuemax': list.length, 'aria-valuenow': at + 1, 'aria-valuetext': at < 0 ? 'None chosen of ' + list.length : told(list[at], list), onKeyDown: key, onClick: press }),
          h('span', { className: 'in-timeline-marks' }, marks.map(function (m, i) { var x = list[m.at]; return h('i', { key: i, className: cx('is-' + (x.kind.look || 'work'), m.thin && 'is-short'), title: m.many > 1 ? m.many + ' short stretches, mostly ' + x.kind.words : told(x, list), style: style(m.from, m.to, m.thin) }); }),
            at >= 0 && h('span', { className: 'in-timeline-chosen', style: { left: 'clamp(0px, ' + (is.from - from) / span * 100 + '%, 100% - 2px)', width: 'max(2px, ' + (is.to - is.from) / span * 100 + '%)' } }))));
    }
    var texts = lanes.reduce(function (l, x) { return l.concat(x.list.map(function (y) { return told(y, x.list); })); }, []), hint = 'Press the line to read about a stretch, or use the arrow keys.';
    var many = texts.length, longest = texts.reduce(function (a, b) { return b.length > a.length ? b : a; }, hint);
    function table(l, n) {
      var whys = l.list.some(function (x) { return x.why; });
      return h('div', { key: n, role: 'group', 'aria-label': l.name }, lanes.length > 1 && h('p', { 'aria-hidden': true }, l.name), h(Table, { columns: ['When', 'What', 'How long'].concat(whys ? 'Why' : []), rows: l.list.map(function (x) { return [when(x.from, x.to), x.kind.words, long(x, l.list)].concat(whys ? x.why || '' : []); }) }));
    }
    return h('div', { className: 'in-timeline', role: 'group', 'aria-label': p.label }, lead(), why && h('p', null, why),
      h('div', { className: cx('in-timeline-lanes', lanes.some(function (l) { return l.name; }) && 'has-names') }, lanes.map(lane),
        h('div', { ref: line, className: 'in-timeline-axis', 'aria-hidden': true }, ticksOf(from, ends, open, room[0].letters).map(function (t, i) { return h('span', { key: i, className: t.at === 0 ? 'is-first' : t.at === 1 ? 'is-last' : undefined, style: { left: t.at * 100 + '%' } }, t.text); }))),
      // The longest text holds the room, so nothing below moves when another stretch is chosen.
      many > 0 && h('p', { className: 'in-timeline-said', 'data-longest': longest + ' mmmm' }, h('span', null, is ? h(R.Fragment, null, h('b', null, is.kind.words), told(is, lanes[pick[0].lane].list).slice(is.kind.words.length)) : hint)),
      sums.length > 0 && h('ul', { className: 'in-timeline-sums', 'aria-label': 'Each kind of time' }, sums.map(function (s, i) { return h('li', { key: i }, h('i', { 'aria-hidden': true, className: 'is-' + (s[0].look || 'work') }), s[0].words + ' ', h('b', null, s[1])); })),
      kinds.filter(function (k) { return k.shown && typeof k.shown === 'object'; }).map(function (k, i) { return h('p', { key: 'u' + i }, k.words + ' is not known. ' + sentence(k.shown.unknown || 'Nothing says why')); }),
      also && (also.shown || lanes[1]) && h('p', null, also.shown && typeof also.shown === 'object' ? also.words + ' is not known. ' + sentence(also.shown.unknown || 'Nothing says why') : h(R.Fragment, null, h('span', { className: 'in-timeline-you' }, also.words + ' ' + (also.shown || lengthOf(sum(lanes[1].list)))), also.text && ' ' + also.text)),
      still && h('p', null, 'The longest time that nothing happened: ', h('b', null, stillFor), ', ' + when(still.from, still.to) + '. ' + reasons),
      (p.notes || []).map(function (t, i) { return h('p', { key: 'n' + i }, t); }),
      many > 1 && h('div', { className: 'in-timeline-all' }, h(TextButton, { 'aria-expanded': all[0], 'aria-controls': all[0] ? id : undefined, onClick: function () { all[1](!all[0]); } }, all[0] ? 'Hide the list' : 'Show all ' + many + ' stretches as a list'), all[0] && h('div', { id: id }, lanes.map(table))));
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
  /* A length of time on a board, as text. The word before it is only read out. */
  function boardTime(word, text) { return text ? h('span', { className: 'in-time in-board-time' }, h('span', { className: 'in-heard' }, word + ' '), text) : null; }
  /* One thing on a board. With `card` it is work that goes on, and the whole of it opens it. Without, it is a line with a mark.
     over: where it belongs. mark: a word about its state. text: what goes on now. works: something works on it now, and on a card the sign of that takes the place of `text`, with the time from `since`. waits: what has to come first. blocks: its pull requests. ask: { label, href, waited }, what only you can do; the whole of it then takes the colour of asks. waited: for how long, as text in the short form, such as 3h 12m. It stands after the link and does not count by itself. Leave it out when it is not known. */
  function BoardItem(p) {
    var c = p.item, k = c.icon || STEP[c.state] || STEP.ready, ask = c.ask && h('span', { className: 'in-board-ask' }, h(Status, { tone: 'you', href: c.ask.href, onClick: c.ask.onClick, card: c.title ? undefined : c.id, label: c.ask.label + (c.title ? ': ' + c.title : '') }, c.ask.label), boardTime('waits', c.ask.waited));
    if (c.card) return h('li', { className: cx('in-board-card', ask && 'is-asking') },
      (c.over || c.mark) && h('div', { className: 'in-board-over' }, c.over && h('span', null, c.over), c.mark),
      c.title && h('a', Object.assign(follow(c, c.onClick), { className: 'in-board-link', 'data-card': c.id }), c.title),
      (c.works || c.text) && h('div', { className: 'in-board-text' }, c.works ? h(Working, { label: 'Works', since: c.since }) : c.text),
      c.blocks && c.blocks.length > 0 && h(Blocks, { items: c.blocks }),
      p.prs && c.blocks && c.blocks.length > 0 && h(Plan, { small: true, label: 'PRs of ' + c.title, tickets: c.blocks }),
      c.more, ask);
    return h('li', { className: cx('in-path-step', 'is-' + (c.state || 'ready'), ask && 'is-asking') }, mark(k),
      h('span', { className: 'in-path-main' }, h('a', Object.assign(follow(c, c.onClick), { className: 'in-path-title', 'data-card': c.id }), c.title),
        c.over && h('span', { className: 'in-path-waits' }, c.over), c.text && h('span', { className: 'in-path-waits' }, c.text), c.waits && h('span', { className: 'in-path-waits' }, 'Waits for ', c.waits), ask, c.more));
  }
  function BoardList(p) {
    // What goes on comes first, with more room.
    return [true, false].map(function (card) { var l = p.items.filter(function (i) { return !!i.card === card; }); return l.length > 0 && h('ol', { key: String(card), className: card ? undefined : 'in-path' }, l.map(function (i, n) { return h(BoardItem, { key: i.id || n, item: i, prs: p.prs }); })); });
  }
  /* lanes: [{ id, title, href, right, took, items, done, asks }]. Every lane has the same width; the board scrolls when they do not fit. `done` is a closed bar that says how much is in it.
     right: a word about its state. took: how long it ran in all, as text, such as 6h 24m. As soon as one lane has it, `right` and `took` of every lane stand on a line of their own under the title, which then takes two lines at most.
     tiles: { title, items } stands above the lanes, for work that goes on in all of them. Then a lane is a state, not a project.
     prs: show the pull requests under the blocks. On a phone there is one lane at a time; `chosen` and `onChoose` let the app keep which. */
  function Board(p) {
    var phone = usePhone(), own = useState(null), box = useRef(null), held = useRef(null), tiles = p.tiles && p.tiles.items.length ? p.tiles : null;
    var all = (phone && tiles ? [Object.assign({ id: 'tiles' }, tiles)] : []).concat(p.lanes), want = p.chosen === undefined ? own[0] : p.chosen;
    var one = phone && (all.filter(function (l) { return l.id === want; })[0] || all[0]), shown = one ? [one] : p.lanes;
    var timed = all.some(function (l) { return l.took; });
    function under(l) { return timed && (l.right || l.took) && h('div', { className: 'in-board-under' }, l.right, boardTime('ran for', l.took)); }
    function name(l) { var cut = timed && { className: 'in-board-name', title: l.title }; return l.href || l.onClick ? h('a', Object.assign(follow(l, l.onClick), cut), l.title) : cut ? h('span', cut, l.title) : l.title; }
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
        !timed && one.right, (one.href || one.onClick) && h('a', Object.assign(follow(one, one.onClick), { className: 'in-iconbtn', 'aria-label': 'Open ' + one.title, title: 'Open ' + one.title }), h(Icon, { name: 'arrow-right' })), under(one)),
      !phone && tiles && h('section', { 'aria-label': tiles.title, 'data-lane': 'tiles' }, h(SectionBar, { title: tiles.title }), h('ol', { className: 'in-board-tiles' }, tiles.items.map(function (i, n) { return h(BoardItem, { key: i.id || n, item: i, prs: p.prs }); }))),
      h('div', { className: 'in-board-wide' },
        !phone && h('div', { className: cx('in-board-heads', timed && 'has-times'), style: grid }, shown.map(function (l) { return h('div', { key: l.id, className: cx('in-board-head', !p.tiles && 'is-lane') }, h('h2', null, name(l)), timed ? under(l) : l.right); })),
        h('div', { className: 'in-board-cells', style: grid }, shown.map(lane))));
  }
  /* What a project has, and where each part stands. groups: [[{ id, label, href, icon or state, end, current }]], or { label, items } for a group with a name. `end` is a place.
     `asks`: what the row waits for from you, in a word or two, such as 'Read it'. Always words, never `true`: the colour does not speak alone. The whole row then takes the colour of asks, and the word stands at its end, instead of `end`. */
  function Contents(p) {
    return h('nav', { 'aria-label': p.label || 'This project', className: 'in-contents' }, p.groups.map(function (g) { return g.items ? g : { items: g }; }).filter(function (g) { return g.items.length || g.right; }).map(function (g, i) {
      return h('div', { key: i, role: g.label ? 'group' : undefined, 'aria-label': g.label, className: 'in-contents-group' }, g.label && h('div', { className: 'in-contents-head' }, h('div', { 'aria-hidden': true, className: 'in-nav-title' }, g.label), g.right), g.items.map(function (it) {
        return h('a', Object.assign(follow(it, it.onClick), { key: it.id || it.label, 'aria-current': it.current ? 'page' : undefined, className: cx('in-nav-item', it.asks && 'is-asking') }), it.icon ? h(Icon, { name: it.icon, size: 14 }) : mark(STEP[it.state] || STEP.ready), h('span', { className: 'in-nav-label' }, it.label), it.asks ? h('span', { className: 'in-nav-asks' }, it.asks) : it.end);
      }));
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
     `loose` also closes when you press beside it. back() may name another place for the focus to go to. */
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
      return function () { leaving = true; if (el.open) el.close(); back = p.back && p.back() || back; if (back && back.isConnected && back !== document.body) back.focus(); };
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
  /* One of the pictures of Pictures, large over the page. items: the same ones. at: the id of the one that is open; without it nothing shows. onAt(id) goes to another one, and onAt(null) closes.
     When the one you look at is taken away, it goes on to the one that took its place, and closes when none is left. Then too it calls onAt. An id that is not in items yet waits for it.
     Leave it in place while it is closed: it keeps an Escape that is still held away from the page. label: what the pictures are, for a screen reader. */
  function LargePicture(p) {
    var items = p.items || [], n = items.length, many = n > 1, last = useRef(null), list = useRef(null), head = useRef(null), body = useRef(null), hear = useRef(null), found = useRef(null), held = useRef(false), s = useState({});
    var closed = p.at === undefined || p.at === null, at = closed ? -1 : place(p.at);
    function place(id) { return items.findIndex(function (i) { return i.id === id; }); }
    // The id that was there and no longer is, not one that is still to come.
    var gone = !closed && at < 0 && found.current === p.at;
    if (at >= 0) found.current = p.at;
    else if (!closed && last.current) at = still(last.current);
    // Where the one you look at is now. When it is gone: what comes after the nearest one before it that stayed.
    function still(was) {
      var now = place(was.id), before = was.at;
      if (now >= 0) return now;
      if (!was.ids.some(function (i) { return place(i) >= 0; })) return Math.min(was.at, n - 1);
      while (before-- > 0) if (place(was.ids[before]) >= 0) return Math.min(place(was.ids[before]) + 1, n - 1);
      return 0;
    }
    var x = items[at], open = !!x, id = open ? x.id : null;
    if (open) {
      if (!last.current) list.current = document.activeElement && document.activeElement.closest('.in-pictures');
      last.current = { id: id, at: at, ids: items.map(function (i) { return i.id; }) };
    }
    function go(step) { if (many) p.onAt(items[(at + step + n) % n].id); }
    function close() { p.onAt(null); }
    // The small picture you ended at, or the nearest one in its row that can be pressed. Of two as near, the later one.
    function back() {
      var was = last.current, ids = was.ids.map(String), to, least = Infinity;
      if (list.current) list.current.querySelectorAll('[data-picture]').forEach(function (b) {
        var i = ids.indexOf(b.dataset.picture), far = Math.abs(i - was.at);
        if (i >= 0 && far <= least) { least = far; to = b; }
      });
      return to;
    }
    hear.current = function (e) {
      var k = e.key, el = body.current, page = el.clientHeight * .9, down = { ArrowDown: 40, ArrowUp: -40, PageDown: page, PageUp: -page, Home: -el.scrollHeight, End: el.scrollHeight }[k];
      if (e.altKey || e.ctrlKey || e.metaKey || e.target !== document.body && !el.closest('dialog').contains(e.target)) return;
      if (k === 'Escape') { held.current = true; close(); } else if (k === 'ArrowLeft') go(-1); else if (k === 'ArrowRight') go(1); else if (down) el.scrollTop += down; else return;
      e.preventDefault(); e.stopPropagation();
    };
    // Held a little longer, the Escape that closed it comes again. That is not a press for the page, where it can stop an agent.
    useEffect(function () {
      function again(e) { if (e.key !== 'Escape' || !held.current) return; if (e.repeat) { e.preventDefault(); e.stopPropagation(); } else held.current = false; }
      function up(e) { if (e.type === 'blur' || e.key === 'Escape') held.current = false; }
      window.addEventListener('keydown', again, true); window.addEventListener('keyup', up, true); window.addEventListener('blur', up);
      return function () { window.removeEventListener('keydown', again, true); window.removeEventListener('keyup', up, true); window.removeEventListener('blur', up); };
    }, []);
    // On the document and before the page: after a press on the picture the focus is nowhere, and Escape there can mean something else.
    useLayoutEffect(function () {
      if (!open) return;
      function key(e) { hear.current(e); }
      document.addEventListener('keydown', key, true); head.current.querySelectorAll('button')[many ? 1 : 0].focus();
      return function () { document.removeEventListener('keydown', key, true); };
    }, [open]);
    useLayoutEffect(function () { if (open && !many && !head.current.contains(document.activeElement)) head.current.querySelector('button').focus(); }, [open, many]);
    useLayoutEffect(function () { if (open) body.current.scrollTop = 0; }, [id]);
    useEffect(function () {
      // What failed is tried again when you open it again.
      if (!open) { last.current = null; found.current = null; s[1](function (o) { return o.failed ? {} : o; }); }
      if (gone) p.onAt(id);
    }, [closed, open, gone, id, p.at]);
    if (!open) return null;
    // What is known of a picture belongs to its address, so another one starts anew.
    var name = x.label || (many ? 'Screenshot ' + (at + 1) + ' of ' + n : 'Screenshot'), count = x.label && many && at + 1 + ' of ' + n, seen = s[0].src === x.src ? s[0] : {};
    var words = seen.failed ? 'This screenshot could not be loaded.' : !x.src && (x.busy ? 'This screenshot is on its way.' : 'There is no picture to show here.');
    return h(Modal, { label: (p.label ? p.label + ': ' : '') + name + (count ? ', ' + count : ''), onClose: close, back: back, loose: true, className: 'in-large' },
      h('div', { ref: head, className: 'in-large-head' }, h('div', { role: 'status', className: 'in-large-name' }, h('h2', null, name), count && ' ', count && h('span', { className: 'in-row-meta' }, count)),
        many && h(Button, { variant: 'outline', size: 'xs', onClick: function () { go(-1); } }, 'Previous'), many && h(Button, { variant: 'outline', size: 'xs', onClick: function () { go(1); } }, 'Next'), h(IconButton, { icon: 'x', label: 'Close', onClick: close })),
      h('div', { ref: body, className: 'in-large-body' },
        words ? h('p', { key: id, role: x.busy && !x.src ? 'status' : 'alert' }, words)
          // Until the next one is there the last one keeps its room, unseen, so the box does not jump.
          : h('img', { src: x.src, alt: x.label || 'Screenshot ' + (at + 1), draggable: false, className: seen.src ? undefined : 'is-coming', style: s[0].wide && { '--wide': s[0].wide + 'px', '--tall': s[0].tall },
            onLoad: function (e) { var i = e.currentTarget, w = i.naturalWidth || 300; s[1]({ src: x.src, wide: w, tall: (i.naturalHeight || 150) / w }); }, onError: function () { s[1]({ src: x.src, failed: true }); } }),
        !words && !seen.src && h('div', { key: 'wait' + id, className: 'in-large-wait' }, h(Loading))));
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
    // With `since`, the search itself says that it is busy, and for how long.
    var timed = !!p.busy && momentOf(p.since) !== null, late = useLate(timed);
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
    var none = p.note || (timed ? late ? 'Searching' : '\u00a0' : p.busy && h(Loading, null, 'Searching')) || 'Nothing matches “' + s[0] + '”.';
    return h(R.Fragment, null,
      h('div', { className: 'in-palette-search' }, late ? h('span', { className: 'in-nav-dot' }, h(Working)) : h(Icon, { name: 'search' }), h('input', { role: 'combobox', 'aria-label': p.label || 'Search', 'aria-expanded': all.length > 0, 'aria-controls': id, 'aria-autocomplete': 'list', 'aria-activedescendant': all.length ? id + on : undefined, autoComplete: 'off', spellCheck: false, placeholder: p.placeholder, value: s[0], onChange: function (e) { s[1](e.target.value); a[1](0); p.onQuery && p.onQuery(e.target.value); }, onKeyDown: key }), late && elapsed(p.since)),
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
     busy: it still searches. since: when that began.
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
  /* An icon, or the sign of an agent at work. The word is read out. */
  function mark(k) { return h('span', { className: 'in-path-mark' }, k[0] === WORKS ? h(Working, { label: k[1] }) : h(Icon, { name: k[0], size: 14, label: k[1] })); }
  /* `working` is `running` or `doing` with an agent on it at this moment. */
  var WORKS = 'works', STEP = { done: ['check', 'Done'], working: [WORKS, 'An agent works on it'], running: ['circle-half', 'In progress'], ready: ['circle', 'Ready'], proposed: ['circle', 'Planned'], blocked: ['ban', 'Waits'], you: ['circle-help', 'Needs you'], review: ['git-pull-request', 'In review'], confirm: ['git-pull-request', 'Finished'], dropped: ['x', 'Dropped'] };
  /* number: its place, for a plan of which nothing has begun. text: a line under the title. A step in the state `you` takes the colour of asks. */
  function Path(p) {
    return h('ol', { className: 'in-path', 'aria-label': p.label || 'Path' }, p.steps.map(function (s, i) {
      if (s.milestone) return h('li', { key: i, className: 'in-path-milestone' }, h('span', null, s.milestone), s.note && h('span', { className: 'in-bar-note' }, s.note));
      var k = STEP[s.state] || STEP.ready;
      return h('li', { key: s.id || i, 'aria-current': s.current ? 'true' : undefined, className: cx('in-path-step', 'is-' + s.state, s.state === 'you' && 'is-asking') },
        s.number ? h('span', { 'aria-hidden': true, className: 'in-path-number' }, s.number) : mark(k),
        h('span', { className: 'in-path-main' }, s.href || s.onClick ? h('a', Object.assign({ className: 'in-path-title' }, follow(s, s.onClick)), s.title) : h('span', { className: 'in-path-title' }, s.title), s.says && h('span', { className: 'in-path-question' }, s.says), s.text && h('span', { className: 'in-path-waits' }, s.text), s.waits && h('span', { className: 'in-path-waits' }, 'Waits for ', s.waits), s.question && h('span', { className: 'in-path-question' }, s.question), s.actions && h('span', { className: 'in-path-actions' }, s.actions), s.detail && h('div', { className: 'in-path-detail' }, s.detail)),
        h('span', { className: 'in-path-proof' }, s.state === 'you' && !s.question && !s.says ? [k[1], s.proof].filter(Boolean).map(function (x, n) { return h(R.Fragment, { key: n }, n > 0 && ', ', x); }) : s.proof || (s.number || s.state === 'done' || s.waits || s.question || s.says ? null : k[1])));
    }));
  }
  /* The agent's own list, to look at. `note` is a word beside a title, `stands` where it is, `links` where to see it, `action` what only you can do, `stages` the way it goes, as Stages takes them.
     `wide` lets it run from side to side. `on` says that a pull request builds on the one before it, and `end` where it is, such as web#412.
     `since` is when the work on one in the state `working` began: the time stands at the end of the first line of its title.
     `small` is for a card or an earlier version: the titles, and their links, without the time. `why` and `when` say how it became this. */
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
  /* Something that goes through steps, whatever it is. steps: [{ id, name, state, round, by, end, came, back }].
     state: `done`, `now`, `stopped`, `you` when it waits for you, or `next`, which is also what it is without one. Any other word gets a mark of its own and is read out as it is. round: such as 2 of 3, when it went back.
     by: who does it. end: a time or a count. came: what came of it, words or a part. back: where it goes back to from here, in words.
     `line` puts it on one line, with only the names, the rounds and `end`, such as 35m. There `end` is how long a step took, all its rounds in one sum. The step that is now gets none, as its time is not known yet.
     A time has room for a longer one, so nothing moves when it grows. When times can come after the first draw, give `timed` with `line`: then every step has that room from the start, and keeps its name where it is narrow.
     `again` says in words where it goes after the last step. */
  var MOMENT = { done: ['done', 'check', 'Done'], now: ['running', null, 'Now'], next: ['idle', null, 'To come'], stopped: ['fail', 'circle-alert', 'Stopped'], you: ['you', 'circle-help', 'Waits for you'] };
  function Process(p) {
    // A state that is not known never passes for one that is still to come: it could be one that went wrong.
    var given = p.steps || [], all = given.map(function (s) { return !s.state ? 'next' : MOMENT.hasOwnProperty(s.state) ? s.state : 'other'; }), here = all.indexOf('now');
    // It is at the step that goes on now, else at the first that is held up.
    if (here < 0) here = all.findIndex(function (k) { return k === 'stopped' || k === 'you'; });
    var steps = given.map(function (s, i) {
      var k = all[i], timed = p.line && (p.timed || s.end), m = MOMENT[k] || ['idle', 'minus', String(s.state)], name = h('span', { className: 'in-process-name' }, s.name, s.round && ', round ' + s.round, !p.line && s.by && h('span', { className: 'in-process-by' }, ' ', s.by));
      return h('li', { key: s.id || i, 'aria-current': i === here ? 'step' : undefined, className: cx('is-' + k, 'in-tone-' + m[0], k !== 'done' && k !== 'next' && k !== 'other' && 'is-at', timed && 'has-time') },
        h('span', { className: 'in-process-mark' }, m[1] && h(Icon, { name: m[1], size: 14 }), h('span', { className: 'in-heard' }, m[2] + ': ')), name,
        timed && h('span', { className: 'in-process-end' }, s.end && h('span', { className: 'in-heard' }, ', '), s.end && h('span', null, s.end)),
        !p.line && s.end && h('span', { className: 'in-process-end' }, s.end), !p.line && s.came && h('div', { className: 'in-process-came' }, s.came),
        !p.line && s.back && h('div', { className: 'in-process-came in-process-back' }, h(Icon, { name: 'undo-2', size: 14 }), h('span', null, s.back)));
    });
    if (!steps.length) return null;
    if (p.line) return h('div', { className: 'in-process-line' }, h('ol', { 'aria-label': p.label || 'Steps' }, steps));
    return h('ol', { className: 'in-process', 'aria-label': p.label || 'Steps' }, steps, p.again && h('li', { key: 'again', className: 'is-again' }, h('span', { className: 'in-process-mark' }, h(Icon, { name: 'undo-2', size: 14 })), h('span', { className: 'in-process-name' }, p.again)));
  }
  /* A pull request in one line: how it stands where it is kept, its name, and the words that say the rest. state: `open`, `draft`, `merged`, `closed`.
     says: what holds or moves it, first. failed: what went wrong. Its children are the rest, each a piece of its own. */
  var STANDS = { open: ['done', 'git-pull-request', 'open'], draft: ['idle', 'git-pull-request-draft', 'a draft'], merged: ['idle', 'git-merge', 'merged'], closed: ['fail', 'git-pull-request-closed', 'closed'] };
  function PullRequest(p) {
    var at = placeOf(p.url), m = STANDS[p.state] || ['idle', 'git-pull-request'], how = m[2] && m[2] + (at ? ' on ' + at.name : '');
    var it = [h(Icon, { key: 1, name: m[1], size: 14 }), h('span', { key: 2, className: 'in-pr-name' }, p.name), how && h('span', { key: 3, className: 'in-heard' }, ' ' + how)], look = cx('in-pr-link', 'in-tone-' + m[0]), title = how && 'It is ' + how;
    return h('div', { className: 'in-pr' }, at ? h('a', { className: look, href: p.url, title: title, target: '_blank', rel: 'noopener noreferrer' }, it) : h('span', { className: look, title: title }, it),
      p.says && h('strong', null, p.says), p.failed && h('span', { className: 'in-pr-failed' }, p.failed), R.Children.toArray(p.children).map(function (x, i) { return h('span', { key: i }, x); }));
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
        h('div', { className: 'in-plan-main' }, h('span', { className: 'in-plan-title' }, !p.small && t.state === 'working' && elapsed(t.since, 'in-plan-time'), on && h('span', { className: 'in-heard' }, 'Builds on the one before it: '), t.title, t.note && h('span', { className: 'in-row-meta' }, t.note)), !p.small && t.stands && h('p', { className: 'in-plan-stands' }, t.stands), !p.small && t.stages && h(Stages, { stages: t.stages }), t.links && h('div', { className: 'in-plan-links' }, t.links)),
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
       { id, title, state, works, since, end, asks, href, onClick, current, lead, items, past }
     works: at it now. since: when that began; the time then stands instead of `end`. state: 'idle', 'talk' (a conversation of your own), 'done', 'stopped' or 'failed'. end: a time or a count. asks: what it waits for from you, in words, as in Contents; it stands instead of `end` and of the time. items: those that work for it. past: { label, items }, the ones that are finished, folded. */
  var TEAM = { idle: 'circle', talk: 'message-square', done: 'check', stopped: 'square', failed: 'circle-alert' };
  function Team(p) {
    function one(x) {
      return h('li', { key: x.id }, h('a', Object.assign(follow(x, x.onClick), { 'aria-current': x.current ? 'true' : undefined, className: cx('in-team-line', x.lead && 'is-lead', x.asks && 'is-asking') }),
        x.works ? h(Working, { label: 'Works' }) : h(Icon, { name: TEAM[x.state] || TEAM.idle, size: 14 }), h('span', { className: 'in-team-title', title: typeof x.title === 'string' ? x.title : undefined }, x.title), x.asks ? h('span', { className: 'in-nav-asks' }, x.asks) : x.works && elapsed(x.since) || x.end && h('span', { className: 'in-row-meta' }, x.end)),
        (x.items && x.items.length > 0 || x.past) && h('div', { className: 'in-team-under' }, x.items && x.items.length > 0 && h('ul', { 'aria-label': 'Works for ' + x.title }, x.items.map(one)),
          x.past && h('details', { open: x.past.items.some(function (y) { return y.current; }) || undefined }, h('summary', { className: 'in-team-line' }, h(Icon, { name: 'chevron-right', size: 12, className: 'in-chevron' }), x.past.label), h('ul', { 'aria-label': x.past.label }, x.past.items.map(one)))));
    }
    return h('nav', { className: 'in-team', 'aria-label': p.label || 'Agents' }, p.groups.filter(function (g) { return g.items.length; }).map(function (g, i) { return h(R.Fragment, { key: i }, g.title && h('h3', null, g.title), h('ul', { 'aria-label': g.title }, g.items.map(one))); }));
  }
  /* Everything that happens while an agent works, in one flow, oldest first. Each of `items` is one of these:
       { mine, when, about, text }          what you said
       { says }                             what it says
       { icon, title, meta, tone, open, body, items }   what it does. now: it does this now, and `since` is when that began. Without a title there is only the sign and the time. tone: 'fail'. body, or items such as those of a helper (label: their name), open under it
       { note, tone, action }               what happened to the session itself */
  function Flow(p) {
    return h('ol', { className: 'in-flow', 'aria-label': p.label || 'What happens' }, p.items.map(function (x, i) { return h('li', { key: x.id || i }, flowItem(x)); }));
  }
  function flowItem(x) {
    if (x.mine) return h('div', { className: 'in-flow-mine' }, h('div', { className: 'in-talk-head' }, h('strong', null, 'You'), h('span', { className: 'in-row-meta' }, x.when)), x.about && h('div', { className: 'in-talk-about' }, x.about), h('p', null, x.text));
    if (x.says) return h('div', { className: 'in-flow-says' }, x.says);
    if (x.note) return h(LineNote, { tone: x.tone || 'info', action: x.action }, x.note);
    var inner = x.items && x.items.length ? h(Flow, { label: x.label || 'What the helper does', items: x.items }) : x.body, time = x.now && elapsed(x.since), name = cx('in-flow-line', x.now && 'is-now', x.tone === 'fail' && 'is-fail');
    var line = h(R.Fragment, null, x.now ? mark([WORKS, 'Now']) : h(Icon, { name: x.icon, size: 14 }), h('span', { className: 'in-flow-title' }, x.title || time), x.title && time, x.meta && h('span', { className: 'in-row-meta' }, x.meta));
    return inner ? h('details', { open: x.open || undefined, className: 'in-flow-act' }, h('summary', { className: name }, line, h(Icon, { name: 'chevron-right', size: 12, className: 'in-chevron' })), inner) : h('div', { className: 'in-flow-act' }, h('div', { className: name }, line));
  }
  /* What a program printed. */
  function Output(p) { return h('pre', { className: 'in-output', tabIndex: 0, 'aria-label': p.label || 'What it printed' }, p.text); }
  /* The lines of a change, each beginning with +, - or a space. */
  var DIFF = { '+': ['is-more', '+', 'Added: '], '-': ['is-less', '−', 'Removed: '] };
  function Diff(p) {
    return h('div', { className: 'in-diff', role: 'group', 'aria-label': p.label || 'What changed' }, p.lines.map(function (l, i) { var k = DIFF[l[0]] || [undefined, '', '']; return h('div', { key: i, className: k[0] }, h('i', { 'aria-hidden': true }, k[1]), h('span', null, k[2] && h('span', { className: 'in-heard' }, k[2]), l.slice(1) || '\u00a0')); }));
  }
  /* Something only you can answer: the claim or the question, and its two answers beside it. title: the words, or a list of them, with a line for each. text: what helps you answer. children: more to fill in, in the same place. */
  function Ask(p) {
    return h('section', { className: 'in-ask', 'aria-label': p.label || 'Needs you' }, h('div', { className: 'in-ask-line' }, h('div', { className: 'in-ask-words' }, Array.isArray(p.title) ? h('ul', { className: 'in-ask-title' }, p.title.map(function (t, i) { return h('li', { key: i }, t); })) : h('p', { className: 'in-ask-title' }, p.title), p.text && h('p', null, p.text)), p.actions && h('div', { className: 'in-ask-answers' }, p.actions)), p.children);
  }
  /* Its state and time stand above it when you give `when`. An open one then takes the colour of asks. answer: what was decided, under its question. */
  function Decision(p) {
    return h('div', { className: cx('in-decision', p.open && 'is-open', p.open && p.when && 'is-asking') }, p.when && h('div', { className: 'in-decision-head' }, p.open ? h(Status, { tone: 'you' }, 'Open') : h(Status, { tone: 'done' }, 'Decided'), h('span', { className: 'in-row-meta' }, p.when)), h('p', { className: 'in-decision-title' }, p.title), p.answer && h('p', { className: 'in-decision-suggestion' }, p.answer), p.suggestion && h('p', { className: 'in-decision-suggestion' }, h('span', null, 'The agent would choose: '), p.suggestion), p.why && h('p', { className: 'in-decision-why' }, p.why), p.replaces && h('p', { className: 'in-decision-why' }, 'Replaces: ', h('s', null, p.replaces)), p.actions && h('div', { className: 'in-decision-actions' }, p.actions), p.children && h('div', { className: 'in-decision-form' }, p.children));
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

  /* Words that you read and write in the same place: what you type looks at once as it will be read, and nothing moves because you began.
     text: the words. read(text) gives its parts, { text, view }; write(element) gives the text of one part on the page; join(text, list) puts parts together, as { text, was, kept }. So the app knows how words are kept, and this part does not.
     edits: you can write. onChange(text) while you do. picking: press a part, or Enter, to choose it. onPiece({ text, go }): what you chose, or null for "leave it". keep: the mark on it stays. */
  var TURNS = [['p', 'Text', 'type'], ['h2', 'Large title', 'heading', 'heading 1'], ['h3', 'Title', 'heading', 'heading 2'], ['h4', 'Small title', 'heading', 'heading 3'], ['ul', 'List', 'list', 'bullets'], ['ol', 'Numbered list', 'list-ordered', '1.'], ['blockquote', 'Quote', 'text-quote', '>'], ['pre', 'Code', 'code', '```'], ['table', 'Table', 'table', 'rows columns'], ['hr', 'Line', 'minus', 'divider ---']];
  var FORMS = [['strong', 'Bold', 'bold', 'B'], ['em', 'Italic', 'italic', 'I'], ['s', 'Strike out', 'strikethrough'], ['code', 'Code', 'code', 'E'], ['a', 'Link', 'link-2', 'K']], ZERO = '\u200b';
  /* React draws the words once and then leaves them to you. */
  var Sheet = R.memo(function (p) { return h('div', { ref: p.at, className: 'in-md in-doc-md' }, p.blocks.length ? p.blocks.map(function (b) { return b.view; }) : h('p', null, h('br'))); }, function () { return true; });
  function make(tag, kids) { var e = document.createElement(tag); (kids || []).forEach(function (k) { e.append(k); }); return e; }
  function kids(n) { return Array.prototype.slice.call(n.childNodes); }
  function bare(n) { return n.textContent.split(ZERO).join('').trim() === ''; }
  /* A part without words still needs a line to write on. */
  function fill(n) { if (bare(n) && !n.querySelector('br, li, table, hr') && !/^(HR|TABLE|UL|OL)$/.test(n.tagName)) n.append(make('br')); return n; }
  /* These parts as they are on the page. */
  function drawn(blocks) { var d = make('div'), root = window.ReactDOM.createRoot(d); window.ReactDOM.flushSync(function () { root.render(blocks.map(function (b) { return b.view; })); }); var out = kids(d).map(function (n) { return n.cloneNode(true); }); root.unmount(); return out; }

  /* What you can do with the words on the page. It changes the page itself, and remembers how it was. */
  function editor(root, tell) {
    var past = [], next = [], typed = 0, was = new Map();
    function sel() { return getSelection(); }
    function range() { var s = sel(); return s.rangeCount && root.contains(s.getRangeAt(0).commonAncestorContainer) ? s.getRangeAt(0) : null; }
    function put(node, at) { sel().collapse(node, at || 0); }
    function toEnd(n) { var w = document.createTreeWalker(n, 4), t = null; while (w.nextNode()) t = w.currentNode; if (t) put(t, t.length - (t.parentElement.closest('pre') && /\n$/.test(t.data) ? 1 : 0)); else toStart(n); }
    function toStart(n) { while (n.firstChild && n.firstChild.nodeType === 1 && n.firstChild.localName !== 'br') n = n.firstChild; if (n.firstChild && n.firstChild.nodeType === 3) put(n.firstChild, 0); else put(n, 0); }
    function top(n) { while (n && n.parentNode !== root) n = n.parentNode; return n; }
    /* The line that this stands in: a cell, code, an item, a paragraph or a title. */
    function unit(n) {
      var e = n.nodeType === 1 ? n : n.parentElement, f = function (q) { var x = e && e.closest(q); return x && x !== root && root.contains(x) ? x : null; };
      var cell = f('td, th, pre'); if (cell) return cell;
      var p = f('p, h1, h2, h3, h4, h5, h6'), li = f('li'); if (li && (!p || !li.contains(p) || li.firstElementChild === p)) return li;
      return p || top(n);
    }
    /* Only the words of an item, without the list under it. */
    function own(u) { var r = document.createRange(); r.selectNodeContents(u); if (u.localName === 'li') { var sub = u.querySelector('ul, ol, pre, blockquote'); if (sub) r.setEndBefore(sub); } return r; }
    function empty(u) { return own(u).toString().split(ZERO).join('').trim() === ''; }
    function before(u) { var r = range(), a = own(u); a.setEnd(r.startContainer, r.startOffset); return a.toString().split(ZERO).join(''); }
    function after(u) { var r = range(), a = own(u); a.setStart(r.endContainer, r.endOffset); return a.toString().split(ZERO).join(''); }

    // ---- the way back
    function path(n) { var out = []; while (n !== root) { out.unshift(Array.prototype.indexOf.call(n.parentNode.childNodes, n)); n = n.parentNode; } return out; }
    function now() { var r = range(); return { nodes: kids(root).map(function (n) { var c = n.cloneNode(true); if (was.has(n)) was.set(c, was.get(n)); return c; }), at: r && [path(r.startContainer), r.startOffset] }; }
    function snap(kind) { var t = Date.now(); if (kind === 'type' && t - typed < 800) { typed = t; return; } typed = kind === 'type' ? t : 0; past.push(now()); if (past.length > 100) past.shift(); next = []; }
    function back(from, onto) {
      var s = from.pop(); if (!s) return; onto.push(now()); typed = 0; root.replaceChildren.apply(root, s.nodes);
      if (s.at) { var n = s.at[0].reduce(function (n, i) { return n && n.childNodes[i]; }, root); if (n) put(n, Math.min(s.at[1], n.nodeType === 3 ? n.length : n.childNodes.length)); } tell();
    }
    /* Changes the page and keeps the caret where it was, when that is still there. */
    function calm(f) { var r = range(), n = r && r.startContainer, o = r && r.startOffset, m = r && r.endContainer, q = r && r.endOffset; var out = f(); if (n && n !== root && n.nodeType === 3 && root.contains(n) && root.contains(m)) sel().setBaseAndExtent(n, Math.min(o, n.length), m, Math.min(q, m.nodeType === 3 ? m.length : m.childNodes.length)); return out; }
    function rename(e, tag) { var n = make(tag, kids(e)); if (was.has(e)) was.set(n, was.get(e)); e.replaceWith(n); return n; }

    /* What a browser leaves behind while you type and delete. */
    function tidy() {
      calm(function () {
        root.querySelectorAll('span, font').forEach(function (e) { e.replaceWith.apply(e, kids(e)); });
        root.querySelectorAll('[style]').forEach(function (e) { e.removeAttribute('style'); });
        root.querySelectorAll('b').forEach(function (e) { rename(e, 'strong'); }); root.querySelectorAll('i').forEach(function (e) { rename(e, 'em'); });
        root.querySelectorAll('ul, ol').forEach(function (e) { if (!e.querySelector('li')) e.remove(); });
        root.querySelectorAll('blockquote').forEach(function (e) { if (!e.children.length) { if (bare(e)) e.remove(); else e.replaceChildren(make('p', kids(e))); } });
        kids(root).forEach(function (n) { if (n.nodeType === 3 && !n.data.trim()) n.remove(); else if (n.nodeType === 3 || /^(BR|STRONG|EM|S|CODE|A)$/.test(n.tagName)) { var p = make('p'); n.replaceWith(p); p.append(n); } else if (n.localName === 'div' && !n.querySelector('table')) rename(n, 'p'); });
        if (!root.firstChild) { var p = make('p'); root.append(fill(p)); put(p, 0); }
        root.querySelectorAll('p, h2, h3, h4, h5, h6, li, td, th').forEach(fill);
      });
    }

    // ---- words
    function texts(r) { var w = document.createTreeWalker(root, 4), out = [], n; while ((n = w.nextNode())) if (r.intersectsNode(n) && !(n === r.endContainer && !r.endOffset) && !(n === r.startContainer && r.startOffset === n.length) && n.data.trim() && !n.parentElement.closest('pre')) out.push(n); return out; }
    function within(n, tag) { var e = (n.nodeType === 1 ? n : n.parentElement).closest(tag); return e && e !== root && root.contains(e) ? e : null; }
    function has(tag, r) { r = r || range(); if (!r) return false; if (r.collapsed) return !!within(r.startContainer, tag); var t = texts(r); return t.length > 0 && t.every(function (n) { return within(n, tag); }); }
    /* Cuts an element around a node, so that the node stands in one of its own, and takes that one away. */
    function free(n, e) {
      for (var one = n, up = n.parentNode; ; one = up, up = one.parentNode) {
        var tail = up.cloneNode(false), head = up.cloneNode(false);
        while (one.nextSibling) tail.append(one.nextSibling); while (up.firstChild !== one) head.append(up.firstChild);
        if (head.childNodes.length) up.before(head); if (tail.childNodes.length) up.after(tail);
        if (up === e) return up.replaceWith(one);
      }
    }
    function join(e) { root.querySelectorAll(e).forEach(function (x) { var n; while ((n = x.nextSibling) && n.nodeType === 1 && n.localName === x.localName && n.getAttribute('href') === x.getAttribute('href')) { x.append.apply(x, kids(n)); n.remove(); } }); }
    function form(tag, href) {
      var r = range(); if (!r || within(r.startContainer, 'pre')) return; snap();
      if (r.collapsed) {
        var e = within(r.startContainer, tag), t = document.createTextNode(ZERO);
        if (e) e.after(t); else r.insertNode(tag === 'a' ? t : make(tag, [t])); put(t, 1); return tell();
      }
      var s = r.startContainer, m = r.endContainer; if (m.nodeType === 3 && r.endOffset < m.length) m.splitText(r.endOffset); if (s.nodeType === 3 && r.startOffset) { var o = r.endOffset, same = s === m, cut = s.splitText(r.startOffset); if (same) r.setEnd(cut, cut.length); r.setStart(cut, 0); }
      var list = texts(r), all = list.every(function (n) { return within(n, tag); }); if (!list.length) return;
      list.forEach(function (n) {
        var e; while ((all || tag === 'a') && (e = within(n, tag))) free(n, e);
        if (tag === 'a' ? href : !all && !within(n, tag)) { var x = make(tag); if (href) { x.href = href; x.target = '_blank'; x.rel = 'noopener noreferrer'; } n.replaceWith(x); x.append(n); }
      });
      join(tag); var a = list[0], z = list[list.length - 1]; sel().setBaseAndExtent(a, 0, z, z.length); tell();
    }

    // ---- lines
    /* Takes an item out of its list. What it holds beside its words comes after it. */
    function out(li) {
      var list = li.parentNode, p = make('p'), rest = [], after_ = list.cloneNode(false); kids(li).forEach(function (n) { if (n.nodeType === 1 && /^(UL|OL|PRE|BLOCKQUOTE)$/.test(n.tagName)) rest.push(n); else if (n.localName === 'p' && !rest.length) p.append.apply(p, kids(n)); else (rest.length ? rest : p)[rest.length ? 'push' : 'append'](n); });
      while (li.nextSibling) after_.append(li.nextSibling);
      if (after_.children.length) list.after(after_); list.after.apply(list, [p].concat(rest)); li.remove(); if (!list.children.length) list.remove(); after_.removeAttribute('start');
      return fill(p);
    }
    function less(li) {
      var list = li.parentNode, up = list.parentNode; if (up.localName !== 'li') return false;
      if (li.nextSibling) { var sub = list.cloneNode(false); while (li.nextSibling) sub.append(li.nextSibling); li.append(sub); }
      up.after(li); if (!list.children.length) list.remove(); return true;
    }
    function more(li) { var prev = li.previousElementSibling; if (!prev) return false; var sub = prev.lastElementChild; if (!sub || !/^(UL|OL)$/.test(sub.tagName)) { sub = li.parentNode.cloneNode(false); sub.removeAttribute('start'); prev.append(sub); } sub.append(li); return true; }
    /* A line as a paragraph that stands by itself. */
    function alone(u) {
      if (u.localName === 'li') { while (u.parentNode.parentNode !== root && less(u)); var p = out(u); u = p; }
      if (u.localName === 'pre') { var lines = u.textContent.replace(/\n$/, '').split('\n'), all = []; lines.forEach(function (l, i) { if (i) all.push(make('br')); all.push(document.createTextNode(l)); }); var q = make('p', all); if (was.has(u)) was.set(q, was.get(u)); u.replaceWith(q); u = q; }
      else if (u.localName !== 'p') u = rename(u, 'p');
      var quote = u.parentNode; if (quote !== root && quote.localName === 'blockquote') { var tail = quote.cloneNode(false); while (u.nextSibling) tail.append(u.nextSibling); quote.after(u); if (tail.children.length) u.after(tail); if (!quote.children.length) quote.remove(); }
      return fill(u);
    }
    function merge(list) { [list.previousElementSibling, list.nextElementSibling].forEach(function (o, i) { if (!o || o.localName !== list.localName) return; if (i) { list.append.apply(list, kids(o)); o.remove(); } else { o.append.apply(o, kids(list)); list.remove(); list = o; } }); return list; }
    function turn(tag, u, start) {
      u = u || unit(range().startContainer); if (!u || /^T[DH]$/.test(u.tagName) || !/^(LI|P|H[1-6]|PRE)$/.test(u.tagName)) return;
      calm(function () {
        var p = alone(u), end = null, blank = empty(p);
        if (/^h\d$/.test(tag)) end = rename(p, tag);
        else if (tag === 'ul' || tag === 'ol') { var li = make('li', kids(p)), list = make(tag, [li]); if (start > 1) list.setAttribute('start', start); p.replaceWith(list); merge(list); end = li; }
        else if (tag === 'blockquote') { var q = make('blockquote'); p.replaceWith(q); q.append(p); end = p; }
        else if (tag === 'pre') { p.querySelectorAll('br').forEach(function (b) { b.replaceWith('\n'); }); var t = document.createTextNode(p.textContent.split(ZERO).join('').replace(/\n*$/, '') + '\n'), pre = make('pre', [make('code', [t])]); p.replaceWith(pre); put(t, t.length - 1); return; }
        else if (tag === 'hr' || tag === 'table') {
          var row = function (c) { return make('tr', [0, 1, 2].map(function () { return fill(make(c)); })); }, it = tag === 'hr' ? make('hr') : make('div', [make('table', [make('thead', [row('th')]), make('tbody', [row('td'), row('td')])])]);
          if (tag === 'table') { it.className = 'in-table-wrap'; it.firstChild.className = 'in-table'; }
          if (blank) p.before(it); else { p.after(it); }
          if (tag === 'table') { if (blank && p.nextSibling) p.remove(); put(it.querySelector('th'), 0); } else if (!blank) { var n = fill(make('p')); it.after(n); put(n, 0); } else put(p, 0);
          return;
        } else end = p;
        fill(end); if (blank) put(end, 0);
      });
    }
    function enter() {
      var r = range(); if (!r.collapsed) { document.execCommand('delete'); tidy(); r = range(); }
      var u = unit(r.startContainer), tag = u.localName;
      if (tag === 'pre') {
        if (/\n$/.test(before(u)) && !after(u).trim()) { var code = u.querySelector('code') || u; code.textContent = code.textContent.replace(/\n+$/, '') + '\n'; var n = fill(make('p')); u.after(n); return put(n, 0); }
        return type('\n');
      }
      if (tag === 'td' || tag === 'th') return down(u);
      if (!/^(li|p|h\d)$/.test(tag)) return;
      if (empty(u) && tag === 'li' && !u.querySelector('ul, ol')) { if (!less(u)) u = out(u); return put(u, 0); }
      if (empty(u) && u.parentNode.localName === 'blockquote') return put(alone(u), 0);
      if (/^h/.test(tag) && !before(u) && !empty(u)) { u.before(fill(make('p'))); return; }
      var t = document.createRange(); t.selectNodeContents(u); t.setStart(r.startContainer, r.startOffset); var last = /^h/.test(tag) && !after(u).trim(), two = make(last ? 'p' : tag); two.append(t.extractContents());
      two.querySelectorAll('strong, em, s, code, a, p').forEach(function (e) { if (!e.textContent) e.remove(); });
      u.after(two); fill(u); fill(two); if (tag === 'li' && !two.firstChild) fill(two); toStart(two); near(two);
    }
    function type(t) {
      var r = range(); r.deleteContents(); var n = r.startContainer, code = within(n, 'pre') && (within(n, 'code') || within(n, 'pre')); if (n.nodeType !== 3) { var x = document.createTextNode(''); r.insertNode(x); n = x; r.setStart(n, 0); }
      var at = r.startOffset; n.insertData(at, t); put(n, at + t.length);
      // Code ends with a line of its own, or its last empty line could not be seen.
      if (code && !after(code)) code.append('\n');
    }
    function near(n) { if (n.scrollIntoView) n.scrollIntoView({ block: 'nearest' }); }
    /* The cell under this one. After the last one you are out of the table. */
    function down(cell) { var rows = cell.closest('table').rows, r = rows[cell.parentNode.rowIndex + 1]; if (r) return toEnd(r.cells[cell.cellIndex]); leave(top(cell)); }
    function leave(block) { var n = block.nextElementSibling; if (!n) { n = fill(make('p')); block.after(n); } toStart(n); }
    /* Backspace where a line begins. False when there is nothing special to do. */
    function erase() {
      var r = range(); if (!r.collapsed) return false; var u = unit(r.startContainer), tag = u.localName; if (/^t[dh]$/.test(tag)) return !before(u); if (before(u)) return false;
      if (tag === 'li') { if (!less(u)) u = out(u); toStart(u); return true; }
      if (tag !== 'p' || u.parentNode.localName === 'blockquote' && !u.previousElementSibling) { toStart(alone(u)); return true; }
      var prev = u.previousElementSibling; if (!prev) return u.parentNode === root;
      if (prev.localName === 'hr') { prev.remove(); return true; }
      if (/^(PRE|DIV)$/.test(prev.tagName)) { if (empty(u)) { u.remove(); toEnd(prev.localName === 'pre' ? prev.querySelector('code') || prev : prev.querySelector('tr:last-child td:last-child, tr:last-child th:last-child') || prev); } return true; }
      while (/^(UL|OL|BLOCKQUOTE)$/.test(prev.tagName) || prev.localName === 'li' && prev.lastElementChild && /^(UL|OL|P)$/.test(prev.lastElementChild.tagName)) prev = prev.lastElementChild;
      if (prev.lastChild && prev.lastChild.localName === 'br') prev.lastChild.remove();
      var seam = document.createTextNode(ZERO); prev.append(seam); if (!empty(u)) prev.append.apply(prev, kids(u)); u.remove(); put(seam, 1); return true;
    }
    /* What you typed may be a sign for something: `# `, `- `, `**bold**`. */
    function sign(data) {
      var r = range(); if (!r || !r.collapsed || r.startContainer.nodeType !== 3) return; var u = unit(r.startContainer), t = before(u), m, n = r.startContainer, at = r.startOffset;
      if (within(n, 'code') || within(n, 'pre')) return;
      var tag = u.localName === 'p' && u.parentNode === root && !u.querySelector('br + *') && (data === ' ' && (m = /^(#{1,3}|[-*+]|\d{1,4}[.)]|>)\s$/.exec(t)) ? m[1][0] === '#' ? 'h' + (m[1].length + 1) : m[1] === '>' ? 'blockquote' : /\d/.test(m[1]) ? 'ol' : 'ul' : t === '```' ? 'pre' : t === '---' && empty(u) === false && !after(u) ? 'hr' : null);
      if (tag) { snap(); var a = own(u); a.setEnd(n, at); a.deleteContents(); fill(u); if (empty(u)) put(u, 0); else toStart(u); return turn(tag, u, m && parseInt(m[1], 10)); }
      var left = n.data.slice(0, at), k = { '*': [[/\*\*([^\s*](?:[^*]*[^\s*])?)\*\*$/, 'strong'], [/(?:^|[^*])\*([^\s*](?:[^*]*[^\s*])?)\*$/, 'em', 1]], '_': [[/__([^\s_](?:[^_]*[^\s_])?)__$/, 'strong'], [/(?:^|[^\w_])_([^\s_](?:[^_]*[^\s_])?)_$/, 'em', 1]], '`': [[/`([^`]+)`$/, 'code']], '~': [[/~~([^\s~](?:[^~]*[^\s~])?)~~$/, 's']], ')': [[/\[([^\[\]]+)\]\((https?:\/\/[^\s()]+)\)$/, 'a']] }[data] || [];
      k.some(function (f) {
        var m = f[0].exec(left); if (!m || f[2] && left.slice(0, at - m[1].length - 2).slice(-1) === data) return false; snap();
        var size = f[2] ? m[1].length + 2 : m[0].length, mid = n.splitText(at - size), rest = mid.splitText(size), e = make(f[1], [m[1]]); if (m[2]) { e.href = m[2]; e.target = '_blank'; e.rel = 'noopener noreferrer'; }
        mid.replaceWith(e); rest.insertData(0, ZERO); put(rest, 1); return true;
      });
    }
    function paste(text, read) {
      var r = range(); if (!r || !text) return; snap(); var u = unit(r.startContainer), url = /^https?:\/\/\S+$/.test(text.trim()) && text.trim();
      if (url && !r.collapsed && !within(r.startContainer, 'pre')) { past.pop(); return form('a', url); }
      if (!r.collapsed) { document.execCommand('delete'); tidy(); r = range(); u = unit(r.startContainer); }
      if (u.localName === 'pre' || within(r.startContainer, 'code')) { type(u.localName === 'pre' ? text.replace(/\r\n?/g, '\n') : text.replace(/\s+/g, ' ')); return tell(); }
      var all = drawn(read(text)), cell = /^t[dh]$/.test(u.localName); if (!all.length) { type(/\n/.test(text) ? ' ' : text); return tell(); }
      if (cell || all.length === 1 && all[0].localName === 'p') {
        var bits = cell ? [document.createTextNode(text.trim().replace(/\s+/g, ' '))] : kids(all[0]), end = document.createTextNode(ZERO), f = document.createDocumentFragment();
        // Room before and after a word is lost when it is read as Markdown.
        if (!cell && /^[ \t]/.test(text)) f.append(' '); f.append.apply(f, bits); if (!cell && /[ \t]$/.test(text)) f.append(' '); f.append(end); r.insertNode(f); put(end, 1);
      } else {
        var here = top(u); if (after(u).trim() && here === u) { enter(); u.after.apply(u, all); } else here.after.apply(here, all);
        if (here === u && empty(u)) u.remove(); toEnd(all[all.length - 1]);
      }
      tidy(); tell();
    }
    function clip() { var f = make('div', [range().cloneContents()]), u = unit(range().startContainer); if (u.localName === 'pre') return null; return f; }
    return { snap: snap, tidy: tidy, turn: turn, form: form, has: has, within: within, unit: unit, top: top, before: before, after: after, empty: empty, enter: enter, erase: erase, sign: sign, paste: paste, more: more, less: less, down: down, leave: leave, type: type, range: range, put: put, toStart: toStart, toEnd: toEnd, clip: clip, was: was, fill: fill, near: near,
      undo: function () { back(past, next); }, redo: function () { back(next, past); }, forget: function () { past = []; next = []; was.clear(); } };
  }

  function Document(p) {
    var sheet = useRef(null), box = useRef(null), base = useRef(null), last = useRef(null), given = useRef(null), ed = useRef(null), now = useRef(p), late = useRef(0), bar = useState(null), list = useState(null), grip = useState(null), url = useState(null), held = useRef(null), press = useRef(false), drop = useState(null), id = R.useId(); now.current = p;
    // Other words than those that came from here are drawn anew.
    // The same ones as at the last draw are not new: the app has not drawn what you wrote yet, and it would take the caret away.
    // What was not told yet belonged to the ones before.
    var other = given.current !== p.text; given.current = p.text;
    if (other && last.current !== p.text) { clearTimeout(late.current); late.current = 0; last.current = p.text; base.current = { text: p.text, blocks: p.read(p.text), n: base.current ? base.current.n + 1 : 0 }; }
    var gen = base.current.n, live = !!p.edits && !p.picking, slash = list[0], menu = slash ? TURNS.filter(function (t) { return (t[1] + ' ' + (t[3] || '')).toLowerCase().indexOf(slash.q) >= 0; }) : [], state = useRef({}); state.current = { slash: slash, menu: menu, live: live, url: url[0] };
    function mark(range) { if (!window.CSS || !CSS.highlights || !window.Highlight) return; if (range) CSS.highlights.set('in-chosen', new window.Highlight(range)); else CSS.highlights.delete('in-chosen'); }
    function on(n) { var was = sheet.current && sheet.current.querySelector(':scope > [data-on]'); if (was) was.removeAttribute('data-on'); if (n) n.setAttribute('data-on', ''); }
    /* One part as text: as it was written, when nobody changed it. */
    function part(n) { var i = ed.current.was.get(n), b = i && base.current.blocks[i.at]; return b && i.html === n.innerHTML && i.tag === n.localName ? b.text : now.current.write(n); }
    function flush() {
      if (!late.current) return; clearTimeout(late.current); late.current = 0; if (!sheet.current) return;
      var used = {}, out = kids(sheet.current).filter(function (n) { return n.nodeType === 1; }).map(function (n) { var i = ed.current.was.get(n), twice = i && used[i.at]; if (i) used[i.at] = true; return { text: part(n), was: i && !twice ? i.at : -1, kept: !!i && i.tag === n.localName }; }).filter(function (x) { return x.text; });
      var t = now.current.join(base.current.text, out); if (t !== last.current) { last.current = t; now.current.onChange(t); }
    }
    function tell() { clearTimeout(late.current); late.current = setTimeout(flush, 250); }
    useLayoutEffect(function () {
      var root = sheet.current, e = ed.current = editor(root, tell);
      // Inside a text, code is no place of its own to go to.
      root.querySelectorAll('pre').forEach(function (n) { n.removeAttribute('tabindex'); });
      kids(root).forEach(function (n, i) { if (base.current.blocks.length) e.was.set(n, { at: i, html: n.innerHTML, tag: n.localName }); });
      bar[1](null); list[1](null); grip[1](null);
      return function () { late.current && flush(); };
    }, [gen]);
    useLayoutEffect(function () {
      var root = sheet.current; root.contentEditable = live ? 'true' : 'false'; root.spellcheck = live;
      var a = live ? { role: 'textbox', 'aria-multiline': 'true', 'aria-label': p.label } : { role: 'article', 'aria-label': p.label }; ['role', 'aria-multiline', 'aria-label'].forEach(function (k) { if (a[k]) root.setAttribute(k, a[k]); else root.removeAttribute(k); });
      if (p.picking) root.tabIndex = 0; else root.removeAttribute('tabindex'); hint();
    }, [live, !!p.picking, gen, p.label]);
    useEffect(function () { if (p.picking) sheet.current.focus({ preventScroll: true }); }, [p.picking]);
    useEffect(function () { if (p.begin && live) { sheet.current.focus({ preventScroll: true }); ed.current.toStart(sheet.current); } }, [!!p.begin && live, gen]);
    useEffect(function () { if (!p.keep) { on(null); mark(null); } }, [p.keep]);
    useEffect(function () { function away() { flush(); } window.addEventListener('pagehide', away); return function () { window.removeEventListener('pagehide', away); mark(null); }; }, []);
    /* An empty line says what you can do there. */
    function hint() {
      var root = sheet.current; if (!root) return; var r = ed.current && ed.current.range(), u = r && document.activeElement === root && ed.current.unit(r.startContainer), first = root.childNodes.length === 1 && root.firstElementChild;
      if (!u && first && first.localName === 'p') u = first; root.querySelectorAll('[data-hint]').forEach(function (n) { if (n !== u) n.removeAttribute('data-hint'); });
      if (!u || !root.contains(u) || u === root) return; var says = !live ? 'Nothing is written here yet' : u.localName === 'p' ? 'Write, or press / for more' : /^h/.test(u.localName) ? 'Title' : null;
      if (says && ed.current.empty(u)) u.setAttribute('data-hint', says); else u.removeAttribute('data-hint');
    }
    /* What you can do with the words that you marked. */
    function look() {
      var r = ed.current.range(), t = r && !r.collapsed && r.toString().trim(); if (press.current || state.current.url !== null) return;
      if (!t || now.current.picking) return bar[1](null); var a = r.getBoundingClientRect(); if (!a.width) return bar[1](null);
      bar[1]({ x: a.left + a.width / 2, y: a.top, under: a.bottom, has: FORMS.map(function (f) { return ed.current.has(f[0], r); }), code: !!ed.current.within(r.startContainer, 'pre') });
    }
    function did(x) { ed.current.tidy(); tell(); hint(); if (x !== false) look(); }
    useEffect(function () {
      var root = sheet.current, e = ed.current;
      function spot(n, at) { var c = document.createRange(); c.setStart(n, at); c.setEnd(n, at + 1); var b = c.getBoundingClientRect(); return { x: b.left, y: b.bottom, over: b.top }; }
      function moved() { var r = e.range(); hint(); look(); if (state.current.slash && (!r || r.startContainer !== state.current.slash.node || r.startOffset <= state.current.slash.at)) list[1](null); }
      function soon(x) { if (!state.current.live) return; var k = x.inputType; if (/^history/.test(k)) { x.preventDefault(); e[k === 'historyUndo' ? 'undo' : 'redo'](); return; } if (/^format|Drop$|ByDrag$/.test(k)) { x.preventDefault(); return; } e.snap(/^(insertText|insertCompositionText|deleteContentBackward)$/.test(k) && e.range() && e.range().collapsed ? 'type' : ''); }
      function typed(x) {
        if (!state.current.live) return; if (!x.isComposing && x.inputType === 'insertText' && x.data) e.sign(x.data.slice(-1)); e.tidy(); tell(); hint();
        var r = e.range(), s = state.current.slash; if (!r || r.startContainer.nodeType !== 3) return list[1](null); var n = r.startContainer, o = r.startOffset;
        if (!s && x.data === '/' && !e.within(n, 'pre, code, td, th') && /(^|\s)\/$/.test(e.before(e.unit(n)))) { list[1](Object.assign({ node: n, at: o - 1, q: '', i: 0 }, spot(n, o - 1))); }
        else if (s) { var q = n === s.node && n.data[s.at] === '/' && o > s.at ? n.data.slice(s.at + 1, o).toLowerCase() : null; list[1](q === null || q.length > 20 ? null : Object.assign({}, s, { q: q, i: 0 })); }
      }
      function cut(x, away) { var r = e.range(); if (!r || r.collapsed) return; var f = e.clip(); if (f) { x.preventDefault(); x.clipboardData.setData('text/plain', now.current.write(f).trim() || r.toString()); } if (away && f) { e.snap(); document.execCommand('delete'); did(); } }
      function copy(x) { cut(x, false); } function take(x) { if (state.current.live) cut(x, true); }
      function paste(x) { if (!state.current.live) return; x.preventDefault(); e.paste(x.clipboardData.getData('text/plain'), now.current.read); hint(); }
      function not(x) { x.preventDefault(); } function up() { press.current = false; setTimeout(function () { if (sheet.current) look(); }, 0); } function away() { flush(); hint(); }
      // What lies over the words goes along with them.
      function scrolled() { look(); list[1](function (s) { return s && s.node.isConnected && s.at < s.node.length ? Object.assign({}, s, spot(s.node, s.at)) : null; }); }
      var all = [[root, 'beforeinput', soon], [root, 'input', typed], [root, 'copy', copy], [root, 'cut', take], [root, 'paste', paste], [root, 'dragstart', not], [root, 'drop', not], [root, 'blur', away], [root, 'focus', hint], [document, 'selectionchange', moved], [document, 'pointerup', up], [document, 'scroll', scrolled, true]];
      all.forEach(function (a) { a[0].addEventListener(a[1], a[2], a[3]); }); return function () { all.forEach(function (a) { a[0].removeEventListener(a[1], a[2], a[3]); }); };
    }, [gen]);

    function take(t) { var s = state.current.slash, e = ed.current; e.snap(); s.node.deleteData(s.at, s.q.length + 1); e.put(s.node, s.at); var u = e.unit(s.node); e.fill(u); if (e.empty(u)) e.put(u, 0); e.turn(t[0], u); list[1](null); did(); }
    function key(x) {
      var e = ed.current, k = x.key, cmd = x.metaKey || x.ctrlKey, s = state.current.slash, r = e.range(), stop = function () { x.preventDefault(); x.stopPropagation(); };
      if (x.nativeEvent.isComposing) return;
      if (p.picking) {
        var all = kids(sheet.current), at = all.indexOf(sheet.current.querySelector(':scope > [data-on]'));
        if (k === 'Escape') { stop(); p.onPiece(null); } else if (k === 'ArrowDown' || k === 'ArrowUp') { stop(); pick(all[Math.max(0, Math.min(all.length - 1, at + (k === 'ArrowDown' ? 1 : -1)))]); } else if (k === 'Enter' && at >= 0) { stop(); pick(all[at], true); }
        return;
      }
      if (!live || !r) return;
      if (s && menu.length) { if (k === 'ArrowDown' || k === 'ArrowUp') { stop(); return list[1](Object.assign({}, s, { i: (s.i + (k === 'ArrowDown' ? 1 : -1) + menu.length) % menu.length })); } if (k === 'Enter' || k === 'Tab') { stop(); return take(menu[s.i]); } }
      if (k === 'Escape') { stop(); if (s) list[1](null); else sheet.current.blur(); return; }
      if (cmd && !x.altKey) {
        var c = k.toLowerCase(); if (c === 'z') { stop(); e[x.shiftKey ? 'redo' : 'undo'](); return hint(); } if (c === 'y') { stop(); e.redo(); return hint(); }
        var f = !x.shiftKey && FORMS.filter(function (f) { return f[3] && f[3].toLowerCase() === c; })[0]; if (f) { stop(); if (f[0] === 'a') ask(); else { e.form(f[0]); look(); } } return;
      }
      var u = e.unit(r.startContainer), cell = u && /^T[DH]$/.test(u.tagName);
      if (k === 'Enter' && !x.shiftKey) { stop(); e.snap(); e.enter(); did(); }
      else if (k === 'Enter' && u.localName === 'pre') { stop(); e.snap(); e.type('\n'); did(); }
      else if (k === 'Enter' && cell) stop();
      else if (k === 'Backspace' && r.collapsed) { e.snap('type'); if (e.erase()) { stop(); did(); } }
      else if (k === 'Tab' && cell) { var cells = u.closest('table').querySelectorAll('th, td'), i = Array.prototype.indexOf.call(cells, u) + (x.shiftKey ? -1 : 1); if (i < 0) return; stop(); if (cells[i]) return e.toEnd(cells[i]); e.snap(); var row = u.parentNode.cloneNode(true); row.querySelectorAll('td, th').forEach(function (d) { d.replaceChildren(); e.fill(d); }); var body = u.closest('table').tBodies[0]; if (u.localName === 'th') return e.leave(e.top(u)); body.append(row); e.put(row.cells[0], 0); did(); }
      else if (k === 'Tab' && u.localName === 'li') { stop(); e.snap(); var n = r.startContainer, o = r.startOffset; if (x.shiftKey ? e.less(u) : e.more(u)) { e.put(n, o); did(); } }
      else if (k === 'Tab' && u.localName === 'pre' && !x.shiftKey) { stop(); e.snap(); e.type('  '); did(); }
      else if (k === 'ArrowDown' && !x.shiftKey && (u.localName === 'pre' ? !e.top(u).nextElementSibling && !/\n./.test(e.after(u)) : cell && u.parentNode === u.closest('table').rows[u.closest('table').rows.length - 1])) { stop(); e.leave(e.top(u)); hint(); }
    }
    /* Asks for an address, for the words that you marked. */
    function ask() { var r = ed.current.range(); if (!r || r.collapsed) return; held.current = r.cloneRange(); mark(held.current); var a = ed.current.within(r.startContainer, 'a'); if (!bar[0]) { var b = r.getBoundingClientRect(); bar[1]({ x: b.left + b.width / 2, y: b.top, under: b.bottom, has: [] }); } url[1](a ? a.href : ''); }
    function answer(yes) { var u = url[0].trim(), r = held.current; url[1](null); state.current.url = null; mark(null); sheet.current.focus({ preventScroll: true }); getSelection().removeAllRanges(); getSelection().addRange(r); if (!yes) return look(); if (u && !/^[a-z]+:/i.test(u)) u = 'https://' + u; if (!u || /^https?:\/\/[^\s]+$/i.test(u)) ed.current.form('a', u); look(); }
    function about() { var r = ed.current.range(), f = r && ed.current.clip(); if (!r) return; on(null); mark(r.cloneRange()); bar[1](null); p.onPiece({ text: (f && p.write(f) || r.toString()).trim().slice(0, 4000), go: true }); }
    function pick(n, go) { if (!n) return; on(n); mark(null); if (n.scrollIntoView) n.scrollIntoView({ block: 'nearest' }); p.onPiece({ text: part(n).slice(0, 4000), go: go }); }
    function click(x) {
      var a = x.target.closest && x.target.closest('a'), root = sheet.current;
      if (p.picking) { x.preventDefault(); if (root.contains(x.target) && x.target !== root) pick(ed.current.top(x.target), true); return; }
      if (a && live && root.contains(a) && (x.metaKey || x.ctrlKey)) { x.preventDefault(); window.open(a.href, '_blank', 'noopener'); }
    }
    function down(x) {
      press.current = root_(x.target); if (!live || x.button || x.target.closest('.in-doc-grip, .in-menu')) return;
      // Under the last line you go on writing.
      var root = sheet.current, end = root.lastElementChild; if (press.current || x.clientY < end.getBoundingClientRect().bottom) return;
      x.preventDefault(); root.focus({ preventScroll: true }); if (end.localName !== 'p' || !ed.current.empty(end)) { end = ed.current.fill(document.createElement('p')); root.append(end); } ed.current.put(end, 0); hint();
    }
    function root_(n) { return !!sheet.current && sheet.current.contains(n); }

    // ---- a part as a whole
    function over(x) {
      if (!live || drop[0] || x.pointerType === 'touch' || x.target.closest && x.target.closest('.in-doc-grip')) return; var all = kids(sheet.current), n = all.filter(function (n) { var b = n.getBoundingClientRect(); return x.clientY >= b.top - 6 && x.clientY <= b.bottom + 6; })[0];
      if (n && (!grip[0] || grip[0].n !== n || grip[0].y !== n.offsetTop)) grip[1]({ n: n, y: n.offsetTop, tall: n.localName === 'hr' ? 0 : Math.min(n.offsetHeight, parseFloat(getComputedStyle(n).lineHeight) || 24) });
    }
    function act(f) { return function () { var n = grip[0].n; if (!n.isConnected) return; ed.current.snap(); f(n); did(false); grip[1](null); }; }
    function lift(x) {
      if (x.button) return; var n = grip[0].n, from = x.clientY, moved = false, spot = null;
      function move(y) { if (!moved && Math.abs(y.clientY - from) < 5) return; moved = true; y.preventDefault(); var all = kids(sheet.current), i = all.findIndex(function (o) { var b = o.getBoundingClientRect(); return y.clientY < b.top + b.height / 2; }); spot = i < 0 ? all.length : i; drop[1]({ n: n, y: i < 0 ? all[all.length - 1].offsetTop + all[all.length - 1].offsetHeight + 6 : all[i].offsetTop - 8 }); n.setAttribute('data-lifted', ''); }
      function end() {
        window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', end); window.removeEventListener('pointercancel', end); n.removeAttribute('data-lifted'); drop[1](null); if (!moved) return;
        // The press that ends a move opens nothing.
        function hush(c) { c.stopPropagation(); } window.addEventListener('click', hush, true); setTimeout(function () { window.removeEventListener('click', hush, true); }, 0);
        var to = kids(sheet.current)[spot] || null; if (to !== n && n.nextSibling !== to) { ed.current.snap(); sheet.current.insertBefore(n, to); did(false); } grip[1](null);
      }
      window.addEventListener('pointermove', move); window.addEventListener('pointerup', end); window.addEventListener('pointercancel', end);
    }
    var g = grip[0], can = g && /^(P|H[1-6]|PRE)$/.test(g.n.tagName), items = !g ? [] : (can ? [{ heading: 'Turn into' }].concat(TURNS.slice(0, 8).map(function (t) { return { label: t[1], icon: t[2], checked: g.n.localName === t[0] ? true : undefined, onSelect: act(function (n) { ed.current.turn(t[0], n); }) }; }), '-') : []).concat([
      p.onPiece && { label: 'Write to the agent about it', icon: 'message-square', onSelect: function () { pick(g.n, true); } },
      { label: 'Move up', icon: 'arrow-up', disabled: !g.n.previousElementSibling, onSelect: act(function (n) { n.previousElementSibling.before(n); }) }, { label: 'Move down', icon: 'arrow-down', disabled: !g.n.nextElementSibling, onSelect: act(function (n) { n.nextElementSibling.after(n); }) }, { label: 'Take away', icon: 'trash-2', danger: true, onSelect: act(function (n) { n.remove(); }) }].filter(Boolean));
    function hold(x) { x.preventDefault(); }
    var b = bar[0], wide = window.innerWidth, side = b && box.current ? Math.max(0, box.current.parentNode.getBoundingClientRect().left) : 0; if (side + 232 > wide) side = 0;
    return h('div', { className: cx('in-doc', live && 'is-live', p.picking && 'is-picking'), onPointerDown: down, onPointerMove: over, onPointerLeave: function () { if (!drop[0] && !(box.current && box.current.querySelector('.in-doc-grip [aria-expanded="true"]'))) grip[1](null); } },
      h('div', { ref: box, className: 'in-doc-words', onKeyDown: key, onClick: click },
        h(Sheet, { key: gen, at: sheet, blocks: base.current.blocks }),
        live && g && h('div', { className: 'in-doc-grip', style: { top: g.y, height: Math.max(g.tall, 20) }, onPointerDownCapture: function (x) { var t = x.target.closest('button'); if (t && !x.target.closest('.in-menu')) lift(x); }, onKeyDown: function (x) { x.stopPropagation(); } }, h(Menu, { label: 'This part', trigger: h(IconButton, { icon: 'grip-vertical', label: 'Move this part, or press for more' }), items: items })),
        drop[0] && h('div', { className: 'in-doc-drop', style: { top: drop[0].y } })),
      b && h('div', { role: 'toolbar', 'aria-label': 'What you marked', className: cx('in-doc-bar', b.y > 60 && 'is-over'), style: { left: Math.max(side + 116, Math.min(b.x, wide - 116)), top: b.y > 60 ? b.y - 8 : b.under + 8 }, onPointerDown: function (x) { x.stopPropagation(); }, onKeyDown: function (x) { x.stopPropagation(); } },
        url[0] !== null ? h('form', { onSubmit: function (x) { x.preventDefault(); answer(true); } }, h('input', { 'aria-label': 'Address', autoFocus: true, placeholder: 'Address of the page', value: url[0], onChange: function (x) { url[1](x.target.value); }, onKeyDown: function (x) { if (x.key === 'Escape') { x.preventDefault(); answer(false); } } }), h(IconButton, { icon: 'check', label: 'Set the link', type: 'submit' }))
          : h(R.Fragment, null, live && !b.code && FORMS.map(function (f, i) { return h(IconButton, { key: f[0], icon: f[2], label: f[1], 'aria-pressed': !!b.has[i], onMouseDown: hold, onClick: function () { if (f[0] === 'a') ask(); else { ed.current.form(f[0]); look(); } } }); }), p.onPiece && h(IconButton, { icon: 'message-square', label: 'Write to the agent', onMouseDown: hold, onClick: about }))),
      slash && menu.length > 0 && h('div', { role: 'listbox', id: id, 'aria-label': 'What comes here', className: 'in-menu in-doc-slash', style: Object.assign({ left: Math.min(slash.x, wide - 240) }, window.innerHeight - slash.y > 340 ? { top: slash.y + 4 } : { bottom: window.innerHeight - slash.over + 4 }), onMouseDown: hold, onPointerDown: function (x) { x.stopPropagation(); } }, menu.map(function (t, i) { return h('div', { key: t[0], role: 'option', 'aria-selected': i === slash.i, className: cx('in-menu-item', i === slash.i && 'is-on'), onClick: function () { take(t); } }, h('span', { className: 'in-menu-mark' }, h(Icon, { name: t[2], size: 14 })), h('span', { className: 'in-menu-name' }, t[1])); })),
      h('span', { role: 'status', className: 'in-heard' }, slash && menu[slash.i] ? menu[slash.i][1] : ''));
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
      h('div', { className: 'in-canvas-tools' }, h(IconButton, { icon: 'minus', label: 'Smaller', onClick: function () { zoom(1 / 1.25); } }), h('span', { className: 'in-canvas-size' }, Math.round(view.z * 100) + '%'), h(IconButton, { icon: 'plus', label: 'Larger', onClick: function () { zoom(1.25); } }), h(IconButton, { icon: 'rotate-ccw', label: 'Reset the view', onClick: fit }), !still && h(IconButton, { icon: 'sticky-note', label: 'Add a note', onClick: add }), p.tools));
  }

  window.Intent = { Frame: Frame, Document: Document, Canvas: Canvas, Icon: Icon, placeOf: placeOf, Place: Place, Source: Source, Blocks: Blocks, Contents: Contents, Workspace: Workspace, Popover: Popover, Several: Several, Ask: Ask, iconNames: Object.keys(ICONS), Button: Button, TextButton: TextButton, IconButton: IconButton, Badge: Badge, Working: Working, Elapsed: Elapsed, duration: duration, Loading: Loading, Status: Status, Progress: Progress, Field: Field, Form: Form, Facts: Facts, Select: Select, Switch: Switch, Setting: Setting, Segmented: Segmented, Choices: Choices, Composer: Composer, Pictures: Pictures, LargePicture: LargePicture, Start: Start, Unread: Unread, Shell: Shell, PageHeader: PageHeader, SectionBar: SectionBar, BarDetails: BarDetails, Inset: Inset, LineNote: LineNote, WithAside: WithAside, AsideSection: AsideSection, Table: Table, Breakdown: Breakdown, Timeline: Timeline, Row: Row, Board: Board, Dialog: Dialog, Menu: Menu, Palette: Palette, Markdown: Markdown, Command: Command, EventLog: EventLog, Path: Path, Stages: Stages, Process: Process, PullRequest: PullRequest, Setup: Setup, Plan: Plan, Talk: Talk, Team: Team, Flow: Flow, Output: Output, Diff: Diff, Decision: Decision };
})();
