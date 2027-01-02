/* Built from src/ with `npm run build`. Do not change it here. */
(function(react, react_dom, react_dom_client) {
	// \0rolldown/runtime.js
	var __defProp = Object.defineProperty;
	var __exportAll = (all, flags) => {
		let target = Object.setPrototypeOf({}, null);
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
		if (!(flags & 1)) __defProp(target, Symbol.toStringTag, { value: "Module" });
		return flags & 2 ? target : Object.preventExtensions(target);
	};
	// src/lib/icons.ts
	var ICONS$1 = {
		"bot": [
			["path", { "d": "M12 8V4H8" }],
			["rect", {
				"width": "16",
				"height": "12",
				"x": "4",
				"y": "8",
				"rx": "2"
			}],
			["path", { "d": "M2 14h2" }],
			["path", { "d": "M20 14h2" }],
			["path", { "d": "M15 13v2" }],
			["path", { "d": "M9 13v2" }]
		],
		"git-pull-request-draft": [
			["circle", {
				"cx": "18",
				"cy": "18",
				"r": "3"
			}],
			["circle", {
				"cx": "6",
				"cy": "6",
				"r": "3"
			}],
			["path", { "d": "M18 6V5" }],
			["path", { "d": "M18 11v-1" }],
			["path", { "d": "M6 9v12" }]
		],
		"git-pull-request-closed": [
			["circle", {
				"cx": "6",
				"cy": "6",
				"r": "3"
			}],
			["path", { "d": "M6 9v12" }],
			["path", { "d": "m21 3-6 6" }],
			["path", { "d": "m21 9-6-6" }],
			["path", { "d": "M18 11.5V15" }],
			["circle", {
				"cx": "18",
				"cy": "18",
				"r": "3"
			}]
		],
		"rotate-ccw": [["path", { "d": "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }], ["path", { "d": "M3 3v5h5" }]],
		"sticky-note": [["path", { "d": "M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z" }], ["path", { "d": "M15 3v4a2 2 0 0 0 2 2h4" }]],
		"save": [["path", { "d": "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7M7 3v4a1 1 0 0 0 1 1h7" }]],
		"history": [
			["path", { "d": "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }],
			["path", { "d": "M3 3v5h5" }],
			["path", { "d": "M12 7v5l4 2" }]
		],
		"trash-2": [["path", { "d": "M10 11v6M14 11v6M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" }]],
		"arrow-down": [["path", { "d": "M12 5v14M19 12l-7 7-7-7" }]],
		"grip-vertical": [
			["circle", {
				"cx": "9",
				"cy": "5",
				"r": "1"
			}],
			["circle", {
				"cx": "9",
				"cy": "12",
				"r": "1"
			}],
			["circle", {
				"cx": "9",
				"cy": "19",
				"r": "1"
			}],
			["circle", {
				"cx": "15",
				"cy": "5",
				"r": "1"
			}],
			["circle", {
				"cx": "15",
				"cy": "12",
				"r": "1"
			}],
			["circle", {
				"cx": "15",
				"cy": "19",
				"r": "1"
			}]
		],
		"strikethrough": [["path", { "d": "M16 4H9a3 3 0 0 0-2.83 4M14 12a4 4 0 0 1 0 8H6M4 12h16" }]],
		"table": [["rect", {
			"x": "3",
			"y": "3",
			"width": "18",
			"height": "18",
			"rx": "2"
		}], ["path", { "d": "M12 3v18M3 9h18M3 15h18" }]],
		"text-quote": [["path", { "d": "M17 5H3M21 12H8M21 19H8M3 12v7" }]],
		"list-ordered": [["path", { "d": "M11 5h10M11 12h10M11 19h10M4 4h1v5M4 9h2M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02" }]],
		"type": [["path", { "d": "M12 4v16M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2M9 20h6" }]],
		"bold": [["path", { "d": "M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8" }]],
		"italic": [["path", { "d": "M19 4h-9M14 20H5M15 4 9 20" }]],
		"heading": [["path", { "d": "M6 12h12M6 20V4M18 20V4" }]],
		"list": [["path", { "d": "M3 5h.01M3 12h.01M3 19h.01M8 5h13M8 12h13M8 19h13" }]],
		"code": [["path", { "d": "m16 18 6-6-6-6M8 6l-6 6 6 6" }]],
		"download": [["path", { "d": "M12 15V3M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5" }]],
		"app-window": [["rect", {
			"x": "2",
			"y": "4",
			"width": "20",
			"height": "16",
			"rx": "2"
		}], ["path", { "d": "M10 4v4M2 8h20M6 4v4" }]],
		"select": [["path", { "d": "M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z" }], ["path", { "d": "M5 3a2 2 0 0 0-2 2M19 3a2 2 0 0 1 2 2M5 21a2 2 0 0 1-2-2M9 3h1M9 21h2M14 3h1M3 9v1M21 9v2M3 14v1" }]],
		"circle-dot": [["circle", {
			"cx": "12",
			"cy": "12",
			"r": "10"
		}], ["circle", {
			"cx": "12",
			"cy": "12",
			"r": "4",
			"fill": "currentColor"
		}]],
		"circle-half": [["circle", {
			"cx": "12",
			"cy": "12",
			"r": "10"
		}], ["path", {
			"d": "M12 6a6 6 0 0 1 0 12z",
			"fill": "currentColor"
		}]],
		"activity": [["path", { "d": "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" }]],
		"arrow-up": [["path", { "d": "m5 12 7-7 7 7" }], ["path", { "d": "M12 19V5" }]],
		"arrow-right": [["path", { "d": "M5 12h14" }], ["path", { "d": "m12 5 7 7-7 7" }]],
		"ban": [["circle", {
			"cx": "12",
			"cy": "12",
			"r": "10"
		}], ["path", { "d": "M4.929 4.929 19.07 19.071" }]],
		"check": [["path", { "d": "M20 6 9 17l-5-5" }]],
		"chevron-down": [["path", { "d": "m6 9 6 6 6-6" }]],
		"chevron-right": [["path", { "d": "m9 18 6-6-6-6" }]],
		"circle": [["circle", {
			"cx": "12",
			"cy": "12",
			"r": "10"
		}]],
		"circle-alert": [
			["circle", {
				"cx": "12",
				"cy": "12",
				"r": "10"
			}],
			["line", {
				"x1": "12",
				"x2": "12",
				"y1": "8",
				"y2": "12"
			}],
			["line", {
				"x1": "12",
				"x2": "12.01",
				"y1": "16",
				"y2": "16"
			}]
		],
		"circle-help": [
			["circle", {
				"cx": "12",
				"cy": "12",
				"r": "10"
			}],
			["path", { "d": "M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" }],
			["path", { "d": "M12 17h.01" }]
		],
		"copy": [["rect", {
			"width": "14",
			"height": "14",
			"x": "8",
			"y": "8",
			"rx": "2",
			"ry": "2"
		}], ["path", { "d": "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" }]],
		"external-link": [
			["path", { "d": "M15 3h6v6" }],
			["path", { "d": "M10 14 21 3" }],
			["path", { "d": "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" }]
		],
		"file-text": [
			["path", { "d": "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" }],
			["path", { "d": "M14 2v5a1 1 0 0 0 1 1h5" }],
			["path", { "d": "M10 9H8" }],
			["path", { "d": "M16 13H8" }],
			["path", { "d": "M16 17H8" }]
		],
		"folder-git-2": [
			["path", { "d": "M18 19a5 5 0 0 1-5-5v8" }],
			["path", { "d": "M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5" }],
			["circle", {
				"cx": "13",
				"cy": "12",
				"r": "2"
			}],
			["circle", {
				"cx": "20",
				"cy": "19",
				"r": "2"
			}]
		],
		"git-branch": [
			["path", { "d": "M15 6a9 9 0 0 0-9 9V3" }],
			["circle", {
				"cx": "18",
				"cy": "6",
				"r": "3"
			}],
			["circle", {
				"cx": "6",
				"cy": "18",
				"r": "3"
			}]
		],
		"git-pull-request": [
			["circle", {
				"cx": "18",
				"cy": "18",
				"r": "3"
			}],
			["circle", {
				"cx": "6",
				"cy": "6",
				"r": "3"
			}],
			["path", { "d": "M13 6h3a2 2 0 0 1 2 2v7" }],
			["line", {
				"x1": "6",
				"x2": "6",
				"y1": "9",
				"y2": "21"
			}]
		],
		"git-merge": [
			["circle", {
				"cx": "18",
				"cy": "18",
				"r": "3"
			}],
			["circle", {
				"cx": "6",
				"cy": "6",
				"r": "3"
			}],
			["path", { "d": "M6 21V9a9 9 0 0 0 9 9" }]
		],
		"inbox": [["polyline", { "points": "22 12 16 12 14 15 10 15 8 12 2 12" }], ["path", { "d": "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11" }]],
		"layers": [
			["path", { "d": "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" }],
			["path", { "d": "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" }],
			["path", { "d": "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" }]
		],
		"loader-circle": [["path", { "d": "M21 12a9 9 0 1 1-6.219-8.56" }]],
		"menu": [
			["path", { "d": "M4 5h16" }],
			["path", { "d": "M4 12h16" }],
			["path", { "d": "M4 19h16" }]
		],
		"message-square": [["path", { "d": "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" }]],
		"moon": [["path", { "d": "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" }]],
		"panel-right-close": [
			["rect", {
				"width": "18",
				"height": "18",
				"x": "3",
				"y": "3",
				"rx": "2"
			}],
			["path", { "d": "M15 3v18" }],
			["path", { "d": "m8 9 3 3-3 3" }]
		],
		"panel-right-open": [
			["rect", {
				"width": "18",
				"height": "18",
				"x": "3",
				"y": "3",
				"rx": "2"
			}],
			["path", { "d": "M15 3v18" }],
			["path", { "d": "m10 15-3-3 3-3" }]
		],
		"maximize-2": [
			["path", { "d": "M15 3h6v6" }],
			["path", { "d": "m21 3-7 7" }],
			["path", { "d": "m3 21 7-7" }],
			["path", { "d": "M9 21H3v-6" }]
		],
		"minimize-2": [
			["path", { "d": "m14 10 7-7" }],
			["path", { "d": "M20 10h-6V4" }],
			["path", { "d": "m3 21 7-7" }],
			["path", { "d": "M4 14h6v6" }]
		],
		"panel-left-close": [
			["rect", {
				"width": "18",
				"height": "18",
				"x": "3",
				"y": "3",
				"rx": "2"
			}],
			["path", { "d": "M9 3v18" }],
			["path", { "d": "m16 15-3-3 3-3" }]
		],
		"panel-left-open": [
			["rect", {
				"width": "18",
				"height": "18",
				"x": "3",
				"y": "3",
				"rx": "2"
			}],
			["path", { "d": "M9 3v18" }],
			["path", { "d": "m14 9 3 3-3 3" }]
		],
		"pencil": [["path", { "d": "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" }], ["path", { "d": "m15 5 4 4" }]],
		"pause": [["rect", {
			"x": "14",
			"y": "3",
			"width": "5",
			"height": "18",
			"rx": "1"
		}], ["rect", {
			"x": "5",
			"y": "3",
			"width": "5",
			"height": "18",
			"rx": "1"
		}]],
		"play": [["path", { "d": "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }]],
		"compass": [["circle", {
			"cx": "12",
			"cy": "12",
			"r": "10"
		}], ["path", { "d": "m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36z" }]],
		"grid-plus": [
			["rect", {
				"x": "3",
				"y": "3",
				"width": "7",
				"height": "7",
				"rx": "1"
			}],
			["rect", {
				"x": "14",
				"y": "3",
				"width": "7",
				"height": "7",
				"rx": "1"
			}],
			["rect", {
				"x": "3",
				"y": "14",
				"width": "7",
				"height": "7",
				"rx": "1"
			}],
			["path", { "d": "M14 17.5h7M17.5 14v7" }]
		],
		"columns": [
			["path", { "d": "M6 5v11" }],
			["path", { "d": "M12 5v6" }],
			["path", { "d": "M18 5v14" }]
		],
		"minus": [["path", { "d": "M5 12h14" }]],
		"plus": [["path", { "d": "M5 12h14" }], ["path", { "d": "M12 5v14" }]],
		"radio": [
			["path", { "d": "M16.247 7.761a6 6 0 0 1 0 8.478" }],
			["path", { "d": "M19.075 4.933a10 10 0 0 1 0 14.134" }],
			["path", { "d": "M4.925 19.067a10 10 0 0 1 0-14.134" }],
			["path", { "d": "M7.753 16.239a6 6 0 0 1 0-8.478" }],
			["circle", {
				"cx": "12",
				"cy": "12",
				"r": "2"
			}]
		],
		"route": [
			["path", { "d": "M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15" }],
			["circle", {
				"cx": "18",
				"cy": "19",
				"r": "3"
			}],
			["circle", {
				"cx": "6",
				"cy": "5",
				"r": "3"
			}]
		],
		"search": [["path", { "d": "m21 21-4.34-4.34" }], ["circle", {
			"cx": "11",
			"cy": "11",
			"r": "8"
		}]],
		"settings": [["path", { "d": "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" }], ["circle", {
			"cx": "12",
			"cy": "12",
			"r": "3"
		}]],
		"square": [["rect", {
			"width": "18",
			"height": "18",
			"x": "3",
			"y": "3",
			"rx": "2"
		}]],
		"square-pen": [["path", { "d": "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" }], ["path", { "d": "M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" }]],
		"sun": [
			["circle", {
				"cx": "12",
				"cy": "12",
				"r": "4"
			}],
			["path", { "d": "M12 2v2" }],
			["path", { "d": "M12 20v2" }],
			["path", { "d": "m4.93 4.93 1.41 1.41" }],
			["path", { "d": "m17.66 17.66 1.41 1.41" }],
			["path", { "d": "M2 12h2" }],
			["path", { "d": "M20 12h2" }],
			["path", { "d": "m6.34 17.66-1.41 1.41" }],
			["path", { "d": "m19.07 4.93-1.41 1.41" }]
		],
		"target": [
			["circle", {
				"cx": "12",
				"cy": "12",
				"r": "10"
			}],
			["circle", {
				"cx": "12",
				"cy": "12",
				"r": "6"
			}],
			["circle", {
				"cx": "12",
				"cy": "12",
				"r": "2"
			}]
		],
		"terminal": [["path", { "d": "M12 19h8" }], ["path", { "d": "m4 17 6-6-6-6" }]],
		"undo-2": [["path", { "d": "M9 14 4 9l5-5" }], ["path", { "d": "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11" }]],
		"x": [["path", { "d": "M18 6 6 18" }], ["path", { "d": "m6 6 12 12" }]],
		"link-2": [
			["path", { "d": "M9 17H7A5 5 0 0 1 7 7h2" }],
			["path", { "d": "M15 7h2a5 5 0 1 1 0 10h-2" }],
			["line", {
				"x1": "8",
				"x2": "16",
				"y1": "12",
				"y2": "12"
			}]
		],
		"milestone": [
			["path", { "d": "M12 13v8" }],
			["path", { "d": "M12 3v3" }],
			["path", { "d": "M18.172 6a2 2 0 0 1 1.414.586l2.06 2.06a1.207 1.207 0 0 1 0 1.708l-2.06 2.06a2 2 0 0 1-1.414.586H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z" }]
		],
		"rocket": [
			["path", { "d": "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" }],
			["path", { "d": "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09" }],
			["path", { "d": "M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z" }],
			["path", { "d": "M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05" }]
		]
	};
	// node_modules/clsx/dist/clsx.mjs
	function r(e) {
		var t, f, n = "";
		if ("string" == typeof e || "number" == typeof e) n += e;
		else if ("object" == typeof e) if (Array.isArray(e)) {
			var o = e.length;
			for (t = 0; t < o; t++) e[t] && (f = r(e[t])) && (n && (n += " "), n += f);
		} else for (f in e) e[f] && (n && (n += " "), n += f);
		return n;
	}
	function clsx() {
		for (var e, t, f = 0, n = "", o = arguments.length; f < o; f++) (e = arguments[f]) && (t = r(e)) && (n && (n += " "), n += t);
		return n;
	}
	// node_modules/tailwind-merge/dist/bundle-mjs.mjs
	/**
	* Concatenates two arrays faster than the array spread operator.
	*/
	var concatArrays = (array1, array2) => {
		const combinedArray = new Array(array1.length + array2.length);
		for (let i = 0; i < array1.length; i++) combinedArray[i] = array1[i];
		for (let i = 0; i < array2.length; i++) combinedArray[array1.length + i] = array2[i];
		return combinedArray;
	};
	var createClassValidatorObject = (classGroupId, validator) => ({
		classGroupId,
		validator
	});
	var createClassPartObject = (nextPart = /* @__PURE__ */ new Map(), validators = null, classGroupId) => ({
		nextPart,
		validators,
		classGroupId
	});
	var CLASS_PART_SEPARATOR = "-";
	var EMPTY_CONFLICTS = [];
	var ARBITRARY_PROPERTY_PREFIX = "arbitrary..";
	var createClassGroupUtils = (config) => {
		const classMap = createClassMap(config);
		const { conflictingClassGroups, conflictingClassGroupModifiers } = config;
		const getClassGroupId = (className) => {
			if (className.startsWith("[") && className.endsWith("]")) return getGroupIdForArbitraryProperty(className);
			const classParts = className.split(CLASS_PART_SEPARATOR);
			return getGroupRecursive(classParts, classParts[0] === "" && classParts.length > 1 ? 1 : 0, classMap);
		};
		const getConflictingClassGroupIds = (classGroupId, hasPostfixModifier) => {
			if (hasPostfixModifier) {
				const modifierConflicts = conflictingClassGroupModifiers[classGroupId];
				const baseConflicts = conflictingClassGroups[classGroupId];
				if (modifierConflicts) {
					if (baseConflicts) return concatArrays(baseConflicts, modifierConflicts);
					return modifierConflicts;
				}
				return baseConflicts || EMPTY_CONFLICTS;
			}
			return conflictingClassGroups[classGroupId] || EMPTY_CONFLICTS;
		};
		return {
			getClassGroupId,
			getConflictingClassGroupIds
		};
	};
	var getGroupRecursive = (classParts, startIndex, classPartObject) => {
		if (classParts.length - startIndex === 0) return classPartObject.classGroupId;
		const currentClassPart = classParts[startIndex];
		const nextClassPartObject = classPartObject.nextPart.get(currentClassPart);
		if (nextClassPartObject) {
			const result = getGroupRecursive(classParts, startIndex + 1, nextClassPartObject);
			if (result) return result;
		}
		const validators = classPartObject.validators;
		if (validators === null) return;
		const classRest = startIndex === 0 ? classParts.join(CLASS_PART_SEPARATOR) : classParts.slice(startIndex).join(CLASS_PART_SEPARATOR);
		const validatorsLength = validators.length;
		for (let i = 0; i < validatorsLength; i++) {
			const validatorObj = validators[i];
			if (validatorObj.validator(classRest)) return validatorObj.classGroupId;
		}
	};
	/**
	* Get the class group ID for an arbitrary property.
	*
	* @param className - The class name to get the group ID for. Is expected to be string starting with `[` and ending with `]`.
	*/
	var getGroupIdForArbitraryProperty = (className) => className.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
		const content = className.slice(1, -1);
		const colonIndex = content.indexOf(":");
		const property = content.slice(0, colonIndex);
		return property ? ARBITRARY_PROPERTY_PREFIX + property : void 0;
	})();
	/**
	* Exported for testing only
	*/
	var createClassMap = (config) => {
		const { theme, classGroups } = config;
		return processClassGroups(classGroups, theme);
	};
	var processClassGroups = (classGroups, theme) => {
		const classMap = createClassPartObject();
		for (const classGroupId in classGroups) processClassesRecursively(classGroups[classGroupId], classMap, classGroupId, theme);
		return classMap;
	};
	var processClassesRecursively = (classGroup, classPartObject, classGroupId, theme) => {
		const len = classGroup.length;
		for (let i = 0; i < len; i++) processClassDefinition(classGroup[i], classPartObject, classGroupId, theme);
	};
	var processClassDefinition = (classDefinition, classPartObject, classGroupId, theme) => {
		if (typeof classDefinition === "string") {
			processStringDefinition(classDefinition, classPartObject, classGroupId);
			return;
		}
		if (typeof classDefinition === "function") {
			processFunctionDefinition(classDefinition, classPartObject, classGroupId, theme);
			return;
		}
		processObjectDefinition(classDefinition, classPartObject, classGroupId, theme);
	};
	var processStringDefinition = (classDefinition, classPartObject, classGroupId) => {
		const classPartObjectToEdit = classDefinition === "" ? classPartObject : getPart(classPartObject, classDefinition);
		classPartObjectToEdit.classGroupId = classGroupId;
	};
	var processFunctionDefinition = (classDefinition, classPartObject, classGroupId, theme) => {
		if (isThemeGetter(classDefinition)) {
			processClassesRecursively(classDefinition(theme), classPartObject, classGroupId, theme);
			return;
		}
		if (classPartObject.validators === null) classPartObject.validators = [];
		classPartObject.validators.push(createClassValidatorObject(classGroupId, classDefinition));
	};
	var processObjectDefinition = (classDefinition, classPartObject, classGroupId, theme) => {
		const entries = Object.entries(classDefinition);
		const len = entries.length;
		for (let i = 0; i < len; i++) {
			const [key, value] = entries[i];
			processClassesRecursively(value, getPart(classPartObject, key), classGroupId, theme);
		}
	};
	var getPart = (classPartObject, path) => {
		let current = classPartObject;
		const parts = path.split(CLASS_PART_SEPARATOR);
		const len = parts.length;
		for (let i = 0; i < len; i++) {
			const part = parts[i];
			let next = current.nextPart.get(part);
			if (!next) {
				next = createClassPartObject();
				current.nextPart.set(part, next);
			}
			current = next;
		}
		return current;
	};
	var isThemeGetter = (func) => "isThemeGetter" in func && func.isThemeGetter === true;
	var createLruCache = (maxCacheSize) => {
		if (maxCacheSize < 1) return {
			get: () => void 0,
			set: () => {}
		};
		let cacheSize = 0;
		let cache = Object.create(null);
		let previousCache = Object.create(null);
		const update = (key, value) => {
			cache[key] = value;
			cacheSize++;
			if (cacheSize > maxCacheSize) {
				cacheSize = 0;
				previousCache = cache;
				cache = Object.create(null);
			}
		};
		return {
			get(key) {
				let value = cache[key];
				if (value !== void 0) return value;
				if ((value = previousCache[key]) !== void 0) {
					update(key, value);
					return value;
				}
			},
			set(key, value) {
				if (key in cache) cache[key] = value;
				else update(key, value);
			}
		};
	};
	var IMPORTANT_MODIFIER = "!";
	var MODIFIER_SEPARATOR = ":";
	var EMPTY_MODIFIERS = [];
	var createResultObject = (modifiers, hasImportantModifier, baseClassName, maybePostfixModifierPosition, isExternal) => ({
		modifiers,
		hasImportantModifier,
		baseClassName,
		maybePostfixModifierPosition,
		isExternal
	});
	var createParseClassName = (config) => {
		const { prefix, experimentalParseClassName } = config;
		/**
		* Parse class name into parts.
		*
		* Inspired by `splitAtTopLevelOnly` used in Tailwind CSS
		* @see https://github.com/tailwindlabs/tailwindcss/blob/v3.2.2/src/util/splitAtTopLevelOnly.js
		*/
		let parseClassName = (className) => {
			const modifiers = [];
			let bracketDepth = 0;
			let parenDepth = 0;
			let modifierStart = 0;
			let postfixModifierPosition;
			const len = className.length;
			for (let index = 0; index < len; index++) {
				const currentCharacter = className[index];
				if (bracketDepth === 0 && parenDepth === 0) {
					if (currentCharacter === MODIFIER_SEPARATOR) {
						modifiers.push(className.slice(modifierStart, index));
						modifierStart = index + 1;
						continue;
					}
					if (currentCharacter === "/") {
						postfixModifierPosition = index;
						continue;
					}
				}
				if (currentCharacter === "[") bracketDepth++;
				else if (currentCharacter === "]") bracketDepth--;
				else if (currentCharacter === "(") parenDepth++;
				else if (currentCharacter === ")") parenDepth--;
				else if (currentCharacter === "\\") index++;
				else if (currentCharacter === "\"" || currentCharacter === "'") while (++index < len) {
					const quotedCharacter = className[index];
					if (quotedCharacter === "\\") index++;
					else if (quotedCharacter === currentCharacter) break;
				}
			}
			const baseClassNameWithImportantModifier = modifiers.length === 0 ? className : className.slice(modifierStart);
			let baseClassName = baseClassNameWithImportantModifier;
			let hasImportantModifier = false;
			if (baseClassNameWithImportantModifier.endsWith(IMPORTANT_MODIFIER)) {
				baseClassName = baseClassNameWithImportantModifier.slice(0, -1);
				hasImportantModifier = true;
			} else if (
			/**
			* In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
			* @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
			*/
			baseClassNameWithImportantModifier.startsWith(IMPORTANT_MODIFIER)) {
				baseClassName = baseClassNameWithImportantModifier.slice(1);
				hasImportantModifier = true;
			}
			const importantModifierOffset = hasImportantModifier && baseClassNameWithImportantModifier.startsWith(IMPORTANT_MODIFIER) ? 1 : 0;
			const maybePostfixModifierPosition = postfixModifierPosition && postfixModifierPosition > modifierStart ? postfixModifierPosition - modifierStart - importantModifierOffset : void 0;
			return createResultObject(modifiers, hasImportantModifier, baseClassName, maybePostfixModifierPosition);
		};
		if (prefix) {
			const fullPrefix = prefix + MODIFIER_SEPARATOR;
			const parseClassNameOriginal = parseClassName;
			parseClassName = (className) => className.startsWith(fullPrefix) ? parseClassNameOriginal(className.slice(fullPrefix.length)) : createResultObject(EMPTY_MODIFIERS, false, className, void 0, true);
		}
		if (experimentalParseClassName) {
			const parseClassNameOriginal = parseClassName;
			parseClassName = (className) => experimentalParseClassName({
				className,
				parseClassName: parseClassNameOriginal
			});
		}
		return parseClassName;
	};
	/**
	* Sorts modifiers according to following schema:
	* - Predefined modifiers are sorted alphabetically
	* - When an arbitrary variant appears, it must be preserved which modifiers are before and after it
	*/
	var createSortModifiers = (config) => {
		const modifierWeights = /* @__PURE__ */ new Map();
		config.orderSensitiveModifiers.forEach((mod, index) => {
			modifierWeights.set(mod, 1e6 + index);
		});
		return (modifiers) => {
			const result = [];
			let currentSegment = [];
			for (let i = 0; i < modifiers.length; i++) {
				const modifier = modifiers[i];
				const isArbitrary = modifier[0] === "[";
				const isOrderSensitive = modifierWeights.has(modifier);
				if (isArbitrary || isOrderSensitive) {
					if (currentSegment.length > 0) {
						currentSegment.sort();
						result.push(...currentSegment);
						currentSegment = [];
					}
					result.push(modifier);
				} else currentSegment.push(modifier);
			}
			if (currentSegment.length > 0) {
				currentSegment.sort();
				result.push(...currentSegment);
			}
			return result;
		};
	};
	var createConfigUtils = (config) => ({
		cache: createLruCache(config.cacheSize),
		parseClassName: createParseClassName(config),
		sortModifiers: createSortModifiers(config),
		postfixLookupClassGroupIds: createPostfixLookupClassGroupIds(config),
		...createClassGroupUtils(config)
	});
	var createPostfixLookupClassGroupIds = (config) => {
		const lookup = Object.create(null);
		const classGroupIds = config.postfixLookupClassGroups;
		if (classGroupIds) for (let i = 0; i < classGroupIds.length; i++) lookup[classGroupIds[i]] = true;
		return lookup;
	};
	var SPLIT_CLASSES_REGEX = /\s+/;
	var mergeClassList = (classList, configUtils) => {
		const { parseClassName, getClassGroupId, getConflictingClassGroupIds, sortModifiers, postfixLookupClassGroupIds } = configUtils;
		/**
		* Set of classGroupIds in following format:
		* `{importantModifier}{variantModifiers}{classGroupId}`
		* @example 'float'
		* @example 'hover:focus:bg-color'
		* @example 'md:!pr'
		*/
		const classGroupsInConflict = [];
		const classNames = classList.trim().split(SPLIT_CLASSES_REGEX);
		let result = "";
		for (let index = classNames.length - 1; index >= 0; index -= 1) {
			const originalClassName = classNames[index];
			const { isExternal, modifiers, hasImportantModifier, baseClassName, maybePostfixModifierPosition } = parseClassName(originalClassName);
			if (isExternal) {
				result = originalClassName + (result.length > 0 ? " " + result : result);
				continue;
			}
			let hasPostfixModifier = !!maybePostfixModifierPosition;
			let classGroupId;
			if (hasPostfixModifier) {
				classGroupId = getClassGroupId(baseClassName.substring(0, maybePostfixModifierPosition));
				const classGroupIdWithPostfix = classGroupId && postfixLookupClassGroupIds[classGroupId] ? getClassGroupId(baseClassName) : void 0;
				if (classGroupIdWithPostfix && classGroupIdWithPostfix !== classGroupId) {
					classGroupId = classGroupIdWithPostfix;
					hasPostfixModifier = false;
				}
			} else classGroupId = getClassGroupId(baseClassName);
			if (!classGroupId) {
				if (!hasPostfixModifier) {
					result = originalClassName + (result.length > 0 ? " " + result : result);
					continue;
				}
				classGroupId = getClassGroupId(baseClassName);
				if (!classGroupId) {
					result = originalClassName + (result.length > 0 ? " " + result : result);
					continue;
				}
				hasPostfixModifier = false;
			}
			const variantModifier = modifiers.length === 0 ? "" : modifiers.length === 1 ? modifiers[0] : sortModifiers(modifiers).join(":");
			const modifierId = hasImportantModifier ? variantModifier + IMPORTANT_MODIFIER : variantModifier;
			const classId = modifierId + classGroupId;
			if (classGroupsInConflict.indexOf(classId) > -1) continue;
			classGroupsInConflict.push(classId);
			const conflictGroups = getConflictingClassGroupIds(classGroupId, hasPostfixModifier);
			for (let i = 0; i < conflictGroups.length; ++i) {
				const group = conflictGroups[i];
				classGroupsInConflict.push(modifierId + group);
			}
			result = originalClassName + (result.length > 0 ? " " + result : result);
		}
		return result;
	};
	/**
	* The code in this file is copied from https://github.com/lukeed/clsx and modified to suit the needs of tailwind-merge better.
	*
	* Specifically:
	* - Runtime code from https://github.com/lukeed/clsx/blob/v1.2.1/src/index.js
	* - TypeScript types from https://github.com/lukeed/clsx/blob/v1.2.1/clsx.d.ts
	*
	* Original code has MIT license: Copyright (c) Luke Edwards <luke.edwards05@gmail.com> (lukeed.com)
	*/
	var twJoin = (...classLists) => {
		let index = 0;
		let argument;
		let resolvedValue;
		let string = "";
		while (index < classLists.length) if (argument = classLists[index++]) {
			if (resolvedValue = toValue(argument)) {
				string && (string += " ");
				string += resolvedValue;
			}
		}
		return string;
	};
	var toValue = (mix) => {
		if (typeof mix === "string") return mix;
		let resolvedValue;
		let string = "";
		for (let k = 0; k < mix.length; k++) if (mix[k]) {
			if (resolvedValue = toValue(mix[k])) {
				string && (string += " ");
				string += resolvedValue;
			}
		}
		return string;
	};
	var createTailwindMerge = (createConfigFirst, ...createConfigRest) => {
		let configUtils;
		let cacheGet;
		let cacheSet;
		let functionToCall;
		const initTailwindMerge = (classList) => {
			configUtils = createConfigUtils(createConfigRest.reduce((previousConfig, createConfigCurrent) => createConfigCurrent(previousConfig), createConfigFirst()));
			cacheGet = configUtils.cache.get;
			cacheSet = configUtils.cache.set;
			functionToCall = tailwindMerge;
			return tailwindMerge(classList);
		};
		const tailwindMerge = (classList) => {
			const cachedResult = cacheGet(classList);
			if (cachedResult) return cachedResult;
			const result = mergeClassList(classList, configUtils);
			cacheSet(classList, result);
			return result;
		};
		functionToCall = initTailwindMerge;
		return (...args) => functionToCall(twJoin(...args));
	};
	var fallbackThemeArr = [];
	var fromTheme = (key) => {
		const themeGetter = (theme) => theme[key] || fallbackThemeArr;
		themeGetter.isThemeGetter = true;
		themeGetter.themeKey = key;
		return themeGetter;
	};
	var arbitraryValueRegex = /^\[(?:(\w[\w-]*):)?(.+)\]$/i;
	var arbitraryVariableRegex = /^\((?:(\w[\w-]*):)?(.+)\)$/i;
	var fractionRegex = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/;
	var tshirtUnitRegex = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/;
	var lengthUnitRegex = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/;
	var fontRelativeLengthRegex = /^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:r?ic|r(?:cap|ch|ex))$/;
	var colorFunctionRegex = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i;
	var maskPositionRegex = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i;
	var shadowRegex = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/;
	var imageRegex = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/;
	var isFraction = (value) => fractionRegex.test(value);
	var isNumber = (value) => !!value && !Number.isNaN(Number(value));
	var isInteger = (value) => !!value && Number.isInteger(Number(value));
	var isPercent = (value) => value.endsWith("%") && isNumber(value.slice(0, -1));
	var isTshirtSize = (value) => tshirtUnitRegex.test(value);
	var isAny = () => true;
	var isLengthOnly = (value) => (lengthUnitRegex.test(value) || fontRelativeLengthRegex.test(value)) && !colorFunctionRegex.test(value);
	var isMaskPosition = (value) => maskPositionRegex.test(value) && !colorFunctionRegex.test(value);
	var isNever = () => false;
	var isShadow = (value) => shadowRegex.test(value);
	var isImage = (value) => imageRegex.test(value);
	var isAnyNonArbitrary = (value) => !isArbitraryValue(value) && !isArbitraryVariable(value);
	var isNamedContainerQuery = (value) => value.startsWith("@container") && (value[10] === "/" && value[11] !== void 0 || value[11] === "s" && value[16] !== void 0 && value.startsWith("-size/", 10) || value[11] === "n" && value[18] !== void 0 && value.startsWith("-normal/", 10));
	var isArbitrarySize = (value) => getIsArbitraryValue(value, isLabelSize, isNever);
	var isArbitraryValue = (value) => arbitraryValueRegex.test(value);
	var isArbitraryLength = (value) => getIsArbitraryValue(value, isLabelLength, isLengthOnly);
	var isArbitraryMaskPosition = (value) => getIsArbitraryValue(value, isLabelMaskPosition, isMaskPosition);
	var isArbitraryNumber = (value) => getIsArbitraryValue(value, isLabelNumber, isNumber);
	var isArbitraryWeight = (value) => getIsArbitraryValue(value, isLabelWeight, isAny);
	var isArbitraryFamilyName = (value) => getIsArbitraryValue(value, isLabelFamilyName, isNever);
	var isArbitraryPosition = (value) => getIsArbitraryValue(value, isLabelPosition, isNever);
	var isArbitraryImage = (value) => getIsArbitraryValue(value, isLabelImage, isImage);
	var isArbitraryShadow = (value) => getIsArbitraryValue(value, isLabelShadow, isShadow);
	var isArbitraryVariable = (value) => arbitraryVariableRegex.test(value);
	var isArbitraryVariableLength = (value) => getIsArbitraryVariable(value, isLabelLength);
	var isArbitraryVariableMaskPosition = (value) => getIsArbitraryVariable(value, isLabelMaskPosition, true);
	var isArbitraryVariableFamilyName = (value) => getIsArbitraryVariable(value, isLabelFamilyName);
	var isArbitraryVariablePosition = (value) => getIsArbitraryVariable(value, isLabelPosition);
	var isArbitraryVariableSize = (value) => getIsArbitraryVariable(value, isLabelSize);
	var isArbitraryVariableImage = (value) => getIsArbitraryVariable(value, isLabelImage);
	var isArbitraryVariableShadow = (value) => getIsArbitraryVariable(value, isLabelShadow, true);
	var isArbitraryVariableWeight = (value) => getIsArbitraryVariable(value, isLabelWeight, true);
	var getIsArbitraryValue = (value, testLabel, testValue) => {
		const result = arbitraryValueRegex.exec(value);
		if (result) {
			if (result[1]) return testLabel(result[1]);
			return testValue(result[2]);
		}
		return false;
	};
	var getIsArbitraryVariable = (value, testLabel, shouldMatchNoLabel = false) => {
		const result = arbitraryVariableRegex.exec(value);
		if (result) {
			if (result[1]) return testLabel(result[1]);
			return shouldMatchNoLabel;
		}
		return false;
	};
	var isLabelPosition = (label) => label === "position" || label === "percentage";
	var isLabelImage = (label) => label === "image" || label === "url";
	var isLabelSize = (label) => label === "length" || label === "size" || label === "bg-size";
	var isLabelLength = (label) => label === "length";
	var isLabelMaskPosition = (label) => label !== "color";
	var isLabelNumber = (label) => label === "number";
	var isLabelFamilyName = (label) => label === "family-name";
	var isLabelWeight = (label) => label === "number" || label === "weight";
	var isLabelShadow = (label) => label === "shadow";
	var getDefaultConfig = () => {
		/**
		* Theme getters for theme variable namespaces
		* @see https://tailwindcss.com/docs/theme#theme-variable-namespaces
		*/
		const themeColor = fromTheme("color");
		const themeFont = fromTheme("font");
		const themeText = fromTheme("text");
		const themeFontWeight = fromTheme("font-weight");
		const themeTracking = fromTheme("tracking");
		const themeLeading = fromTheme("leading");
		const themeBreakpoint = fromTheme("breakpoint");
		const themeContainer = fromTheme("container");
		const themeSpacing = fromTheme("spacing");
		const themeRadius = fromTheme("radius");
		const themeShadow = fromTheme("shadow");
		const themeInsetShadow = fromTheme("inset-shadow");
		const themeTextShadow = fromTheme("text-shadow");
		const themeDropShadow = fromTheme("drop-shadow");
		const themeBlur = fromTheme("blur");
		const themePerspective = fromTheme("perspective");
		const themeAspect = fromTheme("aspect");
		const themeEase = fromTheme("ease");
		const themeAnimate = fromTheme("animate");
		/**
		* Helpers to avoid repeating the same scales
		*
		* We use functions that create a new array every time they're called instead of static arrays.
		* This ensures that users who modify any scale by mutating the array (e.g. with `array.push(element)`) don't accidentally mutate arrays in other parts of the config.
		*/
		const scaleBreak = () => [
			"auto",
			"avoid",
			"all",
			"avoid-page",
			"page",
			"left",
			"right",
			"column"
		];
		const scalePosition = () => [
			"center",
			"top",
			"bottom",
			"left",
			"right",
			"top-left",
			"left-top",
			"top-right",
			"right-top",
			"bottom-right",
			"right-bottom",
			"bottom-left",
			"left-bottom"
		];
		const scalePositionWithArbitrary = () => [
			...scalePosition(),
			isArbitraryVariable,
			isArbitraryValue
		];
		const scaleOverflow = () => [
			"auto",
			"hidden",
			"clip",
			"visible",
			"scroll"
		];
		const scaleOverscroll = () => [
			"auto",
			"contain",
			"none"
		];
		const scaleUnambiguousSpacing = () => [
			isArbitraryVariable,
			isArbitraryValue,
			themeSpacing
		];
		const scaleInset = () => [
			isFraction,
			"full",
			"auto",
			...scaleUnambiguousSpacing()
		];
		const scaleGridTemplateColsRows = () => [
			isInteger,
			"none",
			"subgrid",
			isArbitraryVariable,
			isArbitraryValue
		];
		const scaleGridColRowStartAndEnd = () => [
			"auto",
			{ span: [
				"full",
				isInteger,
				isArbitraryVariable,
				isArbitraryValue
			] },
			isInteger,
			isArbitraryVariable,
			isArbitraryValue
		];
		const scaleGridColRowStartOrEnd = () => [
			isInteger,
			"auto",
			isArbitraryVariable,
			isArbitraryValue
		];
		const scaleGridAutoColsRows = () => [
			"auto",
			"min",
			"max",
			"fr",
			isNumber,
			isArbitraryVariable,
			isArbitraryValue
		];
		const scaleAlignPrimaryAxis = () => [
			"start",
			"end",
			"center",
			"between",
			"around",
			"evenly",
			"stretch",
			"baseline",
			"center-safe",
			"end-safe"
		];
		const scaleAlignSecondaryAxis = () => [
			"start",
			"end",
			"center",
			"stretch",
			"center-safe",
			"end-safe"
		];
		const scaleMargin = () => ["auto", ...scaleUnambiguousSpacing()];
		const scaleSizing = () => [
			isFraction,
			"auto",
			"full",
			"dvw",
			"dvh",
			"lvw",
			"lvh",
			"svw",
			"svh",
			"min",
			"max",
			"fit",
			...scaleUnambiguousSpacing()
		];
		const scaleSizingInline = () => [
			themeContainer,
			isFraction,
			"screen",
			"full",
			"dvw",
			"lvw",
			"svw",
			"min",
			"max",
			"fit",
			...scaleUnambiguousSpacing()
		];
		const scaleSizingBlock = () => [
			isFraction,
			"screen",
			"full",
			"lh",
			"dvh",
			"lvh",
			"svh",
			"min",
			"max",
			"fit",
			...scaleUnambiguousSpacing()
		];
		const scaleColor = () => [
			themeColor,
			isArbitraryVariable,
			isArbitraryValue
		];
		const scaleBgPosition = () => [
			...scalePosition(),
			isArbitraryVariablePosition,
			isArbitraryPosition,
			{ position: [isArbitraryVariable, isArbitraryValue] }
		];
		const scaleBgRepeat = () => ["no-repeat", { repeat: [
			"",
			"x",
			"y",
			"space",
			"round"
		] }];
		const scaleBgSize = () => [
			"auto",
			"cover",
			"contain",
			isArbitraryVariableSize,
			isArbitrarySize,
			{ size: [isArbitraryVariable, isArbitraryValue] }
		];
		const scaleGradientStopPosition = () => [
			isPercent,
			isArbitraryVariableLength,
			isArbitraryLength
		];
		const scaleRadius = () => [
			"",
			"none",
			"full",
			themeRadius,
			isArbitraryVariable,
			isArbitraryValue
		];
		const scaleBorderWidth = () => [
			"",
			isNumber,
			isArbitraryVariableLength,
			isArbitraryLength
		];
		const scaleLineStyle = () => [
			"solid",
			"dashed",
			"dotted",
			"double"
		];
		const scaleBlendMode = () => [
			"normal",
			"multiply",
			"screen",
			"overlay",
			"darken",
			"lighten",
			"color-dodge",
			"color-burn",
			"hard-light",
			"soft-light",
			"difference",
			"exclusion",
			"hue",
			"saturation",
			"color",
			"luminosity"
		];
		const scaleMaskImagePosition = () => [
			isNumber,
			isPercent,
			isArbitraryVariableMaskPosition,
			isArbitraryMaskPosition
		];
		const scaleBlur = () => [
			"",
			"none",
			themeBlur,
			isArbitraryVariable,
			isArbitraryValue
		];
		const scaleRotate = () => [
			"none",
			isNumber,
			isArbitraryVariable,
			isArbitraryValue
		];
		const scaleScale = () => [
			"none",
			isNumber,
			isArbitraryVariable,
			isArbitraryValue
		];
		const scaleSkew = () => [
			isNumber,
			isArbitraryVariable,
			isArbitraryValue
		];
		const scaleTranslate = () => [
			isFraction,
			"full",
			...scaleUnambiguousSpacing()
		];
		return {
			cacheSize: 500,
			theme: {
				animate: [
					"spin",
					"ping",
					"pulse",
					"bounce"
				],
				aspect: ["video"],
				blur: [isTshirtSize],
				breakpoint: [isTshirtSize],
				color: [isAny],
				container: [isTshirtSize],
				"drop-shadow": [isTshirtSize],
				ease: [
					"in",
					"out",
					"in-out"
				],
				font: [isAnyNonArbitrary],
				"font-weight": [
					"thin",
					"extralight",
					"light",
					"normal",
					"medium",
					"semibold",
					"bold",
					"extrabold",
					"black"
				],
				"inset-shadow": [isTshirtSize],
				leading: [
					"none",
					"tight",
					"snug",
					"normal",
					"relaxed",
					"loose"
				],
				perspective: [
					"dramatic",
					"near",
					"normal",
					"midrange",
					"distant",
					"none"
				],
				radius: [isTshirtSize],
				shadow: [isTshirtSize],
				spacing: ["px", isNumber],
				text: [isTshirtSize],
				"text-shadow": [isTshirtSize],
				tracking: [
					"tighter",
					"tight",
					"normal",
					"wide",
					"wider",
					"widest"
				]
			},
			classGroups: {
				/**
				* Aspect Ratio
				* @see https://tailwindcss.com/docs/aspect-ratio
				*/
				aspect: [{ aspect: [
					"auto",
					"square",
					isFraction,
					isArbitraryValue,
					isArbitraryVariable,
					themeAspect
				] }],
				/**
				* Container
				* @see https://tailwindcss.com/docs/container
				* @deprecated since Tailwind CSS v4.0.0
				*/
				container: ["container"],
				/**
				* Container Type
				* @see https://tailwindcss.com/docs/responsive-design#container-queries
				*/
				"container-type": [{ "@container": [
					"",
					"normal",
					"size",
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Container Name
				* @see https://tailwindcss.com/docs/responsive-design#named-containers
				*/
				"container-named": [isNamedContainerQuery],
				/**
				* Columns
				* @see https://tailwindcss.com/docs/columns
				*/
				columns: [{ columns: [
					isNumber,
					"auto",
					isArbitraryValue,
					isArbitraryVariable,
					themeContainer
				] }],
				/**
				* Break After
				* @see https://tailwindcss.com/docs/break-after
				*/
				"break-after": [{ "break-after": scaleBreak() }],
				/**
				* Break Before
				* @see https://tailwindcss.com/docs/break-before
				*/
				"break-before": [{ "break-before": scaleBreak() }],
				/**
				* Break Inside
				* @see https://tailwindcss.com/docs/break-inside
				*/
				"break-inside": [{ "break-inside": [
					"auto",
					"avoid",
					"avoid-page",
					"avoid-column"
				] }],
				/**
				* Box Decoration Break
				* @see https://tailwindcss.com/docs/box-decoration-break
				*/
				"box-decoration": [{ "box-decoration": ["slice", "clone"] }],
				/**
				* Box Sizing
				* @see https://tailwindcss.com/docs/box-sizing
				*/
				box: [{ box: ["border", "content"] }],
				/**
				* Display
				* @see https://tailwindcss.com/docs/display
				*/
				display: [
					"block",
					"inline-block",
					"inline",
					"flex",
					"inline-flex",
					"table",
					"inline-table",
					"table-caption",
					"table-cell",
					"table-column",
					"table-column-group",
					"table-footer-group",
					"table-header-group",
					"table-row-group",
					"table-row",
					"flow-root",
					"grid",
					"inline-grid",
					"contents",
					"list-item",
					"hidden"
				],
				/**
				* Screen Reader Only
				* @see https://tailwindcss.com/docs/display#screen-reader-only
				*/
				sr: ["sr-only"],
				/**
				* Not Screen Reader Only
				* @see https://tailwindcss.com/docs/display#screen-reader-only
				*/
				"not-sr": ["not-sr-only"],
				/**
				* Floats
				* @see https://tailwindcss.com/docs/float
				*/
				float: [{ float: [
					"right",
					"left",
					"none",
					"start",
					"end"
				] }],
				/**
				* Clear
				* @see https://tailwindcss.com/docs/clear
				*/
				clear: [{ clear: [
					"left",
					"right",
					"both",
					"none",
					"start",
					"end"
				] }],
				/**
				* Isolation
				* @see https://tailwindcss.com/docs/isolation
				*/
				isolation: ["isolate", "isolation-auto"],
				/**
				* Contain
				* @see https://github.com/tailwindlabs/tailwindcss/pull/12993
				*/
				contain: [{ contain: [
					"none",
					"content",
					"strict",
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Contain Size
				* @see https://github.com/tailwindlabs/tailwindcss/pull/12993
				*/
				"contain-size": [{ contain: ["size", "inline-size"] }],
				/**
				* Contain Layout
				* @see https://github.com/tailwindlabs/tailwindcss/pull/12993
				*/
				"contain-layout": ["contain-layout"],
				/**
				* Contain Paint
				* @see https://github.com/tailwindlabs/tailwindcss/pull/12993
				*/
				"contain-paint": ["contain-paint"],
				/**
				* Contain Style
				* @see https://github.com/tailwindlabs/tailwindcss/pull/12993
				*/
				"contain-style": ["contain-style"],
				/**
				* Object Fit
				* @see https://tailwindcss.com/docs/object-fit
				*/
				"object-fit": [{ object: [
					"contain",
					"cover",
					"fill",
					"none",
					"scale-down"
				] }],
				/**
				* Object Position
				* @see https://tailwindcss.com/docs/object-position
				*/
				"object-position": [{ object: scalePositionWithArbitrary() }],
				/**
				* Overflow
				* @see https://tailwindcss.com/docs/overflow
				*/
				overflow: [{ overflow: scaleOverflow() }],
				/**
				* Overflow X
				* @see https://tailwindcss.com/docs/overflow
				*/
				"overflow-x": [{ "overflow-x": scaleOverflow() }],
				/**
				* Overflow Y
				* @see https://tailwindcss.com/docs/overflow
				*/
				"overflow-y": [{ "overflow-y": scaleOverflow() }],
				/**
				* Overscroll Behavior
				* @see https://tailwindcss.com/docs/overscroll-behavior
				*/
				overscroll: [{ overscroll: scaleOverscroll() }],
				/**
				* Overscroll Behavior X
				* @see https://tailwindcss.com/docs/overscroll-behavior
				*/
				"overscroll-x": [{ "overscroll-x": scaleOverscroll() }],
				/**
				* Overscroll Behavior Y
				* @see https://tailwindcss.com/docs/overscroll-behavior
				*/
				"overscroll-y": [{ "overscroll-y": scaleOverscroll() }],
				/**
				* Position
				* @see https://tailwindcss.com/docs/position
				*/
				position: [
					"static",
					"fixed",
					"absolute",
					"relative",
					"sticky"
				],
				/**
				* Inset
				* @see https://tailwindcss.com/docs/top-right-bottom-left
				*/
				inset: [{ inset: scaleInset() }],
				/**
				* Inset Inline
				* @see https://tailwindcss.com/docs/top-right-bottom-left
				*/
				"inset-x": [{ "inset-x": scaleInset() }],
				/**
				* Inset Block
				* @see https://tailwindcss.com/docs/top-right-bottom-left
				*/
				"inset-y": [{ "inset-y": scaleInset() }],
				/**
				* Inset Inline Start
				* @see https://tailwindcss.com/docs/top-right-bottom-left
				* @todo class group will be renamed to `inset-s` in next major release
				*/
				start: [{
					"inset-s": scaleInset(),
					/**
					* @deprecated since Tailwind CSS v4.2.0 in favor of `inset-s-*` utilities.
					* @see https://github.com/tailwindlabs/tailwindcss/pull/19613
					*/
					start: scaleInset()
				}],
				/**
				* Inset Inline End
				* @see https://tailwindcss.com/docs/top-right-bottom-left
				* @todo class group will be renamed to `inset-e` in next major release
				*/
				end: [{
					"inset-e": scaleInset(),
					/**
					* @deprecated since Tailwind CSS v4.2.0 in favor of `inset-e-*` utilities.
					* @see https://github.com/tailwindlabs/tailwindcss/pull/19613
					*/
					end: scaleInset()
				}],
				/**
				* Inset Block Start
				* @see https://tailwindcss.com/docs/top-right-bottom-left
				*/
				"inset-bs": [{ "inset-bs": scaleInset() }],
				/**
				* Inset Block End
				* @see https://tailwindcss.com/docs/top-right-bottom-left
				*/
				"inset-be": [{ "inset-be": scaleInset() }],
				/**
				* Top
				* @see https://tailwindcss.com/docs/top-right-bottom-left
				*/
				top: [{ top: scaleInset() }],
				/**
				* Right
				* @see https://tailwindcss.com/docs/top-right-bottom-left
				*/
				right: [{ right: scaleInset() }],
				/**
				* Bottom
				* @see https://tailwindcss.com/docs/top-right-bottom-left
				*/
				bottom: [{ bottom: scaleInset() }],
				/**
				* Left
				* @see https://tailwindcss.com/docs/top-right-bottom-left
				*/
				left: [{ left: scaleInset() }],
				/**
				* Visibility
				* @see https://tailwindcss.com/docs/visibility
				*/
				visibility: [
					"visible",
					"invisible",
					"collapse"
				],
				/**
				* Z-Index
				* @see https://tailwindcss.com/docs/z-index
				*/
				z: [{ z: [
					isInteger,
					"auto",
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Flex Basis
				* @see https://tailwindcss.com/docs/flex-basis
				*/
				basis: [{ basis: [
					isFraction,
					"full",
					"auto",
					themeContainer,
					...scaleUnambiguousSpacing()
				] }],
				/**
				* Flex Direction
				* @see https://tailwindcss.com/docs/flex-direction
				*/
				"flex-direction": [{ flex: [
					"row",
					"row-reverse",
					"col",
					"col-reverse"
				] }],
				/**
				* Flex Wrap
				* @see https://tailwindcss.com/docs/flex-wrap
				*/
				"flex-wrap": [{ flex: [
					"nowrap",
					"wrap",
					"wrap-reverse"
				] }],
				/**
				* Flex
				* @see https://tailwindcss.com/docs/flex
				*/
				flex: [{ flex: [
					isNumber,
					isFraction,
					"auto",
					"initial",
					"none",
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Flex Grow
				* @see https://tailwindcss.com/docs/flex-grow
				*/
				grow: [{ grow: [
					"",
					isNumber,
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Flex Shrink
				* @see https://tailwindcss.com/docs/flex-shrink
				*/
				shrink: [{ shrink: [
					"",
					isNumber,
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Order
				* @see https://tailwindcss.com/docs/order
				*/
				order: [{ order: [
					isInteger,
					"first",
					"last",
					"none",
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Grid Template Columns
				* @see https://tailwindcss.com/docs/grid-template-columns
				*/
				"grid-cols": [{ "grid-cols": scaleGridTemplateColsRows() }],
				/**
				* Grid Column Start / End
				* @see https://tailwindcss.com/docs/grid-column
				*/
				"col-start-end": [{ col: scaleGridColRowStartAndEnd() }],
				/**
				* Grid Column Start
				* @see https://tailwindcss.com/docs/grid-column
				*/
				"col-start": [{ "col-start": scaleGridColRowStartOrEnd() }],
				/**
				* Grid Column End
				* @see https://tailwindcss.com/docs/grid-column
				*/
				"col-end": [{ "col-end": scaleGridColRowStartOrEnd() }],
				/**
				* Grid Template Rows
				* @see https://tailwindcss.com/docs/grid-template-rows
				*/
				"grid-rows": [{ "grid-rows": scaleGridTemplateColsRows() }],
				/**
				* Grid Row Start / End
				* @see https://tailwindcss.com/docs/grid-row
				*/
				"row-start-end": [{ row: scaleGridColRowStartAndEnd() }],
				/**
				* Grid Row Start
				* @see https://tailwindcss.com/docs/grid-row
				*/
				"row-start": [{ "row-start": scaleGridColRowStartOrEnd() }],
				/**
				* Grid Row End
				* @see https://tailwindcss.com/docs/grid-row
				*/
				"row-end": [{ "row-end": scaleGridColRowStartOrEnd() }],
				/**
				* Grid Auto Flow
				* @see https://tailwindcss.com/docs/grid-auto-flow
				*/
				"grid-flow": [{ "grid-flow": [
					"row",
					"col",
					"dense",
					"row-dense",
					"col-dense"
				] }],
				/**
				* Grid Auto Columns
				* @see https://tailwindcss.com/docs/grid-auto-columns
				*/
				"auto-cols": [{ "auto-cols": scaleGridAutoColsRows() }],
				/**
				* Grid Auto Rows
				* @see https://tailwindcss.com/docs/grid-auto-rows
				*/
				"auto-rows": [{ "auto-rows": scaleGridAutoColsRows() }],
				/**
				* Gap
				* @see https://tailwindcss.com/docs/gap
				*/
				gap: [{ gap: scaleUnambiguousSpacing() }],
				/**
				* Gap X
				* @see https://tailwindcss.com/docs/gap
				*/
				"gap-x": [{ "gap-x": scaleUnambiguousSpacing() }],
				/**
				* Gap Y
				* @see https://tailwindcss.com/docs/gap
				*/
				"gap-y": [{ "gap-y": scaleUnambiguousSpacing() }],
				/**
				* Justify Content
				* @see https://tailwindcss.com/docs/justify-content
				*/
				"justify-content": [{ justify: [...scaleAlignPrimaryAxis(), "normal"] }],
				/**
				* Justify Items
				* @see https://tailwindcss.com/docs/justify-items
				*/
				"justify-items": [{ "justify-items": [...scaleAlignSecondaryAxis(), "normal"] }],
				/**
				* Justify Self
				* @see https://tailwindcss.com/docs/justify-self
				*/
				"justify-self": [{ "justify-self": ["auto", ...scaleAlignSecondaryAxis()] }],
				/**
				* Align Content
				* @see https://tailwindcss.com/docs/align-content
				*/
				"align-content": [{ content: ["normal", ...scaleAlignPrimaryAxis()] }],
				/**
				* Align Items
				* @see https://tailwindcss.com/docs/align-items
				*/
				"align-items": [{ items: [...scaleAlignSecondaryAxis(), { baseline: ["", "last"] }] }],
				/**
				* Align Self
				* @see https://tailwindcss.com/docs/align-self
				*/
				"align-self": [{ self: [
					"auto",
					...scaleAlignSecondaryAxis(),
					{ baseline: ["", "last"] }
				] }],
				/**
				* Place Content
				* @see https://tailwindcss.com/docs/place-content
				*/
				"place-content": [{ "place-content": scaleAlignPrimaryAxis() }],
				/**
				* Place Items
				* @see https://tailwindcss.com/docs/place-items
				*/
				"place-items": [{ "place-items": [...scaleAlignSecondaryAxis(), "baseline"] }],
				/**
				* Place Self
				* @see https://tailwindcss.com/docs/place-self
				*/
				"place-self": [{ "place-self": ["auto", ...scaleAlignSecondaryAxis()] }],
				/**
				* Padding
				* @see https://tailwindcss.com/docs/padding
				*/
				p: [{ p: scaleUnambiguousSpacing() }],
				/**
				* Padding Inline
				* @see https://tailwindcss.com/docs/padding
				*/
				px: [{ px: scaleUnambiguousSpacing() }],
				/**
				* Padding Block
				* @see https://tailwindcss.com/docs/padding
				*/
				py: [{ py: scaleUnambiguousSpacing() }],
				/**
				* Padding Inline Start
				* @see https://tailwindcss.com/docs/padding
				*/
				ps: [{ ps: scaleUnambiguousSpacing() }],
				/**
				* Padding Inline End
				* @see https://tailwindcss.com/docs/padding
				*/
				pe: [{ pe: scaleUnambiguousSpacing() }],
				/**
				* Padding Block Start
				* @see https://tailwindcss.com/docs/padding
				*/
				pbs: [{ pbs: scaleUnambiguousSpacing() }],
				/**
				* Padding Block End
				* @see https://tailwindcss.com/docs/padding
				*/
				pbe: [{ pbe: scaleUnambiguousSpacing() }],
				/**
				* Padding Top
				* @see https://tailwindcss.com/docs/padding
				*/
				pt: [{ pt: scaleUnambiguousSpacing() }],
				/**
				* Padding Right
				* @see https://tailwindcss.com/docs/padding
				*/
				pr: [{ pr: scaleUnambiguousSpacing() }],
				/**
				* Padding Bottom
				* @see https://tailwindcss.com/docs/padding
				*/
				pb: [{ pb: scaleUnambiguousSpacing() }],
				/**
				* Padding Left
				* @see https://tailwindcss.com/docs/padding
				*/
				pl: [{ pl: scaleUnambiguousSpacing() }],
				/**
				* Margin
				* @see https://tailwindcss.com/docs/margin
				*/
				m: [{ m: scaleMargin() }],
				/**
				* Margin Inline
				* @see https://tailwindcss.com/docs/margin
				*/
				mx: [{ mx: scaleMargin() }],
				/**
				* Margin Block
				* @see https://tailwindcss.com/docs/margin
				*/
				my: [{ my: scaleMargin() }],
				/**
				* Margin Inline Start
				* @see https://tailwindcss.com/docs/margin
				*/
				ms: [{ ms: scaleMargin() }],
				/**
				* Margin Inline End
				* @see https://tailwindcss.com/docs/margin
				*/
				me: [{ me: scaleMargin() }],
				/**
				* Margin Block Start
				* @see https://tailwindcss.com/docs/margin
				*/
				mbs: [{ mbs: scaleMargin() }],
				/**
				* Margin Block End
				* @see https://tailwindcss.com/docs/margin
				*/
				mbe: [{ mbe: scaleMargin() }],
				/**
				* Margin Top
				* @see https://tailwindcss.com/docs/margin
				*/
				mt: [{ mt: scaleMargin() }],
				/**
				* Margin Right
				* @see https://tailwindcss.com/docs/margin
				*/
				mr: [{ mr: scaleMargin() }],
				/**
				* Margin Bottom
				* @see https://tailwindcss.com/docs/margin
				*/
				mb: [{ mb: scaleMargin() }],
				/**
				* Margin Left
				* @see https://tailwindcss.com/docs/margin
				*/
				ml: [{ ml: scaleMargin() }],
				/**
				* Space Between X
				* @see https://tailwindcss.com/docs/margin#adding-space-between-children
				*/
				"space-x": [{ "space-x": scaleUnambiguousSpacing() }],
				/**
				* Space Between X Reverse
				* @see https://tailwindcss.com/docs/margin#adding-space-between-children
				*/
				"space-x-reverse": ["space-x-reverse"],
				/**
				* Space Between Y
				* @see https://tailwindcss.com/docs/margin#adding-space-between-children
				*/
				"space-y": [{ "space-y": scaleUnambiguousSpacing() }],
				/**
				* Space Between Y Reverse
				* @see https://tailwindcss.com/docs/margin#adding-space-between-children
				*/
				"space-y-reverse": ["space-y-reverse"],
				/**
				* Size
				* @see https://tailwindcss.com/docs/width#setting-both-width-and-height
				*/
				size: [{ size: scaleSizing() }],
				/**
				* Inline Size
				* @see https://tailwindcss.com/docs/inline-size
				*/
				"inline-size": [{ inline: ["auto", ...scaleSizingInline()] }],
				/**
				* Min-Inline Size
				* @see https://tailwindcss.com/docs/min-inline-size
				*/
				"min-inline-size": [{ "min-inline": ["auto", ...scaleSizingInline()] }],
				/**
				* Max-Inline Size
				* @see https://tailwindcss.com/docs/max-inline-size
				*/
				"max-inline-size": [{ "max-inline": ["none", ...scaleSizingInline()] }],
				/**
				* Block Size
				* @see https://tailwindcss.com/docs/block-size
				*/
				"block-size": [{ block: ["auto", ...scaleSizingBlock()] }],
				/**
				* Min-Block Size
				* @see https://tailwindcss.com/docs/min-block-size
				*/
				"min-block-size": [{ "min-block": ["auto", ...scaleSizingBlock()] }],
				/**
				* Max-Block Size
				* @see https://tailwindcss.com/docs/max-block-size
				*/
				"max-block-size": [{ "max-block": ["none", ...scaleSizingBlock()] }],
				/**
				* Width
				* @see https://tailwindcss.com/docs/width
				*/
				w: [{ w: [
					themeContainer,
					"screen",
					...scaleSizing()
				] }],
				/**
				* Min-Width
				* @see https://tailwindcss.com/docs/min-width
				*/
				"min-w": [{ "min-w": [
					themeContainer,
					"screen",
					"none",
					...scaleSizing()
				] }],
				/**
				* Max-Width
				* @see https://tailwindcss.com/docs/max-width
				*/
				"max-w": [{ "max-w": [
					themeContainer,
					"screen",
					"none",
					"prose",
					{ screen: [themeBreakpoint] },
					...scaleSizing()
				] }],
				/**
				* Height
				* @see https://tailwindcss.com/docs/height
				*/
				h: [{ h: [
					"screen",
					"lh",
					...scaleSizing()
				] }],
				/**
				* Min-Height
				* @see https://tailwindcss.com/docs/min-height
				*/
				"min-h": [{ "min-h": [
					"screen",
					"lh",
					"none",
					...scaleSizing()
				] }],
				/**
				* Max-Height
				* @see https://tailwindcss.com/docs/max-height
				*/
				"max-h": [{ "max-h": [
					"screen",
					"lh",
					"none",
					...scaleSizing()
				] }],
				/**
				* Font Size
				* @see https://tailwindcss.com/docs/font-size
				*/
				"font-size": [{ text: [
					"base",
					themeText,
					isArbitraryVariableLength,
					isArbitraryLength
				] }],
				/**
				* Font Smoothing
				* @see https://tailwindcss.com/docs/font-smoothing
				*/
				"font-smoothing": ["antialiased", "subpixel-antialiased"],
				/**
				* Font Style
				* @see https://tailwindcss.com/docs/font-style
				*/
				"font-style": ["italic", "not-italic"],
				/**
				* Font Weight
				* @see https://tailwindcss.com/docs/font-weight
				*/
				"font-weight": [{ font: [
					themeFontWeight,
					isArbitraryVariableWeight,
					isArbitraryWeight
				] }],
				/**
				* Font Stretch
				* @see https://tailwindcss.com/docs/font-stretch
				*/
				"font-stretch": [{ "font-stretch": [
					"ultra-condensed",
					"extra-condensed",
					"condensed",
					"semi-condensed",
					"normal",
					"semi-expanded",
					"expanded",
					"extra-expanded",
					"ultra-expanded",
					isPercent,
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Font Family
				* @see https://tailwindcss.com/docs/font-family
				*/
				"font-family": [{ font: [
					isArbitraryVariableFamilyName,
					isArbitraryFamilyName,
					themeFont
				] }],
				/**
				* Font Feature Settings
				* @see https://tailwindcss.com/docs/font-feature-settings
				*/
				"font-features": [{ "font-features": [isArbitraryVariable, isArbitraryValue] }],
				/**
				* Font Variant Numeric
				* @see https://tailwindcss.com/docs/font-variant-numeric
				*/
				"fvn-normal": ["normal-nums"],
				/**
				* Font Variant Numeric
				* @see https://tailwindcss.com/docs/font-variant-numeric
				*/
				"fvn-ordinal": ["ordinal"],
				/**
				* Font Variant Numeric
				* @see https://tailwindcss.com/docs/font-variant-numeric
				*/
				"fvn-slashed-zero": ["slashed-zero"],
				/**
				* Font Variant Numeric
				* @see https://tailwindcss.com/docs/font-variant-numeric
				*/
				"fvn-figure": ["lining-nums", "oldstyle-nums"],
				/**
				* Font Variant Numeric
				* @see https://tailwindcss.com/docs/font-variant-numeric
				*/
				"fvn-spacing": ["proportional-nums", "tabular-nums"],
				/**
				* Font Variant Numeric
				* @see https://tailwindcss.com/docs/font-variant-numeric
				*/
				"fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
				/**
				* Letter Spacing
				* @see https://tailwindcss.com/docs/letter-spacing
				*/
				tracking: [{ tracking: [
					themeTracking,
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Line Clamp
				* @see https://tailwindcss.com/docs/line-clamp
				*/
				"line-clamp": [{ "line-clamp": [
					isNumber,
					"none",
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Line Height
				* @see https://tailwindcss.com/docs/line-height
				*/
				leading: [{ leading: [
					"none",
					themeLeading,
					...scaleUnambiguousSpacing()
				] }],
				/**
				* List Style Image
				* @see https://tailwindcss.com/docs/list-style-image
				*/
				"list-image": [{ "list-image": [
					"none",
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* List Style Position
				* @see https://tailwindcss.com/docs/list-style-position
				*/
				"list-style-position": [{ list: ["inside", "outside"] }],
				/**
				* List Style Type
				* @see https://tailwindcss.com/docs/list-style-type
				*/
				"list-style-type": [{ list: [
					"disc",
					"decimal",
					"none",
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Text Alignment
				* @see https://tailwindcss.com/docs/text-align
				*/
				"text-alignment": [{ text: [
					"left",
					"center",
					"right",
					"justify",
					"start",
					"end"
				] }],
				/**
				* Placeholder Color
				* @deprecated since Tailwind CSS v3.0.0
				* @see https://v3.tailwindcss.com/docs/placeholder-color
				*/
				"placeholder-color": [{ placeholder: scaleColor() }],
				/**
				* Text Color
				* @see https://tailwindcss.com/docs/text-color
				*/
				"text-color": [{ text: scaleColor() }],
				/**
				* Text Decoration
				* @see https://tailwindcss.com/docs/text-decoration
				*/
				"text-decoration": [
					"underline",
					"overline",
					"line-through",
					"no-underline"
				],
				/**
				* Text Decoration Style
				* @see https://tailwindcss.com/docs/text-decoration-style
				*/
				"text-decoration-style": [{ decoration: [...scaleLineStyle(), "wavy"] }],
				/**
				* Text Decoration Thickness
				* @see https://tailwindcss.com/docs/text-decoration-thickness
				*/
				"text-decoration-thickness": [{ decoration: [
					isNumber,
					"from-font",
					"auto",
					isArbitraryVariableLength,
					isArbitraryVariablePosition,
					isArbitraryLength
				] }],
				/**
				* Text Decoration Color
				* @see https://tailwindcss.com/docs/text-decoration-color
				*/
				"text-decoration-color": [{ decoration: scaleColor() }],
				/**
				* Text Underline Offset
				* @see https://tailwindcss.com/docs/text-underline-offset
				*/
				"underline-offset": [{ "underline-offset": [
					isNumber,
					"auto",
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Text Transform
				* @see https://tailwindcss.com/docs/text-transform
				*/
				"text-transform": [
					"uppercase",
					"lowercase",
					"capitalize",
					"normal-case"
				],
				/**
				* Text Overflow
				* @see https://tailwindcss.com/docs/text-overflow
				*/
				"text-overflow": ["text-ellipsis", "text-clip"],
				/**
				* Truncate
				* @see https://tailwindcss.com/docs/text-overflow
				*/
				truncate: ["truncate"],
				/**
				* Text Wrap
				* @see https://tailwindcss.com/docs/text-wrap
				*/
				"text-wrap": [{ text: [
					"wrap",
					"nowrap",
					"balance",
					"pretty"
				] }],
				/**
				* Text Indent
				* @see https://tailwindcss.com/docs/text-indent
				*/
				indent: [{ indent: scaleUnambiguousSpacing() }],
				/**
				* Tab Size
				* @see https://tailwindcss.com/docs/tab-size
				*/
				"tab-size": [{ tab: [
					isInteger,
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Vertical Alignment
				* @see https://tailwindcss.com/docs/vertical-align
				*/
				"vertical-align": [{ align: [
					"baseline",
					"top",
					"middle",
					"bottom",
					"text-top",
					"text-bottom",
					"sub",
					"super",
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Whitespace
				* @see https://tailwindcss.com/docs/whitespace
				*/
				whitespace: [{ whitespace: [
					"normal",
					"nowrap",
					"pre",
					"pre-line",
					"pre-wrap",
					"break-spaces"
				] }],
				/**
				* Word Break
				* @see https://tailwindcss.com/docs/word-break
				*/
				break: [{ break: [
					"normal",
					"words",
					"all",
					"keep"
				] }],
				/**
				* Overflow Wrap
				* @see https://tailwindcss.com/docs/overflow-wrap
				*/
				wrap: [{ wrap: [
					"break-word",
					"anywhere",
					"normal"
				] }],
				/**
				* Hyphens
				* @see https://tailwindcss.com/docs/hyphens
				*/
				hyphens: [{ hyphens: [
					"none",
					"manual",
					"auto"
				] }],
				/**
				* Content
				* @see https://tailwindcss.com/docs/content
				*/
				content: [{ content: [
					"none",
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Background Attachment
				* @see https://tailwindcss.com/docs/background-attachment
				*/
				"bg-attachment": [{ bg: [
					"fixed",
					"local",
					"scroll"
				] }],
				/**
				* Background Clip
				* @see https://tailwindcss.com/docs/background-clip
				*/
				"bg-clip": [{ "bg-clip": [
					"border",
					"padding",
					"content",
					"text"
				] }],
				/**
				* Background Origin
				* @see https://tailwindcss.com/docs/background-origin
				*/
				"bg-origin": [{ "bg-origin": [
					"border",
					"padding",
					"content"
				] }],
				/**
				* Background Position
				* @see https://tailwindcss.com/docs/background-position
				*/
				"bg-position": [{ bg: scaleBgPosition() }],
				/**
				* Background Repeat
				* @see https://tailwindcss.com/docs/background-repeat
				*/
				"bg-repeat": [{ bg: scaleBgRepeat() }],
				/**
				* Background Size
				* @see https://tailwindcss.com/docs/background-size
				*/
				"bg-size": [{ bg: scaleBgSize() }],
				/**
				* Background Image
				* @see https://tailwindcss.com/docs/background-image
				*/
				"bg-image": [{ bg: [
					"none",
					{
						linear: [
							{ to: [
								"t",
								"tr",
								"r",
								"br",
								"b",
								"bl",
								"l",
								"tl"
							] },
							isInteger,
							isArbitraryVariable,
							isArbitraryValue
						],
						radial: [
							"",
							isArbitraryVariable,
							isArbitraryValue
						],
						conic: [
							"",
							isInteger,
							isArbitraryVariable,
							isArbitraryValue
						]
					},
					isArbitraryVariableImage,
					isArbitraryImage
				] }],
				/**
				* Background Color
				* @see https://tailwindcss.com/docs/background-color
				*/
				"bg-color": [{ bg: scaleColor() }],
				/**
				* Gradient Color Stops From Position
				* @see https://tailwindcss.com/docs/gradient-color-stops
				*/
				"gradient-from-pos": [{ from: scaleGradientStopPosition() }],
				/**
				* Gradient Color Stops Via Position
				* @see https://tailwindcss.com/docs/gradient-color-stops
				*/
				"gradient-via-pos": [{ via: scaleGradientStopPosition() }],
				/**
				* Gradient Color Stops To Position
				* @see https://tailwindcss.com/docs/gradient-color-stops
				*/
				"gradient-to-pos": [{ to: scaleGradientStopPosition() }],
				/**
				* Gradient Color Stops From
				* @see https://tailwindcss.com/docs/gradient-color-stops
				*/
				"gradient-from": [{ from: scaleColor() }],
				/**
				* Gradient Color Stops Via
				* @see https://tailwindcss.com/docs/gradient-color-stops
				*/
				"gradient-via": [{ via: scaleColor() }],
				/**
				* Gradient Color Stops To
				* @see https://tailwindcss.com/docs/gradient-color-stops
				*/
				"gradient-to": [{ to: scaleColor() }],
				/**
				* Border Radius
				* @see https://tailwindcss.com/docs/border-radius
				*/
				rounded: [{ rounded: scaleRadius() }],
				/**
				* Border Radius Start
				* @see https://tailwindcss.com/docs/border-radius
				*/
				"rounded-s": [{ "rounded-s": scaleRadius() }],
				/**
				* Border Radius End
				* @see https://tailwindcss.com/docs/border-radius
				*/
				"rounded-e": [{ "rounded-e": scaleRadius() }],
				/**
				* Border Radius Top
				* @see https://tailwindcss.com/docs/border-radius
				*/
				"rounded-t": [{ "rounded-t": scaleRadius() }],
				/**
				* Border Radius Right
				* @see https://tailwindcss.com/docs/border-radius
				*/
				"rounded-r": [{ "rounded-r": scaleRadius() }],
				/**
				* Border Radius Bottom
				* @see https://tailwindcss.com/docs/border-radius
				*/
				"rounded-b": [{ "rounded-b": scaleRadius() }],
				/**
				* Border Radius Left
				* @see https://tailwindcss.com/docs/border-radius
				*/
				"rounded-l": [{ "rounded-l": scaleRadius() }],
				/**
				* Border Radius Start Start
				* @see https://tailwindcss.com/docs/border-radius
				*/
				"rounded-ss": [{ "rounded-ss": scaleRadius() }],
				/**
				* Border Radius Start End
				* @see https://tailwindcss.com/docs/border-radius
				*/
				"rounded-se": [{ "rounded-se": scaleRadius() }],
				/**
				* Border Radius End End
				* @see https://tailwindcss.com/docs/border-radius
				*/
				"rounded-ee": [{ "rounded-ee": scaleRadius() }],
				/**
				* Border Radius End Start
				* @see https://tailwindcss.com/docs/border-radius
				*/
				"rounded-es": [{ "rounded-es": scaleRadius() }],
				/**
				* Border Radius Top Left
				* @see https://tailwindcss.com/docs/border-radius
				*/
				"rounded-tl": [{ "rounded-tl": scaleRadius() }],
				/**
				* Border Radius Top Right
				* @see https://tailwindcss.com/docs/border-radius
				*/
				"rounded-tr": [{ "rounded-tr": scaleRadius() }],
				/**
				* Border Radius Bottom Right
				* @see https://tailwindcss.com/docs/border-radius
				*/
				"rounded-br": [{ "rounded-br": scaleRadius() }],
				/**
				* Border Radius Bottom Left
				* @see https://tailwindcss.com/docs/border-radius
				*/
				"rounded-bl": [{ "rounded-bl": scaleRadius() }],
				/**
				* Border Width
				* @see https://tailwindcss.com/docs/border-width
				*/
				"border-w": [{ border: scaleBorderWidth() }],
				/**
				* Border Width Inline
				* @see https://tailwindcss.com/docs/border-width
				*/
				"border-w-x": [{ "border-x": scaleBorderWidth() }],
				/**
				* Border Width Block
				* @see https://tailwindcss.com/docs/border-width
				*/
				"border-w-y": [{ "border-y": scaleBorderWidth() }],
				/**
				* Border Width Inline Start
				* @see https://tailwindcss.com/docs/border-width
				*/
				"border-w-s": [{ "border-s": scaleBorderWidth() }],
				/**
				* Border Width Inline End
				* @see https://tailwindcss.com/docs/border-width
				*/
				"border-w-e": [{ "border-e": scaleBorderWidth() }],
				/**
				* Border Width Block Start
				* @see https://tailwindcss.com/docs/border-width
				*/
				"border-w-bs": [{ "border-bs": scaleBorderWidth() }],
				/**
				* Border Width Block End
				* @see https://tailwindcss.com/docs/border-width
				*/
				"border-w-be": [{ "border-be": scaleBorderWidth() }],
				/**
				* Border Width Top
				* @see https://tailwindcss.com/docs/border-width
				*/
				"border-w-t": [{ "border-t": scaleBorderWidth() }],
				/**
				* Border Width Right
				* @see https://tailwindcss.com/docs/border-width
				*/
				"border-w-r": [{ "border-r": scaleBorderWidth() }],
				/**
				* Border Width Bottom
				* @see https://tailwindcss.com/docs/border-width
				*/
				"border-w-b": [{ "border-b": scaleBorderWidth() }],
				/**
				* Border Width Left
				* @see https://tailwindcss.com/docs/border-width
				*/
				"border-w-l": [{ "border-l": scaleBorderWidth() }],
				/**
				* Divide Width X
				* @see https://tailwindcss.com/docs/border-width#between-children
				*/
				"divide-x": [{ "divide-x": scaleBorderWidth() }],
				/**
				* Divide Width X Reverse
				* @see https://tailwindcss.com/docs/border-width#between-children
				*/
				"divide-x-reverse": ["divide-x-reverse"],
				/**
				* Divide Width Y
				* @see https://tailwindcss.com/docs/border-width#between-children
				*/
				"divide-y": [{ "divide-y": scaleBorderWidth() }],
				/**
				* Divide Width Y Reverse
				* @see https://tailwindcss.com/docs/border-width#between-children
				*/
				"divide-y-reverse": ["divide-y-reverse"],
				/**
				* Border Style
				* @see https://tailwindcss.com/docs/border-style
				*/
				"border-style": [{ border: [
					...scaleLineStyle(),
					"hidden",
					"none"
				] }],
				/**
				* Divide Style
				* @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
				*/
				"divide-style": [{ divide: [
					...scaleLineStyle(),
					"hidden",
					"none"
				] }],
				/**
				* Border Color
				* @see https://tailwindcss.com/docs/border-color
				*/
				"border-color": [{ border: scaleColor() }],
				/**
				* Border Color Inline
				* @see https://tailwindcss.com/docs/border-color
				*/
				"border-color-x": [{ "border-x": scaleColor() }],
				/**
				* Border Color Block
				* @see https://tailwindcss.com/docs/border-color
				*/
				"border-color-y": [{ "border-y": scaleColor() }],
				/**
				* Border Color Inline Start
				* @see https://tailwindcss.com/docs/border-color
				*/
				"border-color-s": [{ "border-s": scaleColor() }],
				/**
				* Border Color Inline End
				* @see https://tailwindcss.com/docs/border-color
				*/
				"border-color-e": [{ "border-e": scaleColor() }],
				/**
				* Border Color Block Start
				* @see https://tailwindcss.com/docs/border-color
				*/
				"border-color-bs": [{ "border-bs": scaleColor() }],
				/**
				* Border Color Block End
				* @see https://tailwindcss.com/docs/border-color
				*/
				"border-color-be": [{ "border-be": scaleColor() }],
				/**
				* Border Color Top
				* @see https://tailwindcss.com/docs/border-color
				*/
				"border-color-t": [{ "border-t": scaleColor() }],
				/**
				* Border Color Right
				* @see https://tailwindcss.com/docs/border-color
				*/
				"border-color-r": [{ "border-r": scaleColor() }],
				/**
				* Border Color Bottom
				* @see https://tailwindcss.com/docs/border-color
				*/
				"border-color-b": [{ "border-b": scaleColor() }],
				/**
				* Border Color Left
				* @see https://tailwindcss.com/docs/border-color
				*/
				"border-color-l": [{ "border-l": scaleColor() }],
				/**
				* Divide Color
				* @see https://tailwindcss.com/docs/divide-color
				*/
				"divide-color": [{ divide: scaleColor() }],
				/**
				* Outline Style
				* @see https://tailwindcss.com/docs/outline-style
				*/
				"outline-style": [{ outline: [
					...scaleLineStyle(),
					"none",
					"hidden"
				] }],
				/**
				* Outline Offset
				* @see https://tailwindcss.com/docs/outline-offset
				*/
				"outline-offset": [{ "outline-offset": [
					isNumber,
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Outline Width
				* @see https://tailwindcss.com/docs/outline-width
				*/
				"outline-w": [{ outline: [
					"",
					isNumber,
					isArbitraryVariableLength,
					isArbitraryLength
				] }],
				/**
				* Outline Color
				* @see https://tailwindcss.com/docs/outline-color
				*/
				"outline-color": [{ outline: scaleColor() }],
				/**
				* Box Shadow
				* @see https://tailwindcss.com/docs/box-shadow
				*/
				shadow: [{ shadow: [
					"",
					"inner",
					"none",
					themeShadow,
					isArbitraryVariableShadow,
					isArbitraryShadow
				] }],
				/**
				* Box Shadow Color
				* @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
				*/
				"shadow-color": [{ shadow: scaleColor() }],
				/**
				* Inset Box Shadow
				* @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
				*/
				"inset-shadow": [{ "inset-shadow": [
					"none",
					themeInsetShadow,
					isArbitraryVariableShadow,
					isArbitraryShadow
				] }],
				/**
				* Inset Box Shadow Color
				* @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
				*/
				"inset-shadow-color": [{ "inset-shadow": scaleColor() }],
				/**
				* Ring Width
				* @see https://tailwindcss.com/docs/box-shadow#adding-a-ring
				*/
				"ring-w": [{ ring: scaleBorderWidth() }],
				/**
				* Ring Width Inset
				* @see https://v3.tailwindcss.com/docs/ring-width#inset-rings
				* @deprecated since Tailwind CSS v4.0.0
				* @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
				*/
				"ring-w-inset": ["ring-inset"],
				/**
				* Ring Color
				* @see https://tailwindcss.com/docs/box-shadow#setting-the-ring-color
				*/
				"ring-color": [{ ring: scaleColor() }],
				/**
				* Ring Offset Width
				* @see https://v3.tailwindcss.com/docs/ring-offset-width
				* @deprecated since Tailwind CSS v4.0.0
				* @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
				*/
				"ring-offset-w": [{ "ring-offset": [isNumber, isArbitraryLength] }],
				/**
				* Ring Offset Color
				* @see https://v3.tailwindcss.com/docs/ring-offset-color
				* @deprecated since Tailwind CSS v4.0.0
				* @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
				*/
				"ring-offset-color": [{ "ring-offset": scaleColor() }],
				/**
				* Inset Ring Width
				* @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-ring
				*/
				"inset-ring-w": [{ "inset-ring": scaleBorderWidth() }],
				/**
				* Inset Ring Color
				* @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-ring-color
				*/
				"inset-ring-color": [{ "inset-ring": scaleColor() }],
				/**
				* Text Shadow
				* @see https://tailwindcss.com/docs/text-shadow
				*/
				"text-shadow": [{ "text-shadow": [
					"none",
					themeTextShadow,
					isArbitraryVariableShadow,
					isArbitraryShadow
				] }],
				/**
				* Text Shadow Color
				* @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
				*/
				"text-shadow-color": [{ "text-shadow": scaleColor() }],
				/**
				* Opacity
				* @see https://tailwindcss.com/docs/opacity
				*/
				opacity: [{ opacity: [
					isNumber,
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Mix Blend Mode
				* @see https://tailwindcss.com/docs/mix-blend-mode
				*/
				"mix-blend": [{ "mix-blend": [
					...scaleBlendMode(),
					"plus-darker",
					"plus-lighter"
				] }],
				/**
				* Background Blend Mode
				* @see https://tailwindcss.com/docs/background-blend-mode
				*/
				"bg-blend": [{ "bg-blend": scaleBlendMode() }],
				/**
				* Mask Clip
				* @see https://tailwindcss.com/docs/mask-clip
				*/
				"mask-clip": [{ "mask-clip": [
					"border",
					"padding",
					"content",
					"fill",
					"stroke",
					"view"
				] }, "mask-no-clip"],
				/**
				* Mask Composite
				* @see https://tailwindcss.com/docs/mask-composite
				*/
				"mask-composite": [{ mask: [
					"add",
					"subtract",
					"intersect",
					"exclude"
				] }],
				/**
				* Mask Image
				* @see https://tailwindcss.com/docs/mask-image
				*/
				"mask-image-linear-pos": [{ "mask-linear": [
					isNumber,
					isArbitraryVariable,
					isArbitraryValue
				] }],
				"mask-image-linear-from-pos": [{ "mask-linear-from": scaleMaskImagePosition() }],
				"mask-image-linear-to-pos": [{ "mask-linear-to": scaleMaskImagePosition() }],
				"mask-image-linear-from-color": [{ "mask-linear-from": scaleColor() }],
				"mask-image-linear-to-color": [{ "mask-linear-to": scaleColor() }],
				"mask-image-t-from-pos": [{ "mask-t-from": scaleMaskImagePosition() }],
				"mask-image-t-to-pos": [{ "mask-t-to": scaleMaskImagePosition() }],
				"mask-image-t-from-color": [{ "mask-t-from": scaleColor() }],
				"mask-image-t-to-color": [{ "mask-t-to": scaleColor() }],
				"mask-image-r-from-pos": [{ "mask-r-from": scaleMaskImagePosition() }],
				"mask-image-r-to-pos": [{ "mask-r-to": scaleMaskImagePosition() }],
				"mask-image-r-from-color": [{ "mask-r-from": scaleColor() }],
				"mask-image-r-to-color": [{ "mask-r-to": scaleColor() }],
				"mask-image-b-from-pos": [{ "mask-b-from": scaleMaskImagePosition() }],
				"mask-image-b-to-pos": [{ "mask-b-to": scaleMaskImagePosition() }],
				"mask-image-b-from-color": [{ "mask-b-from": scaleColor() }],
				"mask-image-b-to-color": [{ "mask-b-to": scaleColor() }],
				"mask-image-l-from-pos": [{ "mask-l-from": scaleMaskImagePosition() }],
				"mask-image-l-to-pos": [{ "mask-l-to": scaleMaskImagePosition() }],
				"mask-image-l-from-color": [{ "mask-l-from": scaleColor() }],
				"mask-image-l-to-color": [{ "mask-l-to": scaleColor() }],
				"mask-image-x-from-pos": [{ "mask-x-from": scaleMaskImagePosition() }],
				"mask-image-x-to-pos": [{ "mask-x-to": scaleMaskImagePosition() }],
				"mask-image-x-from-color": [{ "mask-x-from": scaleColor() }],
				"mask-image-x-to-color": [{ "mask-x-to": scaleColor() }],
				"mask-image-y-from-pos": [{ "mask-y-from": scaleMaskImagePosition() }],
				"mask-image-y-to-pos": [{ "mask-y-to": scaleMaskImagePosition() }],
				"mask-image-y-from-color": [{ "mask-y-from": scaleColor() }],
				"mask-image-y-to-color": [{ "mask-y-to": scaleColor() }],
				"mask-image-radial": [{ "mask-radial": [isArbitraryVariable, isArbitraryValue] }],
				"mask-image-radial-from-pos": [{ "mask-radial-from": scaleMaskImagePosition() }],
				"mask-image-radial-to-pos": [{ "mask-radial-to": scaleMaskImagePosition() }],
				"mask-image-radial-from-color": [{ "mask-radial-from": scaleColor() }],
				"mask-image-radial-to-color": [{ "mask-radial-to": scaleColor() }],
				"mask-image-radial-shape": [{ mask: ["circle", "ellipse"] }],
				"mask-image-radial-size": [{ "mask-radial": [{
					closest: ["side", "corner"],
					farthest: ["side", "corner"]
				}] }],
				"mask-image-radial-pos": [{ "mask-radial-at": scalePositionWithArbitrary() }],
				"mask-image-conic-pos": [{ "mask-conic": [
					isNumber,
					isArbitraryVariable,
					isArbitraryValue
				] }],
				"mask-image-conic-from-pos": [{ "mask-conic-from": scaleMaskImagePosition() }],
				"mask-image-conic-to-pos": [{ "mask-conic-to": scaleMaskImagePosition() }],
				"mask-image-conic-from-color": [{ "mask-conic-from": scaleColor() }],
				"mask-image-conic-to-color": [{ "mask-conic-to": scaleColor() }],
				/**
				* Mask Mode
				* @see https://tailwindcss.com/docs/mask-mode
				*/
				"mask-mode": [{ mask: [
					"alpha",
					"luminance",
					"match"
				] }],
				/**
				* Mask Origin
				* @see https://tailwindcss.com/docs/mask-origin
				*/
				"mask-origin": [{ "mask-origin": [
					"border",
					"padding",
					"content",
					"fill",
					"stroke",
					"view"
				] }],
				/**
				* Mask Position
				* @see https://tailwindcss.com/docs/mask-position
				*/
				"mask-position": [{ mask: scaleBgPosition() }],
				/**
				* Mask Repeat
				* @see https://tailwindcss.com/docs/mask-repeat
				*/
				"mask-repeat": [{ mask: scaleBgRepeat() }],
				/**
				* Mask Size
				* @see https://tailwindcss.com/docs/mask-size
				*/
				"mask-size": [{ mask: scaleBgSize() }],
				/**
				* Mask Type
				* @see https://tailwindcss.com/docs/mask-type
				*/
				"mask-type": [{ "mask-type": ["alpha", "luminance"] }],
				/**
				* Mask Image
				* @see https://tailwindcss.com/docs/mask-image
				*/
				"mask-image": [{ mask: [
					"none",
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Filter
				* @see https://tailwindcss.com/docs/filter
				*/
				filter: [{ filter: [
					"",
					"none",
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Blur
				* @see https://tailwindcss.com/docs/blur
				*/
				blur: [{ blur: scaleBlur() }],
				/**
				* Brightness
				* @see https://tailwindcss.com/docs/brightness
				*/
				brightness: [{ brightness: [
					isNumber,
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Contrast
				* @see https://tailwindcss.com/docs/contrast
				*/
				contrast: [{ contrast: [
					isNumber,
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Drop Shadow
				* @see https://tailwindcss.com/docs/drop-shadow
				*/
				"drop-shadow": [{ "drop-shadow": [
					"",
					"none",
					themeDropShadow,
					isArbitraryVariableShadow,
					isArbitraryShadow
				] }],
				/**
				* Drop Shadow Color
				* @see https://tailwindcss.com/docs/filter-drop-shadow#setting-the-shadow-color
				*/
				"drop-shadow-color": [{ "drop-shadow": scaleColor() }],
				/**
				* Grayscale
				* @see https://tailwindcss.com/docs/grayscale
				*/
				grayscale: [{ grayscale: [
					"",
					isNumber,
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Hue Rotate
				* @see https://tailwindcss.com/docs/hue-rotate
				*/
				"hue-rotate": [{ "hue-rotate": [
					isNumber,
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Invert
				* @see https://tailwindcss.com/docs/invert
				*/
				invert: [{ invert: [
					"",
					isNumber,
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Saturate
				* @see https://tailwindcss.com/docs/saturate
				*/
				saturate: [{ saturate: [
					isNumber,
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Sepia
				* @see https://tailwindcss.com/docs/sepia
				*/
				sepia: [{ sepia: [
					"",
					isNumber,
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Backdrop Filter
				* @see https://tailwindcss.com/docs/backdrop-filter
				*/
				"backdrop-filter": [{ "backdrop-filter": [
					"",
					"none",
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Backdrop Blur
				* @see https://tailwindcss.com/docs/backdrop-blur
				*/
				"backdrop-blur": [{ "backdrop-blur": scaleBlur() }],
				/**
				* Backdrop Brightness
				* @see https://tailwindcss.com/docs/backdrop-brightness
				*/
				"backdrop-brightness": [{ "backdrop-brightness": [
					isNumber,
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Backdrop Contrast
				* @see https://tailwindcss.com/docs/backdrop-contrast
				*/
				"backdrop-contrast": [{ "backdrop-contrast": [
					isNumber,
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Backdrop Grayscale
				* @see https://tailwindcss.com/docs/backdrop-grayscale
				*/
				"backdrop-grayscale": [{ "backdrop-grayscale": [
					"",
					isNumber,
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Backdrop Hue Rotate
				* @see https://tailwindcss.com/docs/backdrop-hue-rotate
				*/
				"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
					isNumber,
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Backdrop Invert
				* @see https://tailwindcss.com/docs/backdrop-invert
				*/
				"backdrop-invert": [{ "backdrop-invert": [
					"",
					isNumber,
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Backdrop Opacity
				* @see https://tailwindcss.com/docs/backdrop-opacity
				*/
				"backdrop-opacity": [{ "backdrop-opacity": [
					isNumber,
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Backdrop Saturate
				* @see https://tailwindcss.com/docs/backdrop-saturate
				*/
				"backdrop-saturate": [{ "backdrop-saturate": [
					isNumber,
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Backdrop Sepia
				* @see https://tailwindcss.com/docs/backdrop-sepia
				*/
				"backdrop-sepia": [{ "backdrop-sepia": [
					"",
					isNumber,
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Border Collapse
				* @see https://tailwindcss.com/docs/border-collapse
				*/
				"border-collapse": [{ border: ["collapse", "separate"] }],
				/**
				* Border Spacing
				* @see https://tailwindcss.com/docs/border-spacing
				*/
				"border-spacing": [{ "border-spacing": scaleUnambiguousSpacing() }],
				/**
				* Border Spacing X
				* @see https://tailwindcss.com/docs/border-spacing
				*/
				"border-spacing-x": [{ "border-spacing-x": scaleUnambiguousSpacing() }],
				/**
				* Border Spacing Y
				* @see https://tailwindcss.com/docs/border-spacing
				*/
				"border-spacing-y": [{ "border-spacing-y": scaleUnambiguousSpacing() }],
				/**
				* Table Layout
				* @see https://tailwindcss.com/docs/table-layout
				*/
				"table-layout": [{ table: ["auto", "fixed"] }],
				/**
				* Caption Side
				* @see https://tailwindcss.com/docs/caption-side
				*/
				caption: [{ caption: ["top", "bottom"] }],
				/**
				* Transition Property
				* @see https://tailwindcss.com/docs/transition-property
				*/
				transition: [{ transition: [
					"",
					"all",
					"colors",
					"opacity",
					"shadow",
					"transform",
					"none",
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Transition Behavior
				* @see https://tailwindcss.com/docs/transition-behavior
				*/
				"transition-behavior": [{ transition: ["normal", "discrete"] }],
				/**
				* Transition Duration
				* @see https://tailwindcss.com/docs/transition-duration
				*/
				duration: [{ duration: [
					isNumber,
					"initial",
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Transition Timing Function
				* @see https://tailwindcss.com/docs/transition-timing-function
				*/
				ease: [{ ease: [
					"linear",
					"initial",
					themeEase,
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Transition Delay
				* @see https://tailwindcss.com/docs/transition-delay
				*/
				delay: [{ delay: [
					isNumber,
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Animation
				* @see https://tailwindcss.com/docs/animation
				*/
				animate: [{ animate: [
					"none",
					themeAnimate,
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Backface Visibility
				* @see https://tailwindcss.com/docs/backface-visibility
				*/
				backface: [{ backface: ["hidden", "visible"] }],
				/**
				* Perspective
				* @see https://tailwindcss.com/docs/perspective
				*/
				perspective: [{ perspective: [
					themePerspective,
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Perspective Origin
				* @see https://tailwindcss.com/docs/perspective-origin
				*/
				"perspective-origin": [{ "perspective-origin": scalePositionWithArbitrary() }],
				/**
				* Rotate
				* @see https://tailwindcss.com/docs/rotate
				*/
				rotate: [{ rotate: scaleRotate() }],
				/**
				* Rotate X
				* @see https://tailwindcss.com/docs/rotate
				*/
				"rotate-x": [{ "rotate-x": scaleRotate() }],
				/**
				* Rotate Y
				* @see https://tailwindcss.com/docs/rotate
				*/
				"rotate-y": [{ "rotate-y": scaleRotate() }],
				/**
				* Rotate Z
				* @see https://tailwindcss.com/docs/rotate
				*/
				"rotate-z": [{ "rotate-z": scaleRotate() }],
				/**
				* Scale
				* @see https://tailwindcss.com/docs/scale
				*/
				scale: [{ scale: scaleScale() }],
				/**
				* Scale X
				* @see https://tailwindcss.com/docs/scale
				*/
				"scale-x": [{ "scale-x": scaleScale() }],
				/**
				* Scale Y
				* @see https://tailwindcss.com/docs/scale
				*/
				"scale-y": [{ "scale-y": scaleScale() }],
				/**
				* Scale Z
				* @see https://tailwindcss.com/docs/scale
				*/
				"scale-z": [{ "scale-z": scaleScale() }],
				/**
				* Scale 3D
				* @see https://tailwindcss.com/docs/scale
				*/
				"scale-3d": ["scale-3d"],
				/**
				* Skew
				* @see https://tailwindcss.com/docs/skew
				*/
				skew: [{ skew: scaleSkew() }],
				/**
				* Skew X
				* @see https://tailwindcss.com/docs/skew
				*/
				"skew-x": [{ "skew-x": scaleSkew() }],
				/**
				* Skew Y
				* @see https://tailwindcss.com/docs/skew
				*/
				"skew-y": [{ "skew-y": scaleSkew() }],
				/**
				* Transform
				* @see https://tailwindcss.com/docs/transform
				*/
				transform: [{ transform: [
					isArbitraryVariable,
					isArbitraryValue,
					"",
					"none",
					"gpu",
					"cpu"
				] }],
				/**
				* Transform Origin
				* @see https://tailwindcss.com/docs/transform-origin
				*/
				"transform-origin": [{ origin: scalePositionWithArbitrary() }],
				/**
				* Transform Style
				* @see https://tailwindcss.com/docs/transform-style
				*/
				"transform-style": [{ transform: ["3d", "flat"] }],
				/**
				* Transform Box
				* @see https://github.com/tailwindlabs/tailwindcss/pull/13248
				*/
				"transform-box": [{ transform: [
					"content",
					"border",
					"fill",
					"stroke",
					"view"
				] }],
				/**
				* Translate
				* @see https://tailwindcss.com/docs/translate
				*/
				translate: [{ translate: scaleTranslate() }],
				/**
				* Translate X
				* @see https://tailwindcss.com/docs/translate
				*/
				"translate-x": [{ "translate-x": scaleTranslate() }],
				/**
				* Translate Y
				* @see https://tailwindcss.com/docs/translate
				*/
				"translate-y": [{ "translate-y": scaleTranslate() }],
				/**
				* Translate Z
				* @see https://tailwindcss.com/docs/translate
				*/
				"translate-z": [{ "translate-z": scaleTranslate() }],
				/**
				* Translate None
				* @see https://tailwindcss.com/docs/translate
				*/
				"translate-none": ["translate-none"],
				/**
				* Translate 3D
				* @see https://github.com/tailwindlabs/tailwindcss/pull/13248
				*/
				"translate-3d": ["translate-3d"],
				/**
				* Zoom
				* @see https://tailwindcss.com/docs/zoom
				*/
				zoom: [{ zoom: [
					isInteger,
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Accent Color
				* @see https://tailwindcss.com/docs/accent-color
				*/
				accent: [{ accent: scaleColor() }],
				/**
				* Appearance
				* @see https://tailwindcss.com/docs/appearance
				*/
				appearance: [{ appearance: ["none", "auto"] }],
				/**
				* Caret Color
				* @see https://tailwindcss.com/docs/just-in-time-mode#caret-color-utilities
				*/
				"caret-color": [{ caret: scaleColor() }],
				/**
				* Color Scheme
				* @see https://tailwindcss.com/docs/color-scheme
				*/
				"color-scheme": [{ scheme: [
					"normal",
					"dark",
					"light",
					"light-dark",
					"only-dark",
					"only-light"
				] }],
				/**
				* Cursor
				* @see https://tailwindcss.com/docs/cursor
				*/
				cursor: [{ cursor: [
					"auto",
					"default",
					"pointer",
					"wait",
					"text",
					"move",
					"help",
					"not-allowed",
					"none",
					"context-menu",
					"progress",
					"cell",
					"crosshair",
					"vertical-text",
					"alias",
					"copy",
					"no-drop",
					"grab",
					"grabbing",
					"all-scroll",
					"col-resize",
					"row-resize",
					"n-resize",
					"e-resize",
					"s-resize",
					"w-resize",
					"ne-resize",
					"nw-resize",
					"se-resize",
					"sw-resize",
					"ew-resize",
					"ns-resize",
					"nesw-resize",
					"nwse-resize",
					"zoom-in",
					"zoom-out",
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Field Sizing
				* @see https://tailwindcss.com/docs/field-sizing
				*/
				"field-sizing": [{ "field-sizing": ["fixed", "content"] }],
				/**
				* Pointer Events
				* @see https://tailwindcss.com/docs/pointer-events
				*/
				"pointer-events": [{ "pointer-events": ["auto", "none"] }],
				/**
				* Resize
				* @see https://tailwindcss.com/docs/resize
				*/
				resize: [{ resize: [
					"none",
					"",
					"y",
					"x"
				] }],
				/**
				* Scroll Behavior
				* @see https://tailwindcss.com/docs/scroll-behavior
				*/
				"scroll-behavior": [{ scroll: ["auto", "smooth"] }],
				/**
				* Scrollbar Thumb Color
				* @see https://tailwindcss.com/docs/scrollbar-color
				*/
				"scrollbar-thumb-color": [{ "scrollbar-thumb": scaleColor() }],
				/**
				* Scrollbar Track Color
				* @see https://tailwindcss.com/docs/scrollbar-color
				*/
				"scrollbar-track-color": [{ "scrollbar-track": scaleColor() }],
				/**
				* Scrollbar Gutter
				* @see https://tailwindcss.com/docs/scrollbar-gutter
				*/
				"scrollbar-gutter": [{ "scrollbar-gutter": [
					"auto",
					"stable",
					"both"
				] }],
				/**
				* Scrollbar Width
				* @see https://tailwindcss.com/docs/scrollbar-width
				*/
				"scrollbar-w": [{ scrollbar: [
					"auto",
					"thin",
					"none"
				] }],
				/**
				* Scroll Margin
				* @see https://tailwindcss.com/docs/scroll-margin
				*/
				"scroll-m": [{ "scroll-m": scaleUnambiguousSpacing() }],
				/**
				* Scroll Margin Inline
				* @see https://tailwindcss.com/docs/scroll-margin
				*/
				"scroll-mx": [{ "scroll-mx": scaleUnambiguousSpacing() }],
				/**
				* Scroll Margin Block
				* @see https://tailwindcss.com/docs/scroll-margin
				*/
				"scroll-my": [{ "scroll-my": scaleUnambiguousSpacing() }],
				/**
				* Scroll Margin Inline Start
				* @see https://tailwindcss.com/docs/scroll-margin
				*/
				"scroll-ms": [{ "scroll-ms": scaleUnambiguousSpacing() }],
				/**
				* Scroll Margin Inline End
				* @see https://tailwindcss.com/docs/scroll-margin
				*/
				"scroll-me": [{ "scroll-me": scaleUnambiguousSpacing() }],
				/**
				* Scroll Margin Block Start
				* @see https://tailwindcss.com/docs/scroll-margin
				*/
				"scroll-mbs": [{ "scroll-mbs": scaleUnambiguousSpacing() }],
				/**
				* Scroll Margin Block End
				* @see https://tailwindcss.com/docs/scroll-margin
				*/
				"scroll-mbe": [{ "scroll-mbe": scaleUnambiguousSpacing() }],
				/**
				* Scroll Margin Top
				* @see https://tailwindcss.com/docs/scroll-margin
				*/
				"scroll-mt": [{ "scroll-mt": scaleUnambiguousSpacing() }],
				/**
				* Scroll Margin Right
				* @see https://tailwindcss.com/docs/scroll-margin
				*/
				"scroll-mr": [{ "scroll-mr": scaleUnambiguousSpacing() }],
				/**
				* Scroll Margin Bottom
				* @see https://tailwindcss.com/docs/scroll-margin
				*/
				"scroll-mb": [{ "scroll-mb": scaleUnambiguousSpacing() }],
				/**
				* Scroll Margin Left
				* @see https://tailwindcss.com/docs/scroll-margin
				*/
				"scroll-ml": [{ "scroll-ml": scaleUnambiguousSpacing() }],
				/**
				* Scroll Padding
				* @see https://tailwindcss.com/docs/scroll-padding
				*/
				"scroll-p": [{ "scroll-p": scaleUnambiguousSpacing() }],
				/**
				* Scroll Padding Inline
				* @see https://tailwindcss.com/docs/scroll-padding
				*/
				"scroll-px": [{ "scroll-px": scaleUnambiguousSpacing() }],
				/**
				* Scroll Padding Block
				* @see https://tailwindcss.com/docs/scroll-padding
				*/
				"scroll-py": [{ "scroll-py": scaleUnambiguousSpacing() }],
				/**
				* Scroll Padding Inline Start
				* @see https://tailwindcss.com/docs/scroll-padding
				*/
				"scroll-ps": [{ "scroll-ps": scaleUnambiguousSpacing() }],
				/**
				* Scroll Padding Inline End
				* @see https://tailwindcss.com/docs/scroll-padding
				*/
				"scroll-pe": [{ "scroll-pe": scaleUnambiguousSpacing() }],
				/**
				* Scroll Padding Block Start
				* @see https://tailwindcss.com/docs/scroll-padding
				*/
				"scroll-pbs": [{ "scroll-pbs": scaleUnambiguousSpacing() }],
				/**
				* Scroll Padding Block End
				* @see https://tailwindcss.com/docs/scroll-padding
				*/
				"scroll-pbe": [{ "scroll-pbe": scaleUnambiguousSpacing() }],
				/**
				* Scroll Padding Top
				* @see https://tailwindcss.com/docs/scroll-padding
				*/
				"scroll-pt": [{ "scroll-pt": scaleUnambiguousSpacing() }],
				/**
				* Scroll Padding Right
				* @see https://tailwindcss.com/docs/scroll-padding
				*/
				"scroll-pr": [{ "scroll-pr": scaleUnambiguousSpacing() }],
				/**
				* Scroll Padding Bottom
				* @see https://tailwindcss.com/docs/scroll-padding
				*/
				"scroll-pb": [{ "scroll-pb": scaleUnambiguousSpacing() }],
				/**
				* Scroll Padding Left
				* @see https://tailwindcss.com/docs/scroll-padding
				*/
				"scroll-pl": [{ "scroll-pl": scaleUnambiguousSpacing() }],
				/**
				* Scroll Snap Align
				* @see https://tailwindcss.com/docs/scroll-snap-align
				*/
				"snap-align": [{ snap: [
					"start",
					"end",
					"center",
					"align-none"
				] }],
				/**
				* Scroll Snap Stop
				* @see https://tailwindcss.com/docs/scroll-snap-stop
				*/
				"snap-stop": [{ snap: ["normal", "always"] }],
				/**
				* Scroll Snap Type
				* @see https://tailwindcss.com/docs/scroll-snap-type
				*/
				"snap-type": [{ snap: [
					"none",
					"x",
					"y",
					"both"
				] }],
				/**
				* Scroll Snap Type Strictness
				* @see https://tailwindcss.com/docs/scroll-snap-type
				*/
				"snap-strictness": [{ snap: ["mandatory", "proximity"] }],
				/**
				* Touch Action
				* @see https://tailwindcss.com/docs/touch-action
				*/
				touch: [{ touch: [
					"auto",
					"none",
					"manipulation"
				] }],
				/**
				* Touch Action X
				* @see https://tailwindcss.com/docs/touch-action
				*/
				"touch-x": [{ "touch-pan": [
					"x",
					"left",
					"right"
				] }],
				/**
				* Touch Action Y
				* @see https://tailwindcss.com/docs/touch-action
				*/
				"touch-y": [{ "touch-pan": [
					"y",
					"up",
					"down"
				] }],
				/**
				* Touch Action Pinch Zoom
				* @see https://tailwindcss.com/docs/touch-action
				*/
				"touch-pz": ["touch-pinch-zoom"],
				/**
				* User Select
				* @see https://tailwindcss.com/docs/user-select
				*/
				select: [{ select: [
					"none",
					"text",
					"all",
					"auto"
				] }],
				/**
				* Will Change
				* @see https://tailwindcss.com/docs/will-change
				*/
				"will-change": [{ "will-change": [
					"auto",
					"scroll",
					"contents",
					"transform",
					isArbitraryVariable,
					isArbitraryValue
				] }],
				/**
				* Fill
				* @see https://tailwindcss.com/docs/fill
				*/
				fill: [{ fill: ["none", ...scaleColor()] }],
				/**
				* Stroke Width
				* @see https://tailwindcss.com/docs/stroke-width
				*/
				"stroke-w": [{ stroke: [
					isNumber,
					isArbitraryVariableLength,
					isArbitraryLength,
					isArbitraryNumber
				] }],
				/**
				* Stroke
				* @see https://tailwindcss.com/docs/stroke
				*/
				stroke: [{ stroke: ["none", ...scaleColor()] }],
				/**
				* Forced Color Adjust
				* @see https://tailwindcss.com/docs/forced-color-adjust
				*/
				"forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }]
			},
			conflictingClassGroups: {
				"container-named": ["container-type"],
				overflow: ["overflow-x", "overflow-y"],
				overscroll: ["overscroll-x", "overscroll-y"],
				inset: [
					"inset-x",
					"inset-y",
					"inset-bs",
					"inset-be",
					"start",
					"end",
					"top",
					"right",
					"bottom",
					"left"
				],
				"inset-x": [
					"start",
					"end",
					"right",
					"left"
				],
				"inset-y": [
					"inset-bs",
					"inset-be",
					"top",
					"bottom"
				],
				flex: [
					"basis",
					"grow",
					"shrink"
				],
				gap: ["gap-x", "gap-y"],
				"place-content": ["align-content", "justify-content"],
				"place-items": ["align-items", "justify-items"],
				"place-self": ["align-self", "justify-self"],
				p: [
					"px",
					"py",
					"ps",
					"pe",
					"pbs",
					"pbe",
					"pt",
					"pr",
					"pb",
					"pl"
				],
				px: [
					"ps",
					"pe",
					"pr",
					"pl"
				],
				py: [
					"pbs",
					"pbe",
					"pt",
					"pb"
				],
				m: [
					"mx",
					"my",
					"ms",
					"me",
					"mbs",
					"mbe",
					"mt",
					"mr",
					"mb",
					"ml"
				],
				mx: [
					"ms",
					"me",
					"mr",
					"ml"
				],
				my: [
					"mbs",
					"mbe",
					"mt",
					"mb"
				],
				size: ["w", "h"],
				"font-size": ["leading"],
				"fvn-normal": [
					"fvn-ordinal",
					"fvn-slashed-zero",
					"fvn-figure",
					"fvn-spacing",
					"fvn-fraction"
				],
				"fvn-ordinal": ["fvn-normal"],
				"fvn-slashed-zero": ["fvn-normal"],
				"fvn-figure": ["fvn-normal"],
				"fvn-spacing": ["fvn-normal"],
				"fvn-fraction": ["fvn-normal"],
				"line-clamp": ["display", "overflow"],
				truncate: [
					"text-overflow",
					"overflow",
					"overflow-x",
					"overflow-y",
					"whitespace"
				],
				sr: [
					"not-sr",
					"position",
					"size",
					"w",
					"h",
					"p",
					"px",
					"py",
					"ps",
					"pe",
					"pbs",
					"pbe",
					"pt",
					"pr",
					"pb",
					"pl",
					"m",
					"mx",
					"my",
					"ms",
					"me",
					"mbs",
					"mbe",
					"mt",
					"mr",
					"mb",
					"ml",
					"overflow",
					"overflow-x",
					"overflow-y",
					"whitespace"
				],
				"not-sr": ["sr"],
				rounded: [
					"rounded-s",
					"rounded-e",
					"rounded-t",
					"rounded-r",
					"rounded-b",
					"rounded-l",
					"rounded-ss",
					"rounded-se",
					"rounded-ee",
					"rounded-es",
					"rounded-tl",
					"rounded-tr",
					"rounded-br",
					"rounded-bl"
				],
				"rounded-s": ["rounded-ss", "rounded-es"],
				"rounded-e": ["rounded-se", "rounded-ee"],
				"rounded-t": ["rounded-tl", "rounded-tr"],
				"rounded-r": ["rounded-tr", "rounded-br"],
				"rounded-b": ["rounded-br", "rounded-bl"],
				"rounded-l": ["rounded-tl", "rounded-bl"],
				"border-spacing": ["border-spacing-x", "border-spacing-y"],
				"border-w": [
					"border-w-x",
					"border-w-y",
					"border-w-s",
					"border-w-e",
					"border-w-bs",
					"border-w-be",
					"border-w-t",
					"border-w-r",
					"border-w-b",
					"border-w-l"
				],
				"border-w-x": [
					"border-w-s",
					"border-w-e",
					"border-w-r",
					"border-w-l"
				],
				"border-w-y": [
					"border-w-bs",
					"border-w-be",
					"border-w-t",
					"border-w-b"
				],
				"border-color": [
					"border-color-x",
					"border-color-y",
					"border-color-s",
					"border-color-e",
					"border-color-bs",
					"border-color-be",
					"border-color-t",
					"border-color-r",
					"border-color-b",
					"border-color-l"
				],
				"border-color-x": [
					"border-color-s",
					"border-color-e",
					"border-color-r",
					"border-color-l"
				],
				"border-color-y": [
					"border-color-bs",
					"border-color-be",
					"border-color-t",
					"border-color-b"
				],
				"mask-image-x-from-pos": ["mask-image-r-from-pos", "mask-image-l-from-pos"],
				"mask-image-x-to-pos": ["mask-image-r-to-pos", "mask-image-l-to-pos"],
				"mask-image-x-from-color": ["mask-image-r-from-color", "mask-image-l-from-color"],
				"mask-image-x-to-color": ["mask-image-r-to-color", "mask-image-l-to-color"],
				"mask-image-y-from-pos": ["mask-image-t-from-pos", "mask-image-b-from-pos"],
				"mask-image-y-to-pos": ["mask-image-t-to-pos", "mask-image-b-to-pos"],
				"mask-image-y-from-color": ["mask-image-t-from-color", "mask-image-b-from-color"],
				"mask-image-y-to-color": ["mask-image-t-to-color", "mask-image-b-to-color"],
				translate: [
					"translate-x",
					"translate-y",
					"translate-none"
				],
				"translate-none": [
					"translate",
					"translate-x",
					"translate-y",
					"translate-z",
					"translate-3d"
				],
				"translate-x": ["translate-none"],
				"translate-y": ["translate-none"],
				"translate-z": ["translate-none"],
				"translate-3d": ["translate-none"],
				"scroll-m": [
					"scroll-mx",
					"scroll-my",
					"scroll-ms",
					"scroll-me",
					"scroll-mbs",
					"scroll-mbe",
					"scroll-mt",
					"scroll-mr",
					"scroll-mb",
					"scroll-ml"
				],
				"scroll-mx": [
					"scroll-ms",
					"scroll-me",
					"scroll-mr",
					"scroll-ml"
				],
				"scroll-my": [
					"scroll-mbs",
					"scroll-mbe",
					"scroll-mt",
					"scroll-mb"
				],
				"scroll-p": [
					"scroll-px",
					"scroll-py",
					"scroll-ps",
					"scroll-pe",
					"scroll-pbs",
					"scroll-pbe",
					"scroll-pt",
					"scroll-pr",
					"scroll-pb",
					"scroll-pl"
				],
				"scroll-px": [
					"scroll-ps",
					"scroll-pe",
					"scroll-pr",
					"scroll-pl"
				],
				"scroll-py": [
					"scroll-pbs",
					"scroll-pbe",
					"scroll-pt",
					"scroll-pb"
				],
				contain: [
					"contain-size",
					"contain-layout",
					"contain-paint",
					"contain-style"
				],
				"contain-size": ["contain"],
				"contain-layout": ["contain"],
				"contain-paint": ["contain"],
				"contain-style": ["contain"],
				touch: [
					"touch-x",
					"touch-y",
					"touch-pz"
				],
				"touch-x": ["touch"],
				"touch-y": ["touch"],
				"touch-pz": ["touch"]
			},
			conflictingClassGroupModifiers: { "font-size": ["leading"] },
			postfixLookupClassGroups: ["container-type"],
			orderSensitiveModifiers: [
				"*",
				"**",
				"after",
				"backdrop",
				"before",
				"details-content",
				"file",
				"first-letter",
				"first-line",
				"marker",
				"placeholder",
				"selection"
			]
		};
	};
	/**
	* @param baseConfig Config where other config will be merged into. This object will be mutated.
	* @param configExtension Partial config to merge into the `baseConfig`.
	*/
	var mergeConfigs = (baseConfig, { cacheSize, prefix, experimentalParseClassName, extend = {}, override = {} }) => {
		overrideProperty(baseConfig, "cacheSize", cacheSize);
		overrideProperty(baseConfig, "prefix", prefix);
		overrideProperty(baseConfig, "experimentalParseClassName", experimentalParseClassName);
		overrideConfigProperties(baseConfig.theme, override.theme);
		overrideConfigProperties(baseConfig.classGroups, override.classGroups);
		overrideConfigProperties(baseConfig.conflictingClassGroups, override.conflictingClassGroups);
		overrideConfigProperties(baseConfig.conflictingClassGroupModifiers, override.conflictingClassGroupModifiers);
		overrideProperty(baseConfig, "postfixLookupClassGroups", override.postfixLookupClassGroups);
		overrideProperty(baseConfig, "orderSensitiveModifiers", override.orderSensitiveModifiers);
		mergeConfigProperties(baseConfig.theme, extend.theme);
		mergeConfigProperties(baseConfig.classGroups, extend.classGroups);
		mergeConfigProperties(baseConfig.conflictingClassGroups, extend.conflictingClassGroups);
		mergeConfigProperties(baseConfig.conflictingClassGroupModifiers, extend.conflictingClassGroupModifiers);
		mergeArrayProperties(baseConfig, extend, "postfixLookupClassGroups");
		mergeArrayProperties(baseConfig, extend, "orderSensitiveModifiers");
		return baseConfig;
	};
	var overrideProperty = (baseObject, overrideKey, overrideValue) => {
		if (overrideValue !== void 0) baseObject[overrideKey] = overrideValue;
	};
	var overrideConfigProperties = (baseObject, overrideObject) => {
		if (overrideObject) for (const key in overrideObject) overrideProperty(baseObject, key, overrideObject[key]);
	};
	var mergeConfigProperties = (baseObject, mergeObject) => {
		if (mergeObject) for (const key in mergeObject) mergeArrayProperties(baseObject, mergeObject, key);
	};
	var mergeArrayProperties = (baseObject, mergeObject, key) => {
		const mergeValue = mergeObject[key];
		if (mergeValue !== void 0) baseObject[key] = baseObject[key] ? baseObject[key].concat(mergeValue) : mergeValue;
	};
	var extendTailwindMerge = (configExtension, ...createConfig) => typeof configExtension === "function" ? createTailwindMerge(getDefaultConfig, configExtension, ...createConfig) : createTailwindMerge(() => mergeConfigs(getDefaultConfig(), configExtension), ...createConfig);
	// src/lib/names.ts
	var CONDITION = /^(?:(?:group|peer|has)-)?part-(?:can-hover|not-disabled)(?:\/|$)/;
	var theirs = (state) => state.replace(/^((?:group|peer|has)-)?part-(aria-current(?=\/|$))?/, (_, of = "", current) => of + (current ? "aria-[current]" : ""));
	// src/lib/cx.ts
	var merge = extendTailwindMerge({
		experimentalParseClassName({ className, parseClassName }) {
			const parsed = parseClassName(className);
			return {
				...parsed,
				modifiers: parsed.modifiers.filter((m) => !CONDITION.test(m)).map(theirs)
			};
		},
		extend: {
			theme: {
				text: [
					"in-tiny",
					"in-small",
					"in-text",
					"in-prose",
					"in-prose-2",
					"in-prose-1"
				],
				leading: [
					"in-tight",
					"in-normal",
					"in-wide"
				],
				font: [
					"in-face",
					"in-read",
					"in-mono"
				],
				spacing: [
					"in-0.5",
					"in-1",
					"in-2",
					"in-3",
					"in-4",
					"in-6",
					"in-8",
					"in-12",
					"in-control",
					"in-control-sm",
					"in-control-xs"
				],
				container: [
					"in-narrow",
					"in-middle",
					"in-wide"
				],
				radius: [
					"in-sm",
					"in-md",
					"in-full"
				],
				shadow: [
					"in-raise",
					"in-lift",
					"in-sink",
					"in-md",
					"in-lg"
				],
				ease: ["in-slide"]
			},
			classGroups: { duration: [{ duration: ["in-fast", "in-slide"] }] }
		}
	});
	/** Joins the names of classes, and leaves out what is not there. Of two Tailwind classes that say the same, the last one stays. So put the class that an app gives at the end. */
	function cx(...names) {
		return merge(clsx(names));
	}
	// src/jsx-runtime.ts
	function jsx(type, { children, ...props }, key) {
		return (0, react.createElement)(type, key === void 0 ? props : {
			...props,
			key
		}, ...children === void 0 ? [] : [children]);
	}
	function jsxs(type, { children, ...props }, key) {
		return (0, react.createElement)(type, key === void 0 ? props : {
			...props,
			key
		}, ...children);
	}
	// src/ui/icon.tsx
	function Icon({ name, size, label, className }) {
		return /* @__PURE__ */ jsx("svg", {
			viewBox: "0 0 24 24",
			width: size || 16,
			height: size || 16,
			fill: "none",
			stroke: "currentColor",
			strokeWidth: 2,
			strokeLinecap: "round",
			strokeLinejoin: "round",
			"data-slot": "in-icon",
			className: cx("in-icon block shrink-0", className),
			"aria-hidden": label ? void 0 : true,
			role: label ? "img" : void 0,
			"aria-label": label,
			children: (ICONS$1[name] || []).map(([tag, attributes], i) => (0, react.createElement)(tag, {
				key: i,
				...attributes
			}))
		});
	}
	// src/ui/button.tsx
	var BUTTON$1 = "in-btn inline-flex items-center justify-center whitespace-nowrap rounded-in-md border font-medium shadow-in-raise transition-[background-color,box-shadow,transform] duration-in-fast ease-[ease] part-can-hover:part-not-disabled:part-hover:shadow-in-lift part-can-hover:part-not-disabled:part-hover:transform-[translateY(calc(-1*var(--lift)))] part-not-disabled:part-active:[box-shadow:none] part-not-disabled:part-active:transform-[translateY(var(--lift))] part-disabled:cursor-default part-disabled:opacity-50 part-disabled:[box-shadow:none] part-aria-pressed:border-in-active part-aria-pressed:text-in-active-ink part-aria-pressed:shadow-[inset_0_0_0_1px_var(--active)]";
	var VARIANTS = {
		default: "border-transparent bg-in-press text-in-press-ink part-not-disabled:part-hover:bg-in-press-over",
		outline: "border-in-raised-edge bg-in-raised part-not-disabled:part-hover:bg-in-raised-over",
		ghost: "in-btn-ghost border-[color:light-dark(var(--line),transparent)] bg-in-hover part-not-disabled:part-hover:bg-in-fill"
	};
	var SIZES$1 = {
		md: "h-in-control gap-in-2 px-in-4 text-in-text",
		sm: "in-btn-sm h-in-control-sm gap-in-2 px-in-3 text-in-small",
		xs: "in-btn-xs h-in-control-xs gap-in-1 px-in-2 text-in-tiny"
	};
	/** The classes of a Button, for an element that cannot be one, such as the link of a router. Give that element data-slot="in-btn" too. */
	function buttonLook({ variant, size } = {}) {
		return cx(BUTTON$1, VARIANTS[variant || "default"], SIZES$1[size || "md"]);
	}
	/** A link when it has an address, else a button. */
	function Press(rest) {
		return rest.href ? /* @__PURE__ */ jsx("a", { ...rest }) : /* @__PURE__ */ jsx("button", {
			type: "button",
			...rest
		});
	}
	function Button({ variant, size, icon, className, children, ...rest }) {
		return /* @__PURE__ */ jsxs(Press, {
			...rest,
			"data-slot": "in-btn",
			className: cx(buttonLook({
				variant,
				size
			}), className),
			children: [icon && /* @__PURE__ */ jsx(Icon, {
				name: icon,
				size: size === "xs" ? 14 : 16
			}), children]
		});
	}
	/** The classes of a TextButton, for an element that cannot be one, such as the link of a router. Give that element data-slot="in-textbtn" too. */
	var TEXT_BUTTON = "in-textbtn text-in-small text-in-ink-soft underline underline-offset-3 part-hover:text-in-ink part-hover:decoration-2 part-disabled:cursor-default part-disabled:opacity-50";
	function TextButton({ className, ...rest }) {
		return /* @__PURE__ */ jsx(Press, {
			...rest,
			"data-slot": "in-textbtn",
			className: cx(TEXT_BUTTON, className)
		});
	}
	function IconButton({ label, icon, className, ...rest }) {
		return /* @__PURE__ */ jsx(Press, {
			...rest,
			"data-slot": "in-iconbtn",
			"aria-label": label,
			title: label,
			className: cx("in-iconbtn grid size-in-control-sm shrink-0 place-items-center rounded-in-md text-in-ink transition-[background-color] duration-in-fast ease-[ease] part-not-disabled:part-hover:bg-in-fill part-not-disabled:part-active:bg-in-lit-over part-disabled:cursor-default part-disabled:opacity-50 [&:where([data-slot=in-bar]_*)]:part-aria-pressed:bg-in-fill [&:where([data-slot=in-bar]_*)]:part-aria-pressed:text-in-active-ink [&:where([data-slot=in-bar]_.is-due)]:text-in-active-ink", className),
			children: /* @__PURE__ */ jsx(Icon, { name: icon })
		});
	}
	// src/ui/field.tsx
	var INPUT = "in-input w-full rounded-in-md border px-in-3 text-in-text placeholder:text-in-ink-faint placeholder:opacity-100 part-disabled:opacity-50";
	var RIGHT$1 = "border-in-sunk-edge bg-in-sunk shadow-in-sink part-not-disabled:part-hover:border-in-sunk-edge-over part-not-disabled:part-hover:shadow-[shadow:var(--shadow-well-over),var(--shadow-sunk)]";
	var WRONG = "border-[color:light-dark(var(--failed),transparent)] bg-[light-dark(var(--ground),color-mix(in_oklab,var(--failed)_15%,var(--sunk)))] shadow-[shadow:0_1px_0_light-dark(transparent,var(--failed)),var(--shadow-sunk)]";
	/** Only the place to write, for where its name stands somewhere else. Then give it an `aria-label`. */
	function Input({ multiline, className, ...rest }) {
		const wrong = rest["aria-invalid"], look = cx(INPUT, wrong && wrong !== "false" ? WRONG : RIGHT$1, multiline ? "h-auto resize-y py-in-2" : "h-in-control", className);
		return multiline ? /* @__PURE__ */ jsx("textarea", {
			rows: 3,
			...rest,
			"data-slot": "in-input",
			className: look
		}) : /* @__PURE__ */ jsx("input", {
			...rest,
			"data-slot": "in-input",
			className: look
		});
	}
	/** Quiet words under a field or a button, or what went wrong there. */
	function Hint({ error, inline, className, ...rest }) {
		const look = cx("in-hint text-in-small", error ? "text-in-failed-ink" : "text-in-ink-soft", className);
		return inline ? /* @__PURE__ */ jsx("span", {
			...rest,
			"data-slot": "in-hint",
			className: look
		}) : /* @__PURE__ */ jsx("p", {
			...rest,
			"data-slot": "in-hint",
			className: look
		});
	}
	function Field({ label, hint, error, ...rest }) {
		const own = (0, react.useId)();
		const id = rest.id ?? own;
		const told = {
			"aria-invalid": error ? true : void 0,
			"aria-describedby": hint || error ? `${id}h` : void 0
		};
		return /* @__PURE__ */ jsxs("div", {
			"data-slot": "in-field",
			className: "in-field flex flex-col gap-in-1",
			children: [
				/* @__PURE__ */ jsx("label", {
					"data-slot": "in-label",
					className: "text-in-small font-medium",
					htmlFor: id,
					children: label
				}),
				/* @__PURE__ */ jsx(Input, {
					...rest,
					id,
					...told
				}),
				(error || hint) && /* @__PURE__ */ jsx(Hint, {
					id: `${id}h`,
					error: !!error,
					children: error || hint
				})
			]
		});
	}
	// src/ui/form.tsx
	/** Fields, then what can be done with them. The main action comes first and is what Enter does. */
	function Form({ label, children, submit, cancel, error, busy, disabled, size, onSubmit, onCancel, className }) {
		function send(e) {
			e.preventDefault();
			if (!busy) onSubmit?.(e);
		}
		function key(e) {
			if (e.key !== "Escape" || !onCancel || e.nativeEvent.isComposing) return;
			e.stopPropagation();
			e.preventDefault();
			onCancel();
		}
		return /* @__PURE__ */ jsxs("form", {
			"data-slot": "in-form",
			className: cx("in-form flex w-full max-w-[var(--measure)] flex-col gap-in-4", className),
			"aria-label": label,
			onSubmit: send,
			onKeyDown: key,
			children: [
				children,
				error && /* @__PURE__ */ jsx(Hint, {
					role: "alert",
					error: true,
					children: error
				}),
				/* @__PURE__ */ jsxs("div", {
					"data-slot": "in-form-actions",
					className: "in-form-actions flex flex-wrap gap-in-2",
					children: [/* @__PURE__ */ jsx(Button, {
						type: "submit",
						size: size || "sm",
						disabled: disabled || busy,
						children: submit || "Save"
					}), onCancel && /* @__PURE__ */ jsx(Button, {
						variant: "ghost",
						size: size || "sm",
						onClick: () => onCancel(),
						children: cancel || "Cancel"
					})]
				})
			]
		});
	}
	// src/lib/choice.ts
	function choice(option) {
		return typeof option === "object" ? option : {
			value: option,
			label: option
		};
	}
	// src/ui/select.tsx
	var RAISED = "border-in-raised-edge bg-in-raised shadow-in-raise transition-[background-color,box-shadow,transform] duration-in-fast ease-[ease] [&:where(:has(:disabled))]:[box-shadow:none] [&:where(:not(:has(:disabled)))]:part-hover:bg-[light-dark(var(--raised),var(--raised-over))] part-can-hover:[&:where(:not(:has(:disabled)))]:part-hover:shadow-in-lift part-can-hover:[&:where(:not(:has(:disabled)))]:part-hover:transform-[translateY(calc(-1*var(--lift)))] [&:where(:not(:has(:disabled)))]:part-active:[box-shadow:none] [&:where(:not(:has(:disabled)))]:part-active:transform-[translateY(var(--lift))]";
	var QUIET$1 = "border-transparent bg-transparent [&:where(:not(:has(:disabled)))]:part-hover:bg-in-hover";
	var WIDE$3 = "min-w-[calc(var(--unit)*36)]";
	function Select({ options, label, size, quiet, className, ...rest }) {
		const thin = size === "xs", sized = thin || size === "sm", small = sized || quiet;
		return /* @__PURE__ */ jsxs("span", {
			"data-slot": "in-select",
			"data-size": sized ? size : void 0,
			className: cx("in-select relative inline-flex items-center rounded-in-md border has-part-disabled:opacity-50", small ? cx("min-w-0", thin ? "h-in-control-xs" : "h-in-control-sm") : cx("h-in-control", WIDE$3), sized && "max-w-full shrink-0", quiet ? QUIET$1 : RAISED, className),
			children: [/* @__PURE__ */ jsx("select", {
				...rest,
				"data-slot": "in-select-box",
				"aria-label": label,
				className: cx("size-full appearance-none opacity-100 rounded-[inherit] border-0 bg-transparent [&_option]:bg-in-ground [&_option]:text-in-ink", thin ? "text-in-tiny" : small ? "text-in-small" : "text-in-text", quiet && "field-sizing-content", quiet || thin ? "pr-in-6 pl-in-2" : "pr-in-8 pl-in-3"),
				children: options.map((option) => {
					const o = choice(option);
					return /* @__PURE__ */ jsx("option", {
						value: o.value,
						children: o.label
					}, o.value);
				})
			}), /* @__PURE__ */ jsx(Icon, {
				name: "chevron-down",
				size: thin ? 14 : 16,
				className: cx("pointer-events-none absolute text-in-ink-soft", thin ? "right-in-1" : small ? "right-in-2" : "right-in-3")
			})]
		});
	}
	// src/ui/switch.tsx
	var TRACK$1 = "m-0 h-in-6 w-[calc(var(--unit)*10)] shrink-0 cursor-[inherit] appearance-none rounded-in-md border border-in-sunk-edge bg-[light-dark(var(--hover),var(--sunk))] p-in-0.5 shadow-in-sink transition-[background-color,border-color] duration-in-fast ease-[ease] part-checked:border-in-sunk-edge-over part-checked:bg-[light-dark(var(--ink),var(--turned))] part-disabled:opacity-50 part-disabled:[box-shadow:none] part-not-disabled:group-part-hover/switch:border-in-sunk-edge-over";
	var KNOB = "before:block before:h-full before:w-[calc(var(--unit)*4.5)] before:rounded-in-sm before:border before:border-in-sunk-edge before:bg-[light-dark(var(--ground),var(--turned))] before:shadow-in-raise before:transition-[transform,box-shadow] before:duration-in-fast before:ease-[ease] before:content-[''] part-checked:before:transform-[translateX(var(--space-4))] part-checked:before:border-in-sunk-edge-over part-checked:before:bg-[light-dark(var(--ground),var(--ink-soft))] part-disabled:before:opacity-50 part-disabled:before:[box-shadow:none] part-not-disabled:group-part-hover/switch:before:border-in-sunk-edge-over part-not-disabled:group-part-hover/switch:before:shadow-in-lift part-not-disabled:group-part-active/switch:before:[box-shadow:none]";
	function Switch({ checked, defaultChecked = false, disabled, onChange, className, children }) {
		const [own, setOwn] = (0, react.useState)(defaultChecked);
		return /* @__PURE__ */ jsxs("label", {
			"data-slot": "in-switch",
			className: cx("in-switch group/switch inline-flex min-h-in-control items-center gap-in-2 text-in-small", disabled ? "cursor-default text-in-ink-faint" : "cursor-pointer", className),
			children: [/* @__PURE__ */ jsx("input", {
				type: "checkbox",
				role: "switch",
				"data-slot": "in-switch-box",
				className: cx(TRACK$1, KNOB),
				checked: checked === void 0 ? own : checked,
				disabled,
				onChange: (e) => {
					setOwn(e.target.checked);
					onChange?.(e.target.checked);
				}
			}), children]
		});
	}
	// src/ui/checkbox.tsx
	/** The classes of the box and of the check in it, for a part that draws one itself. Around both stands an element with `relative flex items-center`. What is no input has no :checked: it gets `data-on`, and `on` and `onMark` beside the other two. */
	var CHECKBOX = {
		box: "peer/tick m-0 size-in-4 cursor-[inherit] appearance-none rounded-in-sm border border-in-sunk-edge bg-in-sunk shadow-in-sink part-checked:border-transparent part-checked:bg-[light-dark(var(--ink),var(--turned))] part-checked:[box-shadow:none]",
		mark: "pointer-events-none absolute left-in-0.5 hidden text-[light-dark(var(--ground),var(--ink))] peer-part-checked/tick:block",
		on: "part-data-on:border-transparent part-data-on:bg-[light-dark(var(--ink),var(--turned))] part-data-on:[box-shadow:none]",
		onMark: "peer-part-data-on/tick:block"
	};
	var REACH$1 = "relative before:absolute before:-inset-in-3 before:content-[\"\"]";
	function Checkbox({ checked, defaultChecked = false, some, disabled, label, onChange, className, children }) {
		const [own, setOwn] = (0, react.useState)(defaultChecked), box = (0, react.useRef)(null), on = checked === void 0 ? own : checked, words = children !== void 0 && children !== null;
		(0, react.useLayoutEffect)(() => {
			box.current.indeterminate = !!some;
		});
		const drawn = /* @__PURE__ */ jsxs("span", {
			"data-slot": words ? "in-checkbox-at" : "in-checkbox",
			className: cx("relative inline-flex size-in-4 shrink-0 items-center", !words && [
				"in-checkbox group/checkbox",
				disabled ? "cursor-default opacity-50" : "cursor-pointer",
				className
			]),
			children: [/* @__PURE__ */ jsx("input", {
				ref: box,
				type: "checkbox",
				"data-slot": "in-checkbox-box",
				"data-on": some || void 0,
				"aria-label": label,
				checked: on,
				disabled,
				onChange: (e) => {
					setOwn(e.target.checked);
					onChange?.(e.target.checked, e);
				},
				className: cx(CHECKBOX.box, CHECKBOX.on, !words && REACH$1, !on && !some && !disabled && "group-part-hover/checkbox:border-in-sunk-edge-over")
			}), /* @__PURE__ */ jsx(Icon, {
				name: some ? "minus" : "check",
				size: 12,
				className: cx(CHECKBOX.mark, CHECKBOX.onMark)
			})]
		});
		if (!words) return drawn;
		return /* @__PURE__ */ jsxs("label", {
			"data-slot": "in-checkbox",
			className: cx("in-checkbox group/checkbox inline-flex min-h-in-control-sm items-center gap-in-2 text-in-small", disabled ? "cursor-default opacity-50" : "cursor-pointer", className),
			children: [drawn, children]
		});
	}
	// src/ui/setting.tsx
	var WORDS$10 = "min-w-0 flex-[0_1_calc(var(--unit)*160)]";
	/** Something you turn on or off, with what it is. */
	function Setting({ title, text, meta, className, ...rest }) {
		return /* @__PURE__ */ jsxs("div", {
			"data-slot": "in-setting",
			className: cx("in-setting flex items-start gap-in-6 border-b border-in-line px-in-6 py-in-3 max-md:px-in-4", className),
			children: [/* @__PURE__ */ jsxs("div", {
				"data-slot": "in-setting-words",
				className: WORDS$10,
				children: [
					/* @__PURE__ */ jsx("strong", {
						"data-slot": "in-setting-title",
						className: "text-in-text font-semibold",
						children: title
					}),
					text && /* @__PURE__ */ jsx("p", {
						"data-slot": "in-setting-text",
						className: "text-in-ink-soft",
						children: text
					}),
					meta && /* @__PURE__ */ jsx("span", {
						"data-slot": "in-setting-meta",
						className: "text-in-tiny font-normal text-in-ink-soft",
						children: meta
					})
				]
			}), /* @__PURE__ */ jsx(Switch, {
				...rest,
				children: /* @__PURE__ */ jsx("span", {
					"data-slot": "in-heard",
					className: "in-heard sr-only",
					children: title
				})
			})]
		});
	}
	// src/ui/segmented.tsx
	var BOX$9 = "in-seg inline-flex max-w-full overflow-x-auto rounded-in-md border border-[color:light-dark(var(--line),transparent)] bg-[light-dark(var(--hover),var(--sunk))] shadow-in-sink has-part-disabled:opacity-50";
	var ITEM$2 = "inline-flex items-center whitespace-nowrap rounded-in-sm border font-medium transition-[background-color,box-shadow] duration-in-fast ease-[ease] part-focus-visible:-outline-offset-2 part-disabled:cursor-default";
	/** The classes of a Segmented, for elements that cannot be one, such as links to the views of a page. Each needs its own data-slot too: in-seg for the box, and in-seg-item for one in it. */
	var SEGMENTED = {
		box: cx(BOX$9, "p-in-0.5"),
		/** One of them, with `on` or `off` beside it. In a bar its words are smaller. Its focus ring is drawn inside it, as the box scrolls and would cut it off. */
		item: cx(ITEM$2, "h-in-control-xs px-in-3 text-in-small [&:where([data-slot=in-bar]_*)]:px-in-2 [&:where([data-slot=in-bar]_*)]:text-in-tiny"),
		/** The same two in the size xs, with the same `on` and `off`. The whole is as high as an xs Button, so a bar to scroll with would leave no room for the words. */
		xs: {
			box: cx(BOX$9, "h-in-control-xs p-px [scrollbar-width:none]"),
			item: cx(ITEM$2, "px-in-2 text-in-tiny")
		},
		/** The one that is chosen. */
		on: "border-in-raised-edge bg-in-raised text-in-ink shadow-in-raise",
		/** One that you can press. */
		off: "border-transparent text-in-ink-soft part-not-disabled:part-hover:bg-in-fill part-not-disabled:part-hover:text-in-ink",
		/** A number after the word. */
		count: "ml-in-1 font-normal text-in-ink-soft tabular-nums"
	};
	function Segmented({ label, options, value, defaultValue, onChange, size, className }) {
		const [own, setOwn] = (0, react.useState)(() => defaultValue || options[0] && choice(options[0]).value);
		const now = value === void 0 ? own : value;
		const look = size === "xs" ? SEGMENTED.xs : SEGMENTED;
		return /* @__PURE__ */ jsx("div", {
			role: "group",
			"aria-label": label,
			"data-slot": "in-seg",
			className: cx(look.box, className),
			children: options.map((option) => {
				const o = choice(option);
				return /* @__PURE__ */ jsxs("button", {
					type: "button",
					"data-slot": "in-seg-item",
					className: cx(look.item, now === o.value ? SEGMENTED.on : SEGMENTED.off),
					"aria-pressed": now === o.value,
					onClick: () => {
						setOwn(o.value);
						onChange?.(o.value);
					},
					children: [o.label, o.count && /* @__PURE__ */ jsxs(react.Fragment, { children: [
						" ",
						/* @__PURE__ */ jsx("span", {
							"aria-hidden": true,
							"data-slot": "in-seg-count",
							className: SEGMENTED.count,
							children: o.count.value
						}),
						/* @__PURE__ */ jsx("span", {
							"data-slot": "in-heard",
							className: "in-heard sr-only",
							children: o.count.label
						})
					] })]
				}, o.value);
			})
		});
	}
	// src/lib/time.ts
	/** A moment in milliseconds, or null when it is not known. */
	function momentOf(v) {
		const t = typeof v === "string" ? /^(\d{4}-\d\d-\d\d)[ T](\d\d:\d\d(?::\d\d(?:\.\d+)?)?) ?(Z|[+-]\d\d:?\d\d)?$/i.exec(v) : null;
		const ms = t ? Date.parse(`${t[1]}T${t[2]}${(t[3] || "Z").toUpperCase()}`) : typeof v === "number" || v instanceof Date ? +v : NaN;
		return ms > 0 && isFinite(ms) ? ms : null;
	}
	/** Seconds in at most three characters: 42s, 11m, 2h, and days from 100 hours on. */
	function brief(seconds) {
		const s = Math.max(0, seconds);
		return s < 60 ? `${s}s` : s < 3600 ? `${Math.floor(s / 60)}m` : s < 36e4 ? `${Math.floor(s / 3600)}h` : `${Math.floor(s / 86400)}d`;
	}
	/** The same in words, to be read out. It changes once a minute at most, so that nothing is said again and again. */
	function spoken(seconds) {
		if (seconds < 60) return "less than a minute";
		const [n, word] = seconds < 3600 ? [seconds / 60, "minute"] : seconds < 36e4 ? [seconds / 3600, "hour"] : [seconds / 86400, "day"], whole = Math.floor(n);
		return `${whole} ${word}${whole === 1 ? "" : "s"}`;
	}
	/** The same in hours and minutes: 1 hour 9 minutes. */
	function inFull(seconds) {
		const m = Math.floor(seconds / 60), words = (n, word) => n ? [`${n} ${word}${n === 1 ? "" : "s"}`] : [];
		return m > 0 ? [...words(Math.floor(m / 60), "hour"), ...words(m % 60, "minute")].join(" ") : "less than a minute";
	}
	/** How long something took that is finished, or a sum, from milliseconds: 42s, 51m, 6h 24m, 3h. */
	function duration(ms) {
		if (typeof ms !== "number" || !isFinite(ms)) return "";
		const s = Math.max(0, Math.floor(ms / 1e3)), m = Math.floor(s / 60), hours = Math.floor(m / 60);
		return m ? [hours && `${hours}h`, m % 60 && `${m % 60}m`].filter(Boolean).join(" ") : `${s}s`;
	}
	var times = /* @__PURE__ */ new Set();
	var beat;
	function wait() {
		clearTimeout(beat);
		if (times.size && !document.hidden) beat = setTimeout(tick, 1e3 - Date.now() % 1e3);
	}
	function tick() {
		times.forEach((draw) => draw());
		wait();
	}
	/** Calls `draw` at each whole second, until you call what it gives back. */
	function count(draw) {
		times.add(draw);
		if (times.size === 1) {
			document.addEventListener("visibilitychange", tick);
			wait();
		}
		return () => {
			times.delete(draw);
			if (!times.size) {
				clearTimeout(beat);
				document.removeEventListener("visibilitychange", tick);
			}
		};
	}
	/** True once `on` has lasted a second, so that what is quick never blinks. */
	function useLate(on) {
		const [late, set] = (0, react.useState)(false);
		(0, react.useEffect)(() => {
			if (!on) return;
			const t = setTimeout(() => set(true), 1e3);
			return () => {
				clearTimeout(t);
				set(false);
			};
		}, [on]);
		return on && late;
	}
	// src/ui/working.tsx
	/** The classes of a time in the width of a mark, which Timer has too. */
	var WORKING = {
		box: "inline-block shrink-0 text-center text-in-tiny font-semibold leading-in-wide whitespace-nowrap tabular-nums",
		/** Its ground, with a lighter band in it. */
		ground: "bg-[linear-gradient(100deg,var(--active-ground)_35%,var(--active-over)_50%,var(--active-ground)_65%)]",
		/** That band goes over it. */
		moves: "text-in-active-ink bg-size-[300%_100%] bg-position-[100%_0] animate-[2.4s_linear_infinite_in-working] motion-reduce:animate-none"
	};
	var LOOK$16 = "in-working w-[var(--mark)]";
	/** Something works at this moment, and for how long. It moves only as long as that is true. It is never wider than three characters, so it stands where an icon would. */
	function Working({ since, label, spoken: spoken$1, className }) {
		const from = momentOf(since), known = from !== null, [, draw] = (0, react.useReducer)((n) => n + 1, 0);
		(0, react.useEffect)(() => {
			if (known) return count(draw);
		}, [known]);
		const took = known ? Math.floor(Date.now() / 1e3) - Math.floor(from / 1e3) : 0, text = known ? brief(took) : "···", name = label && spoken$1 && known ? `${label} for ${spoken(took)}` : label;
		return /* @__PURE__ */ jsx("span", {
			"data-slot": "in-working",
			className: cx(LOOK$16, WORKING.box, WORKING.ground, WORKING.moves, className),
			role: label ? "img" : void 0,
			"aria-label": name,
			"aria-hidden": label ? void 0 : true,
			children: /* @__PURE__ */ jsx("span", {
				"aria-hidden": true,
				"data-slot": "in-working-time",
				children: text
			})
		});
	}
	// src/ui/badge.tsx
	var TONES$2 = {
		idle: "border-in-fill bg-in-hover text-in-ink-soft",
		running: "border-in-active-line bg-in-active-wash text-in-active-ink",
		done: "border-in-done-line bg-in-done-wash text-in-done-ink",
		you: "border-in-asks-line bg-in-asks-wash text-in-asks-ink",
		fail: "border-in-failed-line bg-in-failed-wash text-in-failed-ink"
	};
	function Badge({ tone, works, since, className, children }) {
		return /* @__PURE__ */ jsxs("span", {
			"data-slot": "in-badge",
			className: cx("in-badge inline-flex items-center gap-in-1 whitespace-nowrap border px-in-2 py-px text-in-tiny leading-in-tight font-medium", TONES$2[tone || "idle"], className),
			children: [works && /* @__PURE__ */ jsx(Working, {
				since,
				className: "leading-[inherit]"
			}), children]
		});
	}
	// src/ui/tabs.tsx
	/** The classes of the row of Tabs, for elements that cannot be one, such as links to the pages of one thing. Each needs its own data-slot too: in-tabs-row for the row, and in-tab for one in it. */
	var TABS = {
		/** It scrolls sideways when there is no room, without a bar, as that would lie over the words. */
		box: "relative flex min-h-[var(--bar-height)] overflow-x-auto overscroll-x-contain border-b border-in-line [scrollbar-width:none]",
		/** One of them, with `on` or `off` beside it. Its focus ring is drawn inside it, as the row scrolls and would cut it off. */
		item: "relative flex shrink-0 items-center gap-in-2 whitespace-nowrap border-r border-in-line px-in-4 py-in-2 text-in-small part-first:pl-[var(--gutter,var(--space-6))] max-md:part-first:pl-in-4 part-focus-visible:-outline-offset-2",
		/** The one that is chosen. Forced colours take its ground away, so it has a line there. */
		on: "bg-in-fill font-semibold text-in-ink forced-colors:underline forced-colors:decoration-2 forced-colors:underline-offset-4",
		/** One that you can press. */
		off: "text-in-ink-soft part-hover:bg-in-hover"
	};
	var LABEL = "grid after:invisible after:h-0 after:overflow-hidden after:font-semibold after:content-[attr(data-label)]";
	/** One group at a time, with its name and those of the others in a row above it. */
	function Tabs({ label, tabs, value, defaultValue, onChange, className }) {
		const id = (0, react.useId)(), row = (0, react.useRef)(null), [own, setOwn] = (0, react.useState)(defaultValue), wanted = value === void 0 ? own : value;
		const at = Math.max(0, tabs.findIndex((t) => t.value === wanted)), now = tabs[at]?.value, all = JSON.stringify(tabs.map((t) => t.value));
		(0, react.useLayoutEffect)(() => {
			const box = row.current, tab = box?.querySelector("[aria-selected=true]");
			if (!box || !tab) return;
			if (box.contains(document.activeElement)) tab.focus({ preventScroll: true });
			const show = () => {
				box.scrollLeft = tab.offsetLeft - (box.clientWidth - tab.offsetWidth) / 2;
			};
			show();
			const sizes = new ResizeObserver(show);
			for (const e of [box, ...box.children]) sizes.observe(e, { box: "border-box" });
			return () => sizes.disconnect();
		}, [
			now,
			at,
			all
		]);
		function choose(v) {
			if (v !== now) {
				setOwn(v);
				onChange?.(v);
			}
		}
		function press(e) {
			if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
			const n = tabs.length, to = {
				ArrowRight: (at + 1) % n,
				ArrowLeft: (at + n - 1) % n,
				Home: 0,
				End: n - 1
			}[e.key];
			if (to === void 0) return;
			e.preventDefault();
			choose(tabs[to].value);
		}
		return /* @__PURE__ */ jsxs("div", {
			"data-slot": "in-tabs",
			className,
			children: [/* @__PURE__ */ jsx("div", {
				ref: row,
				role: "tablist",
				"aria-label": label,
				"data-slot": "in-tabs-row",
				className: TABS.box,
				onKeyDown: press,
				children: tabs.map((t, i) => /* @__PURE__ */ jsxs("button", {
					type: "button",
					role: "tab",
					id: `${id}tab${i}`,
					"aria-controls": `${id}panel${i}`,
					"aria-selected": i === at,
					tabIndex: i === at ? 0 : -1,
					"data-slot": "in-tab",
					className: cx(TABS.item, i === at ? TABS.on : TABS.off),
					onClick: () => choose(t.value),
					children: [/* @__PURE__ */ jsx("span", {
						"data-slot": "in-tab-label",
						"data-label": t.label,
						className: LABEL,
						children: t.label
					}), t.count?.value ? /* @__PURE__ */ jsxs(react.Fragment, { children: [" ", /* @__PURE__ */ jsxs(Badge, {
						className: cx("tabular-nums", i === at && "border-in-line bg-in-ground"),
						children: [/* @__PURE__ */ jsx("span", {
							"aria-hidden": true,
							"data-slot": "in-tab-count",
							children: t.count.value
						}), /* @__PURE__ */ jsx("span", {
							"data-slot": "in-heard",
							className: "in-heard sr-only",
							children: t.count.label
						})]
					})] }) : null]
				}, t.value))
			}), tabs.map((t, i) => /* @__PURE__ */ jsx("div", {
				role: "tabpanel",
				id: `${id}panel${i}`,
				"aria-labelledby": `${id}tab${i}`,
				hidden: i !== at,
				"data-slot": "in-tab-panel",
				className: i === at ? void 0 : "hidden",
				children: t.panel
			}, t.value))]
		});
	}
	// src/ui/choices.tsx
	var ROW$9 = "in-choice group/choice flex items-start gap-in-3 border-b border-in-line px-in-6 py-in-3 text-in-small max-md:px-in-4 has-part-focus-visible:outline-2 has-part-focus-visible:-outline-offset-2 has-part-focus-visible:outline-in-edge";
	var MARK$5 = "m-0 mt-in-0.5 grid size-in-4 shrink-0 cursor-[inherit] appearance-none place-items-center rounded-in-full border border-in-sunk-edge bg-in-sunk shadow-[shadow:var(--shadow-well)] part-disabled:opacity-50 part-checked:border-in-sunk-edge-over part-focus-visible:outline-none part-not-disabled:group-part-hover/choice:border-in-sunk-edge-over part-not-disabled:group-part-hover/choice:shadow-[shadow:var(--shadow-well-over)] part-checked:before:rounded-in-full part-checked:before:border-[length:calc(var(--unit)*1.25)] part-checked:before:border-[color:light-dark(var(--ink),var(--ink-soft))] part-checked:before:content-['']";
	var WORDS$9 = "min-w-0 flex-[0_1_var(--measure)] wrap-anywhere";
	var STEP$3 = {
		ArrowUp: -1,
		ArrowLeft: -1,
		ArrowDown: 1,
		ArrowRight: 1
	};
	/**
	* A few answers, each with what it means. Exactly one is chosen.
	* A choice can have consequences, so the arrow keys only look: they move the focus and stop at the ends. Space, Enter or a press chooses.
	* Tab stops at the chosen one, and leaves from wherever the focus is. The inputs share no `name`, as a browser then has its own idea of where Tab stops; so they say their place themselves.
	*/
	function Choices({ label, options, value, defaultValue, disabled, onChange, className }) {
		const all = options.map((option) => choice(option));
		const [own, setOwn] = (0, react.useState)(defaultValue === void 0 ? all[0]?.value : defaultValue);
		const [focus, setFocus] = (0, react.useState)(null);
		const id = (0, react.useId)();
		const now = value === void 0 ? own : value;
		const at = (v) => all.findIndex((o) => o.value === v);
		const stop = focus !== null && at(focus) >= 0 ? at(focus) : Math.max(0, at(now));
		function choose(to) {
			setOwn(to);
			onChange?.(to);
		}
		function key(e, i, mine) {
			if (e.key === "Enter") {
				e.preventDefault();
				if (!e.repeat && mine !== now) choose(mine);
				return;
			}
			const by = STEP$3[e.key];
			if (!by || e.altKey || e.ctrlKey || e.metaKey) return;
			e.preventDefault();
			e.currentTarget.closest("[role=radiogroup]")?.querySelectorAll("input")[i + by]?.focus();
		}
		return /* @__PURE__ */ jsx("div", {
			role: "radiogroup",
			"aria-label": label,
			"aria-disabled": disabled || void 0,
			"data-slot": "in-choices",
			className: cx("in-choices", className),
			children: all.map((o, i) => /* @__PURE__ */ jsxs("label", {
				"data-slot": "in-choice",
				className: cx(ROW$9, disabled ? "cursor-default" : "cursor-pointer", now === o.value ? "bg-in-band" : !disabled && "part-hover:bg-in-hover"),
				children: [/* @__PURE__ */ jsx("input", {
					type: "radio",
					"data-slot": "in-choice-mark",
					className: MARK$5,
					"aria-posinset": i + 1,
					"aria-setsize": all.length,
					value: o.value,
					checked: now === o.value,
					disabled,
					"aria-labelledby": `${id}${i}n`,
					"aria-describedby": o.text ? `${id}${i}t` : void 0,
					tabIndex: i === stop ? 0 : -1,
					onFocus: () => setFocus(o.value),
					onBlur: () => setFocus(null),
					onKeyDown: (e) => key(e, i, o.value),
					onChange: () => choose(o.value)
				}), /* @__PURE__ */ jsxs("span", {
					"data-slot": "in-choice-words",
					className: WORDS$9,
					children: [/* @__PURE__ */ jsx("strong", {
						"data-slot": "in-choice-name",
						className: cx("block font-medium", disabled ? "text-in-ink-faint" : "text-in-ink"),
						id: `${id}${i}n`,
						children: o.label
					}), o.text && /* @__PURE__ */ jsx("span", {
						"data-slot": "in-choice-text",
						className: cx("block", disabled ? "text-in-ink-faint" : "text-in-ink-soft"),
						id: `${id}${i}t`,
						children: o.text
					})]
				})]
			}, o.value))
		});
	}
	// src/lib/placed.ts
	/** Puts it in the top layer. The types of React 18 do not know this one yet. */
	var TOP$1 = { popover: "manual" };
	/** Lies beside its button in the top layer, so nothing on the page can cut it off. A press beside it closes it. A button that is drawn together with it is given as its ref. Without a button it lies in the middle of the window. */
	function usePlaced(ref, { button: of, align, close, still, grows }, begin) {
		const now = () => of && "current" in of ? of.current : of, before = now();
		(0, react.useLayoutEffect)(() => {
			const el = ref.current, button = now() ?? before, gap = 4;
			function place() {
				const zoom = el.currentCSSZoom || 1, px = (n) => `${n / zoom}px`;
				const w = el.offsetWidth * zoom, ht = el.offsetHeight * zoom, most = document.documentElement.clientWidth - w - gap;
				if (!button) {
					Object.assign(el.style, {
						left: px(Math.max(gap, (most + gap) / 2)),
						top: px(Math.max(gap, (window.innerHeight - ht) / 2)),
						bottom: "auto"
					});
					return;
				}
				const b = button.getBoundingClientRect();
				if (align === "beside" && most >= b.right) {
					Object.assign(el.style, {
						left: px(Math.min(b.right + 8, most)),
						top: "auto",
						bottom: px(Math.max(gap, Math.min(window.innerHeight - b.bottom + 8, window.innerHeight - ht - gap)))
					});
					return;
				}
				el.style.bottom = "auto";
				const left = align === "end" ? b.right - w : b.left, under = b.bottom + gap, over = b.top - gap - ht;
				el.style.left = px(Math.max(gap, Math.min(left, most)));
				el.style.top = px(under + ht > window.innerHeight - gap && over >= gap ? over : Math.max(gap, Math.min(under, window.innerHeight - ht - gap)));
			}
			function outside(e) {
				if (el.contains(e.target) || button?.contains(e.target)) return;
				close();
				if (still) return;
				setTimeout(() => {
					if (!document.activeElement || document.activeElement === document.body) button?.focus();
				}, 0);
			}
			if (el.showPopover && !el.matches(":popover-open")) el.showPopover();
			place();
			begin();
			const sizes = grows ? new ResizeObserver(place) : null;
			sizes?.observe(el);
			document.addEventListener("pointerdown", outside, true);
			window.addEventListener("resize", place);
			window.addEventListener("scroll", place, true);
			return () => {
				sizes?.disconnect();
				document.removeEventListener("pointerdown", outside, true);
				window.removeEventListener("resize", place);
				window.removeEventListener("scroll", place, true);
			};
		}, []);
	}
	// src/lib/card.ts
	var OPENS$3 = 300, CLOSES = 150;
	var shut = null;
	var last = "", moved = false;
	var spotOf = (e) => `${e.screenX} ${e.screenY}`;
	function seen(e) {
		const now = spotOf(e);
		moved = now !== last;
		last = now;
	}
	/** Follows the pointer from now on. More than once is the same as once. */
	var followPointer = () => document.addEventListener("pointermove", seen, true);
	/** Whether the pointer itself moved, and not the page under it. For use while a pointermove is handled. */
	var pointerMoved = () => moved;
	/** When a small card with a few more words is open: under the pointer, and as long as whoever uses this says so for the focus or a press.
	From one of a kind to the next, as from row to row, it does not wait again. */
	function useCard(closed, kind) {
		const [open, set] = (0, react.useState)(false), wait = (0, react.useRef)(void 0);
		const close = (0, react.useRef)(() => {
			clearTimeout(wait.current);
			closed?.();
			if (shut?.close === close) shut = null;
			set(false);
		}).current;
		function begin(held) {
			clearTimeout(wait.current);
			if (shut?.close !== close) shut?.close();
			shut = {
				close,
				kind,
				held
			};
			set(true);
		}
		const show = () => begin();
		/** For the keyboard: a pointer that stays where it is does not take its place. */
		const hold = () => begin(last);
		(0, react.useEffect)(() => close, []);
		const mine = () => shut?.close === close;
		function enter(e) {
			if (e.pointerType === "touch") return;
			clearTimeout(wait.current);
			if (mine()) return;
			if (kind && shut?.kind === kind) show();
			else wait.current = setTimeout(() => {
				if (shut?.held !== last) show();
			}, OPENS$3);
		}
		function leave(e) {
			if (e.pointerType === "touch") return;
			clearTimeout(wait.current);
			if (mine() && (shut.held === void 0 || last && spotOf(e) !== last)) wait.current = setTimeout(close, CLOSES);
		}
		return {
			open,
			show,
			hold,
			close,
			enter,
			leave
		};
	}
	/** Puts the card under what it is about. Escape closes it. */
	function useCardPlaced(card, button, close) {
		usePlaced(card, {
			button,
			close,
			still: true,
			grows: true
		}, () => {});
		(0, react.useEffect)(() => {
			function key(e) {
				if (e.key === "Escape") {
					e.preventDefault();
					e.stopPropagation();
					close();
				}
			}
			document.addEventListener("keydown", key, true);
			return () => document.removeEventListener("keydown", key, true);
		}, []);
	}
	/** How high the card can be under or over the row, where there is more room, and how many lines, from `full` down to `least`, go in that. So it never lies over what it is about. `what` is what the lines are of. */
	function useRoom(card, at, full, least, what) {
		const [fit, set] = (0, react.useState)({ lines: full });
		const next = (0, react.useRef)(fit);
		function measure() {
			const b = at.current.getBoundingClientRect(), most = Math.max(window.innerHeight - b.bottom, b.top) - 8, room = Math.max(0, Math.floor(most / (card.current.currentCSSZoom || 1)));
			if (next.current.room !== room) set(next.current = {
				...next.current,
				room,
				lines: full
			});
		}
		(0, react.useLayoutEffect)(() => {
			const el = card.current;
			measure();
			if (next.current.of !== what) next.current = {
				...next.current,
				of: what,
				lines: full
			};
			else if (next.current === fit && fit.lines > least && el.scrollHeight > el.clientHeight) next.current = {
				...fit,
				lines: fit.lines - 1
			};
			if (next.current !== fit) set(next.current);
		});
		(0, react.useEffect)(() => {
			window.addEventListener("resize", measure);
			window.addEventListener("scroll", measure, true);
			return () => {
				window.removeEventListener("resize", measure);
				window.removeEventListener("scroll", measure, true);
			};
		}, []);
		return fit;
	}
	// src/lib/worked.ts
	/** The lines of a sum, in text. more: the seconds since the numbers were read, for what still works.
	From a minute on it has whole minutes, and one rule cuts them: add line by line, first what stands still, then less what was at the same time, then what works. After each line the sum so far is cut to whole minutes, and the line shows how much that sum went up.
	So the lines always give the total, each is less than a minute off, and what stands still never changes while the rest counts. */
	function sumsOf({ worked, partly, parts, together }, more) {
		const all = (parts || []).map((p) => ({
			...p,
			is: p.worked === null ? null : Math.max(0, Math.floor(p.worked)) + (p.works ? more : 0)
		}));
		const total = worked === null ? null : Math.max(0, Math.floor(worked)) + more, known = all.filter((p) => p.is !== null), busy = known.filter((p) => p.works);
		const both = Math.max(0, Math.floor(together || 0)) + more * Math.max(0, busy.length - 1), step = Math.max(total || 0, ...known.map((p) => p.is)) < 60 ? 1 : 60;
		const steps = [
			...known.filter((p) => !p.works).map((p) => ({
				p,
				n: p.is
			})),
			...both ? [{
				p: null,
				n: -both
			}] : [],
			...busy.map((p) => ({
				p,
				n: p.is
			}))
		];
		const sum = steps.reduce((n, s) => n + s.n, 0), shown = /* @__PURE__ */ new Map();
		if (steps.length && total !== null && known.length === all.length && Math.abs(sum - total) < 60) steps[steps.length - 1].n += total - sum;
		let at = 0;
		for (const { p, n } of steps) {
			const was = Math.floor(at / step);
			at += n;
			shown.set(p, Math.abs(Math.floor(at / step) - was));
		}
		const text = (n, is) => step === 1 ? `${n}s` : n ? duration(n * 6e4) : is ? "<1m" : "0m";
		const less = shown.get(null);
		return {
			lines: all.map((p) => ({
				name: p.name,
				text: p.is === null ? "?" : text(shown.get(p), p.is) + (p.partly ? "+" : "")
			})),
			together: less === void 0 ? null : `${less ? "−" : ""}${text(less, both)}`,
			total: total === null ? "?" : text(Math.floor(total / step), total) + (partly ? "+" : "")
		};
	}
	// src/ui/source.tsx
	var PLACES$1 = [{
		name: "Linear",
		host: "linear.app",
		d: "M2.886 4.18A11.982 11.982 0 0 1 11.99 0C18.624 0 24 5.376 24 12.009c0 3.64-1.62 6.903-4.18 9.105L2.887 4.18ZM1.817 5.626l16.556 16.556c-.524.33-1.075.62-1.65.866L.951 7.277c.247-.575.537-1.126.866-1.65ZM.322 9.163l14.515 14.515c-.71.172-1.443.282-2.195.322L0 11.358a12 12 0 0 1 .322-2.195Zm-.17 4.862 9.823 9.824a12.02 12.02 0 0 1-9.824-9.824Z"
	}, {
		name: "GitHub",
		host: "github.com",
		d: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
	}];
	/** The name and mark of an address, or null when it is not a page on the web. */
	function placeOf(url) {
		let u;
		try {
			u = new URL(url);
		} catch {
			return null;
		}
		if (!/^https?:$/.test(u.protocol)) return null;
		const host = u.hostname.toLowerCase(), known = PLACES$1.find((x) => host === x.host || host.endsWith(`.${x.host}`));
		return {
			name: known ? known.name : host,
			mark: known ? known.d : null
		};
	}
	/** A mark, or an icon for what has none. label: its name, when no word beside it says the same. */
	function markOf(at, { size = 16, label, slot, icon, className }) {
		if (!at.mark) return /* @__PURE__ */ jsx(Icon, {
			name: icon,
			size,
			label,
			className
		});
		return /* @__PURE__ */ jsxs("svg", {
			viewBox: "0 0 24 24",
			width: size,
			height: size,
			fill: "currentColor",
			"data-slot": slot,
			className: cx("in-icon block shrink-0", slot, className),
			"aria-hidden": label ? void 0 : true,
			role: label ? "img" : void 0,
			"aria-label": label,
			children: [label && /* @__PURE__ */ jsx("title", { children: label }), /* @__PURE__ */ jsx("path", { d: at.mark })]
		});
	}
	var placeMark = (at, size, label, className) => markOf(at, {
		size,
		label,
		slot: "in-place",
		icon: "link-2",
		className
	});
	/** Only the mark of where something is kept. */
	function Place({ url, size }) {
		const at = placeOf(url);
		return at && placeMark(at, size, `Kept in ${at.name}`);
	}
	/** The classes of a link with a mark of 14 in front, for Source and AgentLink. The link has data-slot="in-source" and its words "in-source-word". The words stand on the line of the sentence that the link is in, and the mark in their middle. */
	var SOURCE = {
		small: "in-source group/source inline-flex items-baseline is-small gap-in-1 whitespace-nowrap text-in-small font-normal text-in-ink [&:where(strong>*)]:font-semibold",
		mark: "self-center",
		word: "underline underline-offset-3 group-part-hover/source:decoration-2"
	};
	/** The way to where something is kept. */
	function Source({ url, title, className, children }) {
		const at = placeOf(url);
		return at && /* @__PURE__ */ jsxs("a", {
			"data-slot": "in-source",
			className: cx(children ? SOURCE.small : "in-source group/source inline-flex items-center gap-in-2 font-medium", className),
			href: url,
			title,
			target: "_blank",
			rel: "noopener noreferrer",
			children: [children ? placeMark(at, 14, void 0, SOURCE.mark) : placeMark(at), /* @__PURE__ */ jsx("span", {
				"data-slot": "in-source-word",
				className: SOURCE.word,
				children: children || `Open in ${at.name}`
			})]
		});
	}
	// src/ui/maker.tsx
	var MAKERS = {
		claude: {
			name: "Claude",
			mark: "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z"
		},
		openai: {
			name: "OpenAI",
			mark: "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"
		},
		gemini: {
			name: "Gemini",
			mark: "M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81"
		},
		glm: {
			name: "GLM",
			mark: "M12.606 1.806l-1.677 2.388c-0.258 0.374-0.697 0.606-1.161 0.606h-9.162V1.794C0.594 1.806 12.606 1.806 12.606 1.806zM24 1.806L9.6 22.206 0 22.206 14.4 1.806zM11.394 22.206l1.69-2.4c0.258-0.374 0.697-0.606 1.161-0.606h9.149v3.006H11.394z"
		},
		deepseek: {
			name: "DeepSeek",
			mark: "M23.748 4.651c-.254-.124-.364.113-.512.233-.051.04-.094.09-.137.137-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.155-.708-.311-.955-.65-.172-.24-.219-.509-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.094.172.187.129.323-.082.28-.18.553-.266.833-.055.179-.137.218-.328.14a5.5 5.5 0 0 1-1.737-1.179c-.857-.828-1.631-1.743-2.597-2.46a12 12 0 0 0-.689-.47c-.985-.957.13-1.743.387-1.836.27-.098.094-.433-.778-.428-.872.003-1.67.295-2.687.685a3 3 0 0 1-.465.136 9.6 9.6 0 0 0-2.883-.101c-1.885.21-3.39 1.1-4.497 2.622C.082 8.776-.231 10.854.152 13.02c.403 2.284 1.568 4.175 3.36 5.653 1.857 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.132-.284 4.994-1.86.47.234.962.328 1.78.398.629.058 1.235-.031 1.705-.129.735-.155.684-.836.418-.961-2.155-1.004-1.682-.595-2.112-.926 1.095-1.295 2.768-3.598 3.284-6.733.05-.346.115-.834.108-1.114-.004-.171.035-.238.23-.257a4.2 4.2 0 0 0 1.545-.475c1.397-.763 1.96-2.016 2.093-3.517.02-.23-.004-.467-.247-.588M11.58 18.168c-2.088-1.642-3.101-2.183-3.52-2.16-.39.024-.32.472-.234.763.09.288.207.487.371.74.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.168-1.361-.801-2.5-1.86-3.301-3.306-.775-1.393-1.225-2.888-1.299-4.482-.02-.385.094-.522.477-.592a4.7 4.7 0 0 1 1.53-.038c2.131.311 3.946 1.264 5.467 2.774.868.86 1.525 1.887 2.202 2.89.72 1.066 1.494 2.082 2.48 2.915.348.291.626.513.892.677-.802.09-2.14.109-3.055-.615zm1.001-6.44a.306.306 0 0 1 .415-.287.3.3 0 0 1 .113.074.3.3 0 0 1 .086.214c0 .17-.136.307-.308.307a.303.303 0 0 1-.306-.307m3.11 1.596c-.2.081-.4.151-.591.16a1.25 1.25 0 0 1-.798-.254c-.274-.23-.47-.358-.551-.758a1.7 1.7 0 0 1 .015-.588c.07-.327-.007-.537-.238-.727-.188-.156-.426-.199-.689-.199a.6.6 0 0 1-.254-.078.253.253 0 0 1-.114-.358 1 1 0 0 1 .192-.21c.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.392.451.462.576.685.915.176.264.336.536.446.848.066.194-.02.353-.25.45"
		},
		openrouter: {
			name: "OpenRouter",
			mark: "M18.654 3.87a5.087 5.087 0 110 10.174L23.7 19.09c.64.641.187 1.737-.72 1.737H8.48a8.479 8.479 0 010-16.958h10.175zM8.479 7.26a5.087 5.087 0 100 10.176 5.087 5.087 0 000-10.175z"
		}
	};
	/** The name and mark of a maker. One that is not known has the word you gave as its name, and no mark. */
	var makerOf = (key) => key && Object.hasOwn(MAKERS, key) ? MAKERS[key] : {
		name: key || "",
		mark: null
	};
	var COMPANY = {
		claude: "Anthropic",
		gemini: "Google",
		glm: "Z.ai"
	};
	/** The mark of who made a model. */
	function Maker({ of, company, size, quiet, className }) {
		const at = makerOf(of), name = company && of && Object.hasOwn(COMPANY, of) ? COMPANY[of] : at.name;
		return markOf(at, {
			size,
			label: quiet ? void 0 : name || void 0,
			slot: "in-maker",
			icon: "bot",
			className
		});
	}
	// src/ui/menu.tsx
	/** The classes of a list that opens, for a part that draws one itself, such as Palette. Each element needs its own data-slot too. */
	var MENU$1 = {
		box: "in-menu inline-block rounded-in-md border border-in-line bg-in-ground shadow-in-md",
		list: "min-w-[calc(var(--unit)*48)] p-in-1",
		item: "in-menu-item flex min-h-in-control-sm w-full items-center gap-in-2 rounded-in-sm px-in-2 py-in-1 text-in-text part-hover:bg-in-hover part-focus-visible:bg-in-hover part-focus-visible:-outline-offset-2",
		/** The one that the keys are at. */
		on: "is-on bg-in-hover",
		mark: "in-menu-mark grid size-in-4 place-items-center text-in-ink-soft",
		name: "in-menu-name wrap-anywhere",
		hint: "ml-auto font-in-mono text-in-tiny font-normal text-in-ink-soft",
		label: "in-menu-label px-in-2 py-in-1 text-in-tiny font-medium text-in-ink-soft"
	};
	/** What lies in the top layer. It is placed by its button, and never higher than the window. */
	var OVER$1 = "fixed inset-auto m-0 max-h-[calc(100vh-2*var(--space-1))] overflow-y-auto text-in-ink";
	/** A small card with a few more words, for Timer and AgentLink. It takes no focus. */
	var CARD$1 = "block w-max max-w-[calc(var(--unit)*54)] cursor-default px-in-2 py-in-1 text-left text-in-tiny font-normal leading-in-normal";
	/** Around the button and what it opens. */
	var ANCHOR = "in-menu-anchor inline-flex";
	function grouped(items) {
		const out = [];
		let now = null;
		items.forEach((it, key) => {
			if (it === "-") {
				now = null;
				out.push({
					key,
					rule: true,
					items: []
				});
			} else if ("heading" in it && it.heading) out.push(now = {
				key,
				heading: it.heading,
				items: []
			});
			else {
				if (!now) out.push(now = {
					key,
					items: []
				});
				now.items.push(it);
			}
		});
		return out;
	}
	/** The list that a trigger opens. */
	function MenuList({ id, label, from, className, children, ...placed }) {
		const ref = (0, react.useRef)(null), typed = (0, react.useRef)({
			text: "",
			at: 0
		}), { button, close } = placed;
		const items = () => [...ref.current.querySelectorAll("[role^=\"menuitem\"]")];
		function go(i) {
			const all = items();
			all[(i + all.length) % all.length]?.focus();
		}
		usePlaced(ref, placed, () => go(from));
		function find(letter, at) {
			const t = typed.current, now = Date.now(), all = items();
			t.text = (now - t.at < 700 ? t.text : "") + letter.toLowerCase();
			t.at = now;
			const same = t.text.split("").every((c) => c === t.text[0]), want = same ? t.text.slice(0, 1) : t.text, start = same ? at + 1 : Math.max(at, 0);
			const n = all.map((_, i) => (start + i) % all.length).find((i) => all[i].querySelector(".in-menu-name").textContent.toLowerCase().startsWith(want));
			if (n !== void 0) go(n);
		}
		function key(e) {
			const at = items().indexOf(document.activeElement), k = e.key;
			if (k === "Tab") {
				button.focus();
				close();
				return;
			}
			if (k === "ArrowDown") go(at + 1);
			else if (k === "ArrowUp") go(at < 0 ? -1 : at - 1);
			else if (k === "Home") go(0);
			else if (k === "End") go(-1);
			else if (k === "Escape") {
				button.focus();
				close();
			} else if (k.length === 1 && k !== " " && !e.metaKey && !e.ctrlKey && !e.altKey) find(k, at);
			else return;
			e.preventDefault();
			e.stopPropagation();
		}
		return /* @__PURE__ */ jsx("div", {
			ref,
			id,
			role: "menu",
			"aria-label": label,
			...TOP$1,
			"data-slot": "in-menu",
			className: cx(MENU$1.box, MENU$1.list, OVER$1, className),
			onKeyDown: key,
			children
		});
	}
	function Menu({ label, items, onSelect, trigger, align, className }) {
		const [open, set] = (0, react.useState)(null), id = (0, react.useId)(), wrap = (0, react.useRef)(null);
		const button = () => wrap.current.querySelector("button, a"), close = () => set(null);
		function choose(it, e) {
			if (it.disabled) return e.preventDefault();
			if (trigger) {
				button().focus();
				close();
			}
			it.onSelect?.(it);
			onSelect?.(it);
		}
		const inside = grouped(items).map((g) => {
			if (g.rule) return /* @__PURE__ */ jsx("div", {
				role: "separator",
				"data-slot": "in-menu-sep",
				className: "-mx-in-1 my-in-1 h-px bg-in-line"
			}, g.key);
			const list = g.items.map((it, i) => /* @__PURE__ */ jsxs("button", {
				type: "button",
				role: it.checked === void 0 ? "menuitem" : "menuitemradio",
				"aria-checked": it.checked,
				"aria-disabled": it.disabled || void 0,
				tabIndex: trigger ? -1 : void 0,
				onClick: (e) => choose(it, e),
				"data-slot": "in-menu-item",
				className: cx(MENU$1.item, it.danger ? "text-in-failed-ink" : it.disabled && "text-in-ink-faint", it.disabled && "cursor-default"),
				children: [
					/* @__PURE__ */ jsx("span", {
						"data-slot": "in-menu-mark",
						className: MENU$1.mark,
						children: it.checked ? /* @__PURE__ */ jsx(Icon, {
							name: "check",
							size: 14
						}) : it.icon && /* @__PURE__ */ jsx(Icon, {
							name: it.icon,
							size: 14
						})
					}),
					it.maker && /* @__PURE__ */ jsx(Maker, {
						of: it.maker,
						company: true
					}),
					/* @__PURE__ */ jsx("span", {
						"data-slot": "in-menu-name",
						className: MENU$1.name,
						children: it.label
					}),
					it.hint && /* @__PURE__ */ jsx("kbd", {
						"data-slot": "in-menu-hint",
						className: MENU$1.hint,
						children: it.hint
					})
				]
			}, i));
			return g.heading ? /* @__PURE__ */ jsxs("div", {
				role: "group",
				"aria-label": g.heading,
				"data-slot": "in-menu-group",
				children: [/* @__PURE__ */ jsx("div", {
					"aria-hidden": true,
					"data-slot": "in-menu-label",
					className: MENU$1.label,
					children: g.heading
				}), list]
			}, g.key) : /* @__PURE__ */ jsx(react.Fragment, { children: list }, g.key);
		});
		if (!trigger) return /* @__PURE__ */ jsx("div", {
			role: "menu",
			"aria-label": label,
			"data-slot": "in-menu",
			className: cx(MENU$1.box, MENU$1.list, className),
			children: inside
		});
		return /* @__PURE__ */ jsxs("span", {
			ref: wrap,
			"data-slot": "in-menu-anchor",
			className: ANCHOR,
			children: [(0, react.cloneElement)(trigger, {
				"aria-haspopup": "menu",
				"aria-expanded": open !== null,
				"aria-controls": open !== null ? id : void 0,
				onClick: (e) => {
					trigger.props.onClick?.(e);
					if (open !== null) e.currentTarget.focus();
					set(open === null ? 0 : null);
				},
				onKeyDown: (e) => {
					trigger.props.onKeyDown?.(e);
					if (open === null && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
						e.preventDefault();
						set(e.key === "ArrowDown" ? 0 : -1);
					}
				}
			}), open !== null && /* @__PURE__ */ jsx(MenuList, {
				id,
				label,
				align,
				from: open,
				className,
				button: button(),
				close,
				children: inside
			})]
		});
	}
	/** A model picker: the full label of the value, with the mark of its maker. A value that is not among the options stays there as it is. `className` is of the button. */
	function ModelMenu({ value, options, onChange, label = "Model", className }) {
		const current = options.find((x) => x.value === value);
		return /* @__PURE__ */ jsx(Menu, {
			label,
			items: options.map((x) => ({
				...x,
				checked: x.value === value
			})),
			onSelect: (x) => onChange(x.value),
			trigger: /* @__PURE__ */ jsxs("button", {
				type: "button",
				disabled: !options.length,
				"data-slot": "in-model",
				className: cx("flex min-h-in-control-sm max-w-full min-w-0 items-center gap-in-2 rounded-in-md px-in-2 py-in-1 text-left text-in-small part-hover:bg-in-hover part-aria-expanded:bg-in-hover part-focus-visible:-outline-offset-2", className),
				children: [
					/* @__PURE__ */ jsxs("span", {
						"data-slot": "in-heard",
						className: "in-heard sr-only",
						children: [label, ": "]
					}),
					current?.maker && /* @__PURE__ */ jsx(Maker, {
						of: current.maker,
						company: true
					}),
					/* @__PURE__ */ jsx("span", {
						"data-slot": "in-model-name",
						className: "min-w-0 wrap-anywhere",
						children: current ? current.label : value
					}),
					/* @__PURE__ */ jsx(Icon, {
						name: "chevron-down",
						className: "text-in-ink-soft"
					})
				]
			})
		});
	}
	// src/ui/timer.tsx
	var STATE$2 = {
		works: {
			look: cx("bg-[linear-gradient(100deg,var(--timer-works,var(--active-ground))_35%,var(--active-over)_50%,var(--timer-works,var(--active-ground))_65%)]", WORKING.moves),
			words: "works now"
		},
		rests: {
			look: "bg-[var(--resting,var(--fill))] text-in-ink-soft",
			words: "nobody works on it now"
		},
		waits: {
			look: "bg-[var(--timer-waits,var(--asks-fill))] text-in-asks-ink",
			words: "waits for you"
		},
		stuck: {
			look: "bg-[var(--timer-stuck,var(--failed-ground))] text-in-failed-ink",
			words: "stuck"
		},
		done: {
			look: "bg-[var(--timer-done,var(--done-ground))] text-in-done-ink",
			words: "done"
		}
	};
	var HIT$1 = "relative before:absolute before:-inset-in-1 before:content-[\"\"]";
	var BRIEF = "w-[var(--mark)]";
	var WHOLE$1 = "min-w-[var(--mark)] px-in-1";
	var LINE$11 = "flex justify-between gap-in-3";
	var HOST = "a[href], button, summary, [role=button], [role=link], [role=tab], [role=option], [role=treeitem], [role^=menuitem]";
	function Card$1({ id, button, close, sums }) {
		const ref = (0, react.useRef)(null);
		useCardPlaced(ref, button, close);
		const line = (name, text, key) => /* @__PURE__ */ jsxs("span", {
			"data-slot": "in-timer-line",
			className: LINE$11,
			children: [/* @__PURE__ */ jsx("span", {
				"data-slot": "in-timer-name",
				className: "min-w-0 truncate",
				title: name,
				children: name
			}), /* @__PURE__ */ jsx("span", {
				"data-slot": "in-timer-sum",
				className: "shrink-0",
				children: text
			})]
		}, key);
		return /* @__PURE__ */ jsxs("span", {
			ref,
			id,
			"aria-hidden": true,
			...TOP$1,
			"data-slot": "in-timer-card",
			className: cx(MENU$1.box, OVER$1, CARD$1, "in-timer-card whitespace-nowrap tabular-nums"),
			children: [
				sums.lines.map((l, i) => line(l.name, l.text, i)),
				sums.together && /* @__PURE__ */ jsxs("span", {
					"data-slot": "in-timer-together",
					className: cx(LINE$11, "text-in-ink-soft"),
					children: [/* @__PURE__ */ jsx("span", {
						"data-slot": "in-timer-name",
						children: "At the same time"
					}), /* @__PURE__ */ jsx("span", {
						"data-slot": "in-timer-sum",
						children: sums.together
					})]
				}),
				/* @__PURE__ */ jsxs("span", {
					"data-slot": "in-timer-total",
					className: cx(LINE$11, "font-semibold", sums.lines.length > 0 && "mt-in-1 border-t border-in-line pt-in-1"),
					children: [/* @__PURE__ */ jsx("span", {
						"data-slot": "in-timer-name",
						children: "Worked"
					}), /* @__PURE__ */ jsx("span", {
						"data-slot": "in-timer-sum",
						children: sums.total
					})]
				})
			]
		});
	}
	/** How long agents worked on something, and how it stands. It counts on only while one works. A small card shows what the time is made of. */
	function Timer({ state, worked, partly, at, parts, together, whole, label, onPress, card = true, className }) {
		const me = (0, react.useRef)(null), id = (0, react.useId)(), [, draw] = (0, react.useReducer)((n) => n + 1, 0);
		const [host, setHost] = (0, react.useState)(void 0);
		const pressed = (0, react.useRef)(false), { open, show, close, enter, leave } = useCard(() => {
			pressed.current = false;
		});
		const from = momentOf(at), runs = state === "works" && from !== null;
		(0, react.useEffect)(() => {
			if (runs) return count(draw);
		}, [runs]);
		(0, react.useEffect)(() => {
			if (!card) return;
			const el = me.current, link = el.parentElement.closest(HOST);
			setHost(link);
			if (!link) return;
			function focus() {
				if (link.matches(":focus-visible") && link.querySelector("[data-slot=in-timer]") === el) show();
			}
			link.addEventListener("focus", focus);
			link.addEventListener("blur", close);
			return () => {
				link.removeEventListener("focus", focus);
				link.removeEventListener("blur", close);
			};
		}, [card]);
		(0, react.useEffect)(() => {
			if (!open || !host || host.hasAttribute("aria-describedby")) return;
			host.setAttribute("aria-describedby", id);
			return () => host.removeAttribute("aria-describedby");
		}, [open, host]);
		const chooses = !!host?.matches("[role=option]");
		const more = runs ? Math.max(0, Math.floor(Date.now() / 1e3) - Math.floor(from / 1e3)) : 0;
		const took = worked === null ? null : Math.max(0, Math.floor(worked)) + more, full = took === null ? "?" : duration(took * 1e3), text = took === null ? "?" : whole ? full : brief(took);
		const stop = card && host === null && !!(onPress || parts?.length || partly || text !== full);
		const { look, words } = STATE$2[state], time = took === null ? "time not known" : `${partly ? "at least " : ""}${inFull(took)} worked`;
		function press(e) {
			const inside = e.target.closest("[data-slot=in-timer-card]");
			if (!inside && chooses) {
				close();
				return;
			}
			e.preventDefault();
			e.stopPropagation();
			if (inside) return;
			if (onPress) {
				close();
				onPress();
			} else if (open && (pressed.current || !e.detail)) close();
			else {
				show();
				pressed.current = true;
			}
		}
		function key(e) {
			if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ") && !e.repeat) press(e);
		}
		return /* @__PURE__ */ jsxs("span", {
			ref: me,
			"data-slot": "in-timer",
			"data-state": state,
			role: stop ? "button" : "img",
			tabIndex: stop ? 0 : void 0,
			"aria-label": [
				label,
				time,
				words
			].filter(Boolean).join(", "),
			"aria-expanded": stop && !onPress ? open : void 0,
			"aria-describedby": open && stop ? id : void 0,
			...card && {
				onClick: press,
				onKeyDown: key,
				onPointerEnter: enter,
				onPointerLeave: leave,
				onFocus: (e) => {
					if (e.currentTarget.matches(":focus-visible")) show();
				},
				onBlur: close
			},
			className: cx("in-timer", WORKING.box, HIT$1, whole ? WHOLE$1 : BRIEF, onPress || chooses ? "cursor-pointer" : "cursor-default", look, className),
			children: [/* @__PURE__ */ jsx("span", {
				"aria-hidden": true,
				"data-slot": "in-timer-time",
				children: text
			}), open && card && /* @__PURE__ */ jsx(Card$1, {
				id,
				button: me,
				close,
				sums: sumsOf({
					worked,
					partly,
					parts,
					together
				}, more)
			})]
		});
	}
	// src/ui/loading.tsx
	/** The page itself waits for something. It shows after a second, so what is quick never blinks. */
	function Loading({ since, now, children }) {
		return /* @__PURE__ */ jsx("div", {
			role: "status",
			"data-slot": "in-loading",
			className: "in-loading flex items-center gap-in-2 text-in-small text-in-ink-soft",
			children: (useLate(true) || now) && /* @__PURE__ */ jsxs(react.Fragment, { children: [/* @__PURE__ */ jsx(Working, { since }), children || "Loading"] })
		});
	}
	// src/lib/follow.ts
	/** What a link takes. Without an address it does nothing but call back. */
	function follow(to, call) {
		return {
			href: to.href || "#",
			onClick: (e) => {
				if (!to.href) e.preventDefault();
				call?.(e);
			}
		};
	}
	// src/ui/status.tsx
	var WORD$3 = {
		idle: "px-in-1 bg-[var(--resting,var(--fill))] text-in-ink-soft",
		running: "text-in-active-ink",
		done: "px-in-1 bg-in-done-ground text-in-done-ink",
		you: "px-in-1 bg-in-asks-ground text-in-asks-ink [&:where(.is-asking_*)]:px-0 [&:where(.is-asking_*)]:bg-transparent",
		fail: "px-in-1 bg-in-failed-ground text-in-failed-ink"
	};
	var LINK$4 = "underline underline-offset-3 group-part-hover/status:decoration-2";
	var LINK_YOU = "group-part-hover/status:bg-in-asks-over [&:where(.is-asking_*)]:group-part-hover/status:bg-transparent";
	/** Every state is a word on a ground of its own colour. What works has its time there, and a word beside it if it needs one. */
	function Status({ tone, since, href, onClick, label, card, className, children }) {
		const at = tone || "idle", goes = !!(href || onClick);
		const inside = /* @__PURE__ */ jsxs(react.Fragment, { children: [tone === "running" && /* @__PURE__ */ jsx(Working, {
			since,
			label: children && momentOf(since) === null ? void 0 : "Works",
			spoken: true
		}), children && /* @__PURE__ */ jsx("span", {
			"data-slot": "in-status-word",
			className: cx("in-status-word font-medium", WORD$3[at], goes && LINK$4, goes && at === "you" && LINK_YOU),
			children
		})] });
		const all = {
			className: cx("in-status group/status inline-flex items-center gap-in-2 whitespace-nowrap text-in-small", goes && "min-h-in-6 self-start", className),
			"data-tone": at,
			"aria-label": label || void 0,
			"data-card": card || void 0
		};
		return goes ? /* @__PURE__ */ jsx("a", {
			"data-slot": "in-status",
			...all,
			...follow({ href }, onClick),
			children: inside
		}) : /* @__PURE__ */ jsx("span", {
			"data-slot": "in-status",
			...all,
			children: inside
		});
	}
	// src/ui/progress.tsx
	var TRACK = "in-progress-track h-in-2 w-[calc(var(--unit)*16)] overflow-hidden bg-in-fill";
	function Progress({ done, total, label, className }) {
		const width = total > 0 ? Math.min(100, Math.round(done / total * 100)) : 0;
		return /* @__PURE__ */ jsxs("span", {
			"data-slot": "in-progress",
			className: cx("in-progress inline-flex items-center gap-in-2", className),
			children: [/* @__PURE__ */ jsx("span", {
				role: "progressbar",
				"aria-label": label || "Progress",
				"aria-valuemin": 0,
				"aria-valuemax": total,
				"aria-valuenow": done,
				"data-slot": "in-progress-track",
				className: TRACK,
				children: /* @__PURE__ */ jsx("span", {
					"data-slot": "in-progress-bar",
					className: cx("in-progress-bar block h-full", done >= total ? "bg-in-ink-faint" : "bg-in-active"),
					style: { width: `${width}%` }
				})
			}), /* @__PURE__ */ jsx("span", {
				"data-slot": "in-progress-text",
				className: "in-progress-text text-in-small whitespace-nowrap text-in-ink-soft tabular-nums",
				children: `${done} of ${total}`
			})]
		});
	}
	// src/lib/line.ts
	var MONTHS$1 = [
		"Jan",
		"Feb",
		"Mar",
		"Apr",
		"May",
		"Jun",
		"Jul",
		"Aug",
		"Sep",
		"Oct",
		"Nov",
		"Dec"
	];
	/** A moment as people write it: 24 Dec, 16:44. It is the time where you are. The year is only there when it is not this one. */
	function dayOf(ms) {
		const d = new Date(ms), y = d.getFullYear();
		return `${d.getDate()} ${MONTHS$1[d.getMonth()]}${y === (/* @__PURE__ */ new Date()).getFullYear() ? "" : ` ${y}`}`;
	}
	function clockOf(ms) {
		const d = new Date(ms);
		return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
	}
	function sameDay(a, b) {
		return new Date(a).toDateString() === new Date(b).toDateString();
	}
	function lengthOf(ms) {
		return ms < 1e3 ? "<1s" : duration(ms);
	}
	function sentence(t) {
		return /[.?!]$/.test(t) ? t : `${t}.`;
	}
	/** The times under a line: both ends, and between them round times of the smallest step that has room for its words. room: how many letters fit. */
	function ticksOf(from, to, open, room) {
		const DAY = 1440, span = (to - from) / 6e4, d = new Date(from), one = sameDay(from, to), y = d.getFullYear(), m = d.getMonth(), day = d.getDate();
		const end = (ms) => one ? clockOf(ms) : span > 3 * DAY ? dayOf(ms) : `${dayOf(ms)}, ${clockOf(ms)}`;
		const first = {
			at: 0,
			text: end(from)
		}, last = {
			at: 1,
			text: open ? "now" : end(to)
		};
		const left = (t) => t.at * (room - (t === last ? t.text.length : 0)) - (t === first || t === last ? 0 : t.text.length / 2);
		const clear = (a, b) => left(a) + a.text.length + 2 <= left(b);
		if (first.text === last.text || !clear(first, last)) return [first];
		const steps = [
			...[
				1,
				2,
				5,
				10,
				15,
				30,
				60,
				120,
				180,
				360,
				720
			].map((n) => [n, (k) => new Date(y, m, day, 0, k * n)]),
			...[
				1,
				2,
				7,
				14
			].map((n) => [n * DAY, (k) => new Date(y, m, day + k * n)]),
			...[
				1,
				3,
				6,
				12,
				60,
				240
			].map((n) => [n * 30 * DAY, (k) => new Date(y, m + k * n, 1)])
		];
		for (const [step, moment] of steps) {
			if (span / step > 8) continue;
			let list = [];
			for (let k = 0, at; (at = +moment(k)) < to; k++) if (at > from) list.push({
				at: (at - from) / (to - from),
				text: step < DAY && clockOf(at) !== "00:00" ? clockOf(at) : dayOf(at)
			});
			list = list.filter((t) => clear(first, t) && clear(t, last));
			if (list.every((t, n) => !n || clear(list[n - 1], t))) return [
				first,
				...list,
				last
			];
		}
		return [first, last];
	}
	/** What to draw of stretches. One of 4 pixels or more is as wide as it lasted. One that is shorter alone keeps 2 pixels, over what is beside it.
	Where shorter ones follow each other, each 3 pixels show the kind that takes most of them, so that a thousand never make the line longer. */
	function marksOf(list, from, span, width) {
		const marks = [];
		let run = [];
		const px = (ms) => (ms - from) / span * width;
		function flush() {
			if (!run.length) return;
			const a = list[run[0]].from, b = list[run[run.length - 1]].to, n = Math.max(1, Math.floor((px(b) - px(a)) / 3));
			let next = 0;
			for (let c = 0; c < n; c++) {
				const l = a + (b - a) * c / n, r = a + (b - a) * (c + 1) / n, sums = /* @__PURE__ */ new Map();
				let best = null, many = 0;
				while (next < run.length && list[run[next]].to <= l) next++;
				for (let j = next; j < run.length && list[run[j]].from < r; j++) {
					const x = list[run[j]], took = Math.min(x.to, r) - Math.max(x.from, l), s = sums.get(x.kind) || {
						sum: 0,
						top: 0,
						at: run[j]
					};
					s.sum += took;
					if (took > s.top) {
						s.top = took;
						s.at = run[j];
					}
					sums.set(x.kind, s);
					many++;
					if (!best || s.sum > best.sum) best = s;
				}
				if (best) marks.push({
					from: l,
					to: r,
					at: best.at,
					many,
					thin: px(r) - px(l) < 3
				});
			}
			run = [];
		}
		list.forEach((x, i) => {
			if (px(x.to) - px(x.from) >= 4) {
				flush();
				marks.push({
					from: x.from,
					to: x.to,
					at: i,
					many: 1
				});
			} else {
				if (run.length && list[run[run.length - 1]].to < x.from) flush();
				run.push(i);
			}
		});
		flush();
		return marks;
	}
	// src/ui/popover.tsx
	var BOX$8 = "in-popover w-[calc(var(--unit)*64)] max-w-full p-in-3 [&>*+*]:mt-in-2";
	function PopoverBox({ id, label, className, children, ...placed }) {
		const ref = (0, react.useRef)(null), { button, close } = placed;
		usePlaced(ref, placed, () => {
			const box = ref.current;
			(box.querySelector("button, a[href], input, textarea, select") || box).focus();
		});
		function key(e) {
			if (e.key === "Escape") {
				e.preventDefault();
				e.stopPropagation();
				button.focus();
				close();
			}
		}
		function leave(e) {
			if (e.relatedTarget && !ref.current.contains(e.relatedTarget) && e.relatedTarget !== button) close();
		}
		return /* @__PURE__ */ jsx("div", {
			ref,
			id,
			role: "dialog",
			"aria-label": label,
			...TOP$1,
			tabIndex: -1,
			"data-slot": "in-popover",
			className: cx(MENU$1.box, OVER$1, BOX$8, className),
			onKeyDown: key,
			onBlur: leave,
			children
		});
	}
	/** A few words and one thing to do, beside the button that opens it. */
	function Popover({ label, trigger, align, className, children }) {
		const [open, set] = (0, react.useState)(false), id = (0, react.useId)(), wrap = (0, react.useRef)(null);
		if (!trigger) return /* @__PURE__ */ jsx("div", {
			role: "group",
			"aria-label": label,
			"data-slot": "in-popover",
			className: cx(MENU$1.box, BOX$8, className),
			children
		});
		function press(e) {
			trigger.props.onClick?.(e);
			if (open) e.currentTarget.focus();
			set(!open);
		}
		return /* @__PURE__ */ jsxs("span", {
			ref: wrap,
			"data-slot": "in-menu-anchor",
			className: ANCHOR,
			children: [(0, react.cloneElement)(trigger, {
				"aria-haspopup": "dialog",
				"aria-expanded": open,
				"aria-controls": open ? id : void 0,
				onClick: press
			}), open && /* @__PURE__ */ jsx(PopoverBox, {
				id,
				label,
				align,
				className,
				button: wrap.current.querySelector("button, a"),
				close: () => set(false),
				children
			})]
		});
	}
	// src/ui/limits.tsx
	var DAY$2 = 864e5, TITLE$4 = "Limits of your subscription";
	var LOOK$15 = {
		calm: {
			value: "font-semibold text-in-ink",
			bar: "bg-in-ink-soft"
		},
		near: {
			value: "font-semibold text-in-asks-ink",
			bar: "bg-in-asks"
		},
		full: {
			value: "font-semibold text-in-failed-ink",
			bar: "bg-in-failed"
		},
		old: {
			value: "font-normal text-in-ink-faint",
			bar: "bg-in-ink-faint"
		}
	};
	var BUTTON = "in-limits-button flex w-full flex-col text-left tabular-nums part-hover:bg-in-hover part-aria-expanded:bg-in-hover part-focus-visible:-outline-offset-2";
	/** A day in a word: the weekday, or the date when that weekday could also be today. Without a year, as no limit is that long and the folded sidebar has no room for it. */
	function dayWord(ms, now, short) {
		return ms - new Date(now).setHours(0, 0, 0, 0) < 7 * DAY$2 ? new Date(ms).toLocaleDateString("en", { weekday: short ? "short" : "long" }) : dayOf(ms).split(" ", 2).join(" ");
	}
	/** What to say of a limit at this moment. Once it has started again, its number is one from before. */
	function stands({ used, startsAgain }, now, old) {
		const again = momentOf(startsAgain), past = again !== null && again <= now, today = again !== null && sameDay(again, now), soon = again !== null && !past && again - now < DAY$2;
		const n = used >= 100 ? 100 : Math.max(0, Math.min(99, Math.round(used))), full = n === 100 && !past;
		const when = again === null ? "" : past ? "has started again since" : `starts again ${today ? "" : `${dayWord(again, now)} `}at ${clockOf(again)}`;
		const left = soon ? `, in ${duration(Math.ceil((again - now) / 6e4) * 6e4).replace("h", " h").replace("m", " min")}` : "";
		return {
			n,
			when,
			look: LOOK$15[old || past ? "old" : full ? "full" : n >= 80 ? "near" : "calm"],
			words: full ? "Used up" : `${n}% used`,
			line: when && when[0].toUpperCase() + when.slice(1) + left,
			small: full && again !== null ? soon ? clockOf(again) : dayWord(again, now, true) : `${n}%`
		};
	}
	/** How much of each limit is used, in a sidebar. Pressing it shows when each starts again, whose they are and how old the numbers are. */
	function Limits({ limits, readAt, old, login, folded, className }) {
		const some = limits.length > 0, [, draw] = (0, react.useReducer)((n) => n + 1, 0);
		(0, react.useEffect)(() => {
			if (some) return count(draw);
		}, [some]);
		if (!some) return null;
		const now = Date.now(), read = momentOf(readAt), age = read === null ? null : Math.max(0, Math.floor((now - read) / 1e3)), who = [login?.plan, login?.email].filter(Boolean).join(", ");
		const all = limits.map((l) => ({
			...l,
			...stands(l, now, old)
		}));
		const aged = old ? `Could not be read. These are ${age === null ? "the last numbers" : `from ${spoken(age)} ago`}` : age === null ? "" : `Read ${age < 60 ? "just now" : `${spoken(age)} ago`}`;
		const said = all.map((l) => [
			l.name,
			l.words.toLowerCase(),
			l.when
		].filter(Boolean).join(", ")).concat(old ? aged : []).join(". ");
		const bar = (l, look) => /* @__PURE__ */ jsx("span", {
			"aria-hidden": true,
			"data-slot": "in-limit-track",
			className: cx("in-limit-track block bg-in-fill", look),
			children: /* @__PURE__ */ jsx("span", {
				"data-slot": "in-limit-bar",
				className: cx("in-limit-bar block h-full", l.look.bar),
				style: { width: `${l.n}%` }
			})
		});
		const long = all.map((l) => /* @__PURE__ */ jsxs("span", {
			"data-slot": "in-limit",
			className: "in-limit flex flex-col gap-in-1 text-in-small text-in-ink tabular-nums",
			children: [
				/* @__PURE__ */ jsxs("span", {
					"data-slot": "in-limit-head",
					className: "flex justify-between gap-in-2",
					children: [/* @__PURE__ */ jsx("span", {
						"data-slot": "in-limit-name",
						children: l.name
					}), /* @__PURE__ */ jsx("span", {
						"data-slot": "in-limit-value",
						className: cx("in-limit-value", l.look.value),
						children: l.words
					})]
				}),
				bar(l, "h-in-2"),
				l.line && /* @__PURE__ */ jsx("span", {
					"data-slot": "in-limit-when",
					className: "in-limit-when text-in-tiny text-in-ink-soft",
					children: l.line
				})
			]
		}, l.name));
		const small = () => all.map((l) => /* @__PURE__ */ jsxs("span", {
			"data-slot": "in-limit",
			className: "in-limit flex flex-col items-center gap-in-0.5 text-in-tiny leading-in-tight text-in-ink-soft",
			children: [
				/* @__PURE__ */ jsx("span", {
					"data-slot": "in-limit-name",
					children: l.short || l.name
				}),
				/* @__PURE__ */ jsx("span", {
					"data-slot": "in-limit-value",
					className: cx("in-limit-value text-in-small", l.look.value),
					children: l.small
				}),
				bar(l, "h-in-1 w-in-8")
			]
		}, l.name));
		return /* @__PURE__ */ jsx("div", {
			"data-slot": "in-limits",
			className: cx("in-limits grid", className),
			children: /* @__PURE__ */ jsxs(Popover, {
				label: TITLE$4,
				align: "beside",
				className: "[&>*+*]:mt-in-3",
				trigger: /* @__PURE__ */ jsx("button", {
					type: "button",
					"aria-label": said,
					"data-slot": "in-limits-button",
					className: cx(BUTTON, folded ? "gap-in-2 pt-in-2 pb-in-3" : "gap-in-3 px-in-4 py-in-3"),
					children: folded ? small() : long
				}),
				children: [
					/* @__PURE__ */ jsx("h2", {
						"data-slot": "in-limits-title",
						className: "text-in-small font-semibold",
						children: TITLE$4
					}),
					long,
					(who || aged) && /* @__PURE__ */ jsxs("div", {
						"data-slot": "in-limits-about",
						className: "in-limits-about border-t border-in-line pt-in-2 text-in-tiny text-in-ink-soft wrap-anywhere",
						children: [who && /* @__PURE__ */ jsx("p", {
							"data-slot": "in-limits-who",
							children: who
						}), aged && /* @__PURE__ */ jsx("p", {
							"data-slot": "in-limits-age",
							children: aged
						})]
					})
				]
			})
		});
	}
	// src/ui/blocks.tsx
	var SAID$2 = [
		["done", "merged"],
		["open", "open"],
		["doing", "in progress"],
		["todo", "planned"]
	];
	var FILL = {
		done: "border-in-ink-soft bg-in-ink-soft",
		open: "border-in-ink-soft",
		doing: "border-in-active bg-in-active-fill",
		todo: "border-transparent bg-in-lit-over [&:where(.is-asking_*)]:bg-[color-mix(in_oklab,var(--ink)_28%,var(--asks-ground))]"
	};
	/** One block for each pull request. Its name says in words what the fills say. */
	function Blocks({ items, className }) {
		if (!items.length) return null;
		const states = items.map(({ state }) => state === "working" ? "doing" : state);
		const said = SAID$2.map(([state, word]) => [states.filter((s) => s === state).length, word]).filter(([n]) => n).map(([n, word]) => `${n} ${word}`);
		const name = `${items.length} ${items.length === 1 ? "PR" : "PRs"}: ${said.join(", ")}`;
		return /* @__PURE__ */ jsx("span", {
			role: "img",
			"aria-label": name,
			title: name,
			"data-slot": "in-blocks",
			className: cx("in-blocks flex min-h-in-4 flex-wrap items-center gap-in-1", className),
			children: states.map((state, n) => /* @__PURE__ */ jsx("i", {
				"data-slot": "in-block",
				"data-state": state,
				className: cx("h-in-2 w-in-4 border", FILL[state])
			}, n))
		});
	}
	// src/ui/modal.tsx
	/** The ground of what floats over everything else, for Dialog, Palette and LargePicture. */
	var FLOATS$1 = "rounded-in-md border border-in-line bg-in-ground shadow-in-lg";
	/** What lies over the page is never larger than the window, with a little of the page around it. */
	var FITS = "max-w-[calc(100%-2*var(--space-4))] max-h-[calc(100%-2*var(--space-4))]";
	var LOOK$14 = "m-auto text-in-ink backdrop:bg-in-veil";
	/** The browser's own modal: the page behind cannot be reached, and the focus goes back where it was. */
	function Modal({ label, onClose, back: other, loose, fields, "data-slot": slot = "in-modal", className, children }) {
		const ref = (0, react.useRef)(null), close = (0, react.useRef)(onClose), [from] = (0, react.useState)(() => document.activeElement);
		close.current = onClose;
		(0, react.useLayoutEffect)(() => {
			const el = ref.current;
			let leaving = false, began = false;
			const ask = () => close.current?.();
			function cancel(e) {
				if (e.target === el) {
					e.preventDefault();
					ask();
				}
			}
			function closed(e) {
				if (e.target === el && !leaving && !el.open) ask();
			}
			function tab(e) {
				if (e.key !== "Tab" || e.defaultPrevented) return;
				const all = [...el.querySelectorAll("a[href], button, input, select, textarea, summary, [tabindex]")].filter((n) => !n.disabled && n.tabIndex >= 0 && n.getClientRects().length);
				const first = all[0], last = all[all.length - 1];
				if (!first || !last) return e.preventDefault();
				const at = document.activeElement;
				if (at === (e.shiftKey ? first : last) || !el.contains(at) || at === el) {
					e.preventDefault();
					(e.shiftKey ? last : first).focus();
				}
			}
			function beside(e) {
				const b = el.getBoundingClientRect();
				return e.target === el && (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom);
			}
			function down(e) {
				began = beside(e);
			}
			function press(e) {
				if (loose && began && beside(e)) ask();
			}
			el.addEventListener("cancel", cancel);
			el.addEventListener("close", closed);
			el.addEventListener("keydown", tab);
			el.addEventListener("pointerdown", down);
			el.addEventListener("click", press);
			el.showModal();
			if (fields) el.querySelector("input, textarea, select")?.focus();
			return () => {
				leaving = true;
				if (el.open) el.close();
				el.removeEventListener("cancel", cancel);
				el.removeEventListener("close", closed);
				el.removeEventListener("keydown", tab);
				el.removeEventListener("pointerdown", down);
				el.removeEventListener("click", press);
				const to = other?.() || from;
				if (to && to.isConnected && to !== document.body) to.focus();
			};
		}, []);
		return /* @__PURE__ */ jsx("dialog", {
			ref,
			"aria-label": label,
			"data-slot": slot,
			className: cx(LOOK$14, className),
			children
		});
	}
	// src/ui/dialog.tsx
	var BOX$7 = "in-dialog flex flex-col gap-in-3 p-in-6";
	var MIDDLE$1 = "w-[calc(var(--unit)*112)]";
	var SIDE$1 = "w-[calc(var(--unit)*140)] pt-in-3";
	var AT_SIDE = "mr-0 my-0 h-full max-h-none rounded-none border-y-0 border-r-0";
	function Dialog({ title, open, onClose, actions, side, over, className, children }) {
		const look = cx(BOX$7, side ? SIDE$1 : MIDDLE$1);
		const inside = /* @__PURE__ */ jsxs(react.Fragment, { children: [
			side && /* @__PURE__ */ jsxs("div", {
				"data-slot": "in-dialog-out",
				className: "-mr-in-2 flex items-center",
				children: [
					over && /* @__PURE__ */ jsx("span", {
						"data-slot": "in-row-meta",
						className: "in-row-meta",
						children: over
					}),
					/* @__PURE__ */ jsx("span", {
						"data-slot": "in-spacer",
						className: "flex-1"
					}),
					/* @__PURE__ */ jsx(IconButton, {
						icon: "x",
						label: "Close",
						onClick: () => onClose?.()
					})
				]
			}),
			/* @__PURE__ */ jsx("h2", {
				"data-slot": "in-dialog-title",
				className: side ? "text-in-prose-2 font-semibold leading-in-tight" : "text-in-text font-semibold",
				children: title
			}),
			/* @__PURE__ */ jsx("div", {
				"data-slot": "in-dialog-body",
				className: cx("in-dialog-body flex flex-col", side ? "gap-in-4" : "gap-in-3 text-in-ink-soft"),
				children
			}),
			actions && /* @__PURE__ */ jsx("div", {
				"data-slot": "in-dialog-actions",
				className: "flex justify-end gap-in-2",
				children: actions
			})
		] });
		if (open === void 0) return /* @__PURE__ */ jsx("div", {
			role: "dialog",
			"aria-label": title,
			"data-slot": "in-dialog",
			className: cx(FLOATS$1, look, "max-w-full", className),
			children: inside
		});
		return open ? /* @__PURE__ */ jsx(Modal, {
			label: title,
			onClose,
			fields: side,
			"data-slot": "in-dialog",
			className: cx(FLOATS$1, FITS, look, "overflow-y-auto", side && AT_SIDE, className),
			children: inside
		}) : null;
	}
	// src/ui/large-picture.tsx
	var BOX$6 = "in-large flex-col overflow-hidden p-0 part-open:flex max-md:w-full max-md:rounded-none max-md:border-x-0";
	var HEAD$6 = "in-large-head flex min-h-[var(--head)] shrink-0 items-center gap-in-2 border-b border-in-line py-in-1 pr-in-2 pl-in-4";
	var BODY = "in-large-body relative min-h-[calc(var(--unit)*24)] overflow-y-auto overscroll-contain bg-in-band";
	/** One of the pictures of Pictures, large over the page.
	When the one you look at is taken away, it goes on to the one that took its place, and closes when none is left. Then too it calls onAt.
	Leave it in place while it is closed: it keeps an Escape that is still held away from the page. */
	function LargePicture({ items: given, at: want, onAt, label, className }) {
		const items = given || [], n = items.length, many = n > 1, closed = want === void 0 || want === null;
		const last = (0, react.useRef)(null), list = (0, react.useRef)(null), head = (0, react.useRef)(null), body = (0, react.useRef)(null);
		const hear = (0, react.useRef)(() => {}), found = (0, react.useRef)(null), held = (0, react.useRef)(false), [known, know] = (0, react.useState)({});
		const place = (id) => items.findIndex((i) => i.id === id);
		let at = closed ? -1 : place(want);
		const gone = !closed && at < 0 && found.current === want;
		if (at >= 0) found.current = want;
		else if (!closed && last.current) at = still(last.current);
		function still(was) {
			const now = place(was.id);
			if (now >= 0) return now;
			if (!was.ids.some((i) => place(i) >= 0)) return Math.min(was.at, n - 1);
			for (let before = was.at - 1; before >= 0; before--) {
				const i = place(was.ids[before]);
				if (i >= 0) return Math.min(i + 1, n - 1);
			}
			return 0;
		}
		const x = items[at], open = !!x, id = x ? x.id : null;
		if (x) {
			if (!last.current) list.current = document.activeElement && document.activeElement.closest("[data-slot=in-pictures]");
			last.current = {
				id: x.id,
				at,
				ids: items.map((i) => i.id)
			};
		}
		function go(step) {
			if (many) onAt(items[(at + step + n) % n].id);
		}
		function close() {
			onAt(null);
		}
		function back() {
			const was = last.current, ids = was.ids.map(String);
			let to, least = 1e400;
			list.current?.querySelectorAll("[data-picture]").forEach((b) => {
				const i = ids.indexOf(b.dataset.picture), far = Math.abs(i - was.at);
				if (i >= 0 && far <= least) {
					least = far;
					to = b;
				}
			});
			return to;
		}
		hear.current = (e) => {
			const k = e.key, el = body.current, page = el.clientHeight * .9, down = {
				ArrowDown: 40,
				ArrowUp: -40,
				PageDown: page,
				PageUp: -page,
				Home: -el.scrollHeight,
				End: el.scrollHeight
			}[k];
			if (e.altKey || e.ctrlKey || e.metaKey || e.target !== document.body && !el.closest("dialog").contains(e.target)) return;
			if (k === "Escape") {
				held.current = true;
				close();
			} else if (k === "ArrowLeft") go(-1);
			else if (k === "ArrowRight") go(1);
			else if (down) el.scrollTop += down;
			else return;
			e.preventDefault();
			e.stopPropagation();
		};
		(0, react.useEffect)(() => {
			function again(e) {
				if (e.key !== "Escape" || !held.current) return;
				if (e.repeat) {
					e.preventDefault();
					e.stopPropagation();
				} else held.current = false;
			}
			function up(e) {
				if (e.type === "blur" || e.key === "Escape") held.current = false;
			}
			window.addEventListener("keydown", again, true);
			window.addEventListener("keyup", up, true);
			window.addEventListener("blur", up);
			return () => {
				window.removeEventListener("keydown", again, true);
				window.removeEventListener("keyup", up, true);
				window.removeEventListener("blur", up);
			};
		}, []);
		(0, react.useLayoutEffect)(() => {
			if (!open) return;
			const key = (e) => hear.current(e);
			document.addEventListener("keydown", key, true);
			head.current.querySelectorAll("button")[many ? 1 : 0].focus();
			return () => document.removeEventListener("keydown", key, true);
		}, [open]);
		(0, react.useLayoutEffect)(() => {
			if (open && !many && !head.current.contains(document.activeElement)) head.current.querySelector("button").focus();
		}, [open, many]);
		(0, react.useLayoutEffect)(() => {
			if (open) body.current.scrollTop = 0;
		}, [id]);
		(0, react.useEffect)(() => {
			if (!open) {
				last.current = null;
				found.current = null;
				know((o) => o.failed ? {} : o);
			}
			if (gone) onAt(id);
		}, [
			closed,
			open,
			gone,
			id,
			want
		]);
		if (!x) return null;
		const name = x.label || (many ? `Screenshot ${at + 1} of ${n}` : "Screenshot"), count = x.label && many && `${at + 1} of ${n}`, seen = known.src === x.src ? known : {};
		const words = seen.failed ? "This screenshot could not be loaded." : !x.src && (x.busy ? "This screenshot is on its way." : "There is no picture to show here.");
		return /* @__PURE__ */ jsxs(Modal, {
			label: `${label ? `${label}: ` : ""}${name}${count ? `, ${count}` : ""}`,
			onClose: close,
			back,
			loose: true,
			"data-slot": "in-large",
			className: cx(FLOATS$1, BOX$6, className),
			children: [/* @__PURE__ */ jsxs("div", {
				ref: head,
				"data-slot": "in-large-head",
				className: HEAD$6,
				children: [
					/* @__PURE__ */ jsxs("div", {
						role: "status",
						"data-slot": "in-large-name",
						className: "min-w-0 flex-1 wrap-anywhere",
						children: [
							/* @__PURE__ */ jsx("h2", {
								"data-slot": "in-large-title",
								className: "inline text-in-text font-semibold",
								children: name
							}),
							count && " ",
							count && /* @__PURE__ */ jsx("span", {
								"data-slot": "in-row-meta",
								className: "in-row-meta ml-in-2 whitespace-nowrap",
								children: count
							})
						]
					}),
					many && /* @__PURE__ */ jsx(Button, {
						variant: "outline",
						size: "xs",
						onClick: () => go(-1),
						children: "Previous"
					}),
					many && /* @__PURE__ */ jsx(Button, {
						variant: "outline",
						size: "xs",
						onClick: () => go(1),
						children: "Next"
					}),
					/* @__PURE__ */ jsx(IconButton, {
						icon: "x",
						label: "Close",
						onClick: close
					})
				]
			}), /* @__PURE__ */ jsxs("div", {
				ref: body,
				"data-slot": "in-large-body",
				className: BODY,
				children: [words ? /* @__PURE__ */ jsx("p", {
					role: x.busy && !x.src ? "status" : "alert",
					"data-slot": "in-large-words",
					className: "px-in-4 py-in-8 text-center text-in-ink-soft",
					children: words
				}, id) : /* @__PURE__ */ jsx("img", {
					src: x.src,
					alt: x.label || `Screenshot ${at + 1}`,
					draggable: false,
					"data-slot": "in-large-image",
					"data-coming": !seen.src || void 0,
					className: cx("in-large-image mx-auto block h-auto max-w-full [-webkit-user-drag:none]", !seen.src && "invisible"),
					style: known.wide ? {
						"--wide": `${known.wide}px`,
						"--tall": known.tall
					} : void 0,
					onLoad: (e) => {
						const i = e.currentTarget, w = i.naturalWidth || 300;
						know({
							src: x.src,
							wide: w,
							tall: (i.naturalHeight || 150) / w
						});
					},
					onError: () => know({
						src: x.src,
						failed: true
					})
				}), !words && !seen.src && /* @__PURE__ */ jsx("div", {
					"data-slot": "in-large-wait",
					className: "absolute inset-0 grid place-items-center",
					children: /* @__PURE__ */ jsx(Loading, {})
				}, `wait${id}`)]
			})]
		});
	}
	// src/ui/several.tsx
	var LOOK$13 = "in-several inline-flex h-in-control-sm min-w-0 items-center gap-in-2 rounded-in-md px-in-2 text-in-small text-in-ink part-aria-expanded:bg-in-hover part-hover:bg-in-hover";
	var LIST$8 = "in-several-list -m-in-1 grid max-h-[40vh] overflow-y-auto p-in-1";
	/** One, several or all of something, where a select would let you choose only one. It says what is chosen. */
	function Several({ label, options, value, onChange, all, many, action, className }) {
		const list = options.map((o) => choice(o)), named = list.filter((o) => value.includes(o.value)).map((o) => o.label);
		const says = !named.length ? all : named.length < 3 ? named.join(" and ") : `${named.length} ${many}`;
		function key(e) {
			const at = e.target;
			if (e.key === "Enter" && at.type === "checkbox") {
				e.preventDefault();
				at.click();
			}
		}
		return /* @__PURE__ */ jsxs(Popover, {
			label,
			trigger: /* @__PURE__ */ jsxs("button", {
				type: "button",
				"data-slot": "in-several",
				className: cx(LOOK$13, className),
				"aria-label": `${label}: ${says}`,
				children: [/* @__PURE__ */ jsx("span", {
					"data-slot": "in-several-says",
					className: "truncate",
					children: says
				}), /* @__PURE__ */ jsx(Icon, { name: "chevron-down" })]
			}),
			children: [/* @__PURE__ */ jsxs("div", {
				"data-slot": "in-several-list",
				className: LIST$8,
				onKeyDown: key,
				children: [/* @__PURE__ */ jsx(Switch, {
					className: "wrap-anywhere",
					checked: !named.length,
					disabled: !named.length,
					onChange: () => onChange([]),
					children: all
				}), list.map((o) => /* @__PURE__ */ jsx(Switch, {
					className: "wrap-anywhere",
					checked: value.includes(o.value),
					onChange: (on) => onChange(on ? [...value, o.value] : value.filter((x) => x !== o.value)),
					children: o.label
				}, o.value))]
			}), action]
		});
	}
	// src/ui/mark.tsx
	var WORKS = "works";
	var STEP$2 = {
		done: ["check", "Done"],
		working: [WORKS, "An agent works on it"],
		running: ["circle-dot", "In progress"],
		ready: ["circle", "Ready"],
		proposed: ["circle", "Planned"],
		blocked: ["ban", "Waits"],
		you: ["circle-help", "Needs you"],
		review: ["git-pull-request", "In review"],
		confirm: ["git-pull-request", "Finished"],
		dropped: ["x", "Dropped"]
	};
	var ANY = [
		"works",
		"rests",
		"waits",
		"stuck",
		"done"
	];
	/** The states of a timer that say what the sign said. */
	var SAYS$3 = {
		[WORKS]: ANY,
		"circle-dot": ANY,
		"circle-half": ANY,
		circle: ANY,
		check: ["done"],
		"circle-alert": ["stuck"],
		"circle-help": ["waits"]
	};
	/** The timer says it by itself, so its word would be said twice. */
	var says = (icon, timer) => !!SAYS$3[icon]?.includes(timer.state);
	/** The place of a timer beside words that can go on in a next line, for a grid that starts where they do. */
	var FIRST_LINE$1 = "relative h-[1lh] grid-rows-[1lh]";
	/** What a row hands to the timers in it when its own ground is near theirs, so that each still stands on something: its ground is one that they would hardly be seen on, or not at all. Only a timer reads these, and a Status reads --resting. */
	var NEAR$2 = {
		/** Where you are, also on what waits for you. */
		on: "[--resting:var(--ground)] [--timer-works:var(--active-fill)] [--timer-done:var(--done-fill)] [--timer-stuck:var(--failed-fill)] [--timer-waits:var(--ground)]",
		/** Under the pointer. */
		over: "part-hover:[--resting:var(--ground)] part-hover:[--timer-works:var(--active-fill)] part-hover:[--timer-done:var(--done-fill)] part-hover:[--timer-stuck:var(--failed-fill)]",
		/** Under the pointer, on what waits for you. */
		asksOver: "part-hover:[--timer-waits:var(--ground)]",
		/** Where an agent works. */
		wash: "[--timer-works:var(--active-fill)] [--timer-done:var(--done-fill)] [--timer-stuck:var(--failed-fill)]",
		/** On a band. */
		band: "[--timer-done:var(--done-fill)] [--timer-stuck:var(--failed-fill)]"
	};
	/** With a timer, that one knows whether an agent is on it now. */
	var stateWith = (state, timer) => timer && (state === "working" || state === "running") ? timer.state === "works" ? "working" : "running" : state;
	/** What stands in front of a step or a pull request. A timer takes the place of the sign, and the word of the sign is still read out when the timer does not say it. quiet: the word stands elsewhere. */
	function mark([icon, label], since, className, timer, quiet) {
		return /* @__PURE__ */ jsx("span", {
			"data-slot": "in-path-mark",
			className: cx("in-path-mark grid w-[var(--mark)] shrink-0 place-items-center self-start", icon === "circle-dot" ? "text-in-ink" : "text-in-ink-faint", timer ? FIRST_LINE$1 : "mt-in-0.5 h-in-4", className),
			children: timer ? /* @__PURE__ */ jsxs(react.Fragment, { children: [/* @__PURE__ */ jsx(Timer, {
				...timer,
				className: cx(icon === "x" && "line-through", timer.className)
			}), !quiet && !says(icon, timer) && /* @__PURE__ */ jsx("span", {
				"data-slot": "in-heard",
				className: "in-heard sr-only",
				children: `, ${label}: `
			})] }) : icon === "works" ? /* @__PURE__ */ jsx(Working, {
				label,
				since
			}) : /* @__PURE__ */ jsx(Icon, {
				name: icon,
				size: 14,
				label
			})
		});
	}
	// src/ui/palette.tsx
	var OPEN$2 = "w-[calc(var(--unit)*140)] mt-[12vh] overflow-hidden";
	var IN_PLACE = "w-full max-w-[calc(var(--unit)*140)]";
	var SEARCH$1 = "in-palette-search relative -mx-in-1 -mt-in-1 mb-in-1 flex h-[var(--bar-height)] items-center gap-in-2 border-b border-in-line px-in-3 text-in-ink-soft";
	var FRONT$1 = "w-[var(--mark)] shrink-0";
	function PaletteBox({ groups: given, label, placeholder, onSelect, onClose, onQuery, filter, busy, since, note, over }) {
		const [words, setWords] = (0, react.useState)(""), [want, setOn] = (0, react.useState)(0), id = (0, react.useId)(), list = (0, react.useRef)(null), moved = (0, react.useRef)(false), q = words.trim().toLowerCase();
		const timed = !!busy && momentOf(since) !== null, late = useLate(timed);
		const groups = given.map((g) => ({
			label: g.label,
			items: filter === false ? g.items : g.items.filter((i) => i.label.toLowerCase().includes(q))
		})).filter((g) => g.items.length);
		const all = groups.flatMap((g) => g.items), on = Math.min(want, all.length - 1);
		(0, react.useEffect)(() => {
			const el = list.current.querySelector(".is-on");
			if (el && moved.current) el.scrollIntoView({ block: "nearest" });
			moved.current = true;
		}, [on]);
		function choose(it) {
			if (!it) return;
			onClose?.();
			it.onSelect?.(it);
			onSelect?.(it);
			if (it.href) window.location.assign(it.href);
		}
		function key(e) {
			if (e.nativeEvent.isComposing) return;
			if (e.key === "ArrowDown" && all.length) setOn((on + 1) % all.length);
			else if (e.key === "ArrowUp" && all.length) setOn((on - 1 + all.length) % all.length);
			else if (e.key === "Enter") choose(all[on]);
			else return;
			e.preventDefault();
		}
		const none = note || (timed ? late ? "Searching" : "\xA0" : busy && /* @__PURE__ */ jsx(Loading, { children: "Searching" })) || `Nothing matches “${words}”.`;
		let n = 0;
		return /* @__PURE__ */ jsxs(react.Fragment, { children: [
			/* @__PURE__ */ jsxs("div", {
				"data-slot": "in-palette-search",
				className: SEARCH$1,
				children: [late ? /* @__PURE__ */ jsx(Working, { since }) : /* @__PURE__ */ jsx(Icon, {
					name: "search",
					className: FRONT$1
				}), /* @__PURE__ */ jsx("input", {
					role: "combobox",
					"aria-label": label || "Search",
					"aria-expanded": all.length > 0,
					"aria-controls": id,
					"aria-autocomplete": "list",
					"aria-activedescendant": all.length ? id + on : void 0,
					autoComplete: "off",
					spellCheck: false,
					placeholder,
					value: words,
					onChange: (e) => {
						setWords(e.target.value);
						setOn(0);
						onQuery?.(e.target.value);
					},
					onKeyDown: key,
					"data-slot": "in-palette-input",
					className: "h-full min-w-0 flex-1 border-0 bg-transparent p-0 text-in-text text-in-ink outline-none placeholder:text-in-ink-faint placeholder:opacity-100"
				})]
			}),
			/* @__PURE__ */ jsx("div", {
				ref: list,
				id,
				role: "listbox",
				"aria-label": "Results",
				"data-slot": "in-palette-list",
				className: cx("in-palette-list", over && "max-h-[60vh] overflow-y-auto"),
				children: groups.map((g) => /* @__PURE__ */ jsxs("div", {
					"data-slot": "in-palette-group",
					role: g.label ? "group" : void 0,
					"aria-label": g.label,
					children: [g.label && /* @__PURE__ */ jsx("div", {
						"aria-hidden": true,
						"data-slot": "in-menu-label",
						className: MENU$1.label,
						children: g.label
					}), g.items.map((it) => {
						const i = n++;
						return /* @__PURE__ */ jsxs("button", {
							id: id + i,
							type: "button",
							role: "option",
							"aria-selected": i === on,
							tabIndex: -1,
							onMouseDown: it.timer ? (e) => e.preventDefault() : void 0,
							onMouseMove: () => {
								if (i !== on) setOn(i);
							},
							onClick: () => choose(it),
							"data-slot": "in-menu-item",
							className: cx(MENU$1.item, i === on && [MENU$1.on, it.timer && NEAR$2.on]),
							children: [
								it.state || it.timer ? mark(it.state && STEP$2[it.state] || STEP$2.ready, void 0, it.timer ? "self-center" : void 0, it.timer) : /* @__PURE__ */ jsx("span", {
									"data-slot": "in-menu-mark",
									className: cx(MENU$1.mark, FRONT$1),
									children: it.icon && /* @__PURE__ */ jsx(Icon, { name: it.icon })
								}),
								/* @__PURE__ */ jsxs("span", {
									"data-slot": "in-palette-hit",
									className: "min-w-0 flex-1 truncate",
									children: [
										it.label,
										it.meta && " ",
										it.meta && /* @__PURE__ */ jsx("span", {
											"data-slot": "in-row-meta",
											className: "in-row-meta ml-in-2",
											children: it.meta
										})
									]
								}),
								it.hint && /* @__PURE__ */ jsx("kbd", {
									"data-slot": "in-menu-hint",
									className: MENU$1.hint,
									children: it.hint
								})
							]
						}, i);
					})]
				}, g.label || ""))
			}),
			!all.length && /* @__PURE__ */ jsx("p", {
				"aria-hidden": true,
				"data-slot": "in-palette-none",
				className: "in-palette-none p-in-3 text-in-small text-in-ink-soft",
				children: none
			}),
			/* @__PURE__ */ jsx("span", {
				role: "status",
				"data-slot": "in-heard",
				className: "in-heard sr-only",
				children: !all.length ? none : q ? `${all.length}${all.length === 1 ? " result" : " results"}` : ""
			})
		] });
	}
	function Palette({ open, onOpen, className, ...box }) {
		const now = (0, react.useRef)({
			open,
			onOpen,
			onClose: box.onClose
		});
		now.current = {
			open,
			onOpen,
			onClose: box.onClose
		};
		(0, react.useEffect)(() => {
			function key(e) {
				const q = now.current;
				if (!q.onOpen || e.key.toLowerCase() !== "k" || !(e.metaKey || e.ctrlKey) || e.shiftKey || e.altKey) return;
				e.preventDefault();
				if (q.open) q.onClose?.();
				else if (!document.querySelector("dialog[open]")) q.onOpen();
			}
			window.addEventListener("keydown", key);
			return () => window.removeEventListener("keydown", key);
		}, []);
		if (open === void 0) return /* @__PURE__ */ jsx("div", {
			"data-slot": "in-palette",
			className: cx("in-palette p-in-1", FLOATS$1, IN_PLACE, className),
			children: /* @__PURE__ */ jsx(PaletteBox, { ...box })
		});
		return open ? /* @__PURE__ */ jsx(Modal, {
			label: box.label || "Search",
			onClose: box.onClose,
			loose: true,
			"data-slot": "in-palette",
			className: cx("in-palette p-in-1", FLOATS$1, FITS, OPEN$2, className),
			children: /* @__PURE__ */ jsx(PaletteBox, {
				...box,
				over: true
			})
		}) : null;
	}
	// src/ui/agent-link.tsx
	/** The same in words, each a piece of its own. */
	var runsOn = ({ maker, model, account }) => [model || makerOf(maker).name, account && `account ${account}`].filter(Boolean);
	function Card({ link, close, name, words }) {
		const ref = (0, react.useRef)(null);
		useCardPlaced(ref, link, close);
		return /* @__PURE__ */ jsxs("span", {
			ref,
			"aria-hidden": true,
			...TOP$1,
			"data-slot": "in-agent-card",
			className: cx(MENU$1.box, OVER$1, CARD$1, "in-agent-card whitespace-normal wrap-anywhere"),
			onClick: (e) => {
				e.preventDefault();
				e.stopPropagation();
			},
			children: [/* @__PURE__ */ jsx("span", {
				"data-slot": "in-agent-name",
				className: "block font-semibold",
				children: name
			}), /* @__PURE__ */ jsx("span", {
				"data-slot": "in-agent-runs",
				className: "block text-in-ink-soft",
				children: words.join(" · ")
			})]
		});
	}
	/** The way to an agent, with the mark of who made its model. It looks as a Source does, and stays in the app. A small card says the model and the account. */
	function AgentLink({ maker, model, account, href, onClick, children, className }) {
		const link = (0, react.useRef)(null), { open, show, close, enter, leave } = useCard(), words = runsOn({
			maker,
			model,
			account
		}), says = words.length > 0;
		return /* @__PURE__ */ jsxs("a", {
			ref: link,
			...follow({ href }, (e) => {
				close();
				onClick?.(e);
			}),
			"aria-description": words.join(", ") || void 0,
			"data-slot": "in-source",
			className: cx(SOURCE.small, "in-agent max-w-full min-w-0", className),
			onPointerEnter: says ? enter : void 0,
			onPointerLeave: leave,
			onFocus: (e) => {
				if (says && e.currentTarget.matches(":focus-visible")) show();
			},
			onBlur: close,
			children: [
				/* @__PURE__ */ jsx(Maker, {
					of: maker,
					size: 14,
					quiet: true,
					className: SOURCE.mark
				}),
				/* @__PURE__ */ jsx("span", {
					"data-slot": "in-source-word",
					className: cx(SOURCE.word, "min-w-0 truncate"),
					children
				}),
				open && says && /* @__PURE__ */ jsx(Card, {
					link,
					close,
					name: children,
					words
				})
			]
		});
	}
	// src/ui/page-header.tsx
	var LOOK$12 = "in-header flex min-h-[var(--header-height)] items-center gap-in-2 border-b border-in-line px-in-6 max-md:px-in-4";
	function PageHeader({ title, up, upHref, onUp, right, className, children }) {
		return /* @__PURE__ */ jsxs("header", {
			"data-slot": "in-header",
			className: cx(LOOK$12, className),
			children: [
				up ? /* @__PURE__ */ jsxs(react.Fragment, { children: [
					/* @__PURE__ */ jsx("a", {
						"data-slot": "in-crumb",
						className: "whitespace-nowrap text-in-small text-in-ink-soft part-hover:text-in-ink part-hover:underline",
						...follow({ href: upHref }, onUp),
						children: up
					}),
					/* @__PURE__ */ jsx("span", {
						"aria-hidden": true,
						"data-slot": "in-slash",
						className: "text-in-edge",
						children: "/"
					}),
					/* @__PURE__ */ jsx("h1", {
						"data-slot": "in-crumb-title",
						className: "mr-in-2 min-w-0 truncate text-in-small font-semibold",
						children: title
					})
				] }) : /* @__PURE__ */ jsx("h1", {
					"data-slot": "in-title",
					className: "truncate text-in-text font-semibold",
					children: title
				}),
				children,
				/* @__PURE__ */ jsx("span", {
					"data-slot": "in-spacer",
					className: "flex-1"
				}),
				right
			]
		});
	}
	// src/ui/section-bar.tsx
	var EVERY = "in-bar flex flex-wrap items-center gap-x-in-2 gap-y-in-1 border-b border-in-line bg-in-band [--timer-done:var(--done-fill)] [--timer-stuck:var(--failed-fill)] text-in-small [&:where(.is-one)]:flex-nowrap";
	var EDGE = "p-in-1";
	/** The classes of a bar, also for one that opens what is under it. */
	var BAR$3 = cx(EVERY, "min-h-[var(--bar-height)] px-[var(--gutter,var(--space-6))] max-md:px-in-4");
	var BAR_TITLE = "in-bar-title text-in-small font-semibold text-in-ink [&:where(.is-one>*)]:min-w-0 [&:where(.is-one>*)]:flex-1 [&:where(.is-one>*)]:truncate";
	var BAR_COUNT = "ml-in-2 font-normal text-in-ink-soft tabular-nums";
	function SectionBar({ title, count, right, className, children }) {
		const named = title !== void 0;
		return /* @__PURE__ */ jsxs("div", {
			"data-slot": "in-bar",
			className: cx(named ? BAR$3 : cx(EVERY, EDGE), className),
			children: [
				named && /* @__PURE__ */ jsxs("h2", {
					"data-slot": "in-bar-title",
					className: "in-bar-title text-in-small font-semibold text-in-ink [&:where(.is-one>*)]:min-w-0 [&:where(.is-one>*)]:flex-1 [&:where(.is-one>*)]:truncate",
					children: [title, count !== void 0 && /* @__PURE__ */ jsx("span", {
						"data-slot": "in-bar-count",
						className: "ml-in-2 font-normal text-in-ink-soft tabular-nums",
						children: count
					})]
				}),
				children,
				right !== void 0 && /* @__PURE__ */ jsxs(react.Fragment, { children: [/* @__PURE__ */ jsx("span", {
					"data-slot": "in-spacer",
					className: "flex-1"
				}), /* @__PURE__ */ jsx("span", {
					"data-slot": "in-bar-right",
					className: cx("in-bar-right flex flex-wrap items-center gap-y-in-1 text-in-tiny text-in-ink-soft", named ? "gap-x-in-4" : "gap-x-in-2"),
					children: right
				})] })
			]
		});
	}
	// src/lib/kept.ts
	/** What a person chose, kept for the next time. Without a name nothing is kept. Storage may be off; then it starts as given. */
	function useKept(name, start) {
		const key = name && `intent:${name}`;
		const [now, set] = (0, react.useState)(() => {
			try {
				const v = key && localStorage.getItem(key);
				return v ? v === "yes" : start;
			} catch {
				return start;
			}
		});
		return [now, (v) => {
			set(v);
			try {
				if (key) localStorage.setItem(key, v ? "yes" : "no");
			} catch {}
		}];
	}
	// src/ui/bar-details.tsx
	var TURNS$4 = "[&:where([open])>summary>[data-slot=in-icon]]:transform-[rotate(90deg)]";
	var SUMMARY$1 = "cursor-pointer list-none transition-[background-color] duration-in-fast ease-[ease] part-hover:bg-in-hover part-hover:[--resting:var(--ground)] part-hover:[--timer-works:var(--active-fill)] part-hover:[--timer-done:var(--done-fill)] part-hover:[--timer-stuck:var(--failed-fill)] part-focus-visible:-outline-offset-2 [&::-webkit-details-marker]:hidden";
	/** A bar that opens what is under it. */
	function BarDetails({ title, count, note, open: given, defaultOpen, remember, onToggle, className, children }) {
		const [kept, keep] = useKept(remember, !!defaultOpen);
		function turn(e) {
			if (e.target !== e.currentTarget) return;
			const now = e.currentTarget.open;
			if (now !== kept) keep(now);
			onToggle?.(now);
		}
		return /* @__PURE__ */ jsxs("details", {
			open: given === void 0 ? kept : given,
			onToggle: turn,
			"data-slot": "in-details",
			className: cx("in-details", TURNS$4, className),
			children: [/* @__PURE__ */ jsxs("summary", {
				"data-slot": "in-bar",
				className: cx(BAR$3, SUMMARY$1),
				children: [
					/* @__PURE__ */ jsx(Icon, {
						name: "chevron-right",
						size: 14,
						className: "text-in-ink-soft transition-[transform] duration-in-fast ease-[ease]"
					}),
					/* @__PURE__ */ jsxs("span", {
						"data-slot": "in-bar-title",
						className: BAR_TITLE,
						children: [title, count !== void 0 && /* @__PURE__ */ jsx("span", {
							"data-slot": "in-bar-count",
							className: "ml-in-2 font-normal text-in-ink-soft tabular-nums",
							children: count
						})]
					}),
					note && /* @__PURE__ */ jsx("span", {
						"data-slot": "in-bar-note",
						className: "text-in-small font-normal text-in-ink-soft",
						children: note
					})
				]
			}), children]
		});
	}
	// src/ui/inset.tsx
	var LOOK$11 = "in-inset px-[var(--gutter,var(--space-6))] pt-in-6 max-md:px-in-4 max-md:pt-in-4";
	/** Room around what does not go from edge to edge. */
	function Inset({ className, children }) {
		return /* @__PURE__ */ jsx("div", {
			"data-slot": "in-inset",
			className: cx(LOOK$11, className),
			children
		});
	}
	// src/ui/line-note.tsx
	var LOOK$10 = "in-linenote flex flex-wrap items-center gap-x-in-3 gap-y-in-1 border-b border-in-line px-[var(--gutter,var(--space-6))] py-in-2 text-in-small max-md:px-in-4 [&_:where([data-slot=in-textbtn])]:font-medium [&_:where([data-slot=in-textbtn])]:text-inherit [&_:where([data-slot=in-textbtn])]:part-hover:text-inherit";
	var TONES$1 = {
		info: "bg-in-band text-in-ink",
		you: "in-linenote-you bg-in-asks-wash text-in-asks-ink",
		fail: "in-linenote-fail bg-in-failed-wash text-in-failed-ink"
	};
	function LineNote({ tone, action, className, children }) {
		return /* @__PURE__ */ jsxs("div", {
			role: tone === "fail" ? "alert" : tone ? "status" : void 0,
			"data-slot": "in-linenote",
			"data-tone": tone || void 0,
			className: cx(LOOK$10, tone ? TONES$1[tone] : "text-in-ink-soft", className),
			children: [/* @__PURE__ */ jsx("span", {
				"data-slot": "in-linenote-text",
				children
			}), action]
		});
	}
	// src/ui/with-aside.tsx
	var MAIN$3 = "in-withaside-main flex min-w-0 flex-[999_1_calc(var(--unit)*130)] flex-col";
	var ASIDE$1 = "in-aside min-w-0 flex-[1_1_calc(var(--unit)*75)] text-in-small";
	function WithAside({ aside, label, className, children }) {
		return /* @__PURE__ */ jsxs("div", {
			"data-slot": "in-withaside",
			className: cx("in-withaside flex flex-1 flex-wrap content-stretch", className),
			children: [/* @__PURE__ */ jsx("div", {
				"data-slot": "in-withaside-main",
				className: MAIN$3,
				children
			}), /* @__PURE__ */ jsx("aside", {
				"aria-label": label,
				"data-slot": "in-aside",
				className: ASIDE$1,
				children: aside
			})]
		});
	}
	function AsideSection({ title, className, children }) {
		return /* @__PURE__ */ jsxs("section", {
			"data-slot": "in-aside-section",
			className: cx("in-aside-section flex flex-col gap-in-2 border-b border-in-line px-in-6 py-in-3 max-md:px-in-4", className),
			children: [title && /* @__PURE__ */ jsx("h3", {
				"data-slot": "in-aside-title",
				className: "text-in-small font-semibold",
				children: title
			}), children]
		});
	}
	// src/ui/table.tsx
	var CELL = "border-b border-in-line px-in-4 py-in-2 part-first:pl-in-6 part-last:pr-in-6 max-md:part-first:pl-in-4 max-md:part-last:pr-in-4";
	function Table({ columns, rows, className }) {
		return /* @__PURE__ */ jsx("div", {
			"data-slot": "in-table-wrap",
			className: cx("in-table-wrap w-full overflow-x-auto", className),
			children: /* @__PURE__ */ jsxs("table", {
				"data-slot": "in-table",
				className: "in-table w-full border-collapse text-in-text",
				children: [/* @__PURE__ */ jsx("thead", {
					"data-slot": "in-table-head",
					children: /* @__PURE__ */ jsx("tr", {
						"data-slot": "in-table-row",
						children: columns.map((c, i) => /* @__PURE__ */ jsx("th", {
							scope: "col",
							"data-slot": "in-table-name",
							className: cx(CELL, "whitespace-nowrap bg-in-band text-left text-in-tiny font-medium text-in-ink-soft"),
							children: c
						}, i))
					})
				}), /* @__PURE__ */ jsx("tbody", {
					"data-slot": "in-table-body",
					children: rows.map((r, i) => /* @__PURE__ */ jsx("tr", {
						"data-slot": "in-table-row",
						children: r.map((c, j) => /* @__PURE__ */ jsx("td", {
							"data-slot": "in-table-cell",
							className: cx(CELL, "align-top"),
							children: c
						}, j))
					}, i))
				})]
			})
		});
	}
	// src/ui/room.tsx
	/** Around a part that asks how wide it is itself, and not the window. What stands in it has --side, the room at its left and right. */
	function Room({ children }) {
		return /* @__PURE__ */ jsx("div", {
			"data-slot": "in-room",
			className: "in-room",
			children: /* @__PURE__ */ jsx("div", {
				"data-slot": "in-room-in",
				className: "in-room-in @container whitespace-normal",
				children
			})
		});
	}
	// src/ui/row.tsx
	/** Quiet words beside a name. The place says how much room is between them, as ml-in-2 in a line. */
	var ROW_META = "in-row-meta text-in-tiny font-normal text-in-ink-soft";
	var Listed = (0, react.createContext)(false);
	var ROW$8 = "in-row grid items-center gap-x-in-4 gap-y-in-1 border-b border-in-line py-in-2 text-in-small transition-[background-color] duration-in-fast ease-[ease] part-focus-visible:-outline-offset-2";
	var ALONE = "px-in-6 max-md:px-in-4 grid-cols-[minmax(0,2.2fr)_minmax(0,1fr)_minmax(0,1.6fr)_calc(var(--unit)*14)] max-md:grid-cols-[minmax(0,1fr)_auto]";
	var IN_LIST = "col-span-full grid-cols-subgrid px-[var(--side)]";
	var CURRENT = "bg-in-fill [--resting:var(--ground)] [--done-ground:var(--done-fill)] [--failed-ground:var(--failed-fill)] [--asks-ground:var(--asks-fill)] [--active-ground:var(--active-fill)] [--timer-waits:var(--ground)]";
	var OTHER$1 = "part-hover:bg-in-hover part-hover:[--resting:var(--ground)] part-hover:[--timer-works:var(--active-fill)] part-hover:[--timer-done:var(--done-fill)] part-hover:[--timer-stuck:var(--failed-fill)]";
	/** The classes of a Row, for an element that cannot be one, such as the link of a router or a row with other columns. Give that element data-slot="in-row" too. `current` is the one you look at, and any other can be pressed. Its sides and its columns are not in it: a Row that stands alone has px-in-6 max-md:px-in-4. */
	function rowLook({ current } = {}) {
		return cx(ROW$8, current ? CURRENT : OTHER$1);
	}
	var SOURCED = "has-source relative isolate [&_:where(a,button):where(:not([data-slot=in-row-link]))]:relative [&_:where(a,button):where(:not([data-slot=in-row-link]))]:z-1";
	var LINK$3 = "in-row-link outline-none after:absolute after:inset-0 after:content-[\"\"] part-focus-visible:after:outline-2 part-focus-visible:after:outline-in-edge part-focus-visible:after:-outline-offset-2";
	var NAME_AT = "[grid-area:1/1] wrap-anywhere @max-in-wide:[grid-area:1/1/auto/3] @max-in-narrow:[grid-area:1/1]";
	var STATUS_AT = "[grid-area:1/2] @max-in-wide:[grid-area:1/3] @max-in-wide:justify-self-end @max-in-narrow:[grid-area:1/2/auto/4]";
	var REASON_AT = "[grid-area:1/4] @max-in-wide:[grid-area:2/1/auto/5] @max-in-narrow:[grid-area:2/1/auto/3]";
	var REASON_BESIDE = "[grid-area:1/4] @max-in-wide:[grid-area:2/2/auto/5] @max-in-narrow:[grid-area:3/1/auto/4]";
	var AGE_AT = "[grid-area:1/5] @max-in-wide:[grid-area:1/4] @max-in-narrow:[grid-area:auto/3]";
	var SOURCE_AT = "contents [&>:where(:not([data-slot=in-row-name]))]:min-w-0 [&>:where(:not([data-slot=in-row-name]))]:justify-self-start [&>:where(:not([data-slot=in-row-name]))]:[grid-area:1/3] @max-in-wide:[&>:where(:not([data-slot=in-row-name]))]:[grid-area:2/1] @max-in-narrow:[&>:where(:not([data-slot=in-row-name]))]:[grid-area:2/1/auto/3]";
	function Row$1({ title, meta, source, status, reason, failed, age, current, wrap, href, onClick, className }) {
		const listed = (0, react.useContext)(Listed), way = {
			...follow({ href }, onClick),
			"aria-current": current ? "true" : void 0
		}, look = cx(rowLook({ current }), listed ? IN_LIST : ALONE);
		const beside = meta && /* @__PURE__ */ jsx("span", {
			"data-slot": "in-row-meta",
			className: cx("in-row-meta text-in-tiny font-normal text-in-ink-soft", "ml-in-2"),
			children: meta
		}), name = listed ? NAME_AT : wrap ? "wrap-anywhere" : "truncate";
		const rest = /* @__PURE__ */ jsxs(react.Fragment, { children: [
			status && /* @__PURE__ */ jsx("span", {
				"data-slot": "in-row-status",
				className: cx("in-row-status", listed && STATUS_AT),
				children: status
			}),
			reason && /* @__PURE__ */ jsx("span", {
				"data-slot": "in-row-reason",
				className: cx("in-row-reason min-w-0 wrap-anywhere", failed ? "text-in-failed-ink" : "text-in-ink-soft", !listed ? "max-md:col-start-1" : source ? REASON_BESIDE : REASON_AT),
				children: reason
			}),
			age && /* @__PURE__ */ jsx("span", {
				"data-slot": "in-row-age",
				className: cx("in-row-age whitespace-nowrap text-right text-in-tiny text-in-ink-soft", listed ? AGE_AT : "-col-start-2 max-md:col-start-2"),
				children: age
			})
		] });
		if (source) return /* @__PURE__ */ jsxs("div", {
			"data-slot": "in-row",
			className: cx(look, SOURCED, className),
			children: [/* @__PURE__ */ jsxs("span", {
				"data-slot": "in-row-main",
				className: cx("in-row-main", listed ? SOURCE_AT : "flex min-w-0 flex-wrap items-center gap-x-in-3"),
				children: [/* @__PURE__ */ jsxs("span", {
					"data-slot": "in-row-name",
					className: cx("in-row-name min-w-0", name),
					children: [/* @__PURE__ */ jsx("a", {
						...way,
						"data-slot": "in-row-link",
						className: cx("in-row-title font-medium", LINK$3),
						children: title
					}), beside]
				}), source]
			}), rest]
		});
		return /* @__PURE__ */ jsxs("a", {
			...way,
			"data-slot": "in-row",
			className: cx(look, className),
			children: [/* @__PURE__ */ jsxs("span", {
				"data-slot": "in-row-main",
				className: cx("in-row-main min-w-0", name),
				children: [/* @__PURE__ */ jsx("span", {
					"data-slot": "in-row-title",
					className: "in-row-title font-medium",
					children: title
				}), beside]
			}), rest]
		});
	}
	var LIST$7 = "in-rows-list grid gap-x-in-4 grid-cols-[minmax(0,2.2fr)_max-content_fit-content(30%)_minmax(0,1.8fr)_max-content] @max-in-wide:grid-cols-[fit-content(50%)_minmax(0,1fr)_max-content_max-content] @max-in-narrow:grid-cols-[minmax(0,1fr)_max-content_max-content]";
	/** A list of rows that share their columns. How it is laid out follows from its own width. */
	function Rows({ label, className, children }) {
		const items = react.Children.toArray(children).map((row, i) => /* @__PURE__ */ jsx("li", {
			"data-slot": "in-rows-item",
			className: "col-span-full grid grid-cols-subgrid",
			children: row
		}, (0, react.isValidElement)(row) ? row.key : i));
		return /* @__PURE__ */ jsx(Room, { children: /* @__PURE__ */ jsx("ul", {
			"aria-label": label,
			"data-slot": "in-rows-list",
			className: cx(LIST$7, className),
			children: /* @__PURE__ */ jsx(Listed.Provider, {
				value: true,
				children: items
			})
		}) });
	}
	// src/ui/pick-rows.tsx
	var LIST$6 = "in-pick-rows grid grid-cols-[max-content_minmax(0,1.5fr)_max-content_minmax(0,1.5fr)_max-content_max-content] @max-in-middle:grid-cols-[max-content_minmax(0,1fr)_max-content_max-content]";
	var LINE$10 = "in-pick-item relative col-span-full grid grid-cols-subgrid items-center border-b border-in-line text-in-small transition-[background-color] duration-in-fast ease-[ease]";
	var HIGH$3 = "h-[calc(var(--unit)*10)] @max-in-middle:h-[calc(var(--unit)*14)] [@media(pointer:coarse)]:h-[calc(var(--unit)*14)]";
	var LINK$2 = "in-pick-link grid h-full grid-cols-subgrid content-center items-center part-focus-visible:-outline-offset-2";
	var MARK$4 = "in-pick-mark col-start-1 pr-in-3 pl-[var(--side)] @max-in-middle:row-span-2";
	var TITLE$3 = "in-pick-title col-start-2 truncate font-medium";
	var KIND$1 = "in-pick-kind col-start-3 pl-in-4 whitespace-nowrap text-in-tiny text-in-ink-soft @max-in-middle:sr-only";
	var PLACES = "in-pick-places col-start-4 flex min-w-0 items-center gap-in-2 pl-in-4 @max-in-middle:col-span-2 @max-in-middle:col-start-2 @max-in-middle:row-start-2 @max-in-middle:pl-0 @max-in-middle:text-in-tiny @max-in-middle:text-in-ink-soft";
	var AGE = "in-pick-age col-start-5 pl-in-4 text-right whitespace-nowrap text-in-tiny text-in-ink-soft @max-in-middle:col-start-3 @max-in-middle:row-start-1";
	var END$2 = "pr-[var(--side)]";
	var END_NARROW = "@max-in-middle:pr-[var(--side)]";
	var BOX$5 = "in-pick-box absolute inset-y-0 left-[var(--side)] my-auto";
	function Places({ of, nowhere, on, ends }) {
		const [first, ...rest] = of, look = cx(PLACES, !ends && END_NARROW);
		if (!first) return /* @__PURE__ */ jsx("span", {
			"data-slot": "in-pick-places",
			className: look,
			children: /* @__PURE__ */ jsx("span", {
				"data-slot": "in-pick-nowhere",
				className: "truncate text-in-tiny text-in-ink-soft",
				children: nowhere
			})
		});
		return /* @__PURE__ */ jsxs("span", {
			"data-slot": "in-pick-places",
			className: look,
			title: of.map((x) => x.label).join("\n"),
			children: [
				first.icon && /* @__PURE__ */ jsx(Icon, {
					name: first.icon,
					size: 14
				}),
				/* @__PURE__ */ jsx("span", {
					"data-slot": "in-pick-place",
					className: "truncate",
					children: first.label
				}),
				rest.length > 0 && /* @__PURE__ */ jsxs(react.Fragment, { children: [/* @__PURE__ */ jsxs("span", {
					"aria-hidden": true,
					"data-slot": "in-pick-more",
					className: cx("in-pick-more shrink-0 px-in-1 text-in-tiny tabular-nums", on ? "bg-in-ground" : "bg-in-fill"),
					children: ["+", rest.length]
				}), /* @__PURE__ */ jsx("span", {
					"data-slot": "in-heard",
					className: "in-heard sr-only",
					children: rest.map((x) => `, ${x.label}`).join("")
				})] })
			]
		});
	}
	/** Rows that all have the same height, to open, to choose and to act on. */
	function PickRows({ label, items, picked = [], onPick, nowhere = "Nowhere", className }) {
		const last = (0, react.useRef)(null), ends = !!onPick || items.some((x) => x.menu?.length || x.action);
		function pick(id, through) {
			const on = !picked.includes(id), at = items.findIndex((x) => x.id === id), from = through ? items.findIndex((x) => x.id === last.current) : -1;
			const these = from < 0 ? [id] : items.slice(Math.min(from, at), Math.max(from, at) + 1).map((x) => x.id);
			last.current = id;
			onPick(on ? [...picked, ...these.filter((x) => !picked.includes(x))] : picked.filter((x) => !these.includes(x)));
		}
		return /* @__PURE__ */ jsx(Room, { children: /* @__PURE__ */ jsx("ul", {
			"aria-label": label,
			"data-slot": "in-pick-rows",
			"data-picks": onPick ? picked.length ? "some" : "none" : void 0,
			className: cx(LIST$6, className),
			children: items.map((item) => {
				const { id, title, icon, kind, places, age, menu, action } = item, on = picked.includes(id);
				const does = [
					...onPick ? [{
						label: on ? "Do not choose" : "Choose",
						icon: on ? "x" : "check",
						onSelect: () => pick(id, false)
					}] : [],
					...onPick && menu?.length ? ["-"] : [],
					...menu || []
				];
				const key = onPick && ((e) => {
					if (e.key !== " ") return;
					e.preventDefault();
					if (!e.repeat) pick(id, e.shiftKey);
				});
				return /* @__PURE__ */ jsxs("li", {
					"data-slot": "in-pick-item",
					"data-on": on || void 0,
					className: cx(LINE$10, HIGH$3, on ? "bg-in-fill" : "part-hover:bg-in-hover"),
					children: [
						onPick && /* @__PURE__ */ jsx(Checkbox, {
							label: `Choose ${title}`,
							checked: on,
							onChange: (_, e) => pick(id, !!e.nativeEvent.shiftKey),
							className: BOX$5
						}),
						/* @__PURE__ */ jsxs("a", {
							...follow(item, item.onClick),
							onKeyDown: key,
							"data-slot": "in-pick-link",
							className: cx(LINK$2, ends ? "col-start-1 -col-end-2" : "col-span-full"),
							children: [
								/* @__PURE__ */ jsx("span", {
									"data-slot": "in-pick-mark",
									className: MARK$4,
									children: /* @__PURE__ */ jsx(Icon, { name: icon })
								}),
								/* @__PURE__ */ jsx("span", {
									"data-slot": "in-pick-title",
									className: TITLE$3,
									title,
									children: title
								}),
								kind && /* @__PURE__ */ jsx("span", {
									"data-slot": "in-pick-kind",
									className: KIND$1,
									children: kind
								}),
								places && /* @__PURE__ */ jsx(Places, {
									of: places,
									nowhere,
									on,
									ends
								}),
								age && /* @__PURE__ */ jsx("span", {
									"data-slot": "in-pick-age",
									className: cx(AGE, !ends && END$2),
									children: age
								})
							]
						}),
						ends && /* @__PURE__ */ jsxs("span", {
							"data-slot": "in-pick-end",
							className: cx("in-pick-end -col-start-2 flex items-center justify-end gap-in-1 pl-in-2", END$2),
							children: [action, does.length > 0 && /* @__PURE__ */ jsx(Menu, {
								label: title,
								align: "end",
								items: does,
								trigger: /* @__PURE__ */ jsx(IconButton, {
									icon: "menu",
									label: `More for ${title}`,
									className: "text-in-ink-soft"
								})
							})]
						})
					]
				}, id);
			})
		}) });
	}
	// src/ui/pick-bar.tsx
	/** Lies over the bar, which keeps the height of what it holds at rest. So the rows under it never move. */
	function Chosen({ bar, count, onClear, children }) {
		const at = (0, react.useRef)(null);
		(0, react.useLayoutEffect)(() => {
			const me = at.current, over = bar.current;
			return () => {
				if (me.contains(document.activeElement)) over.focus({ preventScroll: true });
			};
		}, [bar]);
		return /* @__PURE__ */ jsxs("div", {
			ref: at,
			"data-slot": "in-pick-chosen",
			className: cx(BAR$3, "in-pick-chosen is-one absolute inset-0"),
			children: [
				/* @__PURE__ */ jsxs("strong", {
					"aria-hidden": true,
					"data-slot": "in-pick-count",
					className: "shrink-0 font-semibold whitespace-nowrap tabular-nums",
					children: [count, " chosen"]
				}),
				/* @__PURE__ */ jsx("div", {
					"data-slot": "in-pick-does",
					className: "flex min-w-0 flex-1 items-center gap-in-2 overflow-x-auto p-in-1 [&>*]:shrink-0 [&>:first-child]:ml-auto",
					children
				}),
				/* @__PURE__ */ jsx(IconButton, {
					icon: "x",
					label: "Choose none",
					onClick: onClear
				})
			]
		});
	}
	/** The bar above PickRows: the filters, and in their place what you can do as soon as a row is chosen. */
	function PickBar({ count, onClear, label, rest, className, children }) {
		const bar = (0, react.useRef)(null), some = count > 0;
		return /* @__PURE__ */ jsxs("div", {
			ref: bar,
			role: "group",
			"aria-label": label,
			tabIndex: -1,
			"data-slot": "in-pick-bar",
			className: cx("in-pick-bar relative part-focus-visible:-outline-offset-2", className),
			children: [
				/* @__PURE__ */ jsx("span", {
					role: "status",
					"data-slot": "in-heard",
					className: "in-heard sr-only",
					children: some ? `${count} chosen` : ""
				}),
				/* @__PURE__ */ jsx("div", {
					"data-slot": "in-pick-rest",
					className: cx(BAR$3, some && "invisible"),
					children: rest
				}),
				some && /* @__PURE__ */ jsx(Chosen, {
					bar,
					count,
					onClear,
					children
				})
			]
		});
	}
	// src/lib/composing.ts
	/** This key belongs to a word that is still being put together, as in Japanese or Chinese. Safari ends the word before it sends the Enter that confirms it, and then only the old code 229 says so. */
	var composing = (e) => e.isComposing || e.keyCode === 229;
	// src/lib/phone.ts
	var media = (query) => ({
		hear: (f) => {
			const m = matchMedia(query);
			m.addEventListener("change", f);
			return () => m.removeEventListener("change", f);
		},
		is: () => matchMedia(query).matches
	});
	var PHONE = media("(max-width: 767px)"), TOUCH = media("(pointer: coarse)"), no = () => false;
	/** A server does not know, so there it is no phone. */
	var usePhone = () => (0, react.useSyncExternalStore)(PHONE.hear, PHONE.is, no);
	/** You use it with a finger, so a field that gets the focus brings up a keyboard over the page. */
	var useTouch = () => (0, react.useSyncExternalStore)(TOUCH.hear, TOUCH.is, no);
	/** Keeps a dialog at the bottom of what you see: of the window, or right above the on-screen keyboard. `ref` is what is in it, and gets the height that there is room for. */
	function useLow(ref) {
		(0, react.useLayoutEffect)(() => {
			const el = ref.current, box = el.closest("dialog"), view = window.visualViewport;
			let seen;
			function place() {
				const near = !!view && view.scale > 1.01, wide = view ? view.width * view.scale : window.innerWidth;
				if (!seen || !near || Math.abs(wide - seen.wide) > 20) seen = {
					wide,
					top: view ? view.offsetTop : 0,
					high: view ? view.height : window.innerHeight,
					page: document.documentElement.clientHeight,
					...near ? {
						left: `${view.offsetLeft}px`,
						right: `${document.documentElement.clientWidth - view.offsetLeft - view.width}px`,
						width: `${view.width}px`
					} : {
						left: "",
						right: "",
						width: ""
					}
				};
				const { wide: _, top, high, page, ...sides } = seen;
				Object.assign(box.style, sides);
				el.style.maxHeight = `${Math.min(high - 8, page * .8)}px`;
				box.style.top = `${top + high - box.offsetHeight}px`;
			}
			place();
			const sizes = new ResizeObserver(place);
			sizes.observe(box);
			for (const on of ["resize", "scroll"]) view?.addEventListener(on, place);
			window.addEventListener("resize", place);
			return () => {
				sizes.disconnect();
				for (const on of ["resize", "scroll"]) view?.removeEventListener(on, place);
				window.removeEventListener("resize", place);
			};
		}, []);
	}
	// src/ui/pick-menu.tsx
	var WIDE$2 = "p-0 w-[calc(var(--unit)*90)] max-w-full";
	var HIGH$2 = "max-h-[min(calc(var(--unit)*100),calc(100vh-2*var(--space-1)-2px))]";
	var SEARCH = "in-pick-menu-search flex h-[var(--bar-height)] shrink-0 items-center gap-in-3 border-b border-in-line px-in-3 text-in-ink-soft [@media(pointer:coarse)]:h-in-12";
	var FIELD$1 = "h-full min-w-0 flex-1 border-0 bg-transparent p-0 text-in-text text-in-ink outline-none placeholder:text-in-ink-faint placeholder:opacity-100 [@media(pointer:coarse)]:text-in-prose";
	var ROOM = "flex min-h-[calc(var(--unit)*36)] flex-col";
	var LIST$5 = "in-pick-menu-list min-h-0 flex-1 overflow-y-auto overscroll-contain p-in-1 outline-none";
	var ROW$7 = "in-pick-menu-item flex h-in-control w-full items-center gap-in-3 rounded-in-sm px-in-2 text-in-text [@media(pointer:coarse)]:h-in-12";
	var END$1 = "flex max-w-1/2 shrink-0 items-center gap-in-2 text-in-tiny";
	var SHEET = "p-0 top-auto bottom-auto mx-auto my-0 w-full max-w-[calc(var(--unit)*140)] overflow-hidden rounded-t-in-md border border-b-0 border-in-line bg-in-ground shadow-in-lg";
	/** The second words of a row, or how its change goes. */
	function End({ meta, change }) {
		const late = useLate(!!change && !change.why);
		if (change?.why) return /* @__PURE__ */ jsxs("span", {
			"data-slot": "in-pick-menu-end",
			className: cx(END$1, "text-in-failed-ink"),
			children: [/* @__PURE__ */ jsx(Icon, {
				name: "circle-alert",
				size: 14
			}), /* @__PURE__ */ jsx("span", {
				"data-slot": "in-pick-menu-word",
				children: "Not changed"
			})]
		});
		if (late) return /* @__PURE__ */ jsxs("span", {
			"data-slot": "in-pick-menu-end",
			className: cx(END$1, "text-in-ink-soft"),
			children: [/* @__PURE__ */ jsx(Working, {}), /* @__PURE__ */ jsx("span", {
				"data-slot": "in-pick-menu-word",
				children: "Saving"
			})]
		});
		return meta ? /* @__PURE__ */ jsx("span", {
			"data-slot": "in-pick-menu-end",
			className: cx(END$1, "text-in-ink-soft"),
			children: /* @__PURE__ */ jsx("span", {
				"data-slot": "in-pick-menu-word",
				className: "truncate",
				children: meta
			})
		}) : null;
	}
	/** The order of the rows is that of the moment it opened, so none moves while you tick: what was chosen then comes first. What comes later goes to the end of its group. */
	function useOrder(groups, isOn, loading) {
		const kept = (0, react.useRef)(null), all = groups.flatMap((g) => g.items.map((x) => ({
			...x,
			from: g.label
		})));
		if (!kept.current && !loading && all.length) kept.current = {
			first: new Set(all.filter((x) => isOn(x.id)).map((x) => x.id)),
			at: /* @__PURE__ */ new Map()
		};
		const order = kept.current;
		if (!order) return null;
		for (const x of all) if (!order.at.has(x.id)) order.at.set(x.id, order.at.size);
		const sorted = (items) => [...items].sort((a, b) => order.at.get(a.id) - order.at.get(b.id));
		return [{
			key: "first",
			label: void 0,
			items: sorted(all.filter((x) => order.first.has(x.id)).map((x) => ({
				...x,
				meta: x.meta || x.from
			})))
		}, ...groups.map((g, i) => ({
			key: g.label || i,
			label: g.label,
			items: sorted(g.items.filter((x) => !order.first.has(x.id)).map((x) => ({
				...x,
				from: g.label
			})))
		}))];
	}
	function PickBox({ label, groups, placeholder = "Search", loading, note, picks, onDone, box, className }) {
		const [words, setWords] = (0, react.useState)(""), [at, setAt] = (0, react.useState)(null), id = (0, react.useId)(), room = (0, react.useRef)(null), list = (0, react.useRef)(null), input = (0, react.useRef)(null);
		const [moved, setMoved] = (0, react.useState)(false), high = (0, react.useRef)(0), had = (0, react.useRef)(null);
		const given = useOrder(groups, picks.isOn, loading), want = words.toLowerCase().split(/\s+/).filter(Boolean), q = want.length > 0;
		const shown = (given || []).map((g) => ({
			...g,
			items: q ? g.items.filter((x) => {
				const t = `${x.title} ${x.meta || ""} ${x.from || ""}`.toLowerCase();
				return want.every((w) => t.includes(w));
			}) : g.items
		})).filter((g) => g.items.length);
		const all = shown.flatMap((g) => g.items), found = all.findIndex((x) => x.id === at), on = found < 0 && q && all.length ? 0 : found;
		(0, react.useLayoutEffect)(() => {
			const el = list.current, keep = () => {
				if (el.scrollHeight > high.current) {
					high.current = el.scrollHeight;
					room.current.style.flexBasis = `${high.current}px`;
				}
			};
			keep();
			const sizes = new ResizeObserver(keep);
			sizes.observe(el);
			return () => sizes.disconnect();
		}, [given === null, groups]);
		(0, react.useLayoutEffect)(() => {
			if (had.current && !had.current.isConnected) {
				had.current = null;
				if (!document.activeElement || document.activeElement === document.body) room.current.parentElement.focus({ preventScroll: true });
			}
		});
		const refused = picks.shown === null ? void 0 : picks.changes.get(picks.shown)?.why, of = groups.flatMap((g) => g.items).find((x) => x.id === picks.shown);
		function go(i) {
			const to = all[(i + all.length) % all.length], n = all.indexOf(to);
			setAt(to.id);
			setMoved(true);
			picks.show(to.id);
			if (n) document.getElementById(id + n)?.scrollIntoView({ block: "nearest" });
			else list.current.scrollTop = 0;
		}
		function type(text) {
			setWords(text);
			setAt(null);
			setMoved(false);
			list.current.scrollTop = 0;
		}
		function key(e) {
			if (composing(e.nativeEvent)) return;
			const k = e.key, inside = e.target === input.current;
			if (!inside && e.target !== e.currentTarget) return;
			if (!inside && (k.startsWith("Arrow") || (k.length === 1 || k === "Backspace") && !e.metaKey && !e.ctrlKey && !e.altKey)) input.current.focus();
			if (k === "ArrowDown" && all.length) go(on + 1);
			else if (k === "ArrowUp" && all.length) go(on < 0 ? -1 : on - 1);
			else if ((k === "Enter" || k === " " && moved) && all[on]) {
				if (!e.repeat) picks.pick(all[on].id);
			} else {
				if (k === "ArrowLeft" || k === "ArrowRight") setMoved(false);
				return;
			}
			e.preventDefault();
		}
		function down(e) {
			if (!e.target.closest("input, button, a, [data-slot=in-pick-menu-none], [data-slot=in-linenote]")) e.preventDefault();
		}
		const none = given === null ? loading ? null : note || "There is nothing to choose from." : all.length ? null : q ? `Nothing matches “${words.trim()}”.` : note || "There is nothing to choose from.";
		let n = 0;
		return /* @__PURE__ */ jsxs("div", {
			ref: box,
			"data-slot": "in-pick-menu-box",
			tabIndex: -1,
			className: cx("flex flex-col outline-none", className),
			onKeyDown: key,
			onMouseDown: down,
			onFocus: (e) => {
				had.current = e.target;
			},
			onBlur: () => {
				had.current = null;
			},
			children: [
				/* @__PURE__ */ jsxs("div", {
					"data-slot": "in-pick-menu-search",
					className: SEARCH,
					children: [
						/* @__PURE__ */ jsx(Icon, { name: "search" }),
						/* @__PURE__ */ jsx("input", {
							ref: input,
							role: "combobox",
							"aria-label": placeholder,
							"aria-expanded": all.length > 0,
							"aria-controls": id,
							"aria-autocomplete": "list",
							"aria-activedescendant": on >= 0 ? id + on : void 0,
							autoComplete: "off",
							autoCapitalize: "off",
							spellCheck: false,
							placeholder,
							value: words,
							onChange: (e) => type(e.target.value),
							onClick: () => setMoved(false),
							"data-slot": "in-pick-menu-input",
							className: FIELD$1
						}),
						onDone && /* @__PURE__ */ jsx(Button, {
							size: "sm",
							variant: "outline",
							onClick: onDone,
							children: "Done"
						})
					]
				}),
				/* @__PURE__ */ jsxs("div", {
					ref: room,
					"data-slot": "in-pick-menu-room",
					className: ROOM,
					children: [
						/* @__PURE__ */ jsx("div", {
							ref: list,
							id,
							role: "listbox",
							"aria-label": label,
							"aria-multiselectable": true,
							tabIndex: -1,
							"data-slot": "in-pick-menu-list",
							className: cx(LIST$5, !all.length && "hidden"),
							children: shown.map((g, i) => /* @__PURE__ */ jsxs("div", {
								role: "group",
								"aria-label": g.label || (g.key === "first" ? "Chosen when it opened" : void 0),
								"data-slot": "in-pick-menu-group",
								className: cx(i > 0 && "mt-in-1 border-t border-in-line pt-in-1"),
								children: [g.label && /* @__PURE__ */ jsx("div", {
									"aria-hidden": true,
									"data-slot": "in-menu-label",
									className: MENU$1.label,
									children: g.label
								}), g.items.map((x) => {
									const i = n++, change = picks.changes.get(x.id), ticked = picks.isOn(x.id), busy = !!change && !change.why;
									return /* @__PURE__ */ jsxs("button", {
										id: id + i,
										type: "button",
										role: "option",
										"aria-selected": ticked,
										"aria-busy": busy || void 0,
										tabIndex: -1,
										title: x.title,
										"data-slot": "in-pick-menu-item",
										"data-at": i === on || void 0,
										className: cx(ROW$7, i === on && MENU$1.on),
										onMouseDown: (e) => e.preventDefault(),
										onMouseMove: (e) => {
											if (i !== on && (e.movementX || e.movementY)) {
												setAt(x.id);
												picks.show(x.id);
											}
										},
										onClick: () => {
											setAt(x.id);
											picks.pick(x.id);
										},
										children: [
											/* @__PURE__ */ jsxs("span", {
												"data-slot": "in-pick-menu-tick",
												className: cx("relative flex size-in-4 shrink-0 items-center", busy && "opacity-50"),
												children: [/* @__PURE__ */ jsx("span", {
													"data-slot": "in-pick-menu-well",
													"data-on": ticked || void 0,
													className: cx(CHECKBOX.box, CHECKBOX.on)
												}), /* @__PURE__ */ jsx(Icon, {
													name: "check",
													size: 12,
													className: cx(CHECKBOX.mark, CHECKBOX.onMark)
												})]
											}),
											/* @__PURE__ */ jsx("span", {
												"data-slot": "in-pick-menu-title",
												className: "min-w-0 flex-1 truncate",
												children: x.title
											}),
											" ",
											/* @__PURE__ */ jsx(End, {
												meta: x.meta,
												change
											})
										]
									}, x.id);
								})]
							}, g.key))
						}),
						!all.length && /* @__PURE__ */ jsx("div", {
							"data-slot": "in-pick-menu-none",
							className: "in-pick-menu-none flex-1 p-in-3 text-in-small wrap-anywhere text-in-ink-soft",
							children: none || /* @__PURE__ */ jsx(Loading, {})
						}),
						refused && of && /* @__PURE__ */ jsxs(LineNote, {
							tone: "fail",
							className: "shrink-0 border-t border-b-0 px-in-3 max-md:px-in-3 [&>*]:min-w-0",
							children: [/* @__PURE__ */ jsx("strong", {
								"data-slot": "in-pick-menu-of",
								className: "block truncate font-medium",
								children: of.title
							}), /* @__PURE__ */ jsx("span", {
								"data-slot": "in-pick-menu-why",
								className: "wrap-anywhere",
								children: refused
							})]
						})
					]
				}),
				/* @__PURE__ */ jsx("span", {
					role: "status",
					"data-slot": "in-heard",
					className: "in-heard sr-only",
					children: !all.length && given ? none : q ? `${all.length}${all.length === 1 ? " result" : " results"}` : ""
				})
			]
		});
	}
	/** Beside its button. */
	function Beside({ id, button, own, align, close, className, ...rest }) {
		const ref = (0, react.useRef)(null), field = () => ref.current.querySelector("input");
		usePlaced(ref, {
			button,
			align,
			close,
			grows: true
		}, () => field().focus());
		(0, react.useEffect)(() => {
			if (own || !button) return;
			const press = (e) => {
				if (!ref.current.contains(e.target)) close();
			};
			button.addEventListener("pointerdown", press);
			return () => button.removeEventListener("pointerdown", press);
		});
		function key(e) {
			if (composing(e.nativeEvent)) {
				if (e.key === "Escape") {
					e.preventDefault();
					e.stopPropagation();
				}
				return;
			}
			if (e.key === "Tab") {
				if (!e.target.closest("a, button") && (e.shiftKey || !ref.current.querySelector("[data-slot=in-pick-menu-none] :is(a, button)"))) {
					button?.focus();
					close();
				}
				return;
			}
			if (e.key === "Escape") {
				e.preventDefault();
				e.stopPropagation();
				button?.focus();
				close();
			}
		}
		function leave(e) {
			if (e.relatedTarget && !ref.current.contains(e.relatedTarget) && e.relatedTarget !== button) close();
		}
		return /* @__PURE__ */ jsx("div", {
			ref,
			id,
			role: "dialog",
			"aria-label": rest.label,
			...TOP$1,
			"data-slot": "in-pick-menu",
			className: cx(MENU$1.box, OVER$1, "in-pick-menu", WIDE$2, className),
			onKeyDown: key,
			onBlur: leave,
			children: /* @__PURE__ */ jsx(PickBox, {
				...rest,
				className: HIGH$2
			})
		});
	}
	/** At the bottom of a phone, where the thumb is, over a page that waits. */
	function Sheet$1({ button, close, touch, className, ...rest }) {
		const box = (0, react.useRef)(null);
		useLow(box);
		(0, react.useLayoutEffect)(() => {
			(touch ? box.current : box.current.querySelector("input")).focus({ preventScroll: true });
		}, []);
		return /* @__PURE__ */ jsx(Modal, {
			label: rest.label,
			onClose: close,
			back: () => button,
			loose: true,
			"data-slot": "in-pick-menu",
			className: cx("in-pick-menu", SHEET, className),
			children: /* @__PURE__ */ jsx(PickBox, {
				...rest,
				box,
				onDone: close
			})
		});
	}
	function Opened({ button: of, id, own, align, ...rest }) {
		const phone = usePhone(), touch = useTouch(), [button] = (0, react.useState)(() => {
			if (typeof document === "undefined") return;
			const at = (of && "current" in of ? of.current : of) || document.activeElement;
			return at === document.body ? null : at;
		});
		if (button === void 0) return null;
		return phone || touch ? /* @__PURE__ */ jsx(Sheet$1, {
			...rest,
			button,
			touch
		}) : /* @__PURE__ */ jsx(Beside, {
			...rest,
			button,
			id,
			own,
			align
		});
	}
	/** A list to search and tick. Each tick counts at once, and the list stays open for the next. */
	function PickMenu({ picked, onPick, trigger, open: asked, onClose, button, align, className, ...rest }) {
		const [open, set] = (0, react.useState)(false), id = (0, react.useId)(), wrap = (0, react.useRef)(null), phone = usePhone(), touch = useTouch();
		const [changes, setChanges] = (0, react.useState)(/* @__PURE__ */ new Map()), [shown, show] = (0, react.useState)(null);
		const put = (key, change) => setChanges((old) => {
			const now = new Map(old);
			if (change) now.set(key, change);
			else now.delete(key);
			return now;
		});
		const now = (0, react.useRef)(changes);
		now.current = changes;
		function pick(key) {
			const before = now.current.get(key);
			if (before && !before.why) return;
			const on = !picked.includes(key), answer = onPick(key, on);
			if (!answer) {
				if (before) put(key);
				return;
			}
			put(key, { on });
			answer.then(() => put(key), (e) => {
				put(key, {
					on,
					why: (e instanceof Error ? e.message : typeof e === "string" ? e : "") || "That did not work. Try again."
				});
				show(key);
			});
		}
		const picks = {
			changes,
			shown,
			pick,
			isOn: (key) => {
				const c = changes.get(key);
				return c && !c.why ? c.on : picked.includes(key);
			},
			show: (key) => {
				if (changes.get(key)?.why) show(key);
			}
		};
		function close() {
			set(false);
			onClose?.();
			setChanges((old) => new Map([...old].filter(([, c]) => !c.why)));
		}
		const opened = {
			...rest,
			picks,
			id,
			align,
			className,
			close
		};
		if (!trigger && asked !== void 0) return asked ? /* @__PURE__ */ jsx(Opened, {
			...opened,
			button,
			own: false
		}) : null;
		if (!trigger) return /* @__PURE__ */ jsx("div", {
			role: "group",
			"aria-label": rest.label,
			"data-slot": "in-pick-menu",
			className: cx(MENU$1.box, "in-pick-menu", WIDE$2, className),
			children: /* @__PURE__ */ jsx(PickBox, {
				...rest,
				picks,
				className: HIGH$2
			})
		});
		function press(e) {
			trigger.props.onClick?.(e);
			if (open) {
				e.currentTarget.focus();
				close();
			} else set(true);
		}
		return /* @__PURE__ */ jsxs("span", {
			ref: wrap,
			"data-slot": "in-menu-anchor",
			className: ANCHOR,
			children: [(0, react.cloneElement)(trigger, {
				"aria-haspopup": "dialog",
				"aria-expanded": open,
				"aria-controls": open && !phone && !touch ? id : void 0,
				onClick: press
			}), open && /* @__PURE__ */ jsx(Opened, {
				...opened,
				button: wrap.current.querySelector("button, a"),
				own: true
			})]
		});
	}
	// src/ui/facts.tsx
	var FACT = "grid grid-cols-[calc(var(--unit)*24)_minmax(0,1fr)] gap-in-3";
	function Facts({ items, label, className }) {
		const known = items.filter((f) => !!f && f[1] !== null && f[1] !== void 0 && f[1] !== false && f[1] !== "");
		return /* @__PURE__ */ jsx("dl", {
			"aria-label": label,
			"data-slot": "in-facts",
			className: cx("in-facts m-0 flex flex-col gap-in-2 text-in-small", className),
			children: known.map(([name, value]) => /* @__PURE__ */ jsxs("div", {
				"data-slot": "in-fact",
				className: FACT,
				children: [/* @__PURE__ */ jsx("dt", {
					"data-slot": "in-fact-name",
					className: "text-in-ink-soft",
					children: name
				}), /* @__PURE__ */ jsx("dd", {
					"data-slot": "in-fact-value",
					className: "m-0 wrap-anywhere",
					children: value
				})]
			}, name))
		});
	}
	// src/ui/key.tsx
	/** The classes of a mark, for a part that draws one itself, such as Tally: these, and those of its tone. Each element needs its own data-slot too. */
	var KEY_MARK = "in-key-mark block size-in-3 shrink-0 border-[color:CanvasText] forced-color-adjust-none [print-color-adjust:exact]";
	var KEY_TONES = {
		first: "bg-in-ink forced-colors:bg-[CanvasText]",
		running: "bg-in-active forced-colors:bg-[CanvasText]",
		you: "bg-in-asks-icon forced-colors:bg-[CanvasText]",
		done: "bg-in-done forced-colors:bg-[CanvasText]",
		idle: "bg-in-second forced-colors:border forced-colors:bg-[Canvas]",
		fail: "bg-in-failed forced-colors:border-4 forced-colors:bg-[Canvas]"
	};
	var BESIDE = "mt-[calc((1lh-var(--space-3))/2)] self-start";
	/** A mark and its word, so that a colour never speaks alone. */
	function Key({ tone, className, children }) {
		return /* @__PURE__ */ jsxs("span", {
			"data-slot": "in-key",
			className: cx("in-key inline-flex max-w-full items-baseline gap-in-1 text-in-tiny text-in-ink-soft tabular-nums", className),
			children: [/* @__PURE__ */ jsx("i", {
				"aria-hidden": true,
				"data-slot": "in-key-mark",
				className: cx(KEY_MARK, BESIDE, KEY_TONES[tone || "first"])
			}), /* @__PURE__ */ jsx("span", {
				"data-slot": "in-key-word",
				className: "min-w-0 wrap-anywhere",
				children
			})]
		});
	}
	// src/ui/trend.tsx
	var SIZES = {
		few: ["gap-in-0.5", "w-in-1"],
		many: ["is-many gap-px", "w-in-0.5"],
		most: ["is-most gap-px", "w-px"]
	};
	var BAR$2 = "in-trend-bar block min-h-px shrink-0 [print-color-adjust:exact]", DRAWN = "forced-color-adjust-none forced-colors:bg-[CanvasText]";
	/** How a number went, day by day, as small as a word. */
	function Trend({ label, values, format = String, className }) {
		const known = values.filter((v) => v !== null), most = Math.max(0, ...known), last = values[values.length - 1];
		const say = (v) => v === null || v === void 0 ? "not known" : format(v);
		if (!values.length) return null;
		const said = known.length ? `lowest ${format(Math.min(...known))}, highest ${format(Math.max(...known))}, last ${say(last)}. One by one: ${values.map(say).join(", ")}.` : "not known.";
		const [gap, wide] = SIZES[values.length > 31 ? "most" : values.length > 14 ? "many" : "few"], end = values.length - 1;
		return /* @__PURE__ */ jsxs("span", {
			"data-slot": "in-trend",
			className: cx("in-trend relative inline-flex h-in-6 items-end", gap, className),
			children: [/* @__PURE__ */ jsx("span", {
				"data-slot": "in-heard",
				className: "in-heard sr-only",
				children: `${label}: ${said}`
			}), values.map((v, i) => /* @__PURE__ */ jsx("i", {
				"aria-hidden": true,
				"data-slot": "in-trend-bar",
				className: cx(BAR$2, wide, v !== null && DRAWN, v !== null && (i === end ? "bg-in-ink" : "bg-in-second")),
				style: { height: v !== null && most > 0 ? `${Math.max(0, v) / most * 100}%` : void 0 }
			}, i))]
		});
	}
	// src/ui/numbers.tsx
	var NUMBER = "in-number -mt-px -ml-px grid row-span-3 grid-rows-subgrid content-start gap-y-in-1 border-t border-l border-in-line px-[var(--side)] py-in-4 text-in-tiny text-in-ink-soft";
	var AS_LIST = "@max-in-narrow:row-auto @max-in-narrow:grid-cols-[minmax(0,1fr)_fit-content(70%)] @max-in-narrow:grid-rows-none @max-in-narrow:items-center @max-in-narrow:gap-x-in-3 @max-in-narrow:py-in-3";
	/** The figures of a period, side by side in one band. How many stand beside each other follows from its own width. */
	function Numbers({ label, items, className }) {
		const all = items.filter((n) => !!n);
		if (!all.length) return null;
		const many = all.length, columns = cx("grid-cols-1", many > 1 && "@in-narrow:grid-cols-2", many === 3 && "@in-middle:grid-cols-3", many > 3 && "@in-wide:grid-cols-4");
		const last = many > 1 && many % 2 ? cx("@in-narrow:col-span-full", many === 3 ? "@in-middle:col-auto" : "@in-wide:col-auto") : "";
		return /* @__PURE__ */ jsx(Room, { children: /* @__PURE__ */ jsx("dl", {
			"aria-label": label,
			"data-slot": "in-numbers",
			className: cx("in-numbers m-0 grid overflow-clip border-b border-in-line", columns, className),
			children: all.map((n, at) => {
				const about = react.Children.toArray(n.about);
				return /* @__PURE__ */ jsxs("div", {
					"data-slot": "in-number",
					className: cx(NUMBER, AS_LIST, at === many - 1 && last),
					children: [
						/* @__PURE__ */ jsx("dt", {
							"data-slot": "in-number-name",
							className: "in-number-name self-end text-in-small wrap-anywhere @max-in-narrow:self-center @max-in-narrow:text-in-ink",
							children: n.name
						}),
						/* @__PURE__ */ jsxs("dd", {
							"data-slot": "in-number-value",
							className: "in-number-value m-0 flex min-w-0 flex-wrap items-end justify-between gap-x-in-3 gap-y-in-1 text-in-ink @max-in-narrow:flex-row-reverse @max-in-narrow:justify-start",
							children: [/* @__PURE__ */ jsx("span", {
								"data-slot": "in-number-is",
								className: "min-w-0 text-in-prose-2 font-semibold leading-in-tight wrap-anywhere tabular-nums @max-in-narrow:text-right",
								children: n.value ?? /* @__PURE__ */ jsxs(react.Fragment, { children: [/* @__PURE__ */ jsx("span", {
									"aria-hidden": true,
									"data-slot": "in-number-unknown",
									className: "text-in-ink-soft",
									children: "?"
								}), /* @__PURE__ */ jsx("span", {
									"data-slot": "in-heard",
									className: "in-heard sr-only",
									children: "not known"
								})] })
							}), n.trend]
						}),
						about.length > 0 && /* @__PURE__ */ jsx("dd", {
							"data-slot": "in-number-about",
							className: "m-0 flex min-w-0 flex-wrap content-start gap-x-in-3 tabular-nums @max-in-narrow:col-span-full",
							children: about.map((x, i) => /* @__PURE__ */ jsx("span", {
								"data-slot": "in-number-word",
								className: "min-w-0 wrap-anywhere",
								children: x
							}, (0, react.isValidElement)(x) ? x.key : i))
						})
					]
				}, n.name);
			})
		}) });
	}
	// src/lib/day.ts
	var WEEK = [
		"Sunday",
		"Monday",
		"Tuesday",
		"Wednesday",
		"Thursday",
		"Friday",
		"Saturday"
	], DAY$1 = 864e5;
	var MONTHS = [
		"January",
		"February",
		"March",
		"April",
		"May",
		"June",
		"July",
		"August",
		"September",
		"October",
		"November",
		"December"
	];
	/** The beginning of a day such as 2026-12-18. A day is a date and has no zone, so it is the same everywhere, also on a server. */
	function at(day) {
		return /^\d{4}-\d\d-\d\d$/.test(day) ? Date.parse(`${day}T00:00:00Z`) : NaN;
	}
	/** Friday 18 December. What is no date stays as it is. */
	function wordsOf(day) {
		const ms = at(day), d = new Date(ms);
		return isNaN(ms) ? {
			weekday: "",
			date: day,
			month: ""
		} : {
			weekday: WEEK[d.getUTCDay()],
			date: String(d.getUTCDate()),
			month: MONTHS[d.getUTCMonth()]
		};
	}
	/** In order, each day once, with the ones that are missing between them. */
	function everyDay(days, missing) {
		const by = new Map(days.map((d) => [d.day, d])), list = [...by.values()];
		if (list.some((d) => isNaN(at(d.day)))) return list;
		list.sort((a, b) => at(a.day) - at(b.day));
		const from = at(list[0]?.day || ""), to = at(list[list.length - 1]?.day || ""), many = Math.round((to - from) / DAY$1) + 1;
		if (!(many <= Math.max(400, list.length * 7))) return list;
		return Array.from({ length: many }, (_, i) => {
			const day = new Date(from + i * DAY$1).toISOString().slice(0, 10);
			return by.get(day) || missing(day);
		});
	}
	/** The top of the scale: the smallest round number that holds the highest amount, and whose half is round too. Whole amounts, such as cents or runs, have a whole half. */
	function topOf(amounts) {
		const most = Math.max(0, ...amounts);
		if (!most) return 0;
		if (most <= 10 && amounts.every(Number.isInteger)) return 2 * Math.ceil(most / 2);
		const ten = 10 ** Math.floor(Math.log10(most)), all = amounts.every(Number.isInteger);
		return [
			1,
			2,
			2.5,
			5,
			10,
			20
		].map((n) => +(n * ten).toPrecision(3)).find((n) => n >= most * (1 - 1e-9) && (!all || Number.isInteger(n / 2))) || most;
	}
	// src/ui/days.tsx
	var plain = (n) => n.toLocaleString("en", { maximumSignificantDigits: 12 });
	/** Dates stand at every day, every second one, or every week, two weeks and so on, counted back from the last. */
	var WEEKS = [
		448,
		224,
		112,
		56,
		28,
		14,
		7
	];
	/** So many pixels sideways, and a finger slides. */
	var SLIDES = 8;
	var LOOK$9 = "in-days text-in-tiny tabular-nums";
	var CHART = "grid grid-cols-[minmax(0,1fr)_calc(var(--unit)*75)] border-b border-in-line text-in-ink-soft @max-in-middle:grid-cols-1";
	var PLACE = "in-days-chart [--tall:calc(var(--unit)*40)] grid min-w-0 grid-cols-[auto_minmax(0,1fr)] gap-x-in-3 px-[var(--side)] pt-in-4 pb-in-3 @max-in-middle:gap-x-in-2 @max-in-middle:pb-in-2";
	var SCALE = "in-days-scale -mt-[.5lh] flex h-[calc(var(--tall)+1lh)] flex-col justify-between whitespace-nowrap text-right";
	var PLOT = "in-days-plot @container relative flex touch-pan-y before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-[calc(var(--tall)/2)] before:border-y before:border-in-line before:content-[\"\"]";
	var DAY = "in-day relative flex h-[calc(var(--tall)+2*var(--space-1)+1lh)] min-w-0 max-w-1/4 flex-1 flex-col items-stretch justify-start part-focus-visible:z-1 part-focus-visible:-outline-offset-2";
	var CHOSEN = "bg-in-fill font-semibold text-in-ink forced-colors:outline-2 forced-colors:-outline-offset-2 forced-colors:outline-[Highlight]";
	var BAR$1 = "in-day-bar relative flex h-[var(--tall)] shrink-0 flex-col items-center justify-end";
	var PART$1 = "block w-[max(1px,min(62%,calc(var(--unit)*8)))] shrink-0 bg-clip-padding forced-color-adjust-none [print-color-adjust:exact]";
	var FIRST$2 = "min-h-in-0.5 bg-in-ink forced-colors:bg-[CanvasText]", ZERO$1 = "min-h-in-0.5 bg-in-second forced-colors:bg-[CanvasText]";
	var SECOND = "is-second bg-in-second forced-colors:bg-[Canvas] forced-colors:outline-1 forced-colors:-outline-offset-1 forced-colors:outline-[CanvasText]", ABOVE$1 = "min-h-in-1 border-b-2 border-transparent forced-colors:mb-px forced-colors:border-b-0";
	var LOST = "in-day-lost h-in-2 bg-in-ink forced-color-adjust-none [print-color-adjust:exact] forced-colors:bg-[CanvasText]";
	var LOST_AT = "absolute -top-in-3 w-[max(1px,min(62%,2px))]";
	var DATE = "in-day-date absolute top-[calc(var(--tall)+var(--space-1))] flex overflow-hidden whitespace-nowrap transform-[translateX(-50%)]";
	var FIGURES = "in-days-figures flex min-w-0 flex-col gap-in-3 border-l border-in-line px-[var(--side)] py-in-4 text-in-ink @max-in-middle:-order-1 @max-in-middle:gap-in-2 @max-in-middle:border-b @max-in-middle:border-l-0 @max-in-middle:py-in-3";
	var TITLE$2 = "in-days-title grid text-in-small before:invisible before:min-w-0 before:font-semibold before:wrap-anywhere before:content-[attr(data-longest)] before:[grid-area:1/1]";
	var FACTS = "@max-in-middle:grid @max-in-middle:grid-cols-[repeat(auto-fit,minmax(calc(var(--unit)*24),1fr))] @max-in-middle:gap-x-in-3 @max-in-middle:[&>*]:block @max-in-narrow:grid-cols-2 @max-in-narrow:gap-y-in-1 @max-in-narrow:[&>*]:flex @max-in-narrow:[&>*]:flex-wrap @max-in-narrow:[&>*]:gap-y-0";
	var NOTE$2 = "in-days-note text-in-tiny text-in-ink-soft";
	var TABLE$1 = "[&_tr>:first-child]:pl-[var(--side)] [&_tr>:last-child]:pr-[var(--side)] [&_tr>:not(:first-child)]:text-right [&_td:not(:first-child)]:whitespace-nowrap @max-in-narrow:[&_tr>:not(:first-child)]:pl-in-2 @max-in-narrow:[&_tr>:not(:last-child)]:pr-in-2";
	/** What each day took, as bars, with the figures of the day you are on beside them. */
	function Days({ label, kinds, days: given, format = plain, table, className }) {
		const [chosen, setChosen] = (0, react.useState)(null), [over, setOver] = (0, react.useState)(null);
		const plot = (0, react.useRef)(null), held = (0, react.useRef)(null), finger = (0, react.useRef)(null);
		(0, react.useLayoutEffect)(() => {
			const el = held.current, to = plot.current?.querySelector("[aria-checked=true]");
			if (!to) held.current = null;
			if (!el || !to || el === to) return;
			const on = document.activeElement, free = !on || on === document.body;
			if ((el.isConnected || free) && (document.hasFocus() || window.parent === window)) to.focus({ preventScroll: true });
			else if (!el.isConnected) held.current = null;
		});
		const names = kinds.filter((k) => !!k), extra = [...new Set(given.flatMap((d) => (d.more || []).map(([name]) => name)))];
		const days = everyDay(given, (day) => ({
			day,
			amounts: null
		})).map((d) => {
			const amounts = names.map((_, i) => {
				const a = d.amounts?.[i];
				return typeof a === "number" && isFinite(a) ? a : null;
			}), known = amounts.filter((a) => a !== null), all = known.length === amounts.length;
			const { weekday, date, month } = wordsOf(d.day), title = [
				weekday,
				date,
				month
			].filter(Boolean).join(" "), write = (a) => a === null ? null : format(a), sum = known.reduce((n, a) => n + a, 0);
			const figures = [
				...names.map((n, i) => [n, write(amounts[i])]),
				...names.length > 1 ? [["Total", write(all ? sum : null)]] : [],
				...extra.map((n) => {
					const v = d.more?.find((m) => m[0] === n)?.[1];
					return [n, v === null || v === void 0 ? null : String(v)];
				})
			];
			return {
				day: d.day,
				note: d.note,
				weekday,
				date,
				month,
				title,
				amounts,
				all,
				none: !known.length,
				high: known.reduce((n, a) => n + Math.max(0, a), 0),
				figures
			};
		});
		const end = days.length - 1, last = days[end];
		if (!last) return null;
		const now = days.find((d) => d.day === chosen) || last, shown = days.find((d) => d.day === over) || now;
		function choose(day) {
			setOver(null);
			setChosen(day);
		}
		const unknown = /* @__PURE__ */ jsxs(react.Fragment, { children: [/* @__PURE__ */ jsx("span", {
			"aria-hidden": true,
			"data-slot": "in-days-lost",
			className: "in-days-lost",
			children: "?"
		}), /* @__PURE__ */ jsx("span", {
			"data-slot": "in-heard",
			className: "in-heard sr-only",
			children: "not known"
		})] });
		if (table) return /* @__PURE__ */ jsx(Room, { children: /* @__PURE__ */ jsx("div", {
			role: "group",
			"aria-label": label,
			"data-slot": "in-days",
			className: cx(LOOK$9, "is-table text-in-ink", className),
			children: /* @__PURE__ */ jsx(Table, {
				className: TABLE$1,
				columns: ["Day", ...now.figures.map(([n]) => n)],
				rows: [...days].reverse().map((d) => [/* @__PURE__ */ jsxs(react.Fragment, { children: [/* @__PURE__ */ jsx("span", {
					"data-slot": "in-days-when",
					className: "in-days-when whitespace-nowrap",
					children: [
						d.weekday.slice(0, 3),
						d.date,
						d.month.slice(0, 3)
					].filter(Boolean).join(" ")
				}), d.note && /* @__PURE__ */ jsxs(react.Fragment, { children: [" ", /* @__PURE__ */ jsx("span", {
					"data-slot": "in-days-note",
					className: cx(NOTE$2, "ml-in-1 @max-in-narrow:ml-0 @max-in-narrow:block"),
					children: d.note
				})] })] }), ...d.figures.map(([, v]) => v ?? unknown)])
			})
		}) });
		const top = topOf(days.map((d) => d.high)), known = days.some((d) => !d.none), high = (a) => ({ height: `${+(a / top * 100).toFixed(2)}%` });
		const zero = known ? format(0) : "", ticks = [
			top ? format(top) : "",
			top ? format(top / 2) : "",
			zero
		];
		if (ticks[0] === zero) ticks[0] = "";
		if (ticks[1] === zero || ticks[1] === ticks[0]) ticks[1] = "";
		function key(e) {
			const list = [...e.currentTarget.children], i = list.indexOf(e.target);
			const to = {
				ArrowRight: i + 1,
				ArrowDown: i + 1,
				ArrowLeft: i - 1,
				ArrowUp: i - 1,
				PageDown: i + 7,
				PageUp: i - 7,
				Home: 0,
				End: end
			}[e.key];
			if (i < 0 || to === void 0 || e.altKey || e.ctrlKey || e.metaKey) return;
			e.preventDefault();
			const n = Math.max(0, Math.min(end, to));
			choose(days[n].day);
			list[n]?.focus();
		}
		function blur(e) {
			if (document.activeElement !== e.target) held.current = null;
		}
		function touch(e) {
			if (e.pointerType === "touch" && e.isPrimary) finger.current = {
				id: e.pointerId,
				x: e.clientX,
				y: e.clientY,
				was: chosen,
				slides: false
			};
		}
		function slide(e) {
			const f = finger.current;
			if (!f || f.id !== e.pointerId) return;
			const x = Math.abs(e.clientX - f.x), y = Math.abs(e.clientY - f.y);
			if (!f.slides && (x < SLIDES || x <= y)) return;
			f.slides = true;
			const i = [...e.currentTarget.children].findIndex((x) => e.clientX < x.getBoundingClientRect().right), d = days[i < 0 ? end : i];
			if (d && d !== now) choose(d.day);
		}
		function lift(e) {
			const f = finger.current;
			if (!f || f.id !== e.pointerId) return;
			if (f.slides && e.type === "pointercancel") setChosen(f.was);
			finger.current = null;
		}
		const lost = days.filter((d) => !d.all).length;
		const longest = days.map((d) => d.note ? `${d.title} ${d.note}` : d.title).reduce((a, b) => b.length > a.length ? b : a);
		return /* @__PURE__ */ jsx(Room, { children: /* @__PURE__ */ jsxs("div", {
			role: "group",
			"aria-label": label,
			"data-slot": "in-days",
			className: cx(LOOK$9, CHART, className),
			children: [/* @__PURE__ */ jsxs("div", {
				"data-slot": "in-days-chart",
				className: PLACE,
				children: [
					/* @__PURE__ */ jsx("div", {
						"data-slot": "in-days-scale",
						className: SCALE,
						"aria-hidden": true,
						children: ticks.map((t, i) => /* @__PURE__ */ jsx("span", {
							"data-slot": "in-days-tick",
							className: "in-days-tick min-h-lh",
							children: t
						}, i))
					}),
					/* @__PURE__ */ jsx("div", {
						ref: plot,
						role: "radiogroup",
						"aria-label": label,
						"data-slot": "in-days-plot",
						className: cx(PLOT, days.length > 31 && "has-months"),
						style: { "--many": days.length },
						onKeyDown: key,
						onFocus: (e) => {
							held.current = e.target;
						},
						onBlur: blur,
						onPointerDown: touch,
						onPointerMove: slide,
						onPointerUp: lift,
						onPointerCancel: lift,
						onPointerLeave: () => setOver(null),
						children: days.map((d, i) => {
							const back = end - i, weeks = back ? WEEKS.find((w) => back % w === 0) : 1e3;
							return /* @__PURE__ */ jsxs("button", {
								type: "button",
								role: "radio",
								"aria-checked": d === now,
								tabIndex: d === now ? 0 : -1,
								"data-slot": "in-day",
								className: cx(DAY, d === now ? CHOSEN : "part-hover:bg-in-hover"),
								onClick: (e) => {
									choose(d.day);
									e.currentTarget.focus();
								},
								onFocus: () => {
									if (d !== now) choose(d.day);
								},
								onPointerEnter: (e) => {
									if (e.pointerType !== "touch") setOver(d.day);
								},
								"aria-label": `${d.title}${d.note ? `, ${d.note}` : ""}: ${d.figures.map(([n, v]) => `${n} ${v ?? "not known"}`).join(", ")}`,
								children: [/* @__PURE__ */ jsxs("span", {
									"aria-hidden": true,
									"data-slot": "in-day-bar",
									className: cx(BAR$1, !d.none && "border-b border-in-line"),
									children: [
										!d.all && /* @__PURE__ */ jsxs(react.Fragment, { children: [/* @__PURE__ */ jsx("i", {
											"data-slot": "in-day-lost",
											className: cx(LOST, LOST_AT)
										}), /* @__PURE__ */ jsx("span", {
											"data-slot": "in-day-unknown",
											className: "in-day-unknown overflow-hidden text-in-small font-semibold",
											children: "?"
										})] }),
										d.amounts.map((a, n) => a !== null && a > 0 ? /* @__PURE__ */ jsx("i", {
											"data-slot": "in-day-part",
											className: cx("in-day-part", PART$1, n > 0 ? [SECOND, (d.amounts[0] ?? 0) > 0 ? ABOVE$1 : "min-h-in-0.5"] : FIRST$2),
											style: high(a)
										}, n) : null).reverse(),
										d.all && !d.high && /* @__PURE__ */ jsx("i", {
											"data-slot": "in-day-zero",
											className: cx("in-day-zero", PART$1, ZERO$1)
										})
									]
								}), /* @__PURE__ */ jsx("span", {
									"aria-hidden": true,
									"data-slot": "in-day-date",
									className: cx(DATE, weeks ? back % 14 === 7 ? "is-odd-week" : "is-week" : back % 2 === 0 && "is-second-day", !back && "is-last"),
									style: weeks ? { "--every": weeks } : void 0,
									children: days.length > 31 ? `${d.date} ${d.month.slice(0, 3)}` : /* @__PURE__ */ jsxs(react.Fragment, { children: [/* @__PURE__ */ jsx("span", {
										"data-slot": "in-day-week",
										className: "in-day-week overflow-hidden after:content-['\\00a0']",
										children: d.weekday.slice(0, 3)
									}), d.date] })
								})]
							}, d.day);
						})
					}),
					lost > 0 && /* @__PURE__ */ jsxs("p", {
						"data-slot": "in-days-known",
						className: "in-days-known col-span-full mt-in-2 flex items-center gap-in-2",
						children: [/* @__PURE__ */ jsx("i", {
							"aria-hidden": true,
							"data-slot": "in-day-lost",
							className: cx(LOST, "w-in-0.5 shrink-0")
						}), `${lost} of ${days.length} ${days.length === 1 ? "day" : "days"} ${lost === 1 ? "is" : "are"} not fully known.`]
					})
				]
			}), /* @__PURE__ */ jsxs("div", {
				"data-slot": "in-days-figures",
				className: FIGURES,
				children: [/* @__PURE__ */ jsx("p", {
					"data-slot": "in-days-title",
					className: TITLE$2,
					"data-longest": longest,
					children: /* @__PURE__ */ jsxs("span", {
						"data-slot": "in-days-said",
						className: "in-days-said min-w-0 wrap-anywhere [grid-area:1/1]",
						children: [/* @__PURE__ */ jsx("strong", {
							"data-slot": "in-days-when",
							className: "in-days-when font-semibold",
							children: shown.title
						}), shown.note && /* @__PURE__ */ jsxs(react.Fragment, { children: [" ", /* @__PURE__ */ jsx("span", {
							"data-slot": "in-days-note",
							className: cx(NOTE$2, "ml-in-1"),
							children: shown.note
						})] })]
					})
				}), /* @__PURE__ */ jsx(Facts, {
					className: FACTS,
					label: shown.title,
					items: shown.figures.map(([n, v]) => [n, v ?? "Not known"])
				})]
			})]
		}) });
	}
	// src/ui/tally.tsx
	/** More squares than this in one row are hard to look at, and nobody counts them. */
	var LIMIT = 120;
	var LIST$4 = "in-tally-list grid @max-in-middle:grid-cols-1", PLAIN = "grid-cols-[fit-content(30%)_minmax(0,1fr)_repeat(var(--kinds),fit-content(11em))]";
	var WITH_END = "grid-cols-[fit-content(30%)_minmax(0,1fr)_repeat(var(--kinds),fit-content(11em))_fit-content(11em)]";
	var ROW$6 = "in-tally-row col-span-full grid grid-cols-subgrid items-center gap-x-in-6 border-b border-in-line px-[var(--side)] py-in-2 @max-in-middle:grid-cols-[minmax(0,1fr)_fit-content(60%)] @max-in-middle:gap-x-in-3 @max-in-middle:gap-y-in-2";
	var EACH = "in-tally-each border-b border-in-line px-[var(--side)] py-in-2 text-in-tiny text-in-ink-soft";
	var whole = (n) => n && n > 0 ? Math.ceil(n) : 0;
	/** One square for each thing, in the colour of its kind, with the numbers in words beside them. Without a row there is nothing: that is for the page to say. */
	function Tally({ label, kinds, rows, className }) {
		if (!rows.length) return null;
		const squares = (r, each) => kinds.reduce((n, _, i) => n + Math.ceil(whole(r.counts?.[i]) / each), 0);
		let each = 1;
		for (let ten = 1; each < Number.MAX_SAFE_INTEGER / 10 && rows.some((r) => squares(r, each) > Math.max(LIMIT, kinds.length)); ten *= 10) for (const n of [
			2,
			5,
			10
		]) {
			each = n * ten;
			if (rows.every((x) => squares(x, each) <= LIMIT)) break;
		}
		return /* @__PURE__ */ jsx(Room, { children: /* @__PURE__ */ jsxs("div", {
			"data-slot": "in-tally",
			className: cx("in-tally text-in-small tabular-nums", className),
			style: { "--kinds": kinds.length },
			children: [/* @__PURE__ */ jsx("ul", {
				"aria-label": label,
				"data-slot": "in-tally-list",
				className: cx(LIST$4, rows.some((r) => r.end) ? WITH_END : PLAIN),
				children: rows.map((r) => /* @__PURE__ */ jsxs("li", {
					"data-slot": "in-tally-row",
					className: ROW$6,
					children: [
						/* @__PURE__ */ jsx("span", {
							"data-slot": "in-tally-name",
							className: "in-tally-name font-medium wrap-anywhere @max-in-middle:[grid-area:1/1]",
							children: r.name
						}),
						!r.counts ? /* @__PURE__ */ jsx("span", {
							"data-slot": "in-tally-unknown",
							className: "[grid-column:2/span_calc(var(--kinds)+1)] text-in-ink-soft @max-in-middle:[grid-area:2/1/auto/3]",
							children: "Not known"
						}) : /* @__PURE__ */ jsxs(react.Fragment, { children: [/* @__PURE__ */ jsx("span", {
							"data-slot": "in-tally-squares",
							className: "in-tally-squares flex min-w-0 flex-wrap gap-in-1 text-in-ink-soft @max-in-middle:[grid-area:2/1/auto/3]",
							"aria-hidden": true,
							children: squares(r, each) ? kinds.flatMap((k, i) => Array.from({ length: Math.ceil(whole(r.counts[i]) / each) }, (_, n) => /* @__PURE__ */ jsx("i", {
								"data-slot": "in-key-mark",
								className: cx(KEY_MARK, KEY_TONES[k.tone || "first"], `is-${k.tone || "first"}`)
							}, `${k.word} ${n}`))) : "None"
						}), /* @__PURE__ */ jsx("span", {
							"data-slot": "in-tally-said",
							className: "in-tally-said grid grid-cols-subgrid [grid-column:3/span_var(--kinds)] @max-in-middle:flex @max-in-middle:flex-wrap @max-in-middle:gap-x-in-4 @max-in-middle:gap-y-0 @max-in-middle:[grid-area:3/1/auto/3]",
							children: kinds.map((k, i) => /* @__PURE__ */ jsx(Key, {
								tone: k.tone,
								children: `${(r.counts[i] || 0).toLocaleString("en")} ${k.word}`
							}, k.word))
						})] }),
						r.end && /* @__PURE__ */ jsx("span", {
							"data-slot": "in-tally-end",
							className: "in-tally-end -col-start-2 text-right text-in-ink-soft @max-in-middle:[grid-area:1/2]",
							children: r.end
						})
					]
				}, r.name))
			}), each > 1 && /* @__PURE__ */ jsx("p", {
				"data-slot": "in-tally-each",
				className: EACH,
				"aria-hidden": true,
				children: `1 square stands for ${each.toLocaleString("en")}, or for what is left.`
			})]
		}) });
	}
	// src/lib/browser.ts
	var never = () => () => {};
	/** Whether there is a page. Not on a server, and not in the first draw over what a server drew. */
	var useBrowser = () => (0, react.useSyncExternalStore)(never, () => true, () => false);
	// src/ui/written.tsx
	var TAGS = {
		H1: "h2",
		H2: "h2",
		H3: "h3",
		H4: "h4",
		H5: "h4",
		H6: "h4",
		P: "p",
		UL: "ul",
		OL: "ol",
		LI: "li",
		STRONG: "strong",
		B: "strong",
		EM: "em",
		I: "em",
		DEL: "del",
		S: "del",
		CODE: "code",
		PRE: "pre",
		BLOCKQUOTE: "blockquote",
		BR: "br",
		HR: "hr",
		THEAD: "thead",
		TBODY: "tbody",
		TR: "tr",
		TH: "th",
		TD: "td"
	};
	var DROPPED = /^(script|style|template|iframe|object|embed|noscript|svg|math|title|textarea|select|button)$/i;
	function safeHref(v) {
		try {
			return /^(https?|mailto):$/.test(new URL(v, "https://relative.invalid/").protocol) ? v : void 0;
		} catch {
			return;
		}
	}
	/** Builds one node of a page that never runs again, if it is known. */
	function build(node, key) {
		if (node.nodeType === 3) return node.data;
		if (node.nodeType !== 1 || DROPPED.test(node.nodeName)) return null;
		const el = node, name = el.nodeName;
		let kids = Array.from(el.childNodes, build);
		if (/^(TABLE|THEAD|TBODY|TR|UL|OL)$/.test(name)) kids = kids.filter((k) => typeof k !== "string" || k.trim());
		if (name === "IMG") return el.getAttribute("alt") || null;
		if (name === "A") {
			const href = safeHref(el.getAttribute("href") || "");
			return el.hasAttribute("href") && href !== void 0 ? (0, react.createElement)("a", {
				key,
				href,
				rel: "noopener noreferrer"
			}, kids) : (0, react.createElement)(react.Fragment, { key }, kids);
		}
		if (name === "TABLE") return /* @__PURE__ */ jsx("div", {
			"data-slot": "in-table-wrap",
			className: "in-table-wrap",
			children: (0, react.createElement)("table", {
				"data-slot": "in-table",
				className: "in-table"
			}, kids)
		}, key);
		const tag = Object.hasOwn(TAGS, name) && TAGS[name];
		if (tag === "br" || tag === "hr") return (0, react.createElement)(tag, { key });
		return (0, react.createElement)(tag || react.Fragment, { key }, kids);
	}
	// src/ui/markdown.tsx
	/** The classes of a text that you read, for Markdown and for Document. What is in it has no classes, as it comes from text: that look is in markdown.css. Each element needs its own data-slot too. */
	var MD = "in-md max-w-[var(--measure)] font-in-read text-in-prose leading-in-wide text-in-ink wrap-anywhere";
	function Markdown({ html, className, children }) {
		const page = useBrowser(), made = (0, react.useMemo)(() => html && page ? Array.from(new DOMParser().parseFromString(html, "text/html").body.childNodes, build) : null, [html, page]);
		return /* @__PURE__ */ jsx("div", {
			"data-slot": "in-md",
			className: cx(MD, className),
			children: made || children
		});
	}
	// src/ui/command.tsx
	var LOOK$8 = "in-command group/command inline-flex max-w-full items-stretch rounded-in-md border border-in-raised-edge bg-in-raised shadow-in-raise transition-[background-color,box-shadow,transform] duration-in-fast ease-[ease] part-hover:bg-in-raised-over part-can-hover:part-hover:shadow-in-lift part-can-hover:part-hover:transform-[translateY(calc(-1*var(--lift)))] part-active:[box-shadow:none] part-active:transform-[translateY(var(--lift))]";
	var CODE = "min-w-0 self-center font-in-mono font-normal leading-in-normal wrap-anywhere select-text";
	var DO = "in-command-do flex shrink-0 items-center font-medium whitespace-nowrap text-in-ink-soft group-part-hover/command:text-in-ink";
	/** A command is there to be copied, so the whole of it is one button. */
	function Command({ children, size, className }) {
		const small = size === "xs", [said, set] = (0, react.useState)(""), code = (0, react.useRef)(null), timer = (0, react.useRef)(void 0);
		(0, react.useEffect)(() => () => clearTimeout(timer.current), []);
		function say(v) {
			set(v);
			clearTimeout(timer.current);
			timer.current = setTimeout(() => set(""), v === "Copied" ? 2e3 : 6e3);
		}
		function copy() {
			Promise.resolve().then(() => navigator.clipboard.writeText(children)).then(() => say("Copied"), () => {
				if (code.current) getSelection()?.selectAllChildren(code.current);
				say("Not copied");
			});
		}
		return /* @__PURE__ */ jsxs(react.Fragment, { children: [/* @__PURE__ */ jsxs("button", {
			type: "button",
			"data-slot": "in-command",
			"data-size": small ? "xs" : void 0,
			className: cx(LOOK$8, small ? "min-h-in-control-xs" : "min-h-in-control", className),
			"aria-label": `Copy ${children}`,
			title: said === "Not copied" ? "It is selected: copy it with your keyboard" : said || "Copy",
			onClick: copy,
			children: [/* @__PURE__ */ jsx("code", {
				ref: code,
				"data-slot": "in-command-code",
				className: cx(small ? "px-in-2 py-in-0.5 text-in-tiny" : "px-in-3 py-in-1 text-in-text", CODE),
				children
			}), /* @__PURE__ */ jsxs("span", {
				"data-slot": "in-command-do",
				className: cx(DO, small ? "gap-in-1 pr-in-2 text-in-tiny" : "gap-in-2 pr-in-3 text-in-small"),
				children: [/* @__PURE__ */ jsx(Icon, {
					name: said === "Copied" ? "check" : said ? "x" : "copy",
					size: small ? 14 : 16
				}), said === "Not copied" && said]
			})]
		}), /* @__PURE__ */ jsx("span", {
			role: "status",
			"data-slot": "in-heard",
			className: "in-heard sr-only",
			children: said === "Not copied" ? "Not copied. It is selected: copy it with your keyboard." : said
		})] });
	}
	// src/ui/event-log.tsx
	var ROW$5 = "in-log-row grid grid-cols-[calc(var(--unit)*15)_auto_minmax(0,1fr)_auto] gap-in-3 px-in-6 py-in-1 text-in-ink max-md:px-in-4";
	var DIVIDER = "in-log-divider flex items-center gap-in-3 px-in-6 py-in-2 text-in-tiny text-in-ink-soft before:h-px before:flex-1 before:bg-in-line before:content-[\"\"] after:h-px after:flex-1 after:bg-in-line after:content-[\"\"] max-md:px-in-4";
	var FRONT = "w-[var(--mark)]";
	/** The ink of the time, of the icon and of what stands at the end. */
	var TONES = {
		none: {
			time: "text-in-ink-faint",
			icon: "text-in-ink-faint",
			end: "text-in-ink-soft"
		},
		running: {
			time: "text-in-active-ink",
			icon: "text-in-active-ink",
			end: "text-in-active-ink"
		},
		you: {
			time: "text-in-ink-faint",
			icon: "text-in-asks-ink",
			end: "text-in-asks-ink"
		},
		fail: {
			time: "text-in-ink-faint",
			icon: "text-in-failed-ink",
			end: "text-in-failed-ink"
		}
	};
	function EventLog({ events, label, className }) {
		const timed = events.some((e) => !e.divider && e.timer);
		return /* @__PURE__ */ jsx("ol", {
			"aria-label": label || "Events",
			"data-slot": "in-log",
			className: cx("in-log border-b border-in-line py-in-2 text-in-small", className),
			children: events.map((e, i) => e.divider ? /* @__PURE__ */ jsx("li", {
				"data-slot": "in-log-divider",
				className: DIVIDER,
				children: /* @__PURE__ */ jsx("span", {
					"data-slot": "in-log-day",
					children: e.divider
				})
			}, i) : row(e, i, timed))
		});
	}
	function row(e, i, timed) {
		const { timer } = e, works = timer ? timer.state === "works" : e.tone === "running", ink = TONES[works ? "running" : e.tone === "running" ? "none" : e.tone || "none"];
		const icon = /* @__PURE__ */ jsx(Icon, {
			name: e.icon || "circle",
			size: 14,
			className: ink.icon
		});
		return /* @__PURE__ */ jsxs("li", {
			"data-slot": "in-log-row",
			"data-tone": e.tone,
			className: cx(ROW$5, timed ? "items-baseline" : "items-center", works && ["bg-in-active-wash", NEAR$2.wash]),
			children: [
				/* @__PURE__ */ jsx("time", {
					"data-slot": "in-log-time",
					className: cx("font-in-mono text-in-tiny", ink.time),
					children: e.at
				}),
				timed ? /* @__PURE__ */ jsx("span", {
					"data-slot": "in-log-mark",
					className: cx(FIRST_LINE$1, FRONT, "grid place-items-center self-start"),
					children: timer ? /* @__PURE__ */ jsx(Timer, { ...timer }) : icon
				}) : icon,
				/* @__PURE__ */ jsxs("span", {
					"data-slot": "in-log-text",
					className: "in-log-text",
					children: [
						timer && e.tone === "fail" && e.icon && /* @__PURE__ */ jsx(Icon, {
							name: e.icon,
							size: 14,
							className: cx("mr-in-1 inline align-middle", ink.icon)
						}),
						e.text,
						e.code && /* @__PURE__ */ jsx("code", {
							"data-slot": "in-log-code",
							className: "ml-in-1 bg-in-hover px-in-1 py-px font-in-mono text-in-tiny text-in-ink",
							children: e.code
						})
					]
				}),
				/* @__PURE__ */ jsx("span", {
					"data-slot": "in-log-end",
					className: cx("in-log-end text-in-tiny", ink.end),
					children: e.end
				})
			]
		}, i);
	}
	// src/ui/output.tsx
	var PRINTED = "in-output mx-0 mt-0 mb-in-2 max-h-[calc(var(--unit)*90)] overflow-auto border-y border-in-line bg-in-band py-in-3 pr-[var(--gutter,var(--space-6))] pl-[calc(var(--gutter,var(--space-6))+var(--space-6))] font-in-mono text-in-tiny font-normal leading-in-wide whitespace-pre-wrap wrap-anywhere part-focus-visible:-outline-offset-2";
	var LINE$9 = "flex px-[var(--gutter,var(--space-6))] whitespace-pre-wrap wrap-anywhere";
	/** What a program printed. */
	function Output({ text, label, className }) {
		return /* @__PURE__ */ jsx("pre", {
			tabIndex: 0,
			"aria-label": label || "What it printed",
			"data-slot": "in-output",
			className: cx(PRINTED, className),
			children: text
		});
	}
	/** The ground of a line, its sign with its ink, and what is read out. */
	var DIFF = {
		"+": [
			"bg-in-done-wash",
			"text-in-done-ink",
			"+",
			"Added: "
		],
		"-": [
			"bg-in-failed-wash",
			"text-in-failed-ink",
			"−",
			"Removed: "
		]
	};
	/** The lines of a change. */
	function Diff({ lines, label, className }) {
		return /* @__PURE__ */ jsx("div", {
			role: "group",
			"aria-label": label || "What changed",
			"data-slot": "in-diff",
			className: cx("in-diff mb-in-2 border-y border-in-line font-in-mono text-in-tiny font-normal leading-in-wide", className),
			children: lines.map((l, i) => {
				const [ground, ink, sign, word] = DIFF[l.charAt(0)] || [
					"",
					"text-in-ink-soft",
					"",
					""
				];
				return /* @__PURE__ */ jsxs("div", {
					"data-slot": "in-diff-line",
					className: cx(LINE$9, ground),
					children: [/* @__PURE__ */ jsx("i", {
						"aria-hidden": true,
						"data-slot": "in-diff-sign",
						className: cx("w-in-6 shrink-0 not-italic", ink),
						children: sign
					}), /* @__PURE__ */ jsxs("span", {
						"data-slot": "in-diff-text",
						className: "min-w-0",
						children: [word && /* @__PURE__ */ jsx("span", {
							"data-slot": "in-heard",
							className: "in-heard sr-only",
							children: word
						}), l.slice(1) || "\xA0"]
					})]
				}, i);
			})
		});
	}
	// src/ui/ask.tsx
	var LOOK$7 = "in-ask border-b border-in-asks-line bg-in-asks-wash px-[var(--gutter,var(--space-6))] py-in-3 max-md:px-in-4 [&>*+*]:mt-in-3";
	var WORDS$8 = "in-ask-words min-w-0 flex-[1_1_calc(var(--unit)*60)] text-in-text wrap-anywhere";
	var TEXT$3 = "mt-in-0.5 max-w-[var(--measure)] text-in-ink-soft";
	var ANSWERS = "in-ask-answers flex flex-wrap gap-in-2 [&_:where([data-slot=in-btn])]:h-auto [&_:where([data-slot=in-btn])]:self-start [&_:where([data-slot=in-btn])]:py-in-1 [&_:where([data-slot=in-btn])]:text-left [&_:where([data-slot=in-btn])]:whitespace-normal [&_:where([data-slot=in-btn])]:wrap-anywhere [&_:where([data-slot=in-btn]:not(.in-btn-sm,.in-btn-xs))]:min-h-in-control [&_:where(.in-btn-sm)]:min-h-in-control-sm [&_:where(.in-btn-xs)]:min-h-in-control-xs";
	/** Something only you can answer. */
	function Ask({ title, text, actions, label, className, children }) {
		return /* @__PURE__ */ jsxs("section", {
			"aria-label": label || "Needs you",
			"data-slot": "in-ask",
			className: cx(LOOK$7, className),
			children: [/* @__PURE__ */ jsxs("div", {
				"data-slot": "in-ask-line",
				className: "in-ask-line flex flex-wrap items-baseline gap-x-in-4 gap-y-in-2",
				children: [/* @__PURE__ */ jsxs("div", {
					"data-slot": "in-ask-words",
					className: WORDS$8,
					children: [Array.isArray(title) ? /* @__PURE__ */ jsx("ul", {
						"data-slot": "in-ask-title",
						className: "in-ask-title list-disc pl-in-4 font-medium",
						children: title.map((t, i) => /* @__PURE__ */ jsx("li", {
							"data-slot": "in-ask-item",
							className: i > 0 ? "mt-in-1" : void 0,
							children: t
						}, i))
					}) : /* @__PURE__ */ jsx("p", {
						"data-slot": "in-ask-title",
						className: "in-ask-title font-medium",
						children: title
					}), text && /* @__PURE__ */ jsx("p", {
						"data-slot": "in-ask-text",
						className: TEXT$3,
						children: text
					})]
				}), actions && /* @__PURE__ */ jsx("div", {
					"data-slot": "in-ask-answers",
					className: ANSWERS,
					children: actions
				})]
			}), children]
		});
	}
	// src/ui/questions.tsx
	var BOX$4 = "in-questions relative flex max-h-[40cqh] flex-col";
	var LIST$3 = "peer/list relative min-h-0 overflow-y-auto scroll-pb-in-8 part-focus-visible:-outline-offset-2";
	var MORE$1 = "pointer-events-none absolute inset-x-0 bottom-0 h-in-8 bg-linear-to-t from-in-asks-wash to-transparent peer-part-focus-visible/list:inset-x-in-0.5 peer-part-focus-visible/list:bottom-in-0.5 forced-colors:hidden";
	var LINE$8 = "min-h-in-control items-center justify-between gap-in-4 px-[var(--gutter,var(--space-6))] text-in-small max-md:px-in-4";
	var TOP = "shrink-0 border-b border-in-asks-line bg-in-asks-wash";
	var COUNT = "min-w-0 font-medium text-in-asks-ink wrap-anywhere";
	var HIDE = "-mr-in-2 min-h-in-control shrink-0 px-in-2 part-focus-visible:-outline-offset-2";
	var ROW$4 = "group/show w-full bg-in-asks-ground text-left transition-[background-color] duration-in-fast ease-[ease] part-hover:bg-in-asks-over part-focus-visible:-outline-offset-2";
	var SHOW = "shrink-0 text-in-ink-soft underline underline-offset-3 group-part-hover/show:text-in-ink group-part-hover/show:decoration-2";
	var AGAIN$1 = 500, NEAR$1 = 40;
	/** Every question that is open, in limited room. What does not fit scrolls, and fades at the bottom while there is more. With a count and onHide you can put them away behind one row. */
	function Questions({ label = "Questions for you", count, hidden, onHide, children, className }) {
		const id = (0, react.useId)(), away = !!(hidden && count && onHide), box = (0, react.useRef)(null), pressed = (0, react.useRef)(false), was = (0, react.useRef)(away);
		const list = (0, react.useRef)(null), all = (0, react.useRef)(null), [scrolls, setScrolls] = (0, react.useState)(false), [more, setMore] = (0, react.useState)(false);
		function look() {
			const l = list.current;
			if (!l) return;
			setScrolls(l.scrollHeight > l.clientHeight + 1);
			setMore(l.scrollHeight - l.scrollTop - l.clientHeight > 1);
		}
		(0, react.useLayoutEffect)(() => {
			if (was.current === away) return;
			const at = document.activeElement, mine = box.current.contains(at) || pressed.current && (!at || at === document.body);
			was.current = away;
			pressed.current = false;
			if (mine) box.current.querySelector(away ? "[data-slot=in-questions-row]" : "[data-slot=in-questions-top] button")?.focus();
		}, [away]);
		(0, react.useLayoutEffect)(() => {
			look();
			const sizes = new ResizeObserver(look);
			for (const e of [list.current, all.current]) sizes.observe(e);
			return () => sizes.disconnect();
		}, []);
		const last = (0, react.useRef)(null);
		(0, react.useEffect)(() => {
			let again = false;
			function down(e) {
				const l = last.current;
				again = !!l && e.timeStamp - l.at < AGAIN$1 && Math.hypot(e.clientX - l.x, e.clientY - l.y) < NEAR$1;
				if (again) e.stopPropagation();
			}
			function drop(e) {
				if (again && e.detail) {
					e.preventDefault();
					e.stopPropagation();
				}
			}
			document.addEventListener("pointerdown", down, true);
			document.addEventListener("mousedown", drop, true);
			document.addEventListener("click", drop, true);
			return () => {
				document.removeEventListener("pointerdown", down, true);
				document.removeEventListener("mousedown", drop, true);
				document.removeEventListener("click", drop, true);
			};
		}, []);
		function put(v, e) {
			last.current = e.detail ? {
				at: e.timeStamp,
				x: e.clientX,
				y: e.clientY
			} : null;
			pressed.current = true;
			onHide?.(v);
		}
		return /* @__PURE__ */ jsxs("div", {
			ref: box,
			"data-slot": "in-questions",
			className: cx(BOX$4, className),
			children: [
				count && /* @__PURE__ */ jsxs("div", {
					hidden: away,
					"data-slot": "in-questions-top",
					className: cx(LINE$8, TOP, away ? "hidden" : "flex"),
					children: [/* @__PURE__ */ jsx("span", {
						"data-slot": "in-questions-count",
						className: COUNT,
						children: count
					}), onHide && /* @__PURE__ */ jsx(TextButton, {
						className: HIDE,
						"aria-label": `Hide ${count}`,
						"aria-expanded": true,
						"aria-controls": `${id}list`,
						onClick: (e) => put(true, e),
						children: "Hide"
					})]
				}),
				/* @__PURE__ */ jsx("div", {
					ref: list,
					id: count ? `${id}list` : void 0,
					hidden: away,
					role: "region",
					"aria-label": label,
					tabIndex: scrolls ? 0 : void 0,
					onScroll: look,
					"data-slot": "in-questions-list",
					className: cx(LIST$3, away && "hidden"),
					children: /* @__PURE__ */ jsx("div", {
						ref: all,
						"data-slot": "in-questions-all",
						className: "[&>:where([data-slot=in-ask]:last-child)]:border-b-0",
						children
					})
				}),
				more && !away && /* @__PURE__ */ jsx("div", {
					"aria-hidden": true,
					"data-slot": "in-questions-more",
					className: MORE$1
				}),
				count && onHide && /* @__PURE__ */ jsxs("button", {
					type: "button",
					hidden: !away,
					"aria-expanded": false,
					"aria-controls": `${id}list`,
					"data-slot": "in-questions-row",
					className: cx(LINE$8, ROW$4, away ? "flex" : "hidden"),
					onClick: (e) => put(false, e),
					children: [
						/* @__PURE__ */ jsx("span", {
							"data-slot": "in-questions-count",
							className: COUNT,
							children: count
						}),
						" ",
						/* @__PURE__ */ jsx("span", {
							"data-slot": "in-questions-show",
							className: SHOW,
							children: "Show"
						})
					]
				})
			]
		});
	}
	// src/ui/decision.tsx
	var WORDS$7 = "mt-in-0.5 max-w-[var(--measure)] text-in-text";
	function Decision({ title, open, when, answer, suggestion, why, replaces, actions, className, children }) {
		return /* @__PURE__ */ jsxs("div", {
			"data-slot": "in-decision",
			"data-open": open || void 0,
			className: cx("in-decision border-b border-in-line px-in-6 py-in-3 max-md:px-in-4", open && !!when && "is-asking bg-in-asks-ground text-in-ink", className),
			children: [
				when && /* @__PURE__ */ jsxs("div", {
					"data-slot": "in-decision-head",
					className: "in-decision-head flex items-center gap-in-2",
					children: [open ? /* @__PURE__ */ jsx(Status, {
						tone: "you",
						children: "Open"
					}) : /* @__PURE__ */ jsx(Status, {
						tone: "done",
						children: "Decided"
					}), /* @__PURE__ */ jsx("span", {
						"data-slot": "in-row-meta",
						className: "in-row-meta text-in-tiny font-normal text-in-ink-soft",
						children: when
					})]
				}),
				/* @__PURE__ */ jsx("p", {
					"data-slot": "in-decision-title",
					className: "in-decision-title mt-in-1 text-in-text font-medium",
					children: title
				}),
				answer && /* @__PURE__ */ jsx("p", {
					"data-slot": "in-decision-suggestion",
					className: cx("in-decision-suggestion", WORDS$7),
					children: answer
				}),
				suggestion && /* @__PURE__ */ jsxs("p", {
					"data-slot": "in-decision-suggestion",
					className: cx("in-decision-suggestion", WORDS$7),
					children: [/* @__PURE__ */ jsx("span", {
						"data-slot": "in-decision-by",
						className: "text-in-ink-soft",
						children: "The agent would choose: "
					}), suggestion]
				}),
				why && /* @__PURE__ */ jsx("p", {
					"data-slot": "in-decision-why",
					className: cx("in-decision-why text-in-ink-soft", WORDS$7),
					children: why
				}),
				replaces && /* @__PURE__ */ jsxs("p", {
					"data-slot": "in-decision-why",
					className: cx("in-decision-why text-in-ink-soft", WORDS$7),
					children: ["Replaces: ", /* @__PURE__ */ jsx("s", {
						"data-slot": "in-decision-was",
						children: replaces
					})]
				}),
				actions && /* @__PURE__ */ jsx("div", {
					"data-slot": "in-decision-actions",
					className: "in-decision-actions mt-in-2 flex flex-wrap gap-in-2",
					children: actions
				}),
				children && /* @__PURE__ */ jsx("div", {
					"data-slot": "in-decision-form",
					className: "in-decision-form mt-in-3",
					children
				})
			]
		});
	}
	// src/ui/suggested-project.tsx
	var WORDS$6 = {
		artifacts: "Artifacts that go along",
		summary: "What was decided and turned down",
		create: "Create the project",
		change: "Change the words",
		refuse: "Not this one",
		creating: "Creating the project",
		failed: "The project was not created.",
		again: "Try again",
		title: "Title",
		text: "What becomes true",
		use: "Use these words",
		back: "Back",
		created: (project, n) => /* @__PURE__ */ jsxs(react.Fragment, { children: [
			"Created ",
			project,
			n > 0 && ` with ${n}\u00a0${n === 1 ? "artifact" : "artifacts"}`
		] }),
		refused: (title) => `Turned down: ${title}`,
		takeBack: "Take that back"
	};
	var SIDES$3 = "px-[var(--gutter,var(--space-6))] max-md:px-in-4 wrap-anywhere";
	var OPEN$1 = "-mt-px border-y border-in-line py-in-4 [@media(pointer:coarse)]:[&_:where([data-slot=in-btn])]:min-h-[calc(var(--unit)*11)]";
	var LINE$7 = "flex items-start gap-in-2 py-in-2 text-in-small text-in-ink-soft";
	var SIGN$1 = "flex h-[1lh] w-[var(--mark)] shrink-0 items-center justify-center";
	var TEXT$2 = "mt-in-1 max-w-[var(--measure)] text-in-text leading-in-normal [&_:where([data-slot=in-md])]:text-in-text [&_:where([data-slot=in-md])]:leading-in-normal";
	var SUMMARY = "max-w-[var(--measure)] pb-in-1 pl-in-6 text-in-small leading-in-normal text-in-ink-soft [&_:where([data-slot=in-md])]:text-in-small [&_:where([data-slot=in-md])]:leading-in-normal";
	var FINGER = "[@media(pointer:coarse)]:min-h-[calc(var(--unit)*11)]";
	var STILL$2 = "opacity-100 [&_:where([data-slot=in-checkbox-at])]:opacity-50";
	var HIT = "relative shrink-0 before:absolute before:-inset-x-in-2 before:-inset-y-in-3 before:content-[\"\"]";
	var OPENS$2 = "inline-flex min-h-in-control-sm max-w-full cursor-pointer list-none items-center gap-in-2 text-in-small text-in-ink-soft part-hover:text-in-ink [&::-webkit-details-marker]:hidden";
	var TURNS$3 = "[&:where([open])>summary>[data-slot=in-icon]]:transform-[rotate(90deg)]";
	var FIELD = "[@media(pointer:coarse)]:text-in-prose";
	var MANY = "field-sizing-content min-h-[calc(3lh+2*var(--space-2))] max-h-[50vh]";
	var ACTIONS$1 = "flex min-h-in-control-sm flex-wrap items-center gap-in-2 outline-none";
	/** What has the focus after a press, when the button that had it is gone. */
	function next(now, was) {
		return now === "change" ? "input" : now === "creating" ? "[data-slot=in-suggested-actions]" : now === "created" ? "a" : now === "refused" ? "button" : `[data-does=${was === "change" ? "change" : was === "refused" ? "refuse" : "create"}]`;
	}
	var AGAIN = 500, NEAR = {
		mouse: 8,
		other: 40
	};
	var drop;
	/**
	* After a press on a button of the part, the second click of a double one does nothing, wherever it lands: something else may have come to that place, such as an artifact of the next suggestion.
	* The page listens and not the part, as the app may take the part away at once. Only a button begins it: an artifact that is ticked moves nothing, so each click there counts.
	* The time and the place say so, as a tap is not counted everywhere. Where clicks are counted, a slower double one is known too. A key has no `detail` and always counts.
	*/
	function once(e) {
		if (!e.detail) return;
		drop?.();
		const { timeStamp, clientX, clientY } = e, on = [
			"pointerdown",
			"mousedown",
			"click"
		];
		let again = false;
		function hear(n) {
			if (n.type === "pointerdown") again = n.timeStamp - timeStamp < AGAIN && Math.hypot(n.clientX - clientX, n.clientY - clientY) < (n.pointerType === "mouse" ? NEAR.mouse : NEAR.other);
			else if (!n.detail) return;
			else if (n.type === "mousedown" && n.detail > 1) again = true;
			if (again) {
				n.stopPropagation();
				if (n.type !== "pointerdown") n.preventDefault();
			} else if (n.type !== "pointerdown") drop?.();
		}
		for (const k of on) document.addEventListener(k, hear, true);
		drop = () => {
			for (const k of on) document.removeEventListener(k, hear, true);
			drop = void 0;
		};
	}
	/** A project that an agent suggests, in the conversation. Nothing is created until you press the button. */
	function SuggestedProject({ title, text, children, artifacts, picked = [], onPick, summary, state = "open", since, why, off, href, onOpen, onCreate, onRefuse, onTakeBack, draft, onDraft, onWords, words, className }) {
		const w = {
			...WORDS$6,
			...words
		}, id = (0, react.useId)(), box = (0, react.useRef)(null), inside = (0, react.useRef)(false);
		const mode = state === "open" || state === "failed" ? draft ? "change" : state === "open" ? "read" : state : state, was = (0, react.useRef)(mode);
		const left = mode === "created" || mode === "refused", fixed = !!off || mode === "creating";
		(0, react.useLayoutEffect)(() => {
			if (was.current === mode) return;
			const at = document.activeElement, to = (box.current.contains(at) || inside.current && (!at || at === document.body)) && box.current.querySelector(next(mode, was.current));
			was.current = mode;
			if (to) to.focus();
		}, [mode]);
		function blur(e) {
			if (document.activeElement !== e.target) inside.current = false;
		}
		const press = (does) => (e) => {
			if (e.detail > 1) return;
			once(e);
			inside.current = true;
			does?.();
		};
		const about = { "aria-describedby": off ? `${id}t ${id}o` : `${id}t` };
		return /* @__PURE__ */ jsx("div", {
			ref: box,
			role: left ? void 0 : "region",
			"aria-labelledby": left ? void 0 : `${id}t`,
			onFocus: () => {
				inside.current = true;
			},
			onBlur: blur,
			"data-slot": "in-suggested",
			"data-state": state,
			className: cx("in-suggested", SIDES$3, left ? LINE$7 : OPEN$1, className),
			children: left ? /* @__PURE__ */ jsxs(react.Fragment, { children: [
				/* @__PURE__ */ jsx("span", {
					"data-slot": "in-suggested-sign",
					className: SIGN$1,
					children: /* @__PURE__ */ jsx(Icon, {
						name: mode === "created" ? "check" : "x",
						size: 14
					})
				}),
				/* @__PURE__ */ jsx("span", {
					id: `${id}t`,
					role: mode === "created" ? "status" : void 0,
					"data-slot": "in-suggested-left",
					className: "min-w-0",
					children: mode === "created" ? w.created(/* @__PURE__ */ jsx("a", {
						...follow({ href }, onOpen),
						"data-slot": "in-suggested-link",
						className: "text-in-ink underline underline-offset-3 part-hover:decoration-2",
						children: title
					}), picked.length) : w.refused(title)
				}),
				mode === "refused" && onTakeBack && !off && /* @__PURE__ */ jsx(TextButton, {
					...about,
					className: HIT,
					onClick: press(onTakeBack),
					children: w.takeBack
				})
			] }) : /* @__PURE__ */ jsxs(react.Fragment, { children: [
				/* @__PURE__ */ jsxs("div", {
					"data-slot": "in-suggested-words",
					onClickCapture: mode === "change" ? (e) => {
						if (!e.target.closest("button")) return;
						if (e.detail > 1) {
							e.preventDefault();
							e.stopPropagation();
						} else once(e);
					} : void 0,
					children: [/* @__PURE__ */ jsx("h2", {
						id: `${id}t`,
						"data-slot": "in-suggested-title",
						className: mode === "change" ? "sr-only" : "text-in-text font-semibold",
						children: title
					}), mode === "change" ? /* @__PURE__ */ jsxs(Form, {
						label: w.change,
						submit: w.use,
						cancel: w.back,
						busy: draft.busy,
						error: draft.error,
						disabled: !!off || !draft.title.trim() || !draft.text.trim(),
						onCancel: () => onDraft?.(null),
						onSubmit: () => {
							inside.current = true;
							onWords?.({
								title: draft.title.trim(),
								text: draft.text.trim()
							});
						},
						children: [/* @__PURE__ */ jsx(Field, {
							label: w.title,
							value: draft.title,
							readOnly: !!off || draft.busy,
							className: cx(FIELD, FINGER),
							onChange: (e) => onDraft?.({
								title: e.target.value,
								text: draft.text
							})
						}), /* @__PURE__ */ jsx(Field, {
							multiline: true,
							label: w.text,
							value: draft.text,
							readOnly: !!off || draft.busy,
							className: cx(FIELD, MANY),
							onChange: (e) => onDraft?.({
								title: draft.title,
								text: e.target.value
							})
						})]
					}) : /* @__PURE__ */ jsx("div", {
						"data-slot": "in-suggested-text",
						className: cx(TEXT$2, !children && "whitespace-pre-wrap"),
						children: children || text
					})]
				}, "words"),
				!!artifacts?.length && /* @__PURE__ */ jsxs("fieldset", {
					"data-slot": "in-suggested-artifacts",
					className: "mx-0 mt-in-3 mb-0 flex min-w-0 flex-col items-start border-0 p-0",
					children: [/* @__PURE__ */ jsx("legend", {
						"data-slot": "in-suggested-legend",
						className: "p-0 text-in-tiny text-in-ink-soft",
						children: w.artifacts
					}), artifacts.map((a) => /* @__PURE__ */ jsx(Checkbox, {
						className: cx("max-w-full", FINGER, (fixed || !onPick) && STILL$2),
						checked: picked.includes(a.id),
						disabled: fixed || !onPick,
						onChange: (on) => onPick(on ? [...picked, a.id] : picked.filter((x) => x !== a.id)),
						children: /* @__PURE__ */ jsxs("span", {
							"data-slot": "in-suggested-artifact",
							className: "min-w-0",
							children: [a.title, a.kind && /* @__PURE__ */ jsxs(react.Fragment, { children: [" ", /* @__PURE__ */ jsx("span", {
								"data-slot": "in-row-meta",
								className: cx("in-row-meta text-in-tiny font-normal text-in-ink-soft", "ml-in-1"),
								children: a.kind
							})] })]
						})
					}, a.id))]
				}, "artifacts"),
				summary && /* @__PURE__ */ jsxs("details", {
					"data-slot": "in-suggested-summary",
					className: cx("mt-in-1", TURNS$3),
					children: [/* @__PURE__ */ jsxs("summary", {
						"data-slot": "in-suggested-opens",
						className: cx(OPENS$2, FINGER),
						children: [/* @__PURE__ */ jsx(Icon, {
							name: "chevron-right",
							size: 14,
							className: "shrink-0 transition-[transform] duration-in-fast ease-[ease]"
						}), /* @__PURE__ */ jsx("span", {
							"data-slot": "in-suggested-about",
							children: w.summary
						})]
					}), /* @__PURE__ */ jsx("div", {
						"data-slot": "in-suggested-decided",
						className: SUMMARY,
						children: summary
					})]
				}, "summary"),
				mode === "failed" && /* @__PURE__ */ jsxs(Hint, {
					role: "alert",
					error: true,
					className: "mt-in-3",
					children: [w.failed, why && /* @__PURE__ */ jsxs(react.Fragment, { children: [" ", why] })]
				}, "why"),
				mode !== "change" && /* @__PURE__ */ jsx("div", {
					tabIndex: mode === "creating" ? -1 : void 0,
					"data-slot": "in-suggested-actions",
					className: cx(ACTIONS$1, mode === "failed" ? "mt-in-2" : "mt-in-3", FINGER),
					children: mode === "creating" ? /* @__PURE__ */ jsx(Loading, {
						now: true,
						since,
						children: w.creating
					}) : /* @__PURE__ */ jsxs(react.Fragment, { children: [
						/* @__PURE__ */ jsx(Button, {
							...about,
							"data-does": "create",
							size: "sm",
							disabled: !!off,
							onClick: press(onCreate),
							children: mode === "failed" ? w.again : w.create
						}),
						onDraft && /* @__PURE__ */ jsx(Button, {
							...about,
							"data-does": "change",
							size: "sm",
							variant: "outline",
							disabled: !!off,
							onClick: press(() => onDraft({
								title,
								text
							})),
							children: w.change
						}),
						onRefuse && /* @__PURE__ */ jsx(Button, {
							...about,
							"data-does": "refuse",
							size: "sm",
							variant: "ghost",
							disabled: !!off,
							onClick: press(onRefuse),
							children: w.refuse
						})
					] })
				}, "actions"),
				off && /* @__PURE__ */ jsx(Hint, {
					id: `${id}o`,
					className: "mt-in-2",
					children: off
				}, "off")
			] })
		});
	}
	// src/ui/path.tsx
	/** The classes of what is in a step, for Path and for Board. Each element needs its own data-slot too. */
	var PATH = {
		main: "in-path-main flex min-w-0 flex-col gap-in-0.5",
		waits: "in-path-waits text-in-small text-in-ink-soft",
		title: (state, link) => cx("in-path-title", state === "done" ? "font-normal text-in-ink-soft" : "font-medium", link && "part-hover:underline"),
		mark: (state, asks) => asks ? "text-in-asks-icon" : state === "done" ? "text-in-done-ink" : void 0
	};
	var STEP_LOOK = "in-path-step grid grid-cols-[var(--mark)_minmax(0,1fr)_auto] items-baseline gap-x-in-2 gap-y-in-3 border-b border-in-line px-in-6 py-in-2 text-in-small max-md:px-in-4";
	/** The step itself. What waits for you takes the colour itself, and where you are more of it. */
	function stepLook({ state, current, asks }) {
		return cx(STEP_LOOK, asks ? ["is-asking text-in-ink", current ? ["bg-in-asks-fill", NEAR$2.on] : "bg-in-asks-ground"] : current ? ["bg-in-band", NEAR$2.band] : state === "working" && ["bg-in-active-wash", NEAR$2.wash]);
	}
	var MILESTONE = "in-path-milestone flex items-baseline gap-in-2 border-b border-in-line px-in-6 pt-in-3 pb-in-2 text-in-small font-semibold max-md:px-in-4";
	var QUESTION = "in-path-question text-in-small text-in-asks-ink";
	var PROOF = "in-path-proof text-in-tiny whitespace-nowrap";
	var DETAIL = "in-path-detail flex flex-col gap-in-3 py-in-2 [&_:where([data-slot=in-talk])]:border-t [&_:where([data-slot=in-talk])]:border-in-line [&_:where([data-slot=in-talk-message])]:px-in-3";
	function Path({ steps, label, className }) {
		return /* @__PURE__ */ jsx("ol", {
			"aria-label": label || "Path",
			"data-slot": "in-path",
			className: cx("in-path", className),
			children: steps.map((s, i) => {
				if (s.milestone) return /* @__PURE__ */ jsxs("li", {
					"data-slot": "in-path-milestone",
					className: MILESTONE,
					children: [/* @__PURE__ */ jsx("span", {
						"data-slot": "in-path-name",
						children: s.milestone
					}), "note" in s && s.note && /* @__PURE__ */ jsx("span", {
						"data-slot": "in-bar-note",
						className: "text-in-small font-normal text-in-ink-soft",
						children: s.note
					})]
				}, i);
				const { id, title, state: given, timer, since, number, current, href, onClick, says: says$1, text, waits, question, actions, detail, proof } = s, state = stateWith(given, timer), k = STEP$2[state || "ready"] || STEP$2.ready, you = state === "you";
				const asked = you && !question && !says$1, ends = asked || !(proof || number || state === "done" || waits || question || says$1), word = timer && says(k[0], timer) ? /* @__PURE__ */ jsx("span", {
					"aria-hidden": true,
					"data-slot": "in-path-word",
					children: k[1]
				}) : k[1];
				return /* @__PURE__ */ jsxs("li", {
					"aria-current": current ? "true" : void 0,
					"data-slot": "in-path-step",
					"data-state": state,
					className: stepLook({
						state,
						current,
						asks: you
					}),
					children: [
						number && !timer ? /* @__PURE__ */ jsx("span", {
							"aria-hidden": true,
							"data-slot": "in-path-number",
							className: "in-path-number text-in-small text-in-ink-soft tabular-nums",
							children: number
						}) : mark(k, since, PATH.mark(state, you), timer, ends),
						/* @__PURE__ */ jsxs("span", {
							"data-slot": "in-path-main",
							className: PATH.main,
							children: [
								href || onClick ? /* @__PURE__ */ jsx("a", {
									"data-slot": "in-path-title",
									className: PATH.title(state, true),
									...follow({ href }, onClick),
									children: title
								}) : /* @__PURE__ */ jsx("span", {
									"data-slot": "in-path-title",
									className: PATH.title(state),
									children: title
								}),
								says$1 && /* @__PURE__ */ jsx("span", {
									"data-slot": "in-path-question",
									className: QUESTION,
									children: says$1
								}),
								text && /* @__PURE__ */ jsx("span", {
									"data-slot": "in-path-waits",
									className: PATH.waits,
									children: text
								}),
								waits && /* @__PURE__ */ jsxs("span", {
									"data-slot": "in-path-waits",
									className: PATH.waits,
									children: ["Waits for ", waits]
								}),
								question && /* @__PURE__ */ jsx("span", {
									"data-slot": "in-path-question",
									className: QUESTION,
									children: question
								}),
								actions && /* @__PURE__ */ jsx("span", {
									"data-slot": "in-path-actions",
									className: "in-path-actions mt-in-1 flex flex-wrap gap-in-2",
									children: actions
								}),
								detail && /* @__PURE__ */ jsx("div", {
									"data-slot": "in-path-detail",
									className: DETAIL,
									children: detail
								})
							]
						}),
						/* @__PURE__ */ jsx("span", {
							"data-slot": "in-path-proof",
							className: cx(PROOF, you ? "text-in-asks-ink" : state === "working" ? "text-in-active-ink" : "text-in-ink-soft"),
							children: asked ? [word, proof].filter(Boolean).map((x, n) => /* @__PURE__ */ jsxs(react.Fragment, { children: [n > 0 && ", ", x] }, n)) : proof || (ends ? word : null)
						})
					]
				}, id || i);
			})
		});
	}
	// src/ui/stages.tsx
	var STAGE = {
		now: ["circle-dot", "Now"],
		past: ["check", "Been"]
	};
	/** The stages that a piece of work goes through, on one line. */
	function Stages({ stages, label, className }) {
		const live = stages.some((s) => s.state || s.timer);
		return /* @__PURE__ */ jsx("ol", {
			"aria-label": label || "Stages",
			"data-slot": "in-stages",
			className: cx("in-stages flex flex-wrap gap-x-in-2 gap-y-in-0.5 text-in-small text-in-ink-soft", className),
			children: stages.map((s, i) => {
				const [icon, word] = STAGE[s.state || ""] || ["circle", "Later"];
				return /* @__PURE__ */ jsxs("li", {
					"aria-current": s.state === "now" ? "step" : void 0,
					"data-slot": "in-stage",
					"data-state": s.state || void 0,
					className: cx("in-stage flex items-center gap-in-1", s.timer && "relative", s.state === "now" && "font-semibold text-in-ink"),
					children: [
						i > 0 && /* @__PURE__ */ jsx("span", {
							"aria-hidden": true,
							"data-slot": "in-stage-way",
							className: "in-stage-way mr-in-1 font-normal",
							children: s.aside ? "⇄" : "→"
						}),
						s.timer ? /* @__PURE__ */ jsxs(react.Fragment, { children: [/* @__PURE__ */ jsx(Timer, { ...s.timer }), !says(icon, s.timer) && /* @__PURE__ */ jsx("span", {
							"data-slot": "in-heard",
							className: "in-heard sr-only",
							children: `, ${word}: `
						})] }) : live && /* @__PURE__ */ jsx(Icon, {
							name: icon,
							size: 12,
							label: word,
							className: s.state === "past" ? "text-in-done-ink" : void 0
						}),
						/* @__PURE__ */ jsx("span", {
							"data-slot": "in-stage-name",
							children: s.name
						}),
						s.times > 1 && /* @__PURE__ */ jsxs("span", {
							"data-slot": "in-stage-times",
							className: "in-stage-times font-normal text-in-ink-soft",
							children: [/* @__PURE__ */ jsx("span", {
								"aria-hidden": true,
								"data-slot": "in-stage-count",
								children: `${s.times}\u00D7`
							}), /* @__PURE__ */ jsx("span", {
								"data-slot": "in-heard",
								className: "in-heard sr-only",
								children: `${s.times} times`
							})]
						})
					]
				}, s.name);
			})
		});
	}
	// src/ui/process.tsx
	var MOMENT$1 = {
		done: [
			"done",
			"check",
			"Done"
		],
		ready: [
			"done",
			"check",
			"Done"
		],
		now: [
			"running",
			null,
			"Now"
		],
		next: [
			"idle",
			null,
			"To come"
		],
		stopped: [
			"fail",
			"circle-alert",
			"Stopped"
		],
		you: [
			"you",
			"circle-help",
			"Waits for you"
		]
	};
	var WORD$2 = {
		idle: "text-in-ink-soft",
		running: "text-in-active-ink",
		done: "text-in-done-ink",
		you: "text-in-asks-ink",
		fail: "text-in-failed-ink"
	};
	var NOW = {
		works: WORD$2.running,
		rests: "text-in-ink",
		waits: WORD$2.you,
		stuck: WORD$2.fail,
		done: WORD$2.done
	};
	var STILL$1 = "text-in-ink";
	var MARK$3 = "in-process-mark relative grid shrink-0 place-items-center";
	var WIDE$1 = "w-[var(--mark)]";
	var TO_COME = "before:size-in-3 before:rounded-in-full before:border-[1.5px] before:border-in-edge before:content-[\"\"]";
	var NAME$4 = "in-process-name min-w-0 wrap-anywhere";
	var END = "in-process-end text-in-tiny tabular-nums text-in-ink-soft";
	var STEP$1 = "relative grid grid-cols-[var(--mark)_minmax(0,1fr)_fit-content(40%)] gap-x-in-2 gap-y-in-0.5 px-in-6 py-in-3 max-md:px-in-4 before:absolute before:left-[calc(var(--space-6)+var(--mark)/2)] before:w-px before:bg-in-edge before:content-[\"\"] max-md:before:left-[calc(var(--space-4)+var(--mark)/2)]";
	/** From where to where the line goes: not above the first mark, and not under the last. */
	var line = (first, last) => first && last ? "before:hidden" : cx(first ? "before:top-in-4" : "before:top-0", last ? "before:h-in-4" : "before:bottom-0");
	var CAME = "in-process-came col-[2/-1] min-w-0 wrap-anywhere";
	var ON_LINE$1 = "relative flex min-w-0 items-center gap-in-1";
	var WAY = "after:h-px after:w-in-3 after:shrink-0 after:bg-in-edge after:content-[\"\"]", SHORT_WAY = "@max-in-narrow:after:w-in-2 @max-[18em]:after:hidden";
	var TIME$1 = "flex items-center gap-in-1 self-stretch text-left font-normal wrap-anywhere";
	var LAST_TIME = "min-w-[5em]";
	var TIME_WAY = "min-w-[calc(5em+var(--space-1)+var(--space-3))] after:h-px after:flex-[1_0_var(--space-3)] after:bg-in-edge after:content-[\"\"]";
	var SHORT_TIME_WAY = "@max-in-narrow:min-w-[calc(5em+var(--space-1)+var(--space-2))] @max-in-narrow:after:flex-[1_0_var(--space-2)]";
	/** Something that goes through steps, whatever it is. */
	function Process({ steps, label, line: flat, timed: room, within, again, className }) {
		const given = steps || [], all = given.map((s) => !s.state ? "next" : Object.hasOwn(MOMENT$1, s.state) ? s.state : "other");
		if (!given.length) return null;
		const here = all.includes("now") ? all.indexOf("now") : all.findIndex((k) => k === "stopped" || k === "you" || k === "ready"), end = given.length - 1, timers = given.some((s) => s.timer);
		const items = given.map((s, i) => {
			const k = all[i], now = k === "now", timer = s.timer, timed = !!flat && !timer && !!(room && !timers || s.end), [tone, icon, word] = k === "other" ? [
				"idle",
				"minus",
				String(s.state)
			] : MOMENT$1[k];
			const at = now || k === "stopped" || k === "you", on = here >= 0, still = now && !timer && !!within, wash = now && !still && (!timer || timer.state === "works");
			const said = !!timer && (now || k === "next" || !!icon && says(icon, timer)), beside = timer && (!said || k === "stopped") && k !== "done" && icon;
			const look = flat ? cx(ON_LINE$1, at ? [still ? STILL$1 : now && timer ? NOW[timer.state] : WORD$2[tone], "font-medium"] : k === "ready" ? WORD$2.done : "text-in-ink-soft", i < end && !timed && [WAY, on && SHORT_WAY]) : cx(STEP$1, line(!i, i === end && !again), wash && ["bg-in-active-wash", NEAR$2.wash]);
			return /* @__PURE__ */ jsxs("li", {
				"aria-current": i === here ? "step" : void 0,
				"data-slot": "in-process-step",
				"data-state": k,
				className: look,
				children: [
					/* @__PURE__ */ jsxs("span", {
						"data-slot": "in-process-mark",
						className: cx(MARK$3, still ? STILL$1 : WORD$2[tone], !flat || now && !still || timer ? WIDE$1 : "w-in-4", flat ? timer ? FIRST_LINE$1 : "h-in-4" : [timer ? FIRST_LINE$1 : "mt-in-0.5 h-in-4", wash ? "bg-in-active-wash" : "bg-in-ground"], k === "next" && !timer && TO_COME),
						children: [timer ? /* @__PURE__ */ jsx(Timer, { ...timer }) : still ? /* @__PURE__ */ jsx(Icon, {
							name: "circle-dot",
							size: 14
						}) : now ? /* @__PURE__ */ jsx(Working, { since: s.since }) : icon && /* @__PURE__ */ jsx(Icon, {
							name: icon,
							size: 14
						}), !said && /* @__PURE__ */ jsx("span", {
							"data-slot": "in-heard",
							className: "in-heard sr-only",
							children: `${timer ? ", " : ""}${word}: `
						})]
					}),
					/* @__PURE__ */ jsxs("span", {
						"data-slot": "in-process-name",
						className: cx(NAME$4, !flat && (k === "done" ? "font-normal text-in-ink-soft" : "font-medium"), flat && on && !at && k !== "ready" && !timed && !timers && "@max-in-narrow:sr-only"),
						children: [
							beside && /* @__PURE__ */ jsx(Icon, {
								name: beside,
								size: 14,
								className: cx("mr-in-1 inline align-middle", WORD$2[tone])
							}),
							s.name,
							s.round && /* @__PURE__ */ jsxs(react.Fragment, { children: [", round ", s.round] }),
							!flat && s.by && /* @__PURE__ */ jsxs("span", {
								"data-slot": "in-process-by",
								className: "in-process-by ml-in-1 text-in-tiny font-normal text-in-ink-soft",
								children: [" ", s.by]
							})
						]
					}),
					timed && /* @__PURE__ */ jsxs("span", {
						"data-slot": "in-process-end",
						className: cx(END, TIME$1, i < end ? [TIME_WAY, on && SHORT_TIME_WAY] : LAST_TIME),
						children: [s.end && /* @__PURE__ */ jsx("span", {
							"data-slot": "in-heard",
							className: "in-heard sr-only",
							children: ", "
						}), s.end && /* @__PURE__ */ jsx("span", {
							"data-slot": "in-process-took",
							className: "in-process-took",
							children: s.end
						})]
					}),
					!flat && s.end && /* @__PURE__ */ jsx("span", {
						"data-slot": "in-process-end",
						className: cx(END, "text-right"),
						children: s.end
					}),
					!flat && s.came && /* @__PURE__ */ jsx("div", {
						"data-slot": "in-process-came",
						className: CAME,
						children: s.came
					}),
					!flat && s.back && /* @__PURE__ */ jsxs("div", {
						"data-slot": "in-process-back",
						className: cx(CAME, "in-process-back flex gap-in-2 text-in-ink-soft"),
						children: [/* @__PURE__ */ jsx(Icon, {
							name: "undo-2",
							size: 14,
							className: "mt-in-0.5"
						}), /* @__PURE__ */ jsx("span", {
							"data-slot": "in-process-words",
							children: s.back
						})]
					})
				]
			}, s.id || i);
		});
		if (flat) return /* @__PURE__ */ jsx("div", {
			"data-slot": "in-process-line",
			className: cx("in-process-line @container w-full min-w-0 text-in-small", className),
			children: /* @__PURE__ */ jsx("ol", {
				"aria-label": label || "Steps",
				"data-slot": "in-process-steps",
				className: cx("flex flex-wrap items-center gap-x-in-2 gap-y-in-1", here >= 0 && "@max-in-narrow:gap-x-in-1"),
				children: items
			})
		});
		return /* @__PURE__ */ jsxs("ol", {
			"data-slot": "in-process",
			className: cx("in-process border-b border-in-line text-in-small", className),
			"aria-label": label || "Steps",
			children: [items, again && /* @__PURE__ */ jsxs("li", {
				"data-slot": "in-process-step",
				"data-state": "again",
				className: cx(STEP$1, line(false, true)),
				children: [/* @__PURE__ */ jsx("span", {
					"data-slot": "in-process-mark",
					className: cx(MARK$3, WIDE$1, "mt-in-0.5 h-in-4 bg-in-ground"),
					children: /* @__PURE__ */ jsx(Icon, {
						name: "undo-2",
						size: 14
					})
				}), /* @__PURE__ */ jsx("span", {
					"data-slot": "in-process-name",
					className: cx(NAME$4, "font-normal text-in-ink-soft"),
					children: again
				})]
			}, "again")]
		});
	}
	// src/ui/pull-request.tsx
	var STANDS$2 = {
		open: [
			"done",
			"git-pull-request",
			"open"
		],
		draft: [
			"idle",
			"git-pull-request-draft",
			"a draft"
		],
		merged: [
			"idle",
			"git-merge",
			"merged"
		],
		closed: [
			"fail",
			"git-pull-request-closed",
			"closed"
		]
	};
	var INK$2 = {
		idle: "text-in-ink-soft",
		running: "text-in-active-ink",
		done: "text-in-done-ink",
		you: "text-in-asks-ink",
		fail: "text-in-failed-ink"
	};
	var LOOK$6 = "in-pr flex min-w-0 flex-wrap items-baseline gap-x-in-3 gap-y-in-0.5 text-in-small text-in-ink-soft wrap-anywhere";
	var NAME$3 = "in-pr-link group/pr relative inline-flex min-w-0 items-baseline gap-in-1 text-in-ink no-underline";
	/** A pull request in one line. */
	function PullRequest({ name, url, state, says, failed, children, className }) {
		const at = placeOf(url), [tone, icon, word] = state && STANDS$2[state] || [
			"idle",
			"git-pull-request",
			void 0
		], how = word && word + (at ? ` on ${at.name}` : "");
		const inside = /* @__PURE__ */ jsxs(react.Fragment, { children: [
			/* @__PURE__ */ jsx(Icon, {
				name: icon,
				size: 14,
				className: cx("self-center", INK$2[tone])
			}),
			/* @__PURE__ */ jsx("span", {
				"data-slot": "in-pr-name",
				className: cx("in-pr-name min-w-0", at && "underline underline-offset-3 group-part-hover/pr:decoration-2"),
				children: name
			}),
			how && /* @__PURE__ */ jsx("span", {
				"data-slot": "in-heard",
				className: "in-heard sr-only",
				children: ` ${how}`
			})
		] }), title = how && `It is ${how}`;
		return /* @__PURE__ */ jsxs("div", {
			"data-slot": "in-pr",
			className: cx(LOOK$6, className),
			children: [
				at ? /* @__PURE__ */ jsx("a", {
					"data-slot": "in-pr-link",
					className: NAME$3,
					href: url,
					title,
					target: "_blank",
					rel: "noopener noreferrer",
					children: inside
				}) : /* @__PURE__ */ jsx("span", {
					"data-slot": "in-pr-link",
					className: NAME$3,
					title,
					children: inside
				}),
				says && /* @__PURE__ */ jsx("strong", {
					"data-slot": "in-pr-says",
					className: "min-w-0 font-medium text-in-ink",
					children: says
				}),
				failed && /* @__PURE__ */ jsx("span", {
					"data-slot": "in-pr-failed",
					className: "in-pr-failed min-w-0 text-in-failed-ink",
					children: failed
				}),
				react.Children.toArray(children).map((x, i) => /* @__PURE__ */ jsx("span", {
					"data-slot": "in-pr-more",
					className: "min-w-0",
					children: x
				}, i))
			]
		});
	}
	// src/ui/pull-request-card.tsx
	var STATE$1 = {
		open: "Open",
		draft: "Draft",
		merged: "Merged"
	};
	var ORDER = [
		"failed",
		"running",
		"waiting",
		null,
		"passed"
	];
	var LINES = 9, LEAST = 2;
	var BOX$3 = "in-pr-card w-[calc(var(--unit)*95)] cursor-default bg-in-band text-left text-in-tiny font-normal leading-in-normal text-in-ink-soft wrap-anywhere";
	var OWN = "[--resting:initial] [--timer-done:initial] [--timer-stuck:initial]";
	var FLOATS = "block p-0 max-w-[calc(100vw-2*var(--space-1))]";
	var PART = "border-in-line px-in-3 py-in-2 [&:where(:not(:first-child))]:border-t";
	var HEAD$5 = "flex justify-between gap-in-3";
	var NAME$2 = "font-semibold text-in-ink";
	var LINE$6 = "mt-in-1 grid grid-cols-[var(--mark)_minmax(0,1fr)_auto] items-baseline gap-x-in-2";
	var NOT_BEGUN$1 = "grid h-[1lh] place-items-center self-start before:size-in-2 before:rounded-in-full before:border-[1.5px] before:border-in-edge before:content-[\"\"]";
	/** Whether there is anything to say. How old nothing is does not count. */
	var knownOf = (x) => !!x && (!!x.state || !!x.size || !!x.on || !!x.checks || typeof x.comments === "number");
	function timerOf({ state, took, since }) {
		if (state === "running") return momentOf(since) === null ? {
			state: "works",
			worked: took ?? null,
			at: 0
		} : {
			state: "works",
			worked: 0,
			at: since
		};
		if (state === "waiting" || !state && typeof took !== "number") return null;
		return {
			state: state === "passed" ? "done" : state === "failed" ? "stuck" : "rests",
			worked: took ?? null,
			at: 0
		};
	}
	var still = (n) => n === 1 ? "still runs" : "still run";
	/** Such as 1 of 3 failed. Where some are not in the list, it says no more than the list does. */
	function sumOf(checks, more) {
		const all = checks.length + more, many = (s) => checks.filter((c) => c.state === s).length;
		const of = (n, words) => `${more && n === checks.length ? "at least " : ""}${n} of ${all} ${words}`;
		const failed = many("failed"), runs = many("running"), waits = many("waiting"), passed = many("passed");
		if (failed) return of(failed, "failed");
		if (runs) return of(runs, still(runs));
		if (waits) return of(waits, waits === 1 ? "waits" : "wait");
		if (more) return String(all);
		return passed < all ? of(passed, "passed") : all === 1 ? "1 passed" : `All ${all} passed`;
	}
	function Checks({ checks, more, lines }) {
		if (!checks.length && !more) return /* @__PURE__ */ jsx("div", {
			"data-slot": "in-pr-card-checks",
			className: PART,
			children: "No checks"
		});
		const sorted = ORDER.flatMap((s) => checks.filter((c) => (c.state ?? null) === s));
		const shown = sorted.length + (more ? 1 : 0) <= lines ? sorted : sorted.slice(0, lines - 1), rest = sorted.slice(shown.length), left = rest.length + more;
		const same = !more && rest.every((c) => c.state === rest[0].state) ? rest[0]?.state : null, words = same === "running" ? still(left) : same === "passed" || same === "failed" ? same : "";
		return /* @__PURE__ */ jsxs("div", {
			"data-slot": "in-pr-card-checks",
			className: PART,
			children: [
				/* @__PURE__ */ jsxs("div", {
					"data-slot": "in-pr-card-head",
					className: HEAD$5,
					children: [/* @__PURE__ */ jsx("span", {
						"data-slot": "in-pr-card-name",
						className: NAME$2,
						children: "Checks"
					}), /* @__PURE__ */ jsx("span", {
						"data-slot": "in-pr-card-sum",
						children: sumOf(checks, more)
					})]
				}),
				shown.length > 0 && /* @__PURE__ */ jsx("ul", {
					"data-slot": "in-pr-card-list",
					children: shown.map((c, i) => {
						const timer = timerOf(c), took = c.state !== "running" && typeof c.took === "number" ? inFull(c.took) : null, says = c.state === "running" ? "still runs" : c.state === "waiting" ? "not begun" : c.state;
						return /* @__PURE__ */ jsxs("li", {
							"data-slot": "in-pr-card-check",
							"data-state": c.state ?? void 0,
							className: LINE$6,
							children: [
								/* @__PURE__ */ jsx("span", {
									"aria-hidden": true,
									"data-slot": "in-pr-card-mark",
									className: c.state === "waiting" ? NOT_BEGUN$1 : void 0,
									children: timer && /* @__PURE__ */ jsx(Timer, {
										...timer,
										card: false
									})
								}),
								/* @__PURE__ */ jsxs("span", {
									"data-slot": "in-pr-card-words",
									className: "text-in-ink",
									children: [c.name, (says || took) && /* @__PURE__ */ jsxs("span", {
										"data-slot": "in-heard",
										className: "in-heard sr-only",
										children: [": ", [says, took].filter(Boolean).join(", ")]
									})]
								}),
								c.state === "failed" && /* @__PURE__ */ jsx("span", {
									"aria-hidden": true,
									"data-slot": "in-pr-card-failed",
									className: "text-in-failed-ink",
									children: "Failed"
								})
							]
						}, i);
					})
				}),
				left > 0 && shown.length > 0 && /* @__PURE__ */ jsxs("div", {
					"data-slot": "in-pr-card-more",
					className: "mt-in-1",
					children: [
						left,
						" more",
						words && ` ${words}`
					]
				})
			]
		});
	}
	function Inside({ title, state, size, on, checks, more, comments, age, lines = LINES }) {
		const top = [state && STATE$1[state], size && `+${size.added} −${size.removed} in ${size.files} ${size.files === 1 ? "file" : "files"}`].filter(Boolean).join(", ");
		return /* @__PURE__ */ jsxs(react.Fragment, { children: [
			/* @__PURE__ */ jsxs("div", {
				"data-slot": "in-pr-card-top",
				className: PART,
				children: [/* @__PURE__ */ jsx("div", {
					"data-slot": "in-pr-card-title",
					className: "text-in-small font-semibold text-in-ink",
					children: title
				}), (top || on) && /* @__PURE__ */ jsxs("div", {
					"data-slot": "in-pr-card-how",
					children: [top, on && /* @__PURE__ */ jsxs(react.Fragment, { children: [top ? ", builds on " : "Builds on ", on] })]
				})]
			}),
			checks && /* @__PURE__ */ jsx(Checks, {
				checks,
				more: Math.max(0, more || 0),
				lines
			}),
			typeof comments === "number" && /* @__PURE__ */ jsxs("div", {
				"data-slot": "in-pr-card-comments",
				className: cx(PART, HEAD$5),
				children: [/* @__PURE__ */ jsx("span", {
					"data-slot": "in-pr-card-name",
					className: NAME$2,
					children: "Comments"
				}), /* @__PURE__ */ jsx("span", {
					"data-slot": "in-pr-card-sum",
					children: comments
				})]
			}),
			age && /* @__PURE__ */ jsx("div", {
				"data-slot": "in-pr-card-age",
				className: PART,
				children: age
			})
		] });
	}
	/** What GitHub knows of a pull request: how it stands, its size, its checks, and how many comments it has. Nothing in it can be pressed. */
	function PullRequestCard({ className, ...what }) {
		if (!knownOf(what)) return null;
		return /* @__PURE__ */ jsx("div", {
			"data-slot": "in-pr-card",
			className: cx(MENU$1.box, BOX$3, OWN, "max-w-full", className),
			children: /* @__PURE__ */ jsx(Inside, { ...what })
		});
	}
	/** The same beside a row of PullRequests, which says when it is open. `at` is what it stands under, and `link` the one that it describes. */
	function PullRequestCardOver({ id, at, link, close, ...what }) {
		const ref = (0, react.useRef)(null);
		useCardPlaced(ref, at, close);
		const { room, lines } = useRoom(ref, at, LINES, LEAST, what.checks);
		(0, react.useEffect)(() => {
			function scrolled(e) {
				const from = e.target, a = link.current;
				if (!from.contains(at.current)) return;
				if (a?.matches(":focus-visible")) {
					const l = a.getBoundingClientRect(), b = from instanceof Element ? from.getBoundingClientRect() : {
						top: 0,
						bottom: window.innerHeight
					};
					if (l.bottom > b.top && l.top < b.bottom) return;
				}
				close();
			}
			document.addEventListener("scroll", scrolled, true);
			return () => document.removeEventListener("scroll", scrolled, true);
		}, []);
		return /* @__PURE__ */ jsx("div", {
			ref,
			id,
			role: "tooltip",
			tabIndex: -1,
			...TOP$1,
			"data-slot": "in-pr-card",
			className: cx(MENU$1.box, OVER$1, BOX$3, OWN, FLOATS),
			style: { maxHeight: room },
			children: /* @__PURE__ */ jsx(Inside, {
				...what,
				lines
			})
		});
	}
	// src/lib/row-card.ts
	var under = null;
	/** When the card of a pull request on its row is open: `row` goes on the row, `title` on what the focus opens it from, which is `link`, and the card stands under `at`. Where nothing can hover, as on a phone, it never is. */
	function useRowCard(there) {
		const at = (0, react.useRef)(null), link = (0, react.useRef)(null), { open, hold, close, enter, leave } = useCard(void 0, "pull request");
		const hovers = () => matchMedia("(hover: hover)").matches;
		const forget = () => {
			if (under?.row === close) under = null;
		};
		(0, react.useEffect)(followPointer, []);
		(0, react.useEffect)(() => {
			if (!there) {
				forget();
				close();
			}
		}, [there]);
		function over(e) {
			if (!pointerMoved()) return;
			const el = e.target, now = !el.closest("[data-slot=in-pr-card]") && el.closest("[data-slot=in-timer]") ? "timer" : "row";
			if (under?.row === close && under.what === now || !hovers()) return;
			under = {
				row: close,
				what: now
			};
			if (now === "row") enter(e);
			else leave(e);
		}
		function out(e) {
			forget();
			leave(e);
		}
		function press(e) {
			if (!e.target.closest("[data-slot=in-pr-card]")) close();
		}
		return {
			at,
			link,
			close,
			open: there && open,
			row: there ? {
				onPointerMove: over,
				onPointerLeave: out,
				onPointerDown: press,
				onClick: press
			} : {},
			title: there ? {
				onFocus: () => {
					if (link.current.matches(":focus-visible") && hovers()) {
						under = null;
						hold();
					}
				},
				onBlur: close
			} : {}
		};
	}
	// src/ui/pull-requests.tsx
	var SIDES$2 = "px-in-6 max-md:px-in-4";
	var ROW$3 = "in-prs-row grid gap-x-in-2 py-in-3";
	var COLUMNS = {
		plain: "grid-cols-[var(--mark)_minmax(0,1fr)_fit-content(40%)] @max-in-narrow:grid-cols-[var(--mark)_minmax(0,1fr)]",
		ticks: "grid-cols-[auto_var(--mark)_minmax(0,1fr)_fit-content(40%)] @max-in-narrow:grid-cols-[auto_var(--mark)_minmax(0,1fr)]"
	};
	var MARK$2 = "in-prs-mark relative row-span-2 grid grid-rows-[1lh] place-items-center content-start";
	var NOT_BEGUN = "before:size-in-2 before:rounded-in-full before:border-[1.5px] before:border-in-edge before:content-[\"\"]";
	var LINE$5 = "after:absolute after:left-1/2 after:w-px after:bg-in-edge after:content-[\"\"]";
	var FROM = {
		timer: "after:top-[1lh]",
		circle: "after:top-[calc(.5lh+var(--space-1))]"
	};
	var TO = {
		timer: "after:-bottom-in-6",
		circle: "after:bottom-[calc(var(--space-1)-var(--space-6)-.5lh)]"
	};
	var TICK$1 = "in-prs-tick relative flex h-[1lh] cursor-pointer items-center before:absolute before:-inset-in-2 before:content-[\"\"]";
	var STAGES = "w-auto flex-[1_1_18em] text-in-tiny [&_[data-slot=in-process-steps]]:gap-x-in-2 [&_[data-slot=in-process-step]]:gap-in-2 [&_[data-slot=in-process-step]]:after:w-in-6 @max-in-narrow:[&_[data-slot=in-process-step]]:gap-in-1 @max-in-narrow:[&_[data-slot=in-process-step]]:after:hidden";
	var REASON = "[&_[data-state=stopped]]:font-normal [&_[data-state=stopped]_[data-slot=in-process-name]_svg]:hidden";
	var STEP = "in-prs-step min-w-0 py-px text-right text-in-tiny text-in-ink-soft wrap-anywhere @max-in-narrow:pt-in-1 @max-in-narrow:text-left";
	var NAME$1 = "in-prs-name text-in-small tabular-nums";
	var AT$1 = "in-prs-at pointer-events-none absolute inset-x-0 inset-y-in-3";
	function Row({ item, next, ticks, id, onTick }) {
		const known = knownOf(item.card), card = useRowCard(known), about = `${id}-card`;
		const { timer, merged, says, action, name, step, stages } = item, at = placeOf(item.url), title = `${id}-title`, number = `${id}-name`;
		const quiet = !timer || merged != null, words = merged != null ? /* @__PURE__ */ jsxs(react.Fragment, { children: ["Merged ", merged] }) : says;
		return /* @__PURE__ */ jsxs("li", {
			"data-slot": "in-prs-row",
			className: cx(ROW$3, SIDES$2, COLUMNS[ticks ? "ticks" : "plain"], known && "relative"),
			...card.row,
			children: [
				ticks && (item.ticked === void 0 ? /* @__PURE__ */ jsx("span", {
					"data-slot": "in-prs-tick",
					className: "w-in-4"
				}) : /* @__PURE__ */ jsxs("label", {
					"data-slot": "in-prs-tick",
					className: TICK$1,
					children: [/* @__PURE__ */ jsx("input", {
						type: "checkbox",
						"data-slot": "in-prs-box",
						className: CHECKBOX.box,
						checked: item.ticked,
						onChange: (e) => onTick?.(item.id, e.target.checked),
						"aria-labelledby": name ? `${number} ${title}` : title
					}), /* @__PURE__ */ jsx(Icon, {
						name: "check",
						size: 12,
						className: CHECKBOX.mark
					})]
				})),
				/* @__PURE__ */ jsx("span", {
					"data-slot": "in-prs-mark",
					className: cx(MARK$2, !timer && NOT_BEGUN, next && [
						LINE$5,
						FROM[timer ? "timer" : "circle"],
						TO[next.timer ? "timer" : "circle"]
					]),
					children: timer ? /* @__PURE__ */ jsx(Timer, { ...timer }) : /* @__PURE__ */ jsx("span", {
						"data-slot": "in-heard",
						className: "in-heard sr-only",
						children: "Not begun: "
					})
				}),
				/* @__PURE__ */ jsxs("div", {
					"data-slot": "in-prs-main",
					className: "flex min-w-0 flex-col gap-in-1 wrap-anywhere",
					children: [/* @__PURE__ */ jsx("span", {
						id: title,
						"data-slot": "in-prs-title",
						className: cx("in-prs-title", quiet ? "text-in-ink-soft" : "font-medium"),
						children: item.href || item.onClick ? /* @__PURE__ */ jsx("a", {
							ref: card.link,
							"aria-describedby": card.open ? about : void 0,
							...card.title,
							"data-slot": "in-prs-link",
							className: "underline-offset-3 part-hover:underline",
							...follow(item, item.onClick),
							children: item.title
						}) : item.title
					}), /* @__PURE__ */ jsxs("div", {
						"data-slot": "in-prs-line",
						className: "flex flex-wrap items-start gap-x-in-3 gap-y-in-0.5 text-in-tiny text-in-ink-soft",
						children: [
							name && (at ? /* @__PURE__ */ jsxs("a", {
								id: number,
								"data-slot": "in-prs-name",
								className: cx(NAME$1, "underline underline-offset-3 part-hover:text-in-ink part-hover:decoration-2"),
								href: item.url,
								target: "_blank",
								rel: "noopener noreferrer",
								children: [name, /* @__PURE__ */ jsx("span", {
									"data-slot": "in-heard",
									className: "in-heard sr-only",
									children: ` on ${at.name}`
								})]
							}) : /* @__PURE__ */ jsx("span", {
								id: number,
								"data-slot": "in-prs-name",
								className: NAME$1,
								children: name
							})),
							words ? /* @__PURE__ */ jsx("span", {
								"data-slot": "in-prs-says",
								className: cx("in-prs-says", merged == null && "font-medium text-in-ink"),
								children: words
							}) : stages && stages.length > 0 && /* @__PURE__ */ jsx(Process, {
								line: true,
								label: "Stages",
								steps: stages,
								className: cx(STAGES, REASON)
							}),
							action
						]
					})]
				}),
				step && /* @__PURE__ */ jsx("span", {
					"data-slot": "in-prs-step",
					className: cx(STEP, ticks ? "@max-in-narrow:col-start-3" : "@max-in-narrow:col-start-2"),
					children: step
				}),
				known && /* @__PURE__ */ jsx("span", {
					ref: card.at,
					"aria-hidden": true,
					"data-slot": "in-prs-at",
					className: cx(AT$1, ticks ? "col-start-3" : "col-start-2")
				}),
				card.open && /* @__PURE__ */ jsx(PullRequestCardOver, {
					...item.card,
					title: item.card?.title ?? item.title,
					id: about,
					at: card.at,
					link: card.link,
					close: card.close
				})
			]
		});
	}
	/** Pull requests under each other, each with its way from left to right. A line joins those that build on each other. */
	function PullRequests({ items, stacked, title, about, asks, onTick, className }) {
		const id = (0, react.useId)(), name = title ?? (stacked ? `Stack of ${items.length}` : null), ticks = items.some((x) => x.ticked !== void 0);
		if (!items.length) return null;
		return /* @__PURE__ */ jsxs("section", {
			"data-slot": "in-prs",
			className: cx("in-prs @container w-full min-w-0 border-b border-in-line pb-in-1 text-in-small", asks && "is-asking bg-in-asks-wash", className),
			children: [(name || about) && /* @__PURE__ */ jsxs("div", {
				"data-slot": "in-prs-head",
				className: cx("flex flex-wrap items-baseline gap-x-in-2 gap-y-in-0.5 pt-in-3", SIDES$2),
				children: [name && /* @__PURE__ */ jsx("h2", {
					id,
					"data-slot": "in-prs-heading",
					className: "in-prs-heading text-in-small font-semibold",
					children: name
				}), about && /* @__PURE__ */ jsx("span", {
					"data-slot": "in-prs-about",
					className: "text-in-ink-soft",
					children: about
				})]
			}), /* @__PURE__ */ jsx("ol", {
				"data-slot": "in-prs-list",
				"aria-labelledby": name ? id : void 0,
				"aria-label": name ? void 0 : "Pull requests",
				children: items.map((x, i) => /* @__PURE__ */ jsx(Row, {
					item: x,
					next: stacked ? items[i + 1] : void 0,
					ticks,
					id: `${id}-${i}`,
					onTick
				}, x.id))
			})]
		});
	}
	// src/ui/stack.tsx
	var STANDS$1 = {
		open: ["git-pull-request", "open"],
		draft: ["git-pull-request-draft", "draft"],
		merged: ["git-merge", "merged"],
		closed: ["git-pull-request-closed", "closed"]
	};
	var INK$1 = {
		open: "text-in-done-ink",
		draft: "text-in-ink-faint",
		merged: "text-in-ink-faint",
		closed: "text-in-failed-ink"
	};
	var PLAIN_INK = "text-in-ink-faint";
	var STACK = "in-stack flex min-w-0 flex-col gap-[calc(var(--unit)*3.5)] text-in-small";
	var GROUP = "in-stack-group flex min-w-0 flex-col gap-[calc(var(--unit)*1.5)]";
	var HEAD$4 = "in-stack-head flex flex-wrap items-baseline gap-x-in-2 leading-in-tight";
	var TOGGLE = "in-stack-toggle group/toggle inline-flex items-center gap-in-1 p-0 font-semibold text-in-ink";
	var TITLE$1 = "in-stack-title font-semibold text-in-ink group-part-hover/toggle:underline group-part-hover/toggle:underline-offset-3";
	var CHEVRON = "text-in-ink-soft transition-[transform] duration-in-fast ease-[ease] group-part-aria-expanded/toggle:transform-[rotate(90deg)]";
	var NOTE$1 = "in-stack-note text-in-tiny text-in-ink-faint";
	var LIST$2 = "in-stack-prs m-0 flex list-none flex-col p-0";
	var ROW$2 = "in-stack-pr relative grid grid-cols-[calc(var(--unit)*4.5)_minmax(0,1fr)] items-start gap-x-in-2 py-[calc(var(--unit)*0.75)]";
	var LINE_BASE = "before:absolute before:left-[calc(var(--unit)*2)] before:w-in-0.5 before:bg-in-edge before:content-[\"\"]";
	var LINE$4 = "before:top-[calc(var(--unit)*5+2px)] before:bottom-[calc(var(--unit)*-1)]";
	var PLAIN_LINE = "before:top-[calc(var(--unit)*4)] before:bottom-[calc(var(--unit)*-2)]";
	var MARK$1 = "in-stack-mark grid w-[calc(var(--unit)*4.5)] shrink-0 place-items-center h-[calc(var(--unit)*4.5)]";
	var MAIN$2 = "in-stack-main flex min-w-0 flex-col gap-in-1";
	var FIRST_LINE = "in-stack-line flex min-w-0 flex-wrap items-baseline gap-x-in-2 leading-[calc(var(--unit)*4.5)]";
	var LINK$1 = "in-stack-link min-w-0 wrap-anywhere";
	var LINKED = "underline underline-offset-3 part-hover:text-in-ink part-hover:decoration-2";
	var OWN_LINK = "font-semibold text-in-ink";
	var OTHER_LINK = "font-normal text-in-ink-soft";
	var STATE = "in-stack-state text-in-tiny";
	var WHEN = "in-stack-when text-in-tiny text-in-ink-faint";
	var PRTITLE = "in-stack-prtitle max-w-[var(--measure)] text-in-small leading-in-normal";
	var OWN_TITLE = "text-in-ink";
	var OTHER_TITLE = "text-in-ink-soft";
	var SAYS$2 = "in-stack-says max-w-[var(--measure)] text-in-tiny";
	var SAYS_OPEN = "text-in-done-ink";
	var SAYS_OTHER = "text-in-ink-soft";
	var FAILED = "in-stack-failed max-w-[var(--measure)] text-in-tiny text-in-failed-ink";
	function One({ stack }) {
		const [open, setOpen] = (0, react.useState)(!!stack.defaultOpen), listId = (0, react.useId)(), headId = (0, react.useId)();
		const { number, repo, prs } = stack, title = number ? `Stack #${number}` : "Stack", count = `${prs.length} ${prs.length === 1 ? "pull request" : "pull requests"}`;
		return /* @__PURE__ */ jsxs("div", {
			"data-slot": "in-stack-group",
			role: "group",
			"aria-labelledby": headId,
			className: GROUP,
			children: [/* @__PURE__ */ jsxs("p", {
				"data-slot": "in-stack-head",
				id: headId,
				className: HEAD$4,
				children: [/* @__PURE__ */ jsxs("button", {
					type: "button",
					"data-slot": "in-stack-toggle",
					className: TOGGLE,
					"aria-expanded": open,
					"aria-controls": listId,
					onClick: () => setOpen((was) => !was),
					children: [/* @__PURE__ */ jsx(Icon, {
						name: "chevron-right",
						size: 14,
						className: CHEVRON
					}), /* @__PURE__ */ jsx("span", {
						"data-slot": "in-stack-title",
						className: TITLE$1,
						children: title
					})]
				}), /* @__PURE__ */ jsxs("span", {
					"data-slot": "in-stack-note",
					className: NOTE$1,
					children: [repo ? /* @__PURE__ */ jsxs(react.Fragment, { children: [repo, " · "] }) : null, count]
				})]
			}), open && /* @__PURE__ */ jsx("ol", {
				"data-slot": "in-stack-prs",
				id: listId,
				"aria-label": "Pull requests, lowest first",
				className: LIST$2,
				children: prs.map((p, i) => {
					const last = i === prs.length - 1, at = placeOf(p.url), state = p.state ?? null, stand = state ? STANDS$1[state] : null, plain = !stand;
					const look = cx(LINK$1, at && LINKED, p.own ? OWN_LINK : OTHER_LINK), inside = /* @__PURE__ */ jsxs(react.Fragment, { children: [p.name, p.own && /* @__PURE__ */ jsx("span", {
						"data-slot": "in-heard",
						className: "in-heard sr-only",
						children: ", in this step"
					})] });
					return /* @__PURE__ */ jsxs("li", {
						"data-slot": "in-stack-pr",
						className: cx(ROW$2, !last && [LINE_BASE, plain ? PLAIN_LINE : LINE$4], p.own && "is-own"),
						children: [/* @__PURE__ */ jsx("span", {
							"aria-hidden": "true",
							"data-slot": "in-stack-mark",
							className: cx(MARK$1, state ? INK$1[state] : PLAIN_INK),
							children: /* @__PURE__ */ jsx(Icon, {
								name: stand ? stand[0] : "git-pull-request",
								size: 14
							})
						}), /* @__PURE__ */ jsxs("div", {
							"data-slot": "in-stack-main",
							className: MAIN$2,
							children: [
								/* @__PURE__ */ jsxs("div", {
									"data-slot": "in-stack-line",
									className: FIRST_LINE,
									children: [
										at ? /* @__PURE__ */ jsx("a", {
											"data-slot": "in-stack-link",
											className: look,
											href: p.url,
											target: "_blank",
											rel: "noopener noreferrer",
											children: inside
										}) : /* @__PURE__ */ jsx("span", {
											"data-slot": "in-stack-link",
											className: look,
											children: inside
										}),
										state && stand && /* @__PURE__ */ jsx("span", {
											"data-slot": "in-stack-state",
											className: cx(STATE, INK$1[state]),
											children: stand[1]
										}),
										p.when && /* @__PURE__ */ jsx("span", {
											"data-slot": "in-stack-when",
											className: WHEN,
											children: p.when
										})
									]
								}),
								p.title && /* @__PURE__ */ jsx("p", {
									"data-slot": "in-stack-prtitle",
									className: cx(PRTITLE, p.own ? OWN_TITLE : OTHER_TITLE),
									children: p.title
								}),
								p.says && /* @__PURE__ */ jsx("p", {
									"data-slot": "in-stack-says",
									className: cx(SAYS$2, p.state === "open" ? SAYS_OPEN : SAYS_OTHER),
									children: p.says
								}),
								p.failed && /* @__PURE__ */ jsx("p", {
									"data-slot": "in-stack-failed",
									className: FAILED,
									children: p.failed
								})
							]
						})]
					}, i);
				})
			})]
		});
	}
	/** A stack of pull requests in a facts row, closed to one line until opened. */
	function Stack({ stacks, label, className }) {
		const shown = stacks.filter((s) => s.prs.length > 0);
		if (!shown.length) return null;
		return /* @__PURE__ */ jsx("div", {
			"data-slot": "in-stack",
			role: label ? "group" : void 0,
			"aria-label": label,
			className: cx(STACK, className),
			children: shown.map((s, i) => /* @__PURE__ */ jsx(One, { stack: s }, s.id ?? s.number ?? i))
		});
	}
	// src/ui/setup.tsx
	var LIST$1 = "in-setup grid grid-cols-[minmax(0,1fr)_auto_auto] max-md:grid-cols-[minmax(0,1fr)_auto]";
	var ROW$1 = "in-setup-row col-span-full grid grid-cols-subgrid items-center gap-x-in-4 gap-y-in-2 border-b border-in-line px-in-6 py-in-3 max-md:px-in-4";
	var CHOICES$1 = "in-setup-choices flex flex-wrap gap-in-2 max-md:col-span-full max-md:row-start-2 [&>:where([data-slot=in-select])]:w-[calc(var(--unit)*54)] max-md:[&>:where([data-slot=in-select])]:w-auto max-md:[&>:where([data-slot=in-select])]:min-w-0 max-md:[&>:where([data-slot=in-select])]:flex-[1_1_calc(var(--unit)*36)]";
	var ACTIONS = "in-setup-actions flex min-w-[calc(var(--unit)*18)] justify-end";
	var MORE = "in-setup-more col-span-full flex flex-wrap items-center gap-x-in-1 text-in-small text-in-ink-soft";
	/** How something goes, one line for each thing that you can set. */
	function Setup({ rows, label, className }) {
		const order = rows.some((r) => r.number), ends = rows.some((r) => r.actions), List = order ? "ol" : "ul", more = cx(MORE, order && "pl-in-6");
		return /* @__PURE__ */ jsx(List, {
			"aria-label": label,
			"data-slot": "in-setup",
			className: cx(LIST$1, className),
			children: rows.map((r, i) => /* @__PURE__ */ jsxs("li", {
				"data-slot": "in-setup-row",
				className: ROW$1,
				children: [
					/* @__PURE__ */ jsxs("div", {
						"data-slot": "in-setup-name",
						className: "in-setup-name flex min-w-0 items-baseline wrap-anywhere",
						children: [order && /* @__PURE__ */ jsx("span", {
							"aria-hidden": true,
							"data-slot": "in-setup-number",
							className: "in-setup-number w-in-6 shrink-0 text-in-ink-soft",
							children: r.number
						}), /* @__PURE__ */ jsx("strong", {
							"data-slot": "in-setup-title",
							className: "text-in-text font-semibold",
							children: r.title
						})]
					}),
					/* @__PURE__ */ jsx("div", {
						"data-slot": "in-setup-choices",
						className: cx(CHOICES$1, order && "max-md:pl-in-6"),
						children: r.choices
					}),
					ends && /* @__PURE__ */ jsx("div", {
						"data-slot": "in-setup-actions",
						className: ACTIONS,
						children: r.actions
					}),
					r.more && /* @__PURE__ */ jsxs("div", {
						"data-slot": "in-setup-more",
						className: more,
						children: [/* @__PURE__ */ jsx("span", {
							"data-slot": "in-setup-words",
							children: r.more.label
						}), r.more.choice]
					}),
					r.note && /* @__PURE__ */ jsx("p", {
						"data-slot": "in-setup-more",
						className: more,
						children: r.note
					}),
					r.detail && /* @__PURE__ */ jsx("div", {
						"data-slot": "in-setup-detail",
						className: cx("in-setup-detail col-span-full py-in-2 text-in-small text-in-ink", order && "pl-in-6"),
						children: r.detail
					})
				]
			}, r.id || i))
		});
	}
	// src/ui/plan.tsx
	var TICKET = {
		todo: ["circle", "To do"],
		working: [WORKS, "An agent works on it"],
		doing: ["circle-dot", "In progress"],
		open: ["git-pull-request", "PR open"],
		done: ["check", "Done"],
		dropped: ["x", "Left out"]
	};
	var ITEM$1 = "grid grid-cols-[var(--mark)_minmax(0,1fr)_auto] gap-x-in-2";
	var SIDES$1 = "relative px-in-6 max-md:px-in-4";
	var TO_NEXT = "after:absolute after:top-in-8 after:-bottom-in-2 after:w-in-0.5 after:bg-in-edge after:content-[\"\"]";
	var MIDDLE = "after:left-[calc(var(--space-6)+var(--mark)/2-1px)] max-md:after:left-[calc(var(--space-4)+var(--mark)/2-1px)]";
	var STANDS = "in-plan-stands max-w-[var(--measure)] text-in-ink-soft";
	var WHY = "in-plan-why max-w-[var(--measure)] pt-in-2 pb-in-1 font-medium";
	var MARK = {
		done: "text-in-done-ink",
		open: "text-in-asks-ink"
	};
	var FURTHER = "pl-in-12 max-md:pl-[calc(var(--space-4)+var(--space-6))]";
	var TICK = "in-plan-tick absolute top-0 left-0 h-in-12 max-h-full w-in-12 pt-in-2 pl-in-6 max-md:w-[calc(var(--space-4)+var(--space-6))] max-md:pl-in-4";
	var ON_LINE = "relative flex h-[1lh] items-center";
	var BOX$2 = "peer/tick m-0 size-in-4 shrink-0 cursor-[inherit] appearance-none rounded-[calc(var(--corner)*.375)] border border-in-edge bg-in-sunk part-checked:border-transparent part-checked:bg-[light-dark(var(--ink),var(--asks-main))] part-disabled:opacity-50";
	var CHECK = "pointer-events-none absolute left-in-0.5 hidden text-in-press-ink peer-part-checked/tick:block";
	var OVER = "after:pointer-events-none after:z-1";
	var FURTHER_MIDDLE = "after:left-[calc(var(--space-12)+var(--mark)/2-1px)] max-md:after:left-[calc(var(--space-4)+var(--space-6)+var(--mark)/2-1px)]";
	var BEND = "after:pointer-events-none after:absolute after:top-in-8 after:bottom-0 after:z-1 after:w-[calc(var(--space-6)+2px)] after:border-0 after:border-b-2 after:border-solid after:border-in-edge after:content-[\"\"] before:pointer-events-none before:absolute before:-bottom-in-2 before:z-1 before:h-[calc(var(--space-2)+2px)] before:w-in-0.5 before:bg-in-edge before:content-[\"\"]";
	var BACK = "after:rounded-br-in-sm after:border-r-2 before:left-[calc(var(--space-6)+var(--mark)/2-1px)] max-md:before:left-[calc(var(--space-4)+var(--mark)/2-1px)]";
	var INWARD = "after:rounded-bl-in-sm after:border-l-2 before:left-[calc(var(--space-12)+var(--mark)/2-1px)] max-md:before:left-[calc(var(--space-4)+var(--space-6)+var(--mark)/2-1px)]";
	var AT = "in-plan-at pointer-events-none absolute inset-x-0 inset-y-in-2 col-start-2";
	function Item$1({ t, next, first, small, wide, marked }) {
		const on = !small && t.on && !first, under = !small && next?.on, past = t.state === "done" || t.state === "dropped";
		const open = !!t.timer && t.state === "open" && !t.links, tick = wide && !small ? t.tick : void 0, asks = wide && !small && t.asks;
		const line = wide && under && (!tick === !next.tick ? [
			TO_NEXT,
			marked && OVER,
			tick ? FURTHER_MIDDLE : MIDDLE
		] : [
			BEND,
			MIDDLE,
			tick ? BACK : INWARD
		]);
		const known = !small && knownOf(t.card), card = useRowCard(known), about = (0, react.useId)(), title = (0, react.useRef)(null), main = (0, react.useRef)(null), [stop, setStop] = (0, react.useState)(false);
		const linkOf = () => title.current.querySelector("a[href], button") || main.current.querySelector(".in-plan-links a[href]");
		(0, react.useEffect)(() => {
			if (known) {
				const a = linkOf();
				card.link.current = a || title.current;
				setStop(!a);
			}
		});
		(0, react.useEffect)(() => {
			const a = card.link.current;
			if (!card.open || !a || a.hasAttribute("aria-describedby")) return;
			a.setAttribute("aria-describedby", about);
			return () => a.removeAttribute("aria-describedby");
		}, [card.open]);
		const focus = known ? {
			onFocus: (e) => {
				if (e.target === card.link.current) card.title.onFocus?.();
			},
			onBlur: (e) => {
				if (e.target === card.link.current) card.title.onBlur?.();
			}
		} : {};
		return /* @__PURE__ */ jsxs("li", {
			"data-slot": "in-plan-item",
			"data-state": t.state,
			"data-on": on || void 0,
			className: cx(ITEM$1, small ? "gap-y-in-0.5 py-in-1 text-in-small" : "gap-y-in-1 py-in-2 text-in-text", !small && !(wide && first) && ["border-t", wide && on ? "border-transparent" : "border-in-line"], wide ? SIDES$1 : known && "relative", line, tick && FURTHER, asks && "is-asking bg-in-asks-ground"),
			...card.row,
			...focus,
			children: [
				tick && /* @__PURE__ */ jsx("label", {
					"data-slot": "in-plan-tick",
					className: cx(TICK, tick.disabled ? "cursor-default" : "cursor-pointer"),
					children: /* @__PURE__ */ jsxs("span", {
						"data-slot": "in-plan-tick-line",
						className: ON_LINE,
						children: [/* @__PURE__ */ jsx("input", {
							type: "checkbox",
							"data-slot": "in-plan-box",
							className: BOX$2,
							"aria-label": tick.label,
							checked: tick.checked,
							disabled: tick.disabled,
							onChange: (e) => tick.onChange(e.target.checked)
						}), /* @__PURE__ */ jsx(Icon, {
							name: "check",
							size: 12,
							className: cx(CHECK, tick.disabled && "opacity-50")
						})]
					})
				}),
				mark(TICKET[t.state] || TICKET.todo, t.since, MARK[t.state], t.timer, open),
				/* @__PURE__ */ jsxs("div", {
					ref: main,
					"data-slot": "in-plan-main",
					className: "in-plan-main flex min-w-0 flex-col gap-in-1 wrap-anywhere",
					children: [
						/* @__PURE__ */ jsxs("span", {
							ref: title,
							tabIndex: known && stop ? 0 : void 0,
							"data-slot": "in-plan-title",
							className: cx("in-plan-title", small || past ? "font-normal" : "font-medium", past && "text-in-ink-soft", t.state === "dropped" && "line-through"),
							children: [
								on && /* @__PURE__ */ jsx("span", {
									"data-slot": "in-heard",
									className: "in-heard sr-only",
									children: "Builds on the one before it: "
								}),
								t.title,
								open && /* @__PURE__ */ jsx(Icon, {
									name: "git-pull-request",
									size: 14,
									label: "PR open",
									className: "ml-in-2 inline align-middle text-in-asks-ink"
								}),
								t.note && /* @__PURE__ */ jsx("span", {
									"data-slot": "in-row-meta",
									className: "in-row-meta ml-in-2",
									children: t.note
								})
							]
						}),
						!small && t.stands && /* @__PURE__ */ jsx("p", {
							"data-slot": "in-plan-stands",
							className: STANDS,
							children: t.stands
						}),
						!small && t.stages && /* @__PURE__ */ jsx(Stages, { stages: t.stages }),
						t.links && /* @__PURE__ */ jsx("div", {
							"data-slot": "in-plan-links",
							className: "in-plan-links flex flex-wrap items-baseline gap-x-in-3 gap-y-in-1 text-in-small text-in-ink-soft",
							children: t.links
						})
					]
				}),
				t.end && /* @__PURE__ */ jsx("span", {
					"data-slot": "in-row-meta",
					className: "in-row-meta",
					children: t.end
				}),
				!small && t.action && /* @__PURE__ */ jsx("div", {
					"data-slot": "in-plan-action",
					className: "in-plan-action max-md:col-start-2",
					children: t.action
				}),
				known && /* @__PURE__ */ jsx("span", {
					ref: card.at,
					"aria-hidden": true,
					"data-slot": "in-plan-at",
					className: AT
				}),
				card.open && /* @__PURE__ */ jsx(PullRequestCardOver, {
					...t.card,
					title: t.card?.title ?? t.title,
					id: about,
					at: card.at,
					link: card.link,
					close: card.close
				})
			]
		});
	}
	/** The agent's own list, to look at. With a tick, also to say which ones you mean. */
	function Plan({ tickets, label, small, wide, why, when, className }) {
		const marked = !!wide && !small && tickets.some((t) => t.tick || t.asks);
		const list = /* @__PURE__ */ jsx("ol", {
			"data-slot": "in-plan",
			"data-wide": wide || void 0,
			className: cx("in-plan", wide && "border-b border-in-line", marked && "isolate", className),
			"aria-label": label || "Plan",
			children: tickets.map((t, i) => /* @__PURE__ */ jsx(Item$1, {
				t,
				next: tickets[i + 1],
				first: !i,
				small,
				wide,
				marked
			}, t.id || i))
		});
		return why || when ? /* @__PURE__ */ jsxs("div", {
			"data-slot": "in-plan-was",
			children: [/* @__PURE__ */ jsxs("p", {
				"data-slot": "in-plan-why",
				className: WHY,
				children: [
					why,
					" ",
					/* @__PURE__ */ jsx("span", {
						"data-slot": "in-row-meta",
						className: "in-row-meta ml-in-2",
						children: when
					})
				]
			}), list]
		}) : list;
	}
	// src/ui/plan-name.tsx
	var ROW = "in-plan-name flex min-h-[calc(var(--control-xs)+var(--space-4))] items-center gap-in-3 px-in-6 text-in-text max-md:px-in-4";
	var WORDS$5 = "-m-in-1 min-w-0 flex-1 truncate p-in-1";
	/** The name of the rows below it, such as those of a stack, with what you can do with all of them. */
	function PlanName({ title, level = 2, about, asks, children, className }) {
		const Heading = `h${level}`, whole = [title, about].filter(Boolean);
		return /* @__PURE__ */ jsxs("div", {
			"data-slot": "in-plan-name",
			className: cx(ROW, asks && "is-asking bg-in-asks-ground", className),
			children: [/* @__PURE__ */ jsxs("div", {
				"data-slot": "in-plan-name-words",
				className: WORDS$5,
				title: whole.every((x) => typeof x === "string") ? whole.join(" ") || void 0 : void 0,
				children: [
					title && /* @__PURE__ */ jsx(Heading, {
						"data-slot": "in-plan-name-title",
						className: "inline text-in-small font-semibold",
						children: title
					}),
					title && about ? " " : null,
					about && /* @__PURE__ */ jsx("span", {
						"data-slot": "in-plan-name-about",
						className: cx("text-in-ink-soft", title && "ml-in-1"),
						children: about
					})
				]
			}), children && /* @__PURE__ */ jsx("div", {
				"data-slot": "in-plan-name-end",
				className: "flex shrink-0 items-center gap-in-2",
				children
			})]
		});
	}
	// src/ui/talk.tsx
	/** The classes of who says something, when, and what about, for Talk and for Flow. Each element needs its own data-slot too. */
	var TALK = {
		head: "in-talk-head flex items-baseline gap-in-2 text-in-small",
		who: "font-semibold",
		when: "in-row-meta text-in-tiny font-normal text-in-ink-soft",
		about: "in-talk-about text-in-small text-in-ink-soft"
	};
	var MESSAGE = "flex flex-col gap-in-1 border-b border-in-line px-[var(--gutter,var(--space-6))] py-in-3";
	var WORDS$4 = "max-w-[var(--measure)] text-in-text whitespace-pre-wrap wrap-anywhere";
	/** What was said, oldest first. */
	function Talk({ messages, label, className }) {
		return /* @__PURE__ */ jsx("ol", {
			"aria-label": label || "Conversation",
			"data-slot": "in-talk",
			className: cx("in-talk", className),
			children: messages.map((m, i) => /* @__PURE__ */ jsxs("li", {
				"data-slot": "in-talk-message",
				"data-mine": m.mine || void 0,
				className: cx(MESSAGE, m.mine && "bg-in-band"),
				children: [
					/* @__PURE__ */ jsxs("div", {
						"data-slot": "in-talk-head",
						className: TALK.head,
						children: [/* @__PURE__ */ jsx("strong", {
							"data-slot": "in-talk-who",
							className: TALK.who,
							children: m.who
						}), /* @__PURE__ */ jsx("span", {
							"data-slot": "in-row-meta",
							className: TALK.when,
							children: m.when
						})]
					}),
					m.about && /* @__PURE__ */ jsx("div", {
						"data-slot": "in-talk-about",
						className: TALK.about,
						children: m.about
					}),
					/* @__PURE__ */ jsx("p", {
						"data-slot": "in-talk-text",
						className: WORDS$4,
						children: m.text
					})
				]
			}, m.id || i))
		});
	}
	// src/lib/thousands.ts
	/** A large count in at most four characters: <1k, 57k, 142k, 1.2M. Empty when it is not known. */
	function thousands(n) {
		if (typeof n !== "number" || !isFinite(n)) return "";
		const k = Math.round(n / 1e3);
		return n < 1e3 ? "<1k" : k < 1e3 ? `${k}k` : `${Math.round(n / 1e5) / 10}M`;
	}
	// src/ui/nav.tsx
	/** The classes of a row in a menu, for the menu of the app and for Contents. Each element needs its own data-slot too. */
	var NAV = {
		title: "in-nav-title px-in-4 pb-in-1 text-in-tiny font-medium text-in-ink-faint",
		icon: "w-[var(--mark)]",
		label: "in-nav-label min-w-0 flex-1 truncate",
		/** The same for a row that wraps. */
		wraps: "in-nav-label min-w-0 flex-1 wrap-anywhere",
		/** What it needs from you, in a word or two. */
		asks: "in-nav-asks max-w-1/2 shrink-0 text-right font-medium wrap-anywhere text-in-asks-ink"
	};
	var ITEM = "in-nav-item flex w-full text-in-small transition-[background-color] duration-in-fast ease-[ease] part-focus-visible:-outline-offset-2";
	var LINE$3 = "h-in-control-sm items-center", WRAPS = "min-h-in-control-sm items-start py-in-2";
	/** The row itself. With `wraps` its name goes on in the next line. Where you are keeps its ground under the pointer. What waits for you takes the colour itself: its ground, its icon and its ring. */
	function navLook({ current, asks, folded, wraps }) {
		return cx(ITEM, wraps ? WRAPS : LINE$3, folded ? "justify-center" : "gap-in-2 px-in-4", current && "font-medium", asks ? ["is-asking text-in-ink part-focus-visible:outline-in-asks-ink", current ? "bg-in-asks-fill" : "bg-in-asks-ground part-hover:bg-in-asks-over"] : current ? "bg-in-fill text-in-ink" : ["part-hover:bg-in-hover", wraps ? "text-in-ink" : "text-in-ink-soft part-hover:text-in-ink"]);
	}
	// src/ui/team.tsx
	/** How much is in the context of an agent, such as 57k: at the end of its line in a Team, and in the bar above its conversation. */
	function ContextSize({ tokens, className }) {
		const size = thousands(tokens), said = `${size.replace("<", "less than ")} tokens in its context`;
		return size ? /* @__PURE__ */ jsx("span", {
			role: "img",
			"aria-label": said,
			title: said,
			"data-slot": "in-context-size",
			className: cx("min-w-[4ch] shrink-0 text-right text-in-tiny font-normal whitespace-nowrap text-in-ink-soft tabular-nums", className),
			children: size
		}) : null;
	}
	var ICON$2 = {
		idle: "circle",
		talk: "message-square",
		done: "check",
		stopped: null,
		failed: "circle-alert"
	};
	var TONE = {
		done: "done",
		stopped: "rests",
		failed: "stuck"
	};
	/** What a timer or a mark does not say by itself, read out with it. */
	var SAID$1 = {
		done: "Finished",
		stopped: "Stopped",
		failed: "Failed"
	};
	var LINE$2 = "in-team-line flex min-h-in-control-sm cursor-pointer list-none items-center gap-in-2 py-in-1 text-in-small part-focus-visible:-outline-offset-2 [&::-webkit-details-marker]:hidden";
	var OTHER = "text-in-ink-soft part-hover:bg-in-hover";
	var SIDES = "px-[var(--gutter,var(--space-4))]";
	var SIDES_UNDER = "pl-in-4 pr-[var(--gutter,var(--space-4))]";
	var UNDER$1 = "in-team-under ml-[calc(var(--gutter,var(--space-4))+var(--mark)/2)] border-l border-in-line";
	var TURNS$2 = "[&:where([open])>summary>[data-slot=in-icon]]:transform-[rotate(90deg)]";
	function look(x) {
		const near = x.timer && (x.current ? NEAR$2.on : x.asks ? NEAR$2.asksOver : NEAR$2.over);
		if (x.asks) return [
			"is-asking text-in-ink part-focus-visible:outline-in-asks-ink",
			x.current ? "bg-in-asks-fill" : "bg-in-asks-ground part-hover:bg-in-asks-over",
			near
		];
		return [x.current ? "bg-in-fill text-in-ink" : OTHER, near];
	}
	function one(x, within) {
		const under = x.items && x.items.length > 0, sides = within ? SIDES_UNDER : SIDES, state = x.state || "idle", icon = ICON$2[state] ?? null;
		const timer = x.timer ? {
			...x.timer,
			state: TONE[state] || x.timer.state
		} : null;
		const works = timer ? timer.state === "works" : x.works, failed = state === "failed", model = x.model || "", line = !!(x.note || model);
		const said = SAID$1[state] || "", title = [typeof x.title === "string" && x.title, model].filter(Boolean).join(": ");
		const sign = state === "stopped" || state === "failed" ? "square" : icon || "circle", markColor = x.asks ? "text-in-asks-icon" : state === "failed" ? "text-in-failed-ink" : "text-in-ink-soft";
		return /* @__PURE__ */ jsxs("li", {
			"data-slot": "in-team-item",
			children: [/* @__PURE__ */ jsxs("a", {
				...follow(x, x.onClick),
				"aria-current": x.current ? "true" : void 0,
				"data-slot": "in-team-line",
				className: cx(LINE$2, sides, look(x), x.lead && "is-lead"),
				children: [
					timer ? mark([sign, said], null, "self-center", timer, works || !said) : works ? /* @__PURE__ */ jsx(Working, {
						label: "Works",
						since: x.since
					}) : state === "stopped" ? /* @__PURE__ */ jsx("span", {
						"data-slot": "in-path-mark",
						className: cx("in-path-mark grid shrink-0 place-items-center self-center", NAV.icon),
						children: /* @__PURE__ */ jsx("span", {
							"data-slot": "in-heard",
							className: "in-heard sr-only",
							children: "Stopped"
						})
					}) : /* @__PURE__ */ jsx(Icon, {
						name: icon || "circle",
						size: 14,
						label: said || void 0,
						className: cx(NAV.icon, markColor)
					}),
					/* @__PURE__ */ jsxs("span", {
						"data-slot": "in-team-title",
						className: cx("in-team-title relative min-w-0 flex-1", line ? "wrap-anywhere" : "truncate", x.lead && "font-semibold text-in-ink"),
						title: title || void 0,
						children: [
							failed && timer && /* @__PURE__ */ jsx(Icon, {
								name: "circle-alert",
								size: 14,
								className: "mr-in-1 inline align-middle text-in-failed-ink"
							}),
							x.title,
							line && /* @__PURE__ */ jsxs("span", {
								"data-slot": "in-team-profile",
								className: "block text-in-tiny font-normal text-in-ink-soft",
								children: [
									x.note,
									x.note && model && " · ",
									model && /* @__PURE__ */ jsxs(react.Fragment, { children: [x.maker && /* @__PURE__ */ jsx(Maker, {
										of: x.maker,
										size: 14,
										company: true,
										className: "inline align-middle"
									}), `${x.maker ? " " : ""}${model}`] })
								]
							})
						]
					}),
					x.asks ? /* @__PURE__ */ jsx("span", {
						"data-slot": "in-nav-asks",
						className: NAV.asks,
						children: x.asks
					}) : !(works && (timer || momentOf(x.since) !== null)) && x.end && /* @__PURE__ */ jsx("span", {
						"data-slot": "in-row-meta",
						className: cx("in-row-meta text-in-tiny font-normal text-in-ink-soft", "shrink-0"),
						children: x.end
					}),
					/* @__PURE__ */ jsx(ContextSize, { tokens: x.size })
				]
			}), (under || x.past) && /* @__PURE__ */ jsxs("div", {
				"data-slot": "in-team-under",
				className: UNDER$1,
				children: [under && /* @__PURE__ */ jsx("ul", {
					"aria-label": `Works for ${x.title}`,
					"data-slot": "in-team-list",
					children: x.items.map((y) => one(y, true))
				}), x.past && /* @__PURE__ */ jsxs("details", {
					open: x.past.items.some((y) => y.current) || void 0,
					"data-slot": "in-team-past",
					className: TURNS$2,
					children: [/* @__PURE__ */ jsxs("summary", {
						"data-slot": "in-team-line",
						className: cx(LINE$2, SIDES_UNDER, OTHER),
						children: [/* @__PURE__ */ jsx(Icon, {
							name: "chevron-right",
							size: 12,
							className: cx(NAV.icon, "transition-[transform] duration-in-fast ease-[ease]")
						}), x.past.label]
					}), /* @__PURE__ */ jsx("ul", {
						"aria-label": x.past.label,
						"data-slot": "in-team-list",
						children: x.past.items.map((y) => one(y, true))
					})]
				})]
			})]
		}, x.id);
	}
	/** Who works here, and who works for whom. */
	function Team({ groups, label, className, ...events }) {
		return /* @__PURE__ */ jsx("nav", {
			...events,
			"aria-label": label || "Agents",
			"data-slot": "in-team",
			className: cx("in-team pt-in-1 pb-in-2", className),
			children: groups.filter((g) => g.items.length).map((g, i) => /* @__PURE__ */ jsxs(react.Fragment, { children: [g.title && /* @__PURE__ */ jsx("h3", {
				"data-slot": "in-team-name",
				className: cx(SIDES, "pt-in-3 pb-in-1 text-in-small font-semibold"),
				children: g.title
			}), /* @__PURE__ */ jsx("ul", {
				"aria-label": g.title,
				"data-slot": "in-team-list",
				children: g.items.map((x) => one(x, false))
			})] }, i))
		});
	}
	/** The current conversation opens the team. The actions beside it stay in the same bar. */
	function TeamBar({ name, maker, right, defaultOpen, remember, open: given, onToggle, ...team }) {
		const [kept, keep] = useKept(remember, !!defaultOpen), open = given === void 0 ? kept : given, id = (0, react.useId)(), button = (0, react.useRef)(null);
		function turn(v) {
			if (v !== kept) keep(v);
			onToggle?.(v);
		}
		function close() {
			turn(false);
			button.current?.focus();
		}
		function escape(e) {
			if (open && e.key === "Escape") {
				e.stopPropagation();
				e.preventDefault();
				close();
			}
		}
		const trigger = /* @__PURE__ */ jsxs("button", {
			ref: button,
			type: "button",
			"aria-label": `Choose an agent: ${name}`,
			"aria-expanded": open,
			"aria-controls": open ? id : void 0,
			onClick: () => turn(!open),
			onKeyDown: escape,
			"data-slot": "in-team-switch",
			className: "flex min-h-in-control-sm max-w-full min-w-0 items-center gap-in-1 part-focus-visible:-outline-offset-2 part-hover:underline",
			children: [
				maker && /* @__PURE__ */ jsx(Maker, {
					of: maker,
					size: 14,
					company: true
				}),
				/* @__PURE__ */ jsx("span", {
					"data-slot": "in-team-current",
					className: "min-w-0 truncate",
					children: name
				}),
				/* @__PURE__ */ jsx(Icon, {
					name: open ? "chevron-down" : "chevron-right",
					size: 14,
					className: "text-in-ink-soft"
				})
			]
		});
		return /* @__PURE__ */ jsxs(react.Fragment, { children: [/* @__PURE__ */ jsx(SectionBar, {
			title: trigger,
			right,
			className: "is-one [&>:where([data-slot=in-spacer])]:hidden [&>:where([data-slot=in-bar-right])]:gap-x-in-1"
		}), open && /* @__PURE__ */ jsx(Team, {
			...team,
			id,
			onKeyDown: escape,
			onClick: (e) => {
				if (e.target.closest("a") && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) close();
			}
		})] });
	}
	// src/ui/flow.tsx
	var Within = (0, react.createContext)(false);
	var LOOK$5 = "in-flow pb-in-3 max-md:[--gutter:var(--space-4)]";
	var INNER = "in-flow mr-[var(--gutter,var(--space-6))] ml-[calc(var(--gutter,var(--space-6))+var(--mark)/2)] border-l border-in-line";
	var INNER_ITEM = "[--gutter:var(--space-4)]";
	var LEFT = "pl-[var(--gutter,var(--space-6))]", RIGHT = "pr-[var(--gutter,var(--space-6))]";
	var SAYS$1 = "in-flow-says py-in-2 [&>*]:max-w-[var(--measure)] [&>*]:wrap-anywhere";
	var SAYS_TEXT = "text-in-text leading-in-normal [&_:where([data-slot=in-md])]:text-in-text [&_:where([data-slot=in-md])]:leading-in-normal";
	var SAYS_SMALL = "text-in-small leading-in-normal [&_:where([data-slot=in-md])]:text-in-small [&_:where([data-slot=in-md])]:leading-in-normal";
	var MINE = "in-flow-mine mb-in-2 border-b border-in-line bg-in-band py-in-3 text-in-text";
	var TEXT$1 = "max-w-[var(--measure)] whitespace-pre-wrap wrap-anywhere";
	var LINE$1 = "in-flow-line flex min-h-in-control-sm list-none items-center gap-in-2 py-in-1 [&::-webkit-details-marker]:hidden";
	var OPENS$1 = "cursor-pointer part-hover:bg-in-hover part-hover:text-in-ink part-focus-visible:-outline-offset-2";
	/** The sign of a helper that did not finish, when it has none of its own, and the word for it. */
	var HELD = {
		fail: ["circle-alert", "Failed"],
		stopped: ["square", "Stopped"]
	};
	var TURNS$1 = "[&:where([open])>summary>:last-child]:transform-[rotate(90deg)]";
	var ICON$1 = "w-[var(--mark)]";
	/** Everything that happens while an agent works, in one flow, oldest first. */
	function Flow({ items, label, className }) {
		const within = (0, react.useContext)(Within);
		return /* @__PURE__ */ jsx("ol", {
			"data-slot": "in-flow",
			className: cx(within ? INNER : LOOK$5, className),
			"aria-label": label || "What happens",
			children: /* @__PURE__ */ jsx(Within.Provider, {
				value: true,
				children: items.map((x, i) => /* @__PURE__ */ jsx("li", {
					"data-slot": "in-flow-item",
					className: within ? INNER_ITEM : void 0,
					children: item(x, within, !i)
				}, x.id || i))
			})
		});
	}
	function item(x, within, first) {
		if ("mine" in x && x.mine) return /* @__PURE__ */ jsxs("div", {
			"data-slot": "in-flow-mine",
			className: cx(MINE, LEFT, RIGHT, !first && "mt-in-2 border-t"),
			children: [
				/* @__PURE__ */ jsxs("div", {
					"data-slot": "in-talk-head",
					className: TALK.head,
					children: [/* @__PURE__ */ jsx("strong", {
						"data-slot": "in-talk-who",
						className: TALK.who,
						children: "You"
					}), /* @__PURE__ */ jsx("span", {
						"data-slot": "in-row-meta",
						className: TALK.when,
						children: x.when
					})]
				}),
				x.about && /* @__PURE__ */ jsx("div", {
					"data-slot": "in-talk-about",
					className: TALK.about,
					children: x.about
				}),
				/* @__PURE__ */ jsx("p", {
					"data-slot": "in-flow-text",
					className: TEXT$1,
					children: x.text
				})
			]
		});
		if ("says" in x && x.says) return /* @__PURE__ */ jsx("div", {
			"data-slot": "in-flow-says",
			className: cx(SAYS$1, LEFT, within ? SAYS_SMALL : [SAYS_TEXT, RIGHT]),
			children: x.says
		});
		if ("note" in x && x.note) return /* @__PURE__ */ jsx(LineNote, {
			tone: x.tone || "info",
			action: x.action,
			children: x.note
		});
		const a = x, inner = a.items && a.items.length ? /* @__PURE__ */ jsx(Flow, {
			label: a.label || "What the helper does",
			items: a.items
		}) : a.body, fail = a.tone === "fail", { timer } = a;
		const now = timer ? timer.state === "works" : a.now, held = timer && !now && a.tone ? HELD[a.tone] : void 0;
		const look = cx(LINE$1, LEFT, !within && RIGHT, fail ? "text-in-failed-ink" : now ? "text-in-ink" : "text-in-ink-soft", now && "font-medium", inner && [OPENS$1, timer && NEAR$2.over]);
		const line = /* @__PURE__ */ jsxs(react.Fragment, { children: [
			timer ? mark(held || ["works", "Now"], null, "self-center", timer) : now ? mark([WORKS, "Now"], a.since, "mt-0 self-center") : /* @__PURE__ */ jsx(Icon, {
				name: a.icon,
				size: 14,
				className: ICON$1
			}),
			/* @__PURE__ */ jsxs("span", {
				"data-slot": "in-flow-title",
				className: cx("in-flow-title min-w-0 flex-1", a.who ? "flex items-baseline gap-in-1 whitespace-nowrap" : "truncate"),
				children: [held && /* @__PURE__ */ jsx(Icon, {
					name: a.icon || held[0],
					size: 14,
					className: cx("mr-in-1 inline align-middle", a.who && "shrink-0 self-center")
				}), a.who ? /* @__PURE__ */ jsxs(react.Fragment, { children: [/* @__PURE__ */ jsx("span", {
					"data-slot": "in-flow-word",
					className: "shrink-0",
					children: a.title
				}), a.who] }) : a.title]
			}),
			a.meta && /* @__PURE__ */ jsx("span", {
				"data-slot": "in-row-meta",
				className: cx("in-row-meta shrink-0", fail && "text-in-failed-ink"),
				children: a.meta
			})
		] });
		return inner ? /* @__PURE__ */ jsxs("details", {
			open: a.open || void 0,
			"data-slot": "in-flow-act",
			className: cx("in-flow-act text-in-small", TURNS$1),
			children: [/* @__PURE__ */ jsxs("summary", {
				"data-slot": "in-flow-line",
				className: look,
				children: [line, /* @__PURE__ */ jsx(Icon, {
					name: "chevron-right",
					size: 12,
					className: "-ml-in-1 text-in-ink-soft transition-[transform] duration-in-fast ease-[ease]"
				})]
			}), inner]
		}) : /* @__PURE__ */ jsx("div", {
			"data-slot": "in-flow-act",
			className: "in-flow-act text-in-small",
			children: /* @__PURE__ */ jsx("div", {
				"data-slot": "in-flow-line",
				className: look,
				children: line
			})
		});
	}
	// src/ui/breakdown.tsx
	var BOX$1 = "in-breakdown @container relative w-full overflow-x-auto scroll-pl-[min(calc(var(--unit)*64),50%)]";
	var TABLE = "w-full border-separate border-spacing-0 text-in-text tabular-nums";
	var FIRST$1 = "is-first sticky left-0 z-1 w-full whitespace-normal text-left pl-in-6 @max-in-narrow:pl-in-4 @max-in-narrow:border-r";
	var HEAD$3 = "bg-in-band align-bottom text-in-tiny font-medium text-in-ink-soft before:invisible before:block before:h-0 before:overflow-hidden before:whitespace-pre before:text-in-text before:content-[attr(data-widest)]";
	var HEAD_FIRST = "before:w-[calc(var(--unit)*54)] @max-in-narrow:before:w-[calc(var(--unit)*40)]";
	var BODY_FIRST = "bg-in-ground transition-[background-color] duration-in-fast ease-[ease]";
	var NAME = "contain-inline-size wrap-anywhere pl-[calc(min(var(--level),5)*var(--space-4)+var(--space-6))] @max-in-narrow:pl-[calc(min(var(--level),5)*var(--space-2)+var(--space-6))]";
	var PRESS = "outline-none after:absolute after:inset-0 after:content-[\"\"] part-focus-visible:after:outline-2 part-focus-visible:after:outline-in-edge part-focus-visible:after:-outline-offset-2";
	var ICON = "text-in-ink-soft transition-[transform] duration-in-fast ease-[ease]";
	var ICON_BESIDE = "float-left -ml-in-6 mt-[calc((1lh-14px)/2)] w-in-6";
	var TURN = "in-breakdown-turn float-left -ml-in-6 mt-[calc((1lh-var(--space-6))/2)] grid size-in-6 place-items-center rounded-in-sm part-hover:bg-in-hover";
	var UNKNOWN = "in-breakdown-unknown relative text-in-ink-soft underline underline-offset-3 after:absolute after:-inset-x-in-2 after:-inset-y-in-1 after:content-[\"\"] part-aria-expanded:text-in-ink part-hover:text-in-ink";
	function cell(c) {
		if (c === null || c === void 0 || c === false || c === "") return /* @__PURE__ */ jsxs(react.Fragment, { children: [/* @__PURE__ */ jsx("span", {
			"aria-hidden": true,
			"data-slot": "in-breakdown-none",
			children: "–"
		}), /* @__PURE__ */ jsx("span", {
			"data-slot": "in-heard",
			className: "in-heard sr-only",
			children: "none"
		})] });
		if (typeof c === "string" || typeof c === "number" && !isNaN(c) || (0, react.isValidElement)(c)) return c;
		const said = c.unknown, why = typeof said === "string" && said || "Nothing says why";
		return /* @__PURE__ */ jsx(Popover, {
			label: "Not known",
			align: "end",
			className: "whitespace-normal text-left text-in-small font-normal",
			trigger: /* @__PURE__ */ jsx("button", {
				type: "button",
				"data-slot": "in-breakdown-unknown",
				className: UNKNOWN,
				"aria-label": `Not known: ${why}`,
				children: "?"
			}),
			children: /* @__PURE__ */ jsx("p", {
				"data-slot": "in-breakdown-why",
				children: why
			})
		});
	}
	/** A table whose rows open into the level below, as deep as it goes. An empty one is for the page to say. */
	function Breakdown({ label, columns: given, rows, defaultOpen, className }) {
		const [open, setOpen] = (0, react.useState)(() => new Set(defaultOpen)), id = (0, react.useId)(), lines = [];
		const columns = given.map((c) => typeof c === "object" ? c : { label: c }), grouped = columns.some((c) => c.group);
		const runs = [];
		columns.forEach((c, at) => {
			const last = runs[runs.length - 1];
			if (c.group && last && last.group === c.group) last.many++;
			else runs.push({
				group: c.group,
				at,
				many: 1
			});
		});
		const texts = (0, react.useMemo)(() => {
			const l = given.map(() => /* @__PURE__ */ new Set());
			(function walk(rows) {
				rows.forEach((r) => {
					(r.cells || []).forEach((c, i) => {
						if (typeof c === "string" || typeof c === "number") l[i + 1]?.add(c);
					});
					if (r.rows) walk(r.rows);
				});
			})(rows);
			return l.map((x) => Array.from(x).join("\n"));
		}, [rows, given]);
		function turn(r) {
			setOpen((was) => {
				const now = new Set(was);
				if (!now.delete(r.id)) now.add(r.id);
				return now;
			});
		}
		const right = (last, first) => last ? "pr-in-6 @max-in-narrow:pr-in-4" : first ? "pr-in-4 @max-in-narrow:pr-in-2" : "pr-in-4";
		const look = (i) => cx("border-b border-in-line pb-in-2", i ? ["whitespace-nowrap pl-in-4", columns[i]?.words ? "text-left" : "text-right"] : FIRST$1, right(i === columns.length - 1, !i));
		const head = (i, under) => /* @__PURE__ */ jsx("th", {
			scope: "col",
			rowSpan: grouped && !columns[i].group ? 2 : void 0,
			"data-widest": texts[i],
			"data-slot": "in-breakdown-head",
			className: cx(look(i), HEAD$3, under ? "pt-in-1" : "pt-in-2", !i && HEAD_FIRST, columns[i].strong ? "before:font-semibold" : "before:font-normal"),
			children: columns[i].label
		}, i);
		function line(r, level, over) {
			const key = `${over}/${r.id}`, opens = !!r.rows && r.rows.length > 0, goes = r.href || r.onClick, on = opens && open.has(r.id), name = id + lines.length;
			const title = goes ? /* @__PURE__ */ jsx("a", {
				...follow(r, r.onClick),
				id: name,
				"data-slot": "in-breakdown-link",
				className: "underline underline-offset-3 part-hover:decoration-2",
				children: r.title
			}) : r.title, icon = /* @__PURE__ */ jsx(Icon, {
				name: "chevron-right",
				size: 14,
				className: cx(ICON, !goes && ICON_BESIDE, on && "transform-[rotate(90deg)]")
			});
			const strong = cx("in-breakdown-title", !level ? "font-semibold" : opens && "font-medium");
			const press = {
				type: "button",
				"aria-expanded": on,
				onClick: () => turn(r)
			};
			lines.push(/* @__PURE__ */ jsxs("tr", {
				"data-slot": "in-breakdown-row",
				children: [/* @__PURE__ */ jsx("th", {
					scope: "row",
					"data-slot": "in-breakdown-first",
					className: cx(look(0), "pt-in-2 align-top font-normal", BODY_FIRST, opens && !goes && "part-hover:bg-in-hover part-hover:[--resting:var(--ground)] part-hover:[--timer-works:var(--active-fill)] part-hover:[--timer-done:var(--done-fill)] part-hover:[--timer-stuck:var(--failed-fill)]"),
					style: { "--level": level },
					children: /* @__PURE__ */ jsxs("div", {
						"data-slot": "in-breakdown-name",
						className: NAME,
						children: [
							opens && goes && /* @__PURE__ */ jsx("button", {
								...press,
								"data-slot": "in-breakdown-turn",
								className: TURN,
								"aria-labelledby": name,
								children: icon
							}),
							opens && !goes ? /* @__PURE__ */ jsxs("button", {
								...press,
								"data-slot": "in-breakdown-title",
								className: cx(strong, PRESS),
								children: [icon, r.title]
							}) : /* @__PURE__ */ jsx("span", {
								"data-slot": "in-breakdown-title",
								className: strong,
								children: title
							}),
							r.meta && /* @__PURE__ */ jsx("span", {
								"data-slot": "in-row-meta",
								className: cx("in-row-meta text-in-tiny font-normal text-in-ink-soft", "ml-in-2"),
								children: r.meta
							}),
							level > 0 && /* @__PURE__ */ jsx("span", {
								"data-slot": "in-heard",
								className: "in-heard sr-only",
								children: `level ${level + 1}`
							})
						]
					})
				}), columns.slice(1).map((_, i) => /* @__PURE__ */ jsx("td", {
					"data-slot": "in-breakdown-cell",
					className: cx(look(i + 1), "pt-in-2 align-top", columns[i + 1].strong ? "font-semibold" : "font-normal"),
					children: cell(r.cells?.[i])
				}, i))]
			}, key));
			if (on) r.rows.forEach((x) => line(x, level + 1, key));
		}
		rows.forEach((r) => line(r, 0, ""));
		return /* @__PURE__ */ jsx("div", {
			"data-slot": "in-breakdown",
			className: cx(BOX$1, className),
			children: /* @__PURE__ */ jsxs("table", {
				"aria-label": label,
				"data-slot": "in-breakdown-table",
				className: TABLE,
				children: [
					runs.map((g) => /* @__PURE__ */ jsx("colgroup", {
						"data-slot": "in-breakdown-columns",
						span: g.many
					}, g.at)),
					/* @__PURE__ */ jsxs("thead", {
						"data-slot": "in-breakdown-heads",
						children: [/* @__PURE__ */ jsx("tr", {
							"data-slot": "in-breakdown-row",
							children: runs.map((g) => g.group ? /* @__PURE__ */ jsx("th", {
								scope: "colgroup",
								colSpan: g.many,
								"data-slot": "in-breakdown-group",
								className: cx("whitespace-nowrap bg-in-band pt-in-2 pb-0 pl-in-4 text-center align-bottom text-in-tiny font-medium text-in-ink-soft", right(g.at + g.many === columns.length)),
								children: /* @__PURE__ */ jsx("span", {
									"data-slot": "in-breakdown-over",
									className: "block border-b border-in-line pb-in-1",
									children: g.group
								})
							}, g.at) : head(g.at))
						}), grouped && /* @__PURE__ */ jsx("tr", {
							"data-slot": "in-breakdown-row",
							children: columns.map((c, i) => c.group && head(i, true))
						})]
					}),
					/* @__PURE__ */ jsx("tbody", {
						"data-slot": "in-breakdown-body",
						children: lines
					})
				]
			})
		});
	}
	// src/ui/timeline.tsx
	var LOOK$4 = "in-timeline text-in-small text-in-ink-soft wrap-anywhere";
	var STRONG = "font-semibold tabular-nums text-in-ink";
	var WORDS$3 = "max-w-[calc(var(--unit)*200)]";
	var FIRST = cx(WORDS$3, "text-in-text text-in-ink"), NEXT = cx(WORDS$3, "mt-in-2");
	var KIND = {
		plan: "bg-[linear-gradient(to_top,var(--edge)_50%,var(--fill)_50%)]",
		work: "bg-in-active",
		test: "bg-[radial-gradient(circle,var(--active)_1.5px,var(--active-line)_2px)] bg-size-[5px_5px]",
		check: "bg-[repeating-linear-gradient(90deg,var(--active)_0_2px,var(--active-line)_2px_5px)]",
		machine: "bg-[repeating-linear-gradient(0deg,var(--edge)_0_1px,var(--ground)_1px_4px)]",
		wait: "bg-in-fill shadow-[inset_0_0_0_1px_var(--edge)]",
		you: "border-y-2 border-in-asks-ink bg-in-asks",
		nothing: "bg-[repeating-linear-gradient(135deg,var(--edge)_0_1px,var(--ground)_1px_5px)] shadow-[inset_0_0_0_1px_var(--edge)]",
		orchestrator: "bg-[repeating-linear-gradient(45deg,var(--active)_0_3px,var(--active-line)_3px_7px)]",
		other: "bg-[repeating-conic-gradient(var(--edge)_0_25%,var(--ground)_0_50%)] bg-size-[10px_10px]",
		unknown: "border border-dashed border-in-edge bg-in-ground"
	};
	var NAMED = "grid-cols-[fit-content(calc(var(--unit)*24))_minmax(0,1fr)] gap-x-in-3 max-md:grid-cols-[minmax(0,1fr)]";
	var HIGH$1 = "h-[calc(var(--unit)*5)]", THIN = "h-[calc(var(--unit)*2.5)]";
	var MOMENT = "absolute top-in-1 before:absolute before:bottom-full before:h-in-1 before:border-l before:border-in-edge before:content-[\"\"]";
	var MOMENTS = {
		first: "before:left-0",
		last: "transform-[translateX(-100%)] before:right-0",
		other: "transform-[translateX(-50%)] before:left-1/2"
	};
	var SAID = "in-timeline-said grid before:invisible before:content-[attr(data-longest)_/_\"\"] before:[grid-area:1/1]";
	var LIST = "text-in-small tabular-nums wrap-break-word [&_table]:text-in-small [&_tr>*]:px-in-3 [&_tr>*]:py-in-1 max-md:[&_tr>*]:px-in-2";
	var strong = (text) => /* @__PURE__ */ jsx("b", {
		"data-slot": "in-timeline-strong",
		className: STRONG,
		children: text
	});
	var NOT_KNOWN = {
		words: "Not known",
		look: "unknown"
	};
	var total = (list) => list.reduce((n, x) => n + x.to - x.from, 0);
	var unknown = (shown) => sentence(shown.unknown || "Nothing says why");
	/** When something happened, on a line from its beginning to its end, and what each kind of time adds up to. */
	function Timeline(p) {
		const from = momentOf(p.from), given = momentOf(p.to), open = p.to === void 0 || p.to === null, id = (0, react.useId)(), line = (0, react.useRef)(null);
		const [room, setRoom] = (0, react.useState)({
			width: 600,
			letters: 80
		}), [pick, setPick] = (0, react.useState)(null), [all, setAll] = (0, react.useState)(false);
		(0, react.useLayoutEffect)(() => {
			const el = line.current;
			if (!el) return;
			function measure() {
				const w = el.clientWidth;
				if (w) setRoom((was) => was.width === w ? was : {
					width: w,
					letters: w / parseFloat(getComputedStyle(el).fontSize) / .6
				});
			}
			measure();
			const sizes = new ResizeObserver(measure);
			sizes.observe(el);
			return () => sizes.disconnect();
		}, [from !== null]);
		const why = p.unknown ? sentence(p.unknown) : null;
		if (from === null) return /* @__PURE__ */ jsx("div", {
			"data-slot": "in-timeline",
			className: cx(LOOK$4, p.className),
			role: "group",
			"aria-label": p.label,
			children: /* @__PURE__ */ jsxs("p", {
				"data-slot": "in-timeline-words",
				className: FIRST,
				children: [strong("Not known when it began."), why && ` ${why}`]
			})
		});
		const start = from;
		let last = open ? momentOf(p.now) : given;
		if (last === null) last = (p.pieces || []).reduce((n, x) => Math.max(n, momentOf(x.to) || 0), 0) || momentOf(p.now) || Date.now();
		const ends = Math.max(start, last), span = Math.max(1, ends - start), one = sameDay(start, ends);
		const kinds = (p.kinds || []).filter((k) => !!k), also = p.meanwhile ? {
			look: "you",
			...p.meanwhile
		} : null;
		function cut(pieces, kindOf) {
			const out = [];
			let at = start;
			(pieces || []).map((x) => ({
				from: momentOf(x.from),
				to: x.to === null || x.to === void 0 ? ends : momentOf(x.to),
				given: x
			})).filter((x) => x.from !== null && x.to !== null).sort((a, b) => a.from - b.from).forEach((x) => {
				const a = Math.max(at, x.from), b = Math.min(ends, x.to);
				if (b <= a) return;
				if (kindOf && a - at >= 1e3) out.push({
					from: at,
					to: a,
					kind: NOT_KNOWN
				});
				out.push({
					from: a,
					to: b,
					why: x.given.why,
					shown: x.given.shown,
					kind: kindOf ? kindOf(x.given) : also
				});
				at = b;
			});
			if (kindOf && ends - at >= 1e3) out.push({
				from: at,
				to: ends,
				kind: NOT_KNOWN
			});
			return out;
		}
		const main = cut(p.pieces, (x) => kinds.find((k) => k.key === x.kind) || NOT_KNOWN), lanes = [{
			name: p.name,
			list: main
		}];
		if (also && (also.pieces || []).length) {
			const list = cut(also.pieces, null);
			if (list.length) lanes.push({
				name: also.name,
				thin: true,
				list
			});
		}
		const named = lanes.some((l) => l.name);
		const long = (x, list) => x.shown || typeof x.kind.shown === "string" && x.kind.shown && list.filter((y) => y.kind === x.kind).length === 1 && x.kind.shown || lengthOf(x.to - x.from);
		function when(a, b) {
			const text = (ms) => one ? clockOf(ms) : `${dayOf(ms)}, ${clockOf(ms)}`;
			if (open && b === ends) return `${text(a)} until now`;
			return text(a) === text(b) ? `at ${text(a)}` : `${text(a)} to ${sameDay(a, b) ? clockOf(b) : text(b)}`;
		}
		const told = (x, list) => `${x.kind.words} ${long(x, list)}, ${when(x.from, x.to)}.${x.why ? ` ${sentence(x.why)}` : ""}`;
		const on = pick ? lanes[pick.lane]?.list : void 0, chosen = on ? on.findIndex((x) => x.from === pick.from) : -1, is = on?.[chosen];
		function choose(lane, i) {
			const x = lanes[lane].list[i];
			setPick(x ? {
				lane,
				from: x.from
			} : null);
		}
		const lost = main.filter((x) => x.kind === NOT_KNOWN);
		const sums = [...kinds.map((k) => {
			const mine = main.filter((x) => x.kind === k);
			return [k, k.shown && typeof k.shown === "object" ? "not known" : k.shown || (mine.length ? lengthOf(total(mine)) : "")];
		}), [NOT_KNOWN, lost.length ? lengthOf(total(lost)) : ""]].filter((s) => s[1]);
		function longestStill() {
			const times = [];
			for (const x of main) {
				const before = times[times.length - 1];
				if (x.kind.look !== "nothing") continue;
				if (before && before.to === x.from) {
					before.to = x.to;
					before.of.push(x);
				} else times.push({
					from: x.from,
					to: x.to,
					of: [x]
				});
			}
			if (!times.length) return null;
			const still = times.reduce((a, b) => a.to - a.from >= b.to - b.from ? a : b), kind = still.of[0].kind;
			const whys = [...still.of.reduce((m, x) => {
				const t = x.why || "Not known why";
				return m.set(t, (m.get(t) || 0) + x.to - x.from);
			}, /* @__PURE__ */ new Map())].sort((a, b) => b[1] - a[1]);
			const reasons = whys.map(([t, ms]) => whys.length === 1 ? sentence(t) : `${t.replace(/\.$/, "")} (${lengthOf(ms)}).`).join(" ");
			return /* @__PURE__ */ jsxs("p", {
				"data-slot": "in-timeline-words",
				className: NEXT,
				children: [
					"The longest time that nothing happened: ",
					strong(still.of.length === 1 ? long(still.of[0], main) : main.filter((x) => x.kind === kind).length === still.of.length && typeof kind.shown === "string" && kind.shown || lengthOf(still.to - still.from)),
					`, ${when(still.from, still.to)}. ${reasons}`
				]
			});
		}
		function lead() {
			const took = strong(p.took || lengthOf(ends - start)), today = sameDay(start, Date.now()), full = (ms) => `${dayOf(ms)}, ${clockOf(ms)}`;
			if (open) return /* @__PURE__ */ jsxs("p", {
				"data-slot": "in-timeline-words",
				className: FIRST,
				children: [
					"Running for ",
					took,
					`, since ${today ? `${clockOf(start)} today` : full(start)}.`
				]
			});
			if (given === null) return /* @__PURE__ */ jsxs("p", {
				"data-slot": "in-timeline-words",
				className: FIRST,
				children: [
					`It began ${full(start)}. `,
					strong("Not known when it ended."),
					p.took && ` It took ${p.took}.`
				]
			});
			return /* @__PURE__ */ jsxs("p", {
				"data-slot": "in-timeline-words",
				className: FIRST,
				children: [
					"It took ",
					took,
					one ? `, from ${clockOf(start)} to ${clockOf(ends)}${today ? " today" : ` on ${dayOf(start)}`}` : `, from ${full(start)} to ${full(ends)}`,
					"."
				]
			});
		}
		function lane(l, n) {
			const list = l.list, at = is && pick.lane === n ? chosen : -1, marks = marksOf(list, start, span, room.width);
			function key(e) {
				const end = list.length - 1, to = {
					ArrowRight: at + 1,
					ArrowUp: at + 1,
					ArrowLeft: at < 0 ? end : at - 1,
					ArrowDown: at < 0 ? end : at - 1,
					PageUp: at + 10,
					PageDown: at < 0 ? end : at - 10,
					Home: 0,
					End: end
				}[e.key];
				if (e.key === "Escape" && at >= 0) {
					e.preventDefault();
					e.stopPropagation();
					return setPick(null);
				}
				if (to === void 0 || e.altKey || e.ctrlKey || e.metaKey) return;
				e.preventDefault();
				choose(n, Math.max(0, Math.min(end, to)));
			}
			function press(e) {
				const b = e.currentTarget.getBoundingClientRect(), x = e.clientX - b.left, mouse = e.nativeEvent.pointerType === "mouse", reach = mouse ? 4 : 10;
				const px = (ms) => (ms - start) / span * b.width, off = (m) => Math.abs((px(m.from) + px(m.to)) / 2 - x);
				const under = marks.find((m) => x >= px(m.from) && x <= px(m.to));
				const hit = marks.filter((m) => px(m.to) - px(m.from) < 24 && (m === under || (m.thin || !mouse) && x >= px(m.from) - reach && x <= px(m.to) + reach)).sort((a, b) => off(a) - off(b))[0] || under;
				if (hit) choose(n, hit.at === at ? -1 : hit.at);
			}
			function style(a, b, thin) {
				const x = (a - start) / span * 100, w = (b - a) / span * 100;
				return thin ? {
					left: `min(${x}%, 100% - 2px)`,
					width: 2
				} : {
					left: `${x}%`,
					width: `calc(${w}% - 1px)`
				};
			}
			const slider = list.length ? {
				role: "slider",
				tabIndex: 0,
				"aria-label": [p.label, l.name].filter(Boolean).join(", ") || "Time",
				"aria-valuemin": 0,
				"aria-valuemax": list.length,
				"aria-valuenow": at + 1,
				"aria-valuetext": at < 0 ? `None chosen of ${list.length}` : told(list[at], list),
				onKeyDown: key,
				onClick: press
			} : {};
			return /* @__PURE__ */ jsxs(react.Fragment, { children: [/* @__PURE__ */ jsx("span", {
				"data-slot": "in-timeline-name",
				className: cx("in-timeline-name", named ? "max-md:mt-in-1" : "hidden"),
				"aria-hidden": true,
				children: l.name
			}), /* @__PURE__ */ jsx("div", {
				"data-slot": "in-timeline-line",
				className: cx("in-timeline-line outline-offset-0", l.thin ? "py-in-2" : "py-in-1", list.length && "cursor-pointer"),
				...slider,
				children: /* @__PURE__ */ jsxs("span", {
					"data-slot": "in-timeline-marks",
					className: cx("in-timeline-marks relative block bg-in-hover", l.thin ? THIN : HIGH$1),
					children: [marks.map((m, i) => {
						const x = list[m.at];
						return /* @__PURE__ */ jsx("i", {
							"data-slot": "in-timeline-mark",
							"data-look": x.kind.look || "work",
							"data-short": m.thin || void 0,
							className: cx("absolute inset-y-0", KIND[x.kind.look || "work"], m.thin && "z-1"),
							title: m.many > 1 ? `${m.many} short stretches, mostly ${x.kind.words}` : told(x, list),
							style: style(m.from, m.to, m.thin)
						}, i);
					}), is && at >= 0 && /* @__PURE__ */ jsx("span", {
						"data-slot": "in-timeline-chosen",
						className: "in-timeline-chosen pointer-events-none absolute inset-y-0 z-2 -my-in-1 outline-2 outline-in-ink",
						style: {
							left: `clamp(0px, ${(is.from - start) / span * 100}%, 100% - 2px)`,
							width: `max(2px, ${(is.to - is.from) / span * 100}%)`
						}
					})]
				})
			})] }, n);
		}
		const texts = lanes.flatMap((x) => x.list.map((y) => told(y, x.list))), hint = "Press the line to read about a stretch, or use the arrow keys.";
		const many = texts.length, longest = texts.reduce((a, b) => b.length > a.length ? b : a, hint);
		function table(l, n) {
			const whys = l.list.some((x) => x.why);
			return /* @__PURE__ */ jsxs("div", {
				role: "group",
				"aria-label": l.name,
				"data-slot": "in-timeline-list",
				className: "mt-in-3",
				children: [lanes.length > 1 && /* @__PURE__ */ jsx("p", {
					"aria-hidden": true,
					"data-slot": "in-timeline-words",
					children: l.name
				}), /* @__PURE__ */ jsx(Table, {
					className: LIST,
					columns: [
						"When",
						"What",
						"How long",
						...whys ? ["Why"] : []
					],
					rows: l.list.map((x) => [
						when(x.from, x.to),
						x.kind.words,
						long(x, l.list),
						...whys ? [x.why || ""] : []
					])
				})]
			}, n);
		}
		return /* @__PURE__ */ jsxs("div", {
			"data-slot": "in-timeline",
			className: cx(LOOK$4, p.className),
			role: "group",
			"aria-label": p.label,
			children: [
				lead(),
				why && /* @__PURE__ */ jsx("p", {
					"data-slot": "in-timeline-words",
					className: NEXT,
					children: why
				}),
				/* @__PURE__ */ jsxs("div", {
					"data-slot": "in-timeline-lanes",
					className: cx("in-timeline-lanes mt-in-4 grid items-center text-in-tiny", named ? NAMED : "grid-cols-[minmax(0,1fr)]"),
					children: [lanes.map(lane), /* @__PURE__ */ jsx("div", {
						ref: line,
						"data-slot": "in-timeline-axis",
						className: "in-timeline-axis relative -col-start-2 h-in-6 whitespace-nowrap tabular-nums text-in-ink-faint",
						"aria-hidden": true,
						children: ticksOf(start, ends, open, room.letters).map((t, i) => /* @__PURE__ */ jsx("span", {
							"data-slot": "in-timeline-moment",
							className: cx(MOMENT, MOMENTS[t.at === 0 ? "first" : t.at === 1 ? "last" : "other"]),
							style: { left: `${t.at * 100}%` },
							children: t.text
						}, i))
					})]
				}),
				many > 0 && /* @__PURE__ */ jsx("p", {
					"data-slot": "in-timeline-said",
					className: cx(NEXT, SAID),
					"data-longest": `${longest} mmmm`,
					children: /* @__PURE__ */ jsx("span", {
						"data-slot": "in-timeline-now",
						className: "[grid-area:1/1]",
						children: is ? /* @__PURE__ */ jsxs(react.Fragment, { children: [strong(is.kind.words), told(is, on).slice(is.kind.words.length)] }) : hint
					})
				}),
				sums.length > 0 && /* @__PURE__ */ jsx("ul", {
					"data-slot": "in-timeline-sums",
					className: "in-timeline-sums my-in-3 flex flex-wrap gap-x-in-6 gap-y-in-1",
					"aria-label": "Each kind of time",
					children: sums.map(([k, text], i) => /* @__PURE__ */ jsxs("li", {
						"data-slot": "in-timeline-sum",
						className: "whitespace-nowrap",
						children: [
							/* @__PURE__ */ jsx("i", {
								"aria-hidden": true,
								"data-slot": "in-timeline-mark",
								"data-look": k.look || "work",
								className: cx("mr-in-2 inline-block h-in-3 w-in-4 align-[-1px]", KIND[k.look || "work"])
							}),
							`${k.words} `,
							strong(text)
						]
					}, i))
				}),
				kinds.map((k, i) => k.shown && typeof k.shown === "object" && /* @__PURE__ */ jsx("p", {
					"data-slot": "in-timeline-words",
					className: NEXT,
					children: `${k.words} is not known. ${unknown(k.shown)}`
				}, `u${i}`)),
				also && (also.shown || lanes[1]) && /* @__PURE__ */ jsx("p", {
					"data-slot": "in-timeline-words",
					className: NEXT,
					children: also.shown && typeof also.shown === "object" ? `${also.words} is not known. ${unknown(also.shown)}` : /* @__PURE__ */ jsxs(react.Fragment, { children: [/* @__PURE__ */ jsx("span", {
						"data-slot": "in-timeline-you",
						className: "in-timeline-you bg-in-asks-ground px-in-1 py-in-0.5 font-medium text-in-asks-ink",
						children: `${also.words} ${also.shown || lengthOf(total(lanes[1].list))}`
					}), also.text && /* @__PURE__ */ jsxs(react.Fragment, { children: [" ", also.text] })] })
				}),
				longestStill(),
				(p.notes || []).map((t, i) => /* @__PURE__ */ jsx("p", {
					"data-slot": "in-timeline-words",
					className: NEXT,
					children: t
				}, `n${i}`)),
				many > 1 && /* @__PURE__ */ jsxs("div", {
					"data-slot": "in-timeline-all",
					className: "in-timeline-all mt-in-2",
					children: [/* @__PURE__ */ jsx(TextButton, {
						className: "min-h-in-6",
						"aria-expanded": all,
						"aria-controls": all ? id : void 0,
						onClick: () => setAll(!all),
						children: all ? "Hide the list" : `Show all ${many} stretches as a list`
					}), all && /* @__PURE__ */ jsx("div", {
						id,
						"data-slot": "in-timeline-lists",
						children: lanes.map(table)
					})]
				})
			]
		});
	}
	// src/ui/board.tsx
	var LOOK$3 = "in-board relative flex min-h-0 min-w-0 flex-1 flex-col overflow-auto [--gutter:var(--space-4)] [--lane:calc(var(--unit)*72)] max-md:overflow-visible";
	var HEAD$2 = "in-board-head flex min-h-[var(--bar-height)] min-w-0 border-r border-in-line pl-in-4";
	var CARD = "in-board-card relative flex flex-col items-start border-b border-in-line px-in-4 py-in-3 text-in-small transition-[background-color] duration-in-fast ease-[ease]";
	var ABOVE = "[&_:where(a,button):where(:not([data-slot=in-board-link]))]:relative [&_:where(a,button):where(:not([data-slot=in-board-link]))]:z-1";
	var HOLDS = "[&>:where([data-slot=in-plan])]:w-full [&_:where([data-slot=in-command])]:mt-in-1 [&_:where([data-slot=in-command-code])]:text-in-small";
	var LINK = "in-board-link text-in-text leading-in-tight wrap-anywhere outline-none after:absolute after:inset-0 after:content-[\"\"] part-focus-visible:after:outline-2 part-focus-visible:after:-outline-offset-2";
	var UNDER = "in-board-under flex flex-wrap items-center gap-x-in-3 text-in-small";
	var TIME = "in-board-time relative min-w-[5em] shrink-0 text-in-small font-normal tabular-nums whitespace-nowrap text-in-ink-soft";
	/** A length of time, as text. The word before it is only read out. */
	function boardTime(word, text, end) {
		return text ? /* @__PURE__ */ jsxs("span", {
			"data-slot": "in-board-time",
			className: cx(TIME, end && "ml-auto text-right"),
			children: [/* @__PURE__ */ jsx("span", {
				"data-slot": "in-heard",
				className: "in-heard sr-only",
				children: `${word} `
			}), text]
		}) : null;
	}
	function Item({ item: c, prs, tile }) {
		const ask = c.ask && /* @__PURE__ */ jsxs("span", {
			"data-slot": "in-board-ask",
			className: "in-board-ask flex max-w-full flex-wrap items-center gap-x-in-3",
			children: [/* @__PURE__ */ jsx(Status, {
				tone: "you",
				href: c.ask.href,
				onClick: c.ask.onClick,
				card: c.title ? void 0 : c.id,
				label: c.ask.label + (c.title ? `: ${c.title}` : ""),
				children: c.ask.label
			}), boardTime("waits", c.ask.waited)]
		});
		const state = stateWith(c.state, c.timer), blocks = c.blocks && c.blocks.length > 0 ? c.blocks : null;
		if (c.card) return /* @__PURE__ */ jsxs("li", {
			"data-slot": "in-board-card",
			className: cx(CARD, ABOVE, HOLDS, ask ? ["is-asking bg-in-asks-ground text-in-ink", c.title && ["part-hover:bg-in-asks-over", NEAR$2.asksOver]] : c.title && ["part-hover:bg-in-hover", NEAR$2.over], tile ? "-mb-px gap-in-2 border-r" : "gap-in-1"),
			children: [
				(c.over || c.mark) && /* @__PURE__ */ jsxs("div", {
					"data-slot": "in-board-over",
					className: cx("in-board-over flex min-h-in-6 w-full flex-wrap items-center gap-x-in-2 text-in-tiny text-in-ink-soft", tile && "[&_:where([data-slot=in-status])]:ml-auto"),
					children: [c.over && /* @__PURE__ */ jsx("span", {
						"data-slot": "in-board-place",
						children: c.over
					}), c.mark]
				}),
				c.title && /* @__PURE__ */ jsx("a", {
					...follow(c, c.onClick),
					"data-slot": "in-board-link",
					className: cx(LINK, tile ? "font-semibold" : "font-medium", ask ? "part-focus-visible:after:outline-in-asks-ink" : "part-focus-visible:after:outline-in-edge"),
					"data-card": c.id,
					children: c.title
				}),
				(c.timer || c.works || c.text) && /* @__PURE__ */ jsx("div", {
					"data-slot": "in-board-text",
					className: "in-board-text w-full text-in-ink-soft wrap-anywhere",
					children: c.timer ? /* @__PURE__ */ jsxs("span", {
						"data-slot": "in-works",
						className: "flex min-w-0 items-start gap-in-2",
						children: [/* @__PURE__ */ jsx(Timer, { ...c.timer }), c.timer.state === "works" ? /* @__PURE__ */ jsx("span", {
							"aria-hidden": true,
							"data-slot": "in-board-says",
							children: "Works"
						}) : c.text && /* @__PURE__ */ jsx("span", {
							"data-slot": "in-board-says",
							className: "min-w-0",
							children: c.text
						})]
					}) : c.works ? /* @__PURE__ */ jsxs("span", {
						"data-slot": "in-works",
						className: "flex min-w-0 items-center gap-in-2",
						children: [/* @__PURE__ */ jsx(Working, { since: c.since }), "Works"]
					}) : c.text
				}),
				blocks && /* @__PURE__ */ jsx(Blocks, { items: blocks }),
				prs && blocks && /* @__PURE__ */ jsx(Plan, {
					small: true,
					label: `PRs of ${c.title}`,
					tickets: blocks
				}),
				c.more,
				ask
			]
		});
		return /* @__PURE__ */ jsxs("li", {
			"data-slot": "in-path-step",
			"data-state": c.state || "ready",
			className: cx(stepLook({
				state,
				asks: !!ask
			}), "px-in-4"),
			children: [mark(c.icon || c.state && STEP$2[c.state] || STEP$2.ready, void 0, PATH.mark(c.state, !!ask), c.timer), /* @__PURE__ */ jsxs("span", {
				"data-slot": "in-path-main",
				className: PATH.main,
				children: [
					/* @__PURE__ */ jsx("a", {
						...follow(c, c.onClick),
						"data-slot": "in-path-title",
						className: cx(PATH.title(c.state, true), "font-normal wrap-anywhere"),
						"data-card": c.id,
						children: c.title
					}),
					c.over && /* @__PURE__ */ jsx("span", {
						"data-slot": "in-path-waits",
						className: PATH.waits,
						children: c.over
					}),
					c.text && /* @__PURE__ */ jsx("span", {
						"data-slot": "in-path-waits",
						className: PATH.waits,
						children: c.text
					}),
					c.waits && /* @__PURE__ */ jsxs("span", {
						"data-slot": "in-path-waits",
						className: PATH.waits,
						children: ["Waits for ", c.waits]
					}),
					ask,
					c.more
				]
			})]
		});
	}
	function List({ items, prs }) {
		return /* @__PURE__ */ jsx(react.Fragment, { children: [true, false].map((card) => {
			const l = items.filter((i) => !!i.card === card);
			return l.length > 0 && /* @__PURE__ */ jsx("ol", {
				"data-slot": "in-path",
				className: card ? void 0 : "in-path",
				children: l.map((i, n) => /* @__PURE__ */ jsx(Item, {
					item: i,
					prs
				}, i.id || n))
			}, String(card));
		}) });
	}
	function Board({ lanes, tiles: given, prs, chosen, onChoose, pick, className }) {
		const phone = usePhone(), [own, setOwn] = (0, react.useState)(null), box = (0, react.useRef)(null), held = (0, react.useRef)(null), tiles = given && given.items.length ? given : null;
		const all = [...phone && tiles ? [{
			id: "tiles",
			...tiles
		}] : [], ...lanes], want = chosen === void 0 ? own : chosen;
		const one = phone ? all.find((l) => l.id === want) || all[0] : void 0, shown = one ? [one] : lanes, timed = all.some((l) => l.took || l.timer);
		const under = (l, look) => timed && (l.right || l.took || l.timer) && /* @__PURE__ */ jsxs("div", {
			"data-slot": "in-board-under",
			className: cx(UNDER, look),
			children: [l.right, l.timer ? /* @__PURE__ */ jsx(Timer, {
				...l.timer,
				className: cx("ml-auto", l.timer.className)
			}) : boardTime("ran for", l.took, true)]
		});
		function name(l) {
			const goes = l.href || l.onClick, all = {
				className: cx(timed && "in-board-name line-clamp-2 w-fit", goes && "part-hover:underline"),
				title: timed ? l.title : void 0
			};
			return goes ? /* @__PURE__ */ jsx("a", {
				...follow(l, l.onClick),
				...all,
				"data-slot": "in-board-name",
				children: l.title
			}) : timed ? /* @__PURE__ */ jsx("span", {
				...all,
				"data-slot": "in-board-name",
				children: l.title
			}) : l.title;
		}
		const head = cx(HEAD$2, timed ? "flex-col items-stretch py-in-2 pr-in-4" : ["items-center py-in-1", given ? "pr-in-4" : "pr-in-2"]), title = cx("min-w-0 font-semibold wrap-anywhere", given ? "text-in-small" : "text-in-text", timed ? "shrink-0" : "flex-1");
		const grid = { gridTemplateColumns: phone ? "minmax(0, 1fr)" : `repeat(${shown.length}, var(--lane))` };
		(0, react.useLayoutEffect)(() => {
			if (!held.current || document.activeElement !== document.body) return;
			[...box.current.querySelectorAll("[data-card]")].find((x) => x.dataset.card === held.current)?.focus();
		});
		function key(e) {
			const from = e.target, step = {
				ArrowDown: [0, 1],
				ArrowUp: [0, -1],
				ArrowRight: [1, 0],
				ArrowLeft: [-1, 0]
			}[e.key];
			if (!step || !from.dataset.card || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
			e.preventDefault();
			const by = [...box.current.querySelectorAll("[data-lane]")].map((l) => [...l.querySelectorAll("[data-card]")].filter((x) => x.checkVisibility()));
			let x = by.findIndex((l) => l.includes(from)), to;
			if (step[1]) to = by[x]?.[by[x].indexOf(from) + step[1]];
			else {
				do
					x += step[0];
				while (by[x] && !by[x].length);
				const top = from.getBoundingClientRect().top, off = (el) => Math.abs(el.getBoundingClientRect().top - top);
				to = by[x]?.reduce((a, b) => off(b) < off(a) ? b : a);
			}
			if (to) {
				to.focus({ preventScroll: true });
				to.closest("li").scrollIntoView({
					block: "nearest",
					inline: "nearest"
				});
			}
		}
		return /* @__PURE__ */ jsxs("div", {
			ref: box,
			"data-slot": "in-board",
			className: cx(LOOK$3, className),
			onKeyDown: key,
			onFocus: (e) => {
				held.current = e.target.dataset.card || null;
			},
			onBlur: (e) => {
				if (e.target.isConnected) held.current = null;
			},
			children: [
				one && /* @__PURE__ */ jsxs("div", {
					"data-slot": "in-board-pick",
					className: cx("in-board-pick flex items-center gap-in-2 border-b border-in-line bg-in-band py-in-2 pr-in-2 pl-in-4", NEAR$2.band, timed && "flex-wrap"),
					children: [
						/* @__PURE__ */ jsx(Select, {
							className: "min-w-0 flex-1",
							label: pick || "Show",
							value: one.id,
							onChange: (e) => {
								setOwn(e.target.value);
								onChoose?.(e.target.value);
							},
							options: all.map((l) => ({
								value: l.id,
								label: l.title + (l.asks ? ", needs you" : "")
							}))
						}),
						!timed && one.right,
						(one.href || one.onClick) && /* @__PURE__ */ jsx(IconButton, {
							...follow(one, one.onClick),
							icon: "arrow-right",
							label: `Open ${one.title}`
						}),
						under(one, "basis-full pr-in-2")
					]
				}),
				!phone && tiles && /* @__PURE__ */ jsxs("section", {
					"aria-label": tiles.title,
					"data-lane": "tiles",
					"data-slot": "in-board-above",
					children: [/* @__PURE__ */ jsx(SectionBar, { title: tiles.title }), /* @__PURE__ */ jsx("ol", {
						"data-slot": "in-board-tiles",
						className: "in-board-tiles grid grid-cols-[repeat(auto-fill,var(--lane))] border-b border-in-line",
						children: tiles.items.map((i, n) => /* @__PURE__ */ jsx(Item, {
							tile: true,
							item: i,
							prs
						}, i.id || n))
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					"data-slot": "in-board-wide",
					className: "in-board-wide flex min-w-min flex-[1_0_auto] flex-col",
					children: [!phone && /* @__PURE__ */ jsx("div", {
						"data-slot": "in-board-heads",
						className: cx("in-board-heads sticky top-0 z-2 grid border-b border-in-line bg-in-band", NEAR$2.band),
						style: grid,
						children: shown.map((l) => /* @__PURE__ */ jsxs("div", {
							"data-slot": "in-board-head",
							className: head,
							children: [/* @__PURE__ */ jsx("h2", {
								"data-slot": "in-board-title",
								className: title,
								children: name(l)
							}), timed ? under(l, "mt-auto") : l.right]
						}, l.id))
					}), /* @__PURE__ */ jsx("div", {
						"data-slot": "in-board-cells",
						className: "in-board-cells grid flex-1",
						style: grid,
						children: shown.map((l) => /* @__PURE__ */ jsxs("section", {
							"data-lane": l.id,
							"aria-label": l.title,
							"data-slot": "in-board-col",
							className: "in-board-col min-w-0 border-r border-in-line",
							children: [/* @__PURE__ */ jsx(List, {
								items: l.items || [],
								prs
							}), l.done && l.done.length > 0 && /* @__PURE__ */ jsx(BarDetails, {
								title: "Done",
								count: l.done.length,
								children: /* @__PURE__ */ jsx(List, { items: l.done })
							})]
						}, l.id))
					})]
				})
			]
		});
	}
	// src/ui/contents.tsx
	var HEAD$1 = "in-contents-head flex items-center justify-between pr-in-2 [&_:where([data-slot=in-iconbtn])]:size-in-6 [&_:where([data-slot=in-iconbtn])]:text-in-ink-soft";
	var ICONS = "[&>:where(svg)]:mt-in-0.5";
	/** What a project has, and where each part stands. */
	function Contents({ groups, label, className }) {
		const all = groups.map((g) => "items" in g ? g : { items: g }).filter((g) => g.items.length || g.right);
		return /* @__PURE__ */ jsx("nav", {
			"aria-label": label || "This project",
			"data-slot": "in-contents",
			className: cx("in-contents", className),
			children: all.map((g, i) => /* @__PURE__ */ jsxs("div", {
				role: g.label ? "group" : void 0,
				"aria-label": g.label,
				"data-slot": "in-contents-group",
				className: "in-contents-group border-b border-in-line py-in-2 part-last:border-b-0",
				children: [g.label && /* @__PURE__ */ jsxs("div", {
					"data-slot": "in-contents-head",
					className: HEAD$1,
					children: [/* @__PURE__ */ jsx("div", {
						"aria-hidden": true,
						"data-slot": "in-nav-title",
						className: NAV.title,
						children: g.label
					}), g.right]
				}), g.items.map((it) => /* @__PURE__ */ jsxs("a", {
					...follow(it, it.onClick),
					"aria-current": it.current ? "page" : void 0,
					"data-slot": "in-nav-item",
					className: cx(navLook({
						current: it.current,
						asks: !!it.asks,
						wraps: true
					}), ICONS, (it.timer || it.asks) && (it.current ? NEAR$2.on : it.asks ? NEAR$2.asksOver : NEAR$2.over), it.asks ? "[&>:where(svg)]:text-in-asks-icon" : "[&>:where(svg)]:text-in-ink-soft"),
					children: [
						it.icon ? /* @__PURE__ */ jsx(Icon, {
							name: it.icon,
							size: 14,
							className: NAV.icon
						}) : mark(it.state && STEP$2[it.state] || STEP$2.ready, it.since, it.asks ? "text-in-asks-icon" : void 0, it.timer),
						/* @__PURE__ */ jsx("span", {
							"data-slot": "in-nav-label",
							className: NAV.wraps,
							children: it.label
						}),
						it.asks ? /* @__PURE__ */ jsx("span", {
							"data-slot": "in-nav-asks",
							className: NAV.asks,
							children: it.asks
						}) : it.end
					]
				}, it.id || it.label))]
			}, i))
		});
	}
	// src/ui/pictures.tsx
	var WIDE = {
		small: "w-[calc(var(--unit)*28)] max-md:w-[calc(var(--unit)*23)]",
		large: "w-[calc(var(--unit)*42)]"
	};
	var HIGH = {
		small: "h-[calc(var(--unit)*19)] max-md:h-[calc(var(--unit)*16)]",
		large: "h-[calc(var(--unit)*28)]"
	};
	var FACE = "in-picture-face relative block w-full overflow-hidden border bg-in-band";
	var OPENS = "rounded-in-md border-in-edge shadow-in-raise transition-[border-color,box-shadow,transform] duration-in-fast ease-[ease] part-can-hover:part-hover:border-in-ink part-can-hover:part-hover:shadow-in-lift part-can-hover:part-hover:transform-[translateY(calc(-1*var(--lift)))] part-active:[box-shadow:none] part-active:transform-[translateY(var(--lift))]";
	var OUT = "in-picture-out absolute -top-in-2 -right-in-2 grid size-in-6 place-items-center rounded-in-full border-2 border-in-ground bg-in-ink text-in-ground transition-[background-color] duration-in-fast ease-[ease] part-hover:bg-in-ink-soft";
	var REACH = "before:absolute before:-top-[calc(var(--unit)+2px)] before:-right-[calc(var(--unit)+2px)] before:-bottom-in-2 before:-left-in-2 before:content-[\"\"]";
	/** Small pictures in a row, such as screenshots. */
	function Pictures({ items, label, onOpen, onDrop, large, className }) {
		const size = large ? "large" : "small", look = cx(FACE, HIGH[size]);
		if (!items || !items.length) return null;
		return /* @__PURE__ */ jsx("ul", {
			"data-slot": "in-pictures",
			"data-large": large || void 0,
			className: cx("in-pictures flex list-none flex-wrap gap-in-3 p-0", className),
			"aria-label": label || "Screenshots",
			children: items.map((x, i) => {
				const nth = `creenshot ${i + 1}`, name = x.label || `S${nth}`, said = x.label ? `: ${x.label}` : "";
				const face = /* @__PURE__ */ jsxs(react.Fragment, { children: [x.src && /* @__PURE__ */ jsx("img", {
					src: x.src,
					alt: x.busy ? "" : name,
					draggable: false,
					"data-slot": "in-picture-image",
					className: "block size-full object-cover object-top text-in-tiny [-webkit-user-drag:none]"
				}), x.busy && /* @__PURE__ */ jsx("span", {
					"data-slot": "in-picture-wait",
					className: "in-picture-wait absolute inset-0 grid place-content-center place-items-center bg-in-ground/70 text-in-ink",
					children: /* @__PURE__ */ jsx(Working, {
						label: `${name} is on its way`,
						since: x.since
					})
				})] });
				return /* @__PURE__ */ jsxs("li", {
					"data-slot": "in-picture",
					className: cx("in-picture relative m-0", WIDE[size]),
					children: [
						onOpen && x.src && !x.busy ? /* @__PURE__ */ jsx("button", {
							"data-slot": "in-picture-face",
							className: cx(look, OPENS),
							type: "button",
							"data-picture": x.id,
							"aria-label": `Open s${nth} of ${items.length}${said}`,
							onClick: (e) => {
								e.currentTarget.focus();
								onOpen(x.id);
							},
							children: face
						}) : /* @__PURE__ */ jsx("span", {
							"data-slot": "in-picture-face",
							className: cx(look, "border-in-line"),
							children: face
						}),
						large && /* @__PURE__ */ jsx("span", {
							"data-slot": "in-picture-name",
							className: "mt-in-1 block text-in-tiny text-in-ink-soft wrap-anywhere",
							"aria-hidden": true,
							children: name
						}),
						onDrop && /* @__PURE__ */ jsx("button", {
							type: "button",
							"aria-label": `Take out s${nth}${said}`,
							title: "Take out",
							onClick: () => onDrop(x.id),
							"data-slot": "in-picture-out",
							className: cx(OUT, REACH),
							children: /* @__PURE__ */ jsx(Icon, {
								name: "x",
								size: 12
							})
						})
					]
				}, x.id);
			})
		});
	}
	// src/lib/pasted.ts
	function isPicture(f) {
		return /^image\//.test(f.type);
	}
	/** The words that came with copied files say nothing more: they are only the names of the files, or the address of a copied picture. */
	function onlyNames(files, text, html) {
		const lines = text.split(/[\r\n]+/).map((l) => l.trim()).filter(Boolean), names = [];
		let body;
		if (!lines.length) return true;
		if (html) {
			body = new DOMParser().parseFromString(html, "text/html").body;
			body.querySelectorAll("style, script, noscript").forEach((e) => e.remove());
			if (body.textContent.trim()) return false;
		}
		if (lines.length > files.length) return false;
		files.forEach((f) => {
			const n = f.name.normalize();
			names.push(n, n.replace(/(.)\.[^.]+$/, "$1"));
		});
		if (lines.every((l) => {
			if (/^file:\/\//i.test(l)) try {
				l = decodeURIComponent(l);
			} catch {}
			if (/^(file:\/\/|[~.]*[\\/]|[a-z]:[\\/])/i.test(l)) l = l.replace(/[\\/]+$/, "").split(/[\\/]/).pop();
			return names.includes(l.normalize());
		})) return true;
		return lines.length === 1 && /^https?:\/\/\S+$/i.test(lines[0]) && !!body?.querySelector("img");
	}
	// src/ui/composer.tsx
	var BOX = "in-composer group/composer relative block cursor-pointer rounded-in-md border border-in-raised-edge bg-in-raised px-in-3 pt-in-3 pb-in-2 shadow-in-raise transition-[background-color,box-shadow,transform] duration-in-fast ease-[ease] part-focus-within:cursor-text";
	var MOVES = "part-can-hover:part-hover:bg-in-raised-over part-can-hover:[&:where(:not(:focus-within))]:part-hover:shadow-in-lift part-can-hover:[&:where(:not(:focus-within))]:part-hover:transform-[translateY(calc(-1*var(--lift)))] [&:where(:not(:focus-within))]:part-active:[box-shadow:none] [&:where(:not(:focus-within))]:part-active:transform-[translateY(var(--lift))]";
	var TEXT = "in-composer-text block w-full max-h-[8lh] field-sizing-content resize-none cursor-[inherit] border-0 bg-transparent px-in-1 py-0 text-in-text leading-in-wide outline-none placeholder:font-medium placeholder:text-in-ink placeholder:opacity-100 group-part-focus-within/composer:placeholder:font-normal group-part-focus-within/composer:placeholder:text-in-ink-soft";
	var CHOICES = "in-composer-choices absolute -inset-x-px bottom-full z-3 mb-in-2 max-h-[min(calc(var(--unit)*72),50vh)] cursor-default overflow-y-auto";
	var WORD$1 = "min-w-[calc(var(--unit)*40)] shrink-0 font-in-mono text-in-small font-medium leading-in-normal";
	var SAYS = "min-w-0 flex-[1_1_calc(var(--unit)*40)] truncate text-in-small text-in-ink-soft";
	var SHOTS = "mx-in-1 mt-in-3 mb-in-1 [&_:where([data-slot=in-picture-face])]:[box-shadow:none]";
	var SEND = "in-send grid size-in-control-sm shrink-0 place-items-center rounded-in-md transition-[background-color] duration-in-fast ease-[ease] part-disabled:cursor-default part-disabled:bg-in-hover part-disabled:text-in-ink-faint";
	var ABOUT = "in-composer-about flex min-w-0 items-center gap-in-2 border-y border-in-line bg-in-band px-[var(--gutter,var(--space-4))] py-in-1";
	var MAIN$1 = "bg-in-press text-in-press-ink part-not-disabled:part-hover:bg-in-press-over part-not-disabled:part-active:bg-in-press";
	var QUIET = "bg-in-hover text-in-ink part-not-disabled:part-hover:bg-in-fill";
	/** What fits what you typed: first what begins with it, then what has it somewhere. */
	function fitting(choices, typed) {
		const q = typed.slice(1).toLowerCase();
		function rank(c) {
			const n = c.name.slice(1).toLowerCase(), at = n.indexOf(q);
			return at < 0 ? 3 : at === 0 ? 0 : n[at - 1] === ":" ? 1 : 2;
		}
		return choices.map((c) => ({
			rank: rank(c),
			c
		})).filter((x) => x.rank < 3).sort((a, b) => a.rank - b.rank).map((x) => x.c);
	}
	function Composer(p) {
		const [own, setOwn] = (0, react.useState)(p.defaultValue || ""), [busy, setBusy] = (0, react.useState)(false), [at, setAt] = (0, react.useState)(0), [shut, setShut] = (0, react.useState)(null);
		const box = (0, react.useRef)(null), list = (0, react.useRef)(null), id = (0, react.useId)();
		const text = p.value === void 0 ? own : p.value, pictures = p.onAddPictures && p.pictures || [], coming = pictures.filter((x) => x.busy).length;
		const ready = (!!text.trim() || !!p.picturesAlone && pictures.length > 0) && !busy && !coming;
		const fits = p.choices && /^\/\S*$/.test(text) && shut !== text ? fitting(p.choices, text) : [], on = Math.min(at, fits.length - 1);
		(0, react.useEffect)(() => {
			list.current?.querySelector(".is-on")?.scrollIntoView({ block: "nearest" });
		}, [on, text]);
		const focus = () => box.current?.focus();
		function set(t) {
			setAt(0);
			setShut(null);
			setOwn(t);
			p.onChange?.(t);
		}
		function pick(c) {
			set(`${c.name} `);
			focus();
		}
		function send(e) {
			e.preventDefault();
			if (!ready) return;
			focus();
			const kept = p.onSend?.(text.trim());
			if (!kept || !kept.then) return set("");
			setBusy(true);
			kept.then(() => {
				set("");
				setBusy(false);
			}, () => setBusy(false));
		}
		function hear(e) {
			if (fits.length && !e.nativeEvent.isComposing) {
				const k = e.key, step = k === "ArrowDown" ? 1 : k === "ArrowUp" ? -1 : 0, now = fits[on];
				if (step) {
					e.preventDefault();
					setAt((on + step + fits.length) % fits.length);
					return;
				}
				if (k === "Tab" && !e.shiftKey || k === "Enter" && !e.shiftKey && now.name !== text) {
					e.preventDefault();
					pick(now);
					return;
				}
				if (k === "Escape") {
					e.preventDefault();
					e.stopPropagation();
					setShut(text);
					return;
				}
			}
			if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) send(e);
		}
		function paste(e) {
			const c = e.clipboardData, found = [...c.files];
			if (!found.length || !onlyNames(found, c.getData("text/plain"), c.getData("text/html"))) return;
			e.preventDefault();
			if (!busy) p.onAddPictures(found);
		}
		function over(e) {
			const t = e.dataTransfer;
			if (![...t.types].includes("Files") || [...t.items].some((x) => x.kind === "file" && x.type && !isPicture(x))) return;
			e.preventDefault();
			t.dropEffect = busy ? "none" : "copy";
		}
		function drop(e) {
			const files = [...e.dataTransfer.files];
			if (!files.length || !files.every(isPicture)) return;
			e.preventDefault();
			e.stopPropagation();
			if (!busy) p.onAddPictures(files);
		}
		const stop = p.stop || "Stop", go = p.go || "Go on";
		return /* @__PURE__ */ jsxs(react.Fragment, { children: [p.about && /* @__PURE__ */ jsxs("div", {
			"data-slot": "in-composer-about",
			className: ABOUT,
			children: [/* @__PURE__ */ jsxs("span", {
				id: `${id}-about`,
				"data-slot": "in-composer-note",
				className: "in-composer-note min-w-0 flex-1 text-in-small text-in-ink-soft wrap-anywhere",
				children: [p.aboutLabel && /* @__PURE__ */ jsxs(react.Fragment, { children: [/* @__PURE__ */ jsx("strong", {
					"data-slot": "in-about-label",
					className: "font-medium text-in-ink",
					children: p.aboutLabel
				}), " "] }), p.about]
			}), p.onDropAbout && /* @__PURE__ */ jsx(IconButton, {
				icon: "x",
				label: p.dropAboutLabel || "Clear selection",
				className: "text-in-ink-soft",
				onClick: () => {
					p.onDropAbout();
					focus();
				}
			})]
		}), /* @__PURE__ */ jsxs("form", {
			"data-slot": "in-composer",
			className: cx(BOX, MOVES, p.className),
			onSubmit: send,
			onClick: (e) => {
				if (e.target === e.currentTarget || e.target.matches("[data-slot=in-composer-foot], [data-slot=in-pictures]")) focus();
			},
			...p.onAddPictures && {
				onPaste: paste,
				onDragOver: over,
				onDrop: drop
			},
			children: [
				fits.length > 0 && /* @__PURE__ */ jsx("div", {
					ref: list,
					id,
					role: "listbox",
					"aria-label": "What you can run",
					"data-slot": "in-composer-choices",
					className: cx(MENU$1.box, MENU$1.list, CHOICES),
					children: fits.map((c, i) => /* @__PURE__ */ jsxs("button", {
						id: id + i,
						type: "button",
						role: "option",
						"aria-selected": i === on,
						tabIndex: -1,
						onMouseMove: () => {
							if (i !== on) setAt(i);
						},
						onClick: () => pick(c),
						"data-slot": "in-menu-item",
						className: cx(MENU$1.item, "flex-wrap gap-x-in-3 gap-y-0", i === on && MENU$1.on),
						children: [/* @__PURE__ */ jsx("code", {
							"data-slot": "in-composer-word",
							className: WORD$1,
							children: c.name
						}), /* @__PURE__ */ jsx("span", {
							"data-slot": "in-composer-says",
							className: SAYS,
							title: c.says,
							children: c.says
						})]
					}, c.name + i))
				}),
				/* @__PURE__ */ jsx("textarea", {
					ref: box,
					"aria-describedby": p.about ? `${id}-about` : void 0,
					"aria-autocomplete": p.choices ? "list" : void 0,
					"aria-controls": fits.length ? id : void 0,
					"aria-activedescendant": fits.length ? id + on : void 0,
					"aria-label": p.label || "Message",
					rows: p.rows || 1,
					placeholder: p.placeholder,
					value: text,
					readOnly: busy,
					onChange: (e) => set(e.target.value),
					onKeyDown: hear,
					"data-slot": "in-composer-text",
					className: TEXT
				}),
				p.onAddPictures && /* @__PURE__ */ jsx("span", {
					role: "status",
					"data-slot": "in-heard",
					className: "in-heard sr-only",
					children: pictures.length > 0 && `${pictures.length}${pictures.length === 1 ? " screenshot" : " screenshots"}${coming ? `, ${coming} on the way` : ""}`
				}),
				/* @__PURE__ */ jsx(Pictures, {
					items: pictures,
					onOpen: p.onOpenPicture,
					onDrop: p.onDropPicture && !busy ? (x) => {
						p.onDropPicture(x);
						focus();
					} : void 0,
					className: SHOTS
				}),
				/* @__PURE__ */ jsxs("div", {
					"data-slot": "in-composer-foot",
					className: "mt-in-2 flex min-h-in-control-sm items-center gap-in-2 [&>:where([data-slot=in-select])]:shrink-0 [&>:where([data-slot=in-menu-anchor])]:min-w-0",
					children: [
						p.tools,
						!p.about && p.note && /* @__PURE__ */ jsx("div", {
							"data-slot": "in-composer-about",
							className: "flex min-w-0 items-center gap-in-0.5",
							children: /* @__PURE__ */ jsx("span", {
								"data-slot": "in-composer-note",
								className: "min-w-0 pl-in-1 text-in-tiny text-in-ink-soft wrap-anywhere",
								children: p.note
							})
						}),
						/* @__PURE__ */ jsx("span", {
							"data-slot": "in-spacer",
							className: "flex-1"
						}),
						p.onStop && /* @__PURE__ */ jsx("button", {
							type: "button",
							"aria-label": stop,
							title: stop,
							onClick: p.onStop,
							"data-slot": "in-send",
							className: cx(SEND, QUIET),
							children: /* @__PURE__ */ jsx(Icon, {
								name: "square",
								size: 14,
								className: "fill-current"
							})
						}),
						p.onGo && /* @__PURE__ */ jsx("button", {
							type: "button",
							"aria-label": go,
							title: go,
							onClick: p.onGo,
							"data-slot": "in-send",
							className: cx(SEND, QUIET),
							children: /* @__PURE__ */ jsx(Icon, {
								name: "play",
								size: 14,
								className: "fill-current"
							})
						}),
						/* @__PURE__ */ jsx("button", {
							type: "submit",
							"aria-label": "Send",
							title: "Send (Enter)",
							disabled: !ready,
							"data-slot": "in-send",
							className: cx(SEND, MAIN$1),
							children: /* @__PURE__ */ jsx(Icon, { name: "arrow-up" })
						})
					]
				})
			]
		})] });
	}
	// src/ui/start.tsx
	var LOOK$2 = "in-start mx-auto grid w-[min(100%_-_var(--space-6)*2,calc(var(--unit)*170))] gap-in-4 pt-[14vh] pb-in-12 [&>*]:min-w-0";
	var WORDS$2 = "min-w-0 flex-[1_1_calc(var(--unit)*60)] wrap-anywhere";
	/** Where something begins with your own words. */
	function Start({ title, children, text, groups, className }) {
		return /* @__PURE__ */ jsxs("div", {
			"data-slot": "in-start",
			className: cx(LOOK$2, className),
			children: [
				/* @__PURE__ */ jsx("h2", {
					"data-slot": "in-start-title",
					className: "text-in-prose-1 font-semibold leading-in-tight text-balance",
					children: title
				}),
				children,
				text && /* @__PURE__ */ jsx("p", {
					"data-slot": "in-start-text",
					className: "in-start-text text-in-ink-soft",
					children: text
				}),
				(groups || []).map((g) => g && g.items.length > 0 && /* @__PURE__ */ jsxs("section", {
					"data-slot": "in-start-group",
					className: "in-start-group mt-in-6",
					children: [/* @__PURE__ */ jsx("h3", {
						"data-slot": "in-start-name",
						className: "pb-in-2 text-in-small font-semibold",
						children: g.title
					}), /* @__PURE__ */ jsx("ul", {
						"data-slot": "in-start-list",
						className: "border-b border-in-line",
						children: g.items.map((x, i) => /* @__PURE__ */ jsxs("li", {
							"data-slot": "in-start-item",
							className: "flex flex-wrap items-center gap-x-in-3 gap-y-in-2 border-t border-in-line py-in-3",
							children: [/* @__PURE__ */ jsx("span", {
								"data-slot": "in-start-words",
								className: WORDS$2,
								children: x.text
							}), x.action]
						}, x.id || i))
					})]
				}, g.title))
			]
		});
	}
	/** A page that cannot be read from here. Its words can still come along. */
	function Unread({ url, title, text, action, className, children }) {
		return /* @__PURE__ */ jsxs("section", {
			"aria-label": title,
			"data-slot": "in-unread",
			className: cx("in-unread grid gap-in-3 border border-in-line bg-in-ground p-in-4", className),
			children: [
				/* @__PURE__ */ jsxs("div", {
					"data-slot": "in-unread-head",
					className: "in-unread-head flex items-center gap-in-2",
					children: [
						/* @__PURE__ */ jsx(Place, { url }),
						/* @__PURE__ */ jsx("strong", {
							"data-slot": "in-unread-title",
							children: title
						}),
						/* @__PURE__ */ jsx("span", {
							"data-slot": "in-spacer",
							className: "flex-1"
						}),
						action
					]
				}),
				text && /* @__PURE__ */ jsx("p", {
					"data-slot": "in-unread-text",
					className: "text-in-ink-soft",
					children: text
				}),
				children
			]
		});
	}
	// src/ui/shell.tsx
	var WORD = {
		running: "works",
		you: "needs you",
		done: "done",
		fail: "failed"
	};
	var SIGN = {
		done: "check",
		fail: "circle-alert"
	};
	var INK = {
		idle: "text-in-ink-soft",
		running: "text-in-active-ink",
		done: "text-in-done-ink",
		you: "text-in-asks-icon",
		fail: "text-in-failed-ink"
	};
	var DOT = "in-nav-dot grid h-in-4 w-[var(--mark)] shrink-0 place-items-center";
	var SIDE = "in-sidebar flex shrink-0 flex-col overflow-hidden border-r border-in-line bg-in-band transition-[width] duration-in-slide ease-in-slide";
	var OPEN = "w-[var(--sidebar)] max-md:w-full max-md:border-r-0";
	var FOLDED = "w-[var(--rail)]";
	var STAYS = "sticky top-0 h-dvh max-h-full self-start overflow-y-auto";
	var ITEMS = "min-h-in-12 flex-1 overflow-y-auto [scrollbar-width:thin]";
	var FOOT$1 = "in-shell-foot shrink-0 border-t border-in-line [&:where(:empty)]:hidden";
	var FOOT_OPEN = "min-w-[calc(var(--sidebar)-1px)]";
	var BRAND = "in-brand flex h-[var(--header-height)] shrink-0 items-center border-b border-in-line";
	/** The menu of an app beside its page. */
	function Shell({ brand, groups, children, foot, folded: start, onFold, remember, onNavigate, className }) {
		const phone = usePhone(), [kept, keep] = useKept(remember, !!start), [open, setOpen] = (0, react.useState)(false), folded = phone ? !open : kept;
		function fold(v) {
			if (phone) setOpen(!v);
			else keep(v);
			onFold?.(v);
		}
		function item(it) {
			const name = [
				it.label,
				it.tone && WORD[it.tone],
				it.count
			].filter(Boolean).join(", "), asks = it.tone === "you", key = it.href || it.label;
			const all = {
				onClick: (e) => {
					if (!it.href) e.preventDefault();
					setOpen(false);
					if (it.onSelect) it.onSelect(it);
					else onNavigate?.(it.label, it, e);
				},
				"aria-current": it.current ? "page" : void 0,
				"aria-label": name,
				title: folded ? name : void 0,
				"data-slot": "in-nav-item",
				className: navLook({
					current: it.current,
					asks,
					folded
				})
			};
			const inside = /* @__PURE__ */ jsxs(react.Fragment, { children: [
				it.icon ? /* @__PURE__ */ jsx(Icon, {
					name: it.icon,
					className: cx(NAV.icon, asks && "text-in-asks-icon")
				}) : it.tone ? /* @__PURE__ */ jsx("span", {
					"data-slot": "in-nav-dot",
					className: cx(DOT, INK[it.tone]),
					children: it.tone === "running" ? /* @__PURE__ */ jsx(Working, { since: it.since }) : /* @__PURE__ */ jsx(Icon, {
						name: SIGN[it.tone] || "circle",
						size: 14
					})
				}) : null,
				folded ? !it.icon && /* @__PURE__ */ jsx("span", {
					"aria-hidden": true,
					"data-slot": "in-nav-letter",
					children: it.label[0]
				}) : /* @__PURE__ */ jsx("span", {
					"data-slot": "in-nav-label",
					className: NAV.label,
					children: it.label
				}),
				!folded && asks && /* @__PURE__ */ jsx("span", {
					"data-slot": "in-nav-asks",
					className: NAV.asks,
					children: "Needs you"
				}),
				!folded && it.count ? /* @__PURE__ */ jsx("span", {
					"data-slot": "in-nav-count",
					className: "in-nav-count text-in-tiny font-normal text-in-ink-soft tabular-nums",
					children: it.count
				}) : null
			] });
			return it.onSelect ? /* @__PURE__ */ jsx("button", {
				type: "button",
				...all,
				children: inside
			}, key) : /* @__PURE__ */ jsx("a", {
				href: it.href || "#",
				...all,
				children: inside
			}, key);
		}
		return /* @__PURE__ */ jsxs("div", {
			"data-slot": "in-shell",
			"data-folded": folded || void 0,
			className: cx("in-shell flex min-h-screen", className),
			children: [/* @__PURE__ */ jsxs("aside", {
				"aria-label": "Sidebar",
				"data-slot": "in-sidebar",
				className: cx(SIDE, folded ? FOLDED : OPEN, foot && STAYS),
				children: [
					/* @__PURE__ */ jsxs("div", {
						"data-slot": "in-brand",
						className: cx(BRAND, folded ? "justify-center" : "justify-between pr-in-2 pl-in-4"),
						children: [!folded && /* @__PURE__ */ jsx("span", {
							"data-slot": "in-brand-name",
							className: "text-in-text font-semibold text-in-ink",
							children: brand
						}), /* @__PURE__ */ jsx(IconButton, {
							icon: folded ? "panel-left-open" : "panel-left-close",
							label: folded ? "Show the sidebar" : "Hide the sidebar",
							"aria-expanded": !folded,
							onClick: () => fold(!folded)
						})]
					}),
					/* @__PURE__ */ jsx("nav", {
						"aria-label": "Main",
						"data-slot": "in-nav",
						className: cx("in-nav flex flex-col gap-in-3 py-in-2", foot && ITEMS),
						children: groups.map((g, i) => /* @__PURE__ */ jsxs("div", {
							role: "group",
							"aria-label": g.label,
							"data-slot": "in-nav-group",
							className: "flex flex-col gap-in-0.5",
							children: [g.label && !folded && /* @__PURE__ */ jsx("span", {
								"aria-hidden": true,
								"data-slot": "in-nav-title",
								className: NAV.title,
								children: g.label
							}), g.items.map(item)]
						}, i))
					}),
					foot && /* @__PURE__ */ jsx("div", {
						"data-slot": "in-shell-foot",
						className: cx(FOOT$1, !folded && FOOT_OPEN),
						children: typeof foot === "function" ? foot(folded) : foot
					})
				]
			}), /* @__PURE__ */ jsx("main", {
				"data-slot": "in-main",
				className: cx("in-main flex min-w-0 flex-1 flex-col outline-none", !folded && "max-md:hidden"),
				tabIndex: -1,
				children
			})]
		});
	}
	// src/lib/end.ts
	/** Keeps a column at its end while more comes. at: a new one starts it again. whole: it is the page that scrolls. */
	function useEnd(box, at, on, whole) {
		const end = (0, react.useRef)(true), was = (0, react.useRef)(0), scroller = () => whole ? document.documentElement : box.current;
		(0, react.useLayoutEffect)(() => {
			if (box.current) {
				if (!whole) box.current.scrollTop = 0;
				end.current = true;
			}
		}, [at]);
		function near() {
			const s = scroller();
			return !!s && s.scrollHeight - s.scrollTop - s.clientHeight < 40;
		}
		function stick() {
			const s = on && end.current && scroller();
			if (s) {
				s.scrollTop = s.scrollHeight;
				was.current = s.scrollTop;
			}
		}
		(0, react.useEffect)(() => {
			if (!on || !box.current) return;
			const el = whole ? window : box.current, foot = box.current.querySelector(":scope > .in-work-foot");
			let tall = foot?.offsetHeight;
			was.current = 0;
			function scrolled() {
				const s = scroller();
				if (!s) return;
				if (near()) end.current = true;
				else if (s.scrollTop < was.current && (!foot || foot.offsetHeight === tall)) end.current = false;
				was.current = s.scrollTop;
			}
			const sizes = new ResizeObserver(() => {
				tall = foot?.offsetHeight;
				if (near()) end.current = true;
				stick();
			});
			sizes.observe(box.current);
			if (foot) sizes.observe(foot);
			el.addEventListener("scroll", scrolled, { passive: true });
			return () => {
				el.removeEventListener("scroll", scrolled);
				sizes.disconnect();
			};
		}, [
			on,
			whole,
			at
		]);
		(0, react.useLayoutEffect)(stick);
	}
	// src/ui/workspace.tsx
	var WHOLE = "fixed inset-0 z-10 bg-in-ground max-md:overflow-y-auto max-md:[&_:where([data-slot=in-frame],[data-slot=in-canvas])]:h-auto max-md:[&_:where([data-slot=in-frame],[data-slot=in-canvas])]:min-h-[60vh] max-md:[&_:where([data-slot=in-frame],[data-slot=in-canvas])]:flex-1";
	var MENU = "in-work-menu flex-[0_0_calc(var(--unit)*74)] border-r border-in-line max-md:flex-none max-md:border-r-0 max-md:border-b";
	var MAIN = "in-work-main min-w-[calc(var(--unit)*100)] flex-1 outline-none [&>:where([data-slot=in-bar])_:where([data-slot=in-bar-title])]:text-in-text max-md:min-w-0 max-md:flex-none max-md:border-b max-md:border-in-line";
	var TALKS = "flex flex-col [--gutter:max(var(--space-6),calc((100%-45*var(--text))/2))] max-md:[--gutter:var(--space-4)]";
	var PANEL = "flex-[0_1_calc(var(--unit)*112)]";
	var STILL = "flex-[0_1_calc(var(--unit)*84)]";
	var ASIDE = "in-work-aside flex min-w-0 flex-col border-l border-in-line bg-in-ground [--gutter:var(--space-6)] max-md:flex-none max-md:border-b max-md:border-l-0 max-md:[--gutter:var(--space-4)]";
	var HEAD = "in-work-head sticky top-0 z-1 [&_:where([data-slot=in-bar])]:py-0 [&_:where([data-slot=in-bar-right])]:gap-x-in-1 [&_:where([data-slot=in-bar-title])]:min-w-0 [&_:where([data-slot=in-bar-title])]:text-in-text [&_:where([data-slot=in-select])]:-ml-in-2 [&_:where([data-slot=in-select])]:max-w-[calc(100%+var(--space-2))] [&_:where([data-slot=in-select-box])]:w-auto [&_:where([data-slot=in-select-box])]:max-w-full [&_:where([data-slot=in-select-box])]:text-in-text [&_:where([data-slot=in-select-box])]:font-semibold";
	var FOOT = "in-work-foot sticky bottom-0 z-1 bg-in-ground [&>:where([data-slot=in-ask])]:border-b-0";
	/** panel: on a phone it stands under the rest, so nothing of it stays in sight. */
	function parts({ head, body, foot }, panel) {
		return /* @__PURE__ */ jsxs(react.Fragment, { children: [
			head && /* @__PURE__ */ jsx("div", {
				"data-slot": "in-work-head",
				className: cx(HEAD, panel && "max-md:static"),
				children: head
			}),
			/* @__PURE__ */ jsx("div", {
				"data-slot": "in-work-flow",
				className: "in-work-flow flex-[1_0_auto]",
				children: body
			}),
			foot && /* @__PURE__ */ jsx("div", {
				"data-slot": "in-work-foot",
				className: cx(FOOT, panel && "max-md:static"),
				children: foot
			})
		] });
	}
	/** Three columns that scroll by themselves. On a phone they stand one under the other. */
	function Workspace({ menu, children, at, head, foot, panel, label, whole, onLeave, className }) {
		const mid = (0, react.useRef)(null), side = (0, react.useRef)(null), all = (0, react.useRef)(null), phone = usePhone(), leave = (0, react.useRef)(onLeave);
		leave.current = onLeave;
		(0, react.useEffect)(() => {
			if (!whole || !all.current) return;
			const under = [];
			for (let el = all.current; el && el !== document.body; el = el.parentElement) for (const x of el.parentElement?.children || []) if (x !== el && !x.inert && !/^(SCRIPT|STYLE|DIALOG)$/.test(x.tagName) && !x.hasAttribute("popover")) {
				x.inert = true;
				under.push(x);
			}
			function key(e) {
				if (e.key !== "Escape" || e.defaultPrevented || document.querySelector("dialog[open], :popover-open") || e.target.closest?.(".in-work-aside, input, textarea")) return;
				e.preventDefault();
				leave.current?.();
			}
			document.addEventListener("keydown", key);
			return () => {
				document.removeEventListener("keydown", key);
				under.forEach((x) => {
					x.inert = false;
				});
			};
		}, [whole]);
		useEnd(mid, at, !!foot, phone);
		useEnd(side, panel ? panel.at : panel, !!panel && !panel.still, false);
		return /* @__PURE__ */ jsxs("div", {
			ref: all,
			"data-slot": "in-work",
			"data-whole": whole || void 0,
			className: cx("in-work flex min-h-0 min-w-0 flex-1 max-md:flex-col", whole && WHOLE, className),
			children: [
				menu && !whole && /* @__PURE__ */ jsx("div", {
					"data-slot": "in-work-menu",
					className: MENU,
					children: menu
				}),
				/* @__PURE__ */ jsx("div", {
					ref: mid,
					tabIndex: -1,
					"data-slot": "in-work-main",
					className: cx(MAIN, !!foot && TALKS, whole && "max-md:min-h-full"),
					children: foot ? parts({
						head,
						body: children,
						foot
					}) : children
				}),
				panel && /* @__PURE__ */ jsx("aside", {
					ref: side,
					"aria-label": label || "Agents",
					"data-slot": "in-work-aside",
					"data-still": panel.still || void 0,
					className: cx(ASIDE, panel.still ? STILL : PANEL),
					children: parts(panel, true)
				})
			]
		});
	}
	// src/lib/pieces.ts
	/** What a page says is only believed while you choose, only from that page itself, and only as words. */
	function usePieces(ref, p) {
		const now = (0, react.useRef)(p);
		now.current = p;
		const say = (words) => ref.current?.contentWindow?.postMessage(words, "*");
		function tell() {
			const n = now.current;
			say({
				intent: "pick",
				on: !!n.picking,
				keep: !!n.keep,
				z: n.z || 1,
				wheel: !!n.onWheel
			});
		}
		(0, react.useEffect)(tell, [
			!!p.picking,
			!!p.keep,
			p.z
		]);
		(0, react.useEffect)(() => {
			if (p.wider && now.current.keep) say({ intent: "wider" });
		}, [p.wider]);
		(0, react.useEffect)(() => {
			function hear(e) {
				const d = e.data, n = now.current;
				if (!ref.current || e.source !== ref.current.contentWindow || !d || typeof d !== "object") return;
				if (d.intent === "ready") return tell();
				if (!n.picking) return;
				const word = (k, most) => String(d[k] || "").slice(0, most);
				if (d.intent === "left") n.onPiece?.(null);
				else if (d.intent === "wheel") n.onWheel?.(d);
				else if (d.intent === "piece") n.onPiece?.({
					path: word("path", 1e3),
					text: word("text", 400),
					html: word("html", 2e3),
					tag: word("tag", 40),
					go: d.go === true
				});
			}
			window.addEventListener("message", hear);
			return () => window.removeEventListener("message", hear);
		}, []);
	}
	// src/ui/frame.tsx
	var LOOK$1 = "in-frame block min-h-0 w-full flex-1 border-0 bg-[Canvas] scheme-light part-focus-visible:outline-2 part-focus-visible:outline-in-active part-focus-visible:-outline-offset-2 max-md:h-[75vh] max-md:flex-none";
	/** A page that someone else made, as large as the place it gets. It is shut in: it can run, and reach nothing. */
	function Frame(p) {
		const ref = (0, react.useRef)(null);
		usePieces(ref, p);
		(0, react.useEffect)(() => {
			if (p.picking) ref.current?.focus();
		}, [p.picking]);
		return /* @__PURE__ */ jsx("iframe", {
			ref,
			"data-slot": "in-frame",
			className: cx(LOOK$1, p.className),
			title: p.title,
			src: p.src,
			sandbox: "allow-scripts"
		});
	}
	// src/ui/canvas.tsx
	var LOOK = "in-canvas relative min-h-0 flex-1 cursor-grab touch-none overflow-hidden bg-in-fill select-none part-active:cursor-grabbing max-md:h-[75vh] max-md:flex-none";
	var TITLE = "in-canvas-title absolute left-0 max-w-full cursor-[inherit] truncate font-medium";
	var NOTE_LOOK = "in-canvas-note absolute flex flex-col bg-[color-mix(in_oklab,var(--asks)_32%,var(--ground))] shadow-in-md";
	var DROP = "in-canvas-drop grid size-in-control-xs place-items-center rounded-in-sm part-hover:bg-[color-mix(in_oklab,var(--ink)_14%,transparent)]";
	var WORDS$1 = "min-h-0 w-full flex-1 resize-none border-0 bg-transparent px-in-3 pt-0 pb-in-3 leading-[20px] outline-none";
	var TOOLS = "in-canvas-tools absolute inset-x-in-4 bottom-in-4 flex w-fit cursor-default flex-wrap items-center gap-in-2 rounded-in-md border border-in-line bg-in-ground px-in-2 py-in-1 shadow-in-md";
	var SIZE = "in-canvas-size min-w-[4ch] text-center text-in-small tabular-nums";
	var NOTE = 208, LINE = 20, KEYS = {
		ArrowLeft: [-10, 0],
		ArrowRight: [10, 0],
		ArrowUp: [0, -10],
		ArrowDown: [0, 10]
	};
	function noteLines(text) {
		return Math.min(14, Math.max(3, text.split("\n").reduce((n, l) => n + Math.max(1, Math.ceil(l.length / 24)), 0)));
	}
	function forget(set, id) {
		set((o) => {
			const n = { ...o };
			delete n[id];
			return n;
		});
	}
	var waits = (give) => !!give && typeof give.then === "function";
	function nearest(screens, rects, x, y) {
		let best, distance = 1e400;
		for (const screen of screens) {
			const r = rects[screen.id], d = Math.hypot(r.x + r.w / 2 - x, r.y + r.h / 2 - y);
			if (d < distance) {
				best = screen;
				distance = d;
			}
		}
		return best;
	}
	function Screen(p) {
		const ref = (0, react.useRef)(null);
		usePieces(ref, p);
		return /* @__PURE__ */ jsx("iframe", {
			ref,
			"data-slot": "in-canvas-page",
			className: cx("block size-full border-0 bg-[Canvas] scheme-light", p.picking ? "pointer-events-auto" : "pointer-events-none"),
			title: p.title,
			src: p.src,
			sandbox: "allow-scripts",
			tabIndex: p.picking ? 0 : -1,
			loading: "lazy"
		});
	}
	function arrow(f, t, key) {
		if (!f || !t) return null;
		const aside = t.x >= f.x + f.w ? 1 : t.x + t.w <= f.x ? -1 : 0, g = 8;
		if (aside) {
			const x1 = aside > 0 ? f.x + f.w + g : f.x - g, x2 = aside > 0 ? t.x - g : t.x + t.w + g, y1 = f.y + f.h / 2, y2 = t.y + t.h / 2, m = (x1 + x2) / 2;
			return /* @__PURE__ */ jsx("path", { d: `M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}M${x2 - 10 * aside} ${y2 - 7}L${x2} ${y2}L${x2 - 10 * aside} ${y2 + 7}` }, key);
		}
		const down = t.y >= f.y ? 1 : -1, x1 = f.x + f.w / 2, x2 = t.x + t.w / 2, y1 = down > 0 ? f.y + f.h + g : f.y - g, y2 = down > 0 ? t.y - g : t.y + t.h + g, m = (y1 + y2) / 2;
		return /* @__PURE__ */ jsx("path", { d: `M${x1} ${y1}C${x1} ${m} ${x2} ${m} ${x2} ${y2}M${x2 - 7} ${y2 - 10 * down}L${x2} ${y2}L${x2 + 7} ${y2 - 10 * down}` }, key);
	}
	/** Things that lie where you put them, on a ground without an end. */
	function Canvas(props) {
		const box = (0, react.useRef)(null), [eye, setEye] = (0, react.useState)(null), [moves, setAt] = (0, react.useState)({}), [drafts, setWords] = (0, react.useState)({}), [fresh, setFresh] = (0, react.useState)(null);
		const ends = (0, react.useRef)(null);
		const timers = (0, react.useRef)(/* @__PURE__ */ new Map());
		const writes = (0, react.useRef)(/* @__PURE__ */ new Map());
		const [dragging, setDragging] = (0, react.useState)(false), [editing, setEditing] = (0, react.useState)(false), [pending, setPending] = (0, react.useState)(0);
		const [failed, setFailed] = (0, react.useState)({});
		const busy = dragging || editing || !!fresh || pending > 0 || Object.keys(failed).length > 0;
		const last = (0, react.useRef)(props), reported = (0, react.useRef)(false);
		const p = busy && last.current.revision !== props.revision ? last.current : props;
		const revised = last.current.revision !== p.revision;
		const at = revised ? {} : moves, words = revised ? {} : drafts;
		(0, react.useLayoutEffect)(() => {
			if (reported.current === busy) return;
			reported.current = busy;
			props.onInteraction?.(busy);
		});
		function tell(give, back, saved) {
			if (!waits(give)) return saved?.();
			setPending((n) => n + 1);
			give.then(() => {
				saved?.();
				setPending((n) => n - 1);
			}, () => {
				back?.();
				setPending((n) => n - 1);
			});
		}
		const still = !p.onMove, view = eye || {
			x: 0,
			y: 0,
			z: 1
		}, screens = p.screens || [], notes = [...p.notes || [], ...fresh ? [fresh] : []];
		const placed = (o, w, h) => {
			const a = at[o.id];
			return {
				x: a ? a[0] : o.x,
				y: a ? a[1] : o.y,
				w,
				h
			};
		};
		const text = (n) => words[n.id] === void 0 ? n.text : words[n.id];
		const rects = {};
		screens.forEach((s) => {
			rects[s.id] = placed(s, s.w, s.h);
		});
		notes.forEach((n) => {
			rects[n.id] = placed(n, NOTE, 48 + LINE * noteLines(text(n)));
		});
		const now = (0, react.useRef)({
			rects,
			view
		});
		(0, react.useEffect)(() => {
			const kept = (same) => (o) => {
				const ids = Object.keys(o), left = ids.filter((id) => !same(id, o[id]));
				return left.length === ids.length ? o : Object.fromEntries(left.map((id) => [id, o[id]]));
			};
			const all = {};
			[...screens, ...p.notes || []].forEach((t) => {
				all[t.id] = t;
			});
			if (!ends.current) setAt(kept((id, a) => all[id]?.x === a[0] && all[id]?.y === a[1]));
			setWords(kept((id, t) => !!all[id] && all[id].text === t && !document.activeElement?.closest(`[data-note="${id}"]`)));
		});
		function fit() {
			const all = Object.values(rects), b = box.current.getBoundingClientRect();
			if (!all.length || !b.width) return setEye({
				x: 40,
				y: 60,
				z: 1
			});
			const l = Math.min(...all.map((r) => r.x)), t = Math.min(...all.map((r) => r.y)), w = Math.max(...all.map((r) => r.x + r.w)) - l, d = Math.max(...all.map((r) => r.y + r.h)) - t;
			const z = Math.min(1, Math.max(.05, Math.min((b.width - 64) / w, (b.height - 124) / d)));
			setEye({
				z,
				x: (b.width - w * z) / 2 - l * z,
				y: 48 + (b.height - 124 - d * z) / 2 - t * z
			});
		}
		(0, react.useLayoutEffect)(() => {
			const previous = last.current, old = now.current;
			last.current = p;
			now.current = {
				rects,
				view
			};
			if (!eye) return fit();
			if (previous.revision === p.revision) return;
			setAt({});
			setWords({});
			const b = box.current.getBoundingClientRect(), x = b.width / 2, y = b.height / 2, { z } = view;
			const before = previous.screens || [];
			const anchor = nearest(before, old.rects, (x - view.x) / z, (y - view.y) / z);
			if (!anchor) return fit();
			const r = old.rects[anchor.id], ids = new Set(screens.map((s) => s.id));
			if (ids.has(anchor.id)) {
				const next = rects[anchor.id];
				setEye({
					z,
					x: view.x + (r.x - next.x) * z,
					y: view.y + (r.y - next.y) * z
				});
				return;
			}
			const neighbor = nearest(before.filter((s) => ids.has(s.id)), old.rects, r.x + r.w / 2, r.y + r.h / 2);
			p.onScreenRemoved?.(anchor.id, neighbor?.id ?? null);
			if (!neighbor) return fit();
			const next = rects[neighbor.id];
			setEye({
				z,
				x: x - (next.x + next.w / 2) * z,
				y: y - (next.y + next.h / 2) * z
			});
		});
		/** Zooms around a point of the box, so that what is there stays there. */
		function zoom(by, x, y) {
			const b = box.current.getBoundingClientRect(), px = x ?? b.width / 2, py = y ?? b.height / 2;
			setEye((v) => {
				const o = v || view, z = Math.min(4, Math.max(.05, o.z * by)), k = z / o.z;
				return {
					z,
					x: px - (px - o.x) * k,
					y: py - (py - o.y) * k
				};
			});
		}
		function roll(e) {
			const m = e.mode ? 20 : 1, side = e.side && !e.dx;
			if (e.zoom) zoom(Math.exp(-e.dy * m * .01), e.x, e.y);
			else setEye((v) => {
				const o = v || view;
				return {
					z: o.z,
					x: o.x - (side ? e.dy : e.dx) * m,
					y: o.y - (side ? 0 : e.dy) * m
				};
			});
		}
		/** While you choose, the pointer is in the screen, so the screen tells of the wheel. */
		const rolled = (id) => (d) => {
			const r = now.current.rects[id], v = now.current.view, num = (x) => isFinite(x) ? Number(x) : 0;
			roll({
				x: v.x + (r.x + num(d.x)) * v.z,
				y: v.y + (r.y + num(d.y)) * v.z,
				dx: num(d.dx),
				dy: num(d.dy),
				mode: d.mode,
				zoom: d.zoom,
				side: d.side
			});
		};
		(0, react.useEffect)(() => {
			const el = box.current;
			function wheel(e) {
				if (e.target.tagName === "TEXTAREA" && document.activeElement === e.target && !e.ctrlKey) return;
				e.preventDefault();
				const b = el.getBoundingClientRect();
				roll({
					x: e.clientX - b.left,
					y: e.clientY - b.top,
					dx: e.deltaX,
					dy: e.deltaY,
					mode: e.deltaMode,
					zoom: e.ctrlKey || e.metaKey,
					side: e.shiftKey
				});
			}
			el.addEventListener("wheel", wheel, { passive: false });
			return () => {
				el.removeEventListener("wheel", wheel);
				ends.current?.();
				timers.current.forEach((move) => move.finish(true));
			};
		}, []);
		function drag(e, move, done) {
			if (e.button) return;
			ends.current?.();
			setDragging(true);
			const x = e.clientX, y = e.clientY;
			let moved = false;
			function go(m) {
				if (!moved && Math.abs(m.clientX - x) + Math.abs(m.clientY - y) < 4) return;
				moved = true;
				move(m.clientX - x, m.clientY - y);
			}
			function end() {
				window.removeEventListener("pointermove", go);
				window.removeEventListener("pointerup", end);
				window.removeEventListener("pointercancel", end);
				ends.current = null;
				setDragging(false);
				if (moved) done?.();
			}
			ends.current = end;
			window.addEventListener("pointermove", go);
			window.addEventListener("pointerup", end);
			window.addEventListener("pointercancel", end);
		}
		function put(id, x, y) {
			const to = [Math.round(x), Math.round(y)];
			now.current.rects[id] = {
				...now.current.rects[id],
				x: to[0],
				y: to[1]
			};
			setAt((o) => ({
				...o,
				[id]: to
			}));
		}
		function keep(id) {
			const a = now.current.rects[id];
			if (!a || id === "new") return;
			tell(p.onMove(id, a.x, a.y), () => forget(setAt, id));
		}
		/** What moves a thing: its title, and the thing itself. */
		const hold = (id) => (e) => {
			if (e.button) return;
			e.stopPropagation();
			p.onPick?.(id);
			const r = rects[id], z = view.z;
			if (!still) drag(e, (dx, dy) => put(id, r.x + dx / z, r.y + dy / z), () => keep(id));
		};
		const keys = (id) => (e) => {
			const k = KEYS[e.key];
			if (!k || still || e.metaKey || e.ctrlKey || e.altKey) return;
			e.preventDefault();
			p.onPick?.(id);
			const r = now.current.rects[id], n = e.shiftKey ? 5 : 1;
			put(id, r.x + k[0] * n, r.y + k[1] * n);
			const previous = timers.current.get(id);
			if (previous) clearTimeout(previous.timer);
			else setPending((n) => n + 1);
			function finish(save) {
				clearTimeout(timer);
				timers.current.delete(id);
				setPending((n) => n - 1);
				if (save) keep(id);
			}
			const timer = setTimeout(() => finish(true), 500);
			timers.current.set(id, {
				timer,
				finish
			});
		};
		function add() {
			const b = box.current.getBoundingClientRect();
			forget(setAt, "new");
			forget(setWords, "new");
			setFresh({
				id: "new",
				who: "You",
				text: "",
				x: Math.round((b.width / 2 - view.x) / view.z - NOTE / 2),
				y: Math.round((b.height / 2 - view.y) / view.z - 60)
			});
		}
		(0, react.useEffect)(() => {
			if (fresh) box.current.querySelector("[data-note=\"new\"] textarea")?.focus({ preventScroll: true });
		}, [fresh]);
		function drop(id, back) {
			tell(p.onDrop?.(id), back, () => {
				timers.current.get(id)?.finish(false);
				writes.current.delete(id);
				forget(setFailed, id);
			});
		}
		const write = (n) => () => {
			setEditing(false);
			const t = text(n), id = n.id, isNew = id === "new", r = now.current.rects[id];
			forget(setFailed, id);
			if (isNew && !t.trim()) {
				writes.current.delete(id);
				return setFresh(null);
			}
			if (t === n.text) return forget(setWords, id);
			if (!t.trim()) return drop(id, () => forget(setWords, id));
			const edit = Symbol();
			writes.current.set(id, edit);
			function finish(saved) {
				if (writes.current.get(id) !== edit) return;
				writes.current.delete(id);
				if (!saved) setFailed((o) => ({
					...o,
					[id]: true
				}));
				else if (isNew) setFresh(null);
			}
			tell(p.onNote?.({
				id: isNew ? null : id,
				text: t,
				x: r.x,
				y: r.y
			}), () => finish(false), () => finish(true));
		};
		function named(id) {
			const s = screens.find((x) => x.id === id), n = notes.find((x) => x.id === id);
			return s ? s.title : n ? `the note “${n.text}”` : id;
		}
		function spot(id) {
			const r = rects[id];
			return {
				left: r.x,
				top: r.y,
				width: r.w,
				height: r.h
			};
		}
		const arrows = p.arrows || [];
		return /* @__PURE__ */ jsxs("section", {
			ref: box,
			"data-slot": "in-canvas",
			"data-picking": p.picking || void 0,
			className: cx(LOOK, p.className),
			"aria-label": p.label || "Board",
			onPointerDown: (e) => {
				if (e.target.closest("[data-slot=in-canvas-tools], [data-slot=in-canvas-screen], [data-slot=in-canvas-note]")) return;
				p.onPick?.(null);
				const v = view;
				drag(e, (dx, dy) => setEye({
					z: v.z,
					x: v.x + dx,
					y: v.y + dy
				}));
			},
			children: [
				/* @__PURE__ */ jsxs("div", {
					"data-slot": "in-canvas-plane",
					className: "in-canvas-plane absolute top-0 left-0 size-0 origin-top-left",
					style: {
						"--z": view.z,
						transform: `translate(${view.x}px,${view.y}px) scale(${view.z})`,
						visibility: eye ? void 0 : "hidden"
					},
					children: [
						/* @__PURE__ */ jsx("svg", {
							"aria-hidden": true,
							width: 1,
							height: 1,
							"data-slot": "in-canvas-arrows",
							className: "in-canvas-arrows pointer-events-none absolute overflow-visible fill-none stroke-in-edge",
							children: arrows.map((a, i) => arrow(rects[a[0]], rects[a[1]], i))
						}),
						screens.map((s) => /* @__PURE__ */ jsxs("div", {
							"data-slot": "in-canvas-screen",
							"data-on": p.picked === s.id || void 0,
							className: "in-canvas-screen absolute bg-in-ground",
							style: spot(s.id),
							onPointerDown: hold(s.id),
							children: [/* @__PURE__ */ jsx("button", {
								type: "button",
								"data-slot": "in-canvas-title",
								className: TITLE,
								"aria-pressed": p.picked === s.id,
								onKeyDown: keys(s.id),
								onClick: () => p.onPick?.(s.id),
								children: s.title
							}), /* @__PURE__ */ jsx(Screen, {
								title: s.title,
								src: s.src,
								picking: p.picking,
								keep: p.keep === s.id,
								wider: p.wider,
								z: view.z,
								onWheel: rolled(s.id),
								onPiece: (x) => p.onPiece?.(s.id, x)
							})]
						}, s.id)),
						notes.map((n) => /* @__PURE__ */ jsxs("div", {
							"data-note": n.id,
							"data-slot": "in-canvas-note",
							"data-on": p.picked === n.id || void 0,
							className: NOTE_LOOK,
							style: spot(n.id),
							children: [/* @__PURE__ */ jsxs("div", {
								"data-slot": "in-canvas-note-top",
								className: "in-canvas-note-top flex min-h-in-8 items-center justify-between pr-in-1 pl-in-3 text-in-tiny font-semibold",
								onPointerDown: hold(n.id),
								children: [/* @__PURE__ */ jsx("button", {
									type: "button",
									"data-slot": "in-canvas-who",
									className: "flex-1 cursor-[inherit]",
									"aria-label": `Note by ${n.who}`,
									"aria-pressed": p.picked === n.id,
									onKeyDown: keys(n.id),
									onClick: () => p.onPick?.(n.id),
									children: n.who
								}), !still && n.id !== "new" && /* @__PURE__ */ jsx("button", {
									type: "button",
									"data-slot": "in-canvas-drop",
									className: DROP,
									"aria-label": "Take this note away",
									onPointerDown: (e) => e.stopPropagation(),
									onClick: () => drop(n.id),
									children: /* @__PURE__ */ jsx(Icon, {
										name: "x",
										size: 14
									})
								})]
							}), /* @__PURE__ */ jsx("textarea", {
								"data-slot": "in-canvas-words",
								className: WORDS$1,
								"aria-label": "Note",
								placeholder: "Write a note",
								readOnly: still && n.id !== "new" && words[n.id] === void 0,
								value: text(n),
								onFocus: () => {
									setEditing(true);
									if (n.id !== "new") p.onPick?.(n.id);
								},
								onChange: (e) => {
									const t = e.target.value;
									setWords((o) => ({
										...o,
										[n.id]: t
									}));
								},
								onBlur: write(n),
								onKeyDown: (e) => {
									if (e.key === "Escape") {
										e.preventDefault();
										e.stopPropagation();
										e.currentTarget.blur();
									}
								}
							})]
						}, n.id))
					]
				}),
				arrows.length > 0 && /* @__PURE__ */ jsx("ul", {
					"data-slot": "in-heard",
					className: "in-heard sr-only",
					"aria-label": "Arrows",
					children: arrows.map((a, i) => /* @__PURE__ */ jsx("li", {
						"data-slot": "in-canvas-way",
						children: `From ${named(a[0])} to ${named(a[1])}`
					}, i))
				}),
				/* @__PURE__ */ jsxs("div", {
					"data-slot": "in-canvas-tools",
					className: TOOLS,
					children: [
						/* @__PURE__ */ jsx(IconButton, {
							icon: "minus",
							label: "Smaller",
							onClick: () => zoom(.8)
						}),
						/* @__PURE__ */ jsx("span", {
							"data-slot": "in-canvas-size",
							className: SIZE,
							children: `${Math.round(view.z * 100)}%`
						}),
						/* @__PURE__ */ jsx(IconButton, {
							icon: "plus",
							label: "Larger",
							onClick: () => zoom(1.25)
						}),
						/* @__PURE__ */ jsx(IconButton, {
							icon: "rotate-ccw",
							label: "Reset the view",
							onClick: fit
						}),
						!still && /* @__PURE__ */ jsx(IconButton, {
							icon: "sticky-note",
							label: "Add a note",
							onClick: add
						}),
						p.tools
					]
				})
			]
		});
	}
	// src/lib/editor.ts
	var ZERO = "​";
	var words = (t) => t.split(ZERO).join("");
	function make(tag, kids = []) {
		const e = document.createElement(tag);
		e.append(...kids);
		return e;
	}
	function kids(n) {
		return [...n.childNodes];
	}
	function bare(n) {
		return words(n.textContent).trim() === "";
	}
	var isText = (n) => n?.nodeType === 3;
	/** A part without words still needs a line to write on. */
	function fill(n) {
		if (bare(n) && !n.querySelector("br, li, table, hr") && !/^(HR|TABLE|UL|OL)$/.test(n.tagName)) n.append(make("br"));
		return n;
	}
	/** These parts as they are on the page. */
	function drawn(blocks) {
		const d = make("div"), root = (0, react_dom_client.createRoot)(d);
		(0, react_dom.flushSync)(() => root.render(blocks.map((b) => b.view)));
		const out = kids(d).map((n) => n.cloneNode(true));
		root.unmount();
		return out;
	}
	/** What you can do with the words on the page. It changes the page itself, and remembers how it was. */
	function editor(root, tell) {
		let past = [], next = [], typed = 0;
		const was = /* @__PURE__ */ new Map();
		const sel = () => getSelection();
		function range() {
			const s = sel();
			return s.rangeCount && root.contains(s.getRangeAt(0).commonAncestorContainer) ? s.getRangeAt(0) : null;
		}
		function put(node, at = 0) {
			sel().collapse(node, at);
		}
		function toEnd(n) {
			const w = document.createTreeWalker(n, 4);
			let t = null;
			while (w.nextNode()) t = w.currentNode;
			if (t) put(t, t.length - (t.parentElement.closest("pre") && /\n$/.test(t.data) ? 1 : 0));
			else toStart(n);
		}
		function toStart(n) {
			while (n.firstChild && n.firstChild.nodeType === 1 && n.firstChild.localName !== "br") n = n.firstChild;
			put(isText(n.firstChild) ? n.firstChild : n, 0);
		}
		function top(n) {
			while (n && n.parentNode !== root) n = n.parentNode;
			return n;
		}
		/** The line that this stands in: a cell, code, an item, a paragraph or a title. */
		function unit(n) {
			const e = n.nodeType === 1 ? n : n.parentElement, find = (q) => {
				const x = e?.closest(q);
				return x && x !== root && root.contains(x) ? x : null;
			};
			const cell = find("td, th, pre");
			if (cell) return cell;
			const p = find("p, h1, h2, h3, h4, h5, h6"), li = find("li");
			if (li && (!p || !li.contains(p) || li.firstElementChild === p)) return li;
			return p || top(n) || root.firstElementChild;
		}
		/** A caret that stands between two lines goes to the one that follows, or to the end of the last. */
		function settle() {
			const r = range();
			if (!r || !r.collapsed || r.startContainer !== root) return;
			const n = root.childNodes[r.startOffset];
			if (n) toStart(n);
			else if (root.lastChild) toEnd(root.lastChild);
		}
		/** Only the words of an item, without the list under it. */
		function own(u) {
			const r = document.createRange();
			r.selectNodeContents(u);
			if (u.localName === "li") {
				const sub = u.querySelector("ul, ol, pre, blockquote");
				if (sub) r.setEndBefore(sub);
			}
			return r;
		}
		function empty(u) {
			return words(own(u).toString()).trim() === "";
		}
		function before(u) {
			const r = range(), a = own(u);
			a.setEnd(r.startContainer, r.startOffset);
			return words(a.toString());
		}
		function after(u) {
			const r = range(), a = own(u);
			a.setStart(r.endContainer, r.endOffset);
			return words(a.toString());
		}
		function path(n) {
			const out = [];
			while (n !== root) {
				out.unshift(kids(n.parentNode).indexOf(n));
				n = n.parentNode;
			}
			return out;
		}
		function now() {
			const r = range();
			return {
				nodes: kids(root).map((n) => {
					const c = n.cloneNode(true);
					if (was.has(n)) was.set(c, was.get(n));
					return c;
				}),
				at: r && [path(r.startContainer), r.startOffset]
			};
		}
		/** Remembers how it is. Typing that goes on is one step. */
		function snap(kind) {
			const t = Date.now();
			if (kind === "type" && t - typed < 800) {
				typed = t;
				return;
			}
			typed = kind === "type" ? t : 0;
			past.push(now());
			if (past.length > 100) past.shift();
			next = [];
		}
		function back(from, onto) {
			const s = from.pop();
			if (!s) return;
			onto.push(now());
			typed = 0;
			root.replaceChildren(...s.nodes);
			if (s.at) {
				const n = s.at[0].reduce((n, i) => n?.childNodes[i], root);
				if (n) put(n, Math.min(s.at[1], isText(n) ? n.length : n.childNodes.length));
			}
			tell();
		}
		/** Changes the page and keeps the caret where it was, when that is still there. */
		function calm(change) {
			const r = range(), n = r?.startContainer, o = r?.startOffset, m = r?.endContainer, q = r?.endOffset;
			change();
			if (n && m && n !== root && isText(n) && root.contains(n) && root.contains(m)) sel().setBaseAndExtent(n, Math.min(o, n.length), m, Math.min(q, isText(m) ? m.length : m.childNodes.length));
		}
		function rename(e, tag) {
			const n = make(tag, kids(e));
			if (was.has(e)) was.set(n, was.get(e));
			e.replaceWith(n);
			return n;
		}
		/** What a browser leaves behind while you type and delete. */
		function tidy() {
			const each = (q, f) => root.querySelectorAll(q).forEach(f);
			calm(() => {
				each("span, font", (e) => e.replaceWith(...kids(e)));
				each("[style]", (e) => e.removeAttribute("style"));
				each("b", (e) => {
					rename(e, "strong");
				});
				each("i", (e) => {
					rename(e, "em");
				});
				each("ul, ol", (e) => {
					if (!e.querySelector("li")) e.remove();
				});
				each("blockquote", (e) => {
					if (!e.children.length) {
						if (bare(e)) e.remove();
						else e.replaceChildren(make("p", kids(e)));
					}
				});
				kids(root).forEach((n) => {
					if (isText(n) && !n.data.trim()) n.remove();
					else if (isText(n) || /^(BR|STRONG|EM|S|CODE|A)$/.test(n.tagName)) {
						const p = make("p");
						n.replaceWith(p);
						p.append(n);
					} else if (n.localName === "div" && !n.querySelector("table")) rename(n, "p");
				});
				if (!root.firstChild) {
					const p = make("p");
					root.append(fill(p));
					put(p, 0);
				}
				each("p, h2, h3, h4, h5, h6, li, td, th", fill);
			});
		}
		function texts(r) {
			const w = document.createTreeWalker(root, 4), out = [];
			let n;
			while (n = w.nextNode()) if (r.intersectsNode(n) && !(n === r.endContainer && !r.endOffset) && !(n === r.startContainer && r.startOffset === n.length) && n.data.trim() && !n.parentElement.closest("pre")) out.push(n);
			return out;
		}
		function within(n, tag) {
			const e = (n.nodeType === 1 ? n : n.parentElement).closest(tag);
			return e && e !== root && root.contains(e) ? e : null;
		}
		function has(tag, r = range()) {
			if (!r) return false;
			if (r.collapsed) return !!within(r.startContainer, tag);
			const t = texts(r);
			return t.length > 0 && t.every((n) => within(n, tag));
		}
		/** Cuts an element around a node, so that the node stands in one of its own, and takes that one away. */
		function free(n, e) {
			for (let one = n, up = n.parentNode;; one = up, up = one.parentNode) {
				const tail = up.cloneNode(false), head = up.cloneNode(false);
				while (one.nextSibling) tail.append(one.nextSibling);
				while (up.firstChild !== one) head.append(up.firstChild);
				if (head.childNodes.length) up.before(head);
				if (tail.childNodes.length) up.after(tail);
				if (up === e) return up.replaceWith(one);
			}
		}
		function join(tag) {
			root.querySelectorAll(tag).forEach((x) => {
				let n;
				while ((n = x.nextSibling) && n.nodeType === 1 && n.localName === x.localName && n.getAttribute("href") === x.getAttribute("href")) {
					x.append(...kids(n));
					n.remove();
				}
			});
		}
		function link(e, href) {
			const a = e;
			a.href = href;
			a.target = "_blank";
			a.rel = "noopener noreferrer";
		}
		function form(tag, href) {
			const r = range();
			if (!r || within(r.startContainer, "pre")) return;
			snap();
			if (r.collapsed) {
				const e = within(r.startContainer, tag), t = document.createTextNode(ZERO);
				if (e) e.after(t);
				else r.insertNode(tag === "a" ? t : make(tag, [t]));
				put(t, 1);
				return tell();
			}
			const s = r.startContainer, m = r.endContainer;
			if (isText(m) && r.endOffset < m.length) m.splitText(r.endOffset);
			if (isText(s) && r.startOffset) {
				const same = s === m, cut = s.splitText(r.startOffset);
				if (same) r.setEnd(cut, cut.length);
				r.setStart(cut, 0);
			}
			const list = texts(r), all = list.every((n) => within(n, tag));
			if (!list.length) return;
			list.forEach((n) => {
				let e;
				while ((all || tag === "a") && (e = within(n, tag))) free(n, e);
				if (tag === "a" ? href : !all && !within(n, tag)) {
					const x = make(tag);
					if (href) link(x, href);
					n.replaceWith(x);
					x.append(n);
				}
			});
			join(tag);
			const z = list[list.length - 1];
			sel().setBaseAndExtent(list[0], 0, z, z.length);
			tell();
		}
		/** Takes an item out of its list. What it holds beside its words comes after it. */
		function out(li) {
			const list = li.parentNode, p = make("p"), rest = [], tail = list.cloneNode(false);
			kids(li).forEach((n) => {
				if (n.nodeType === 1 && /^(UL|OL|PRE|BLOCKQUOTE)$/.test(n.tagName)) rest.push(n);
				else if (n.localName === "p" && !rest.length) p.append(...kids(n));
				else if (rest.length) rest.push(n);
				else p.append(n);
			});
			while (li.nextSibling) tail.append(li.nextSibling);
			if (tail.children.length) list.after(tail);
			list.after(p, ...rest);
			li.remove();
			if (!list.children.length) list.remove();
			tail.removeAttribute("start");
			return fill(p);
		}
		function less(li) {
			const list = li.parentNode, up = list.parentNode;
			if (up.localName !== "li") return false;
			if (li.nextSibling) {
				const sub = list.cloneNode(false);
				while (li.nextSibling) sub.append(li.nextSibling);
				li.append(sub);
			}
			up.after(li);
			if (!list.children.length) list.remove();
			return true;
		}
		function more(li) {
			const prev = li.previousElementSibling;
			if (!prev) return false;
			let sub = prev.lastElementChild;
			if (!sub || !/^(UL|OL)$/.test(sub.tagName)) {
				sub = li.parentNode.cloneNode(false);
				sub.removeAttribute("start");
				prev.append(sub);
			}
			sub.append(li);
			return true;
		}
		/** A line as a paragraph that stands by itself. */
		function alone(u) {
			if (u.localName === "li") {
				while (u.parentNode.parentNode !== root && less(u));
				u = out(u);
			}
			if (u.localName === "pre") {
				const q = make("p", u.textContent.replace(/\n$/, "").split("\n").flatMap((l, i) => [...i ? [make("br")] : [], document.createTextNode(l)]));
				if (was.has(u)) was.set(q, was.get(u));
				u.replaceWith(q);
				u = q;
			} else if (u.localName !== "p") u = rename(u, "p");
			const quote = u.parentNode;
			if (quote !== root && quote.localName === "blockquote") {
				const tail = quote.cloneNode(false);
				while (u.nextSibling) tail.append(u.nextSibling);
				quote.after(u);
				if (tail.children.length) u.after(tail);
				if (!quote.children.length) quote.remove();
			}
			return fill(u);
		}
		/** Lists of one kind beside each other are one. */
		function merge(list) {
			[list.previousElementSibling, list.nextElementSibling].forEach((o, i) => {
				if (!o || o.localName !== list.localName) return;
				if (i) {
					list.append(...kids(o));
					o.remove();
				} else {
					o.append(...kids(list));
					list.remove();
					list = o;
				}
			});
		}
		function turn(tag, u = null, start) {
			u ||= unit(range().startContainer);
			if (!u || /^T[DH]$/.test(u.tagName) || !/^(LI|P|H[1-6]|PRE)$/.test(u.tagName)) return;
			const line = u;
			calm(() => {
				const p = alone(line), blank = empty(p);
				let end = p;
				if (/^h\d$/.test(tag)) end = rename(p, tag);
				else if (tag === "ul" || tag === "ol") {
					const li = make("li", kids(p)), list = make(tag, [li]);
					if (start > 1) list.setAttribute("start", String(start));
					p.replaceWith(list);
					merge(list);
					end = li;
				} else if (tag === "blockquote") {
					const q = make("blockquote");
					p.replaceWith(q);
					q.append(p);
				} else if (tag === "pre") {
					p.querySelectorAll("br").forEach((b) => b.replaceWith("\n"));
					const t = document.createTextNode(`${words(p.textContent).replace(/\n*$/, "")}\n`);
					p.replaceWith(make("pre", [make("code", [t])]));
					put(t, t.length - 1);
					return;
				} else if (tag === "hr") {
					const it = make("hr");
					if (blank) {
						p.before(it);
						put(p, 0);
					} else {
						p.after(it);
						const n = fill(make("p"));
						it.after(n);
						put(n, 0);
					}
					return;
				} else if (tag === "table") {
					const row = (c) => make("tr", [
						0,
						1,
						2
					].map(() => fill(make(c)))), table = make("table", [make("thead", [row("th")]), make("tbody", [row("td"), row("td")])]), it = make("div", [table]);
					it.className = it.dataset.slot = "in-table-wrap";
					table.className = table.dataset.slot = "in-table";
					if (blank) p.before(it);
					else p.after(it);
					if (blank && p.nextSibling) p.remove();
					put(it.querySelector("th"), 0);
					return;
				}
				fill(end);
				if (blank) put(end, 0);
			});
		}
		function enter() {
			settle();
			let r = range();
			if (!r.collapsed) {
				document.execCommand("delete");
				tidy();
				settle();
				r = range();
			}
			let u = unit(r.startContainer);
			const tag = u.localName;
			if (tag === "pre") {
				if (/\n$/.test(before(u)) && !after(u).trim()) {
					const code = u.querySelector("code") || u;
					code.textContent = `${code.textContent.replace(/\n+$/, "")}\n`;
					const n = fill(make("p"));
					u.after(n);
					return put(n, 0);
				}
				return type("\n");
			}
			if (tag === "td" || tag === "th") return down(u);
			if (!/^(li|p|h\d)$/.test(tag)) return;
			if (empty(u) && tag === "li" && !u.querySelector("ul, ol")) {
				if (!less(u)) u = out(u);
				return put(u, 0);
			}
			if (empty(u) && u.parentNode.localName === "blockquote") return put(alone(u), 0);
			if (/^h/.test(tag) && !before(u) && !empty(u)) {
				u.before(fill(make("p")));
				return;
			}
			const t = document.createRange();
			t.selectNodeContents(u);
			t.setStart(r.startContainer, r.startOffset);
			const two = make(/^h/.test(tag) && !after(u).trim() ? "p" : tag);
			two.append(t.extractContents());
			two.querySelectorAll("strong, em, s, code, a, p").forEach((e) => {
				if (!e.textContent) e.remove();
			});
			u.after(two);
			fill(u);
			fill(two);
			if (tag === "li" && !two.firstChild) fill(two);
			toStart(two);
			near(two);
		}
		function type(t) {
			const r = range();
			r.deleteContents();
			let n = r.startContainer;
			const code = within(n, "pre") && (within(n, "code") || within(n, "pre"));
			if (!isText(n)) {
				const x = document.createTextNode("");
				r.insertNode(x);
				n = x;
				r.setStart(n, 0);
			}
			const at = r.startOffset;
			n.insertData(at, t);
			put(n, at + t.length);
			if (code && !after(code)) code.append("\n");
		}
		function near(n) {
			n.scrollIntoView({ block: "nearest" });
		}
		/** The cell under this one. After the last one you are out of the table. */
		function down(cell) {
			const c = cell, r = c.closest("table").rows[c.parentNode.rowIndex + 1];
			if (r) return toEnd(r.cells[c.cellIndex]);
			leave(top(c));
		}
		function leave(block) {
			let n = block.nextElementSibling;
			if (!n) {
				n = fill(make("p"));
				block.after(n);
			}
			toStart(n);
		}
		/** Backspace where a line begins. False when there is nothing special to do. */
		function erase() {
			const r = range();
			if (!r.collapsed) return false;
			let u = unit(r.startContainer);
			const tag = u.localName;
			if (/^t[dh]$/.test(tag)) return !before(u);
			if (before(u)) return false;
			if (tag === "li") {
				if (!less(u)) u = out(u);
				toStart(u);
				return true;
			}
			if (tag !== "p" || u.parentNode.localName === "blockquote" && !u.previousElementSibling) {
				toStart(alone(u));
				return true;
			}
			let prev = u.previousElementSibling;
			if (!prev) return u.parentNode === root;
			if (prev.localName === "hr") {
				prev.remove();
				return true;
			}
			if (/^(PRE|DIV)$/.test(prev.tagName)) {
				if (empty(u)) {
					u.remove();
					toEnd(prev.localName === "pre" ? prev.querySelector("code") || prev : prev.querySelector("tr:last-child td:last-child, tr:last-child th:last-child") || prev);
				}
				return true;
			}
			while (/^(UL|OL|BLOCKQUOTE)$/.test(prev.tagName) || prev.localName === "li" && prev.lastElementChild && /^(UL|OL|P)$/.test(prev.lastElementChild.tagName)) prev = prev.lastElementChild;
			if (prev.lastChild?.localName === "br") prev.lastChild.remove();
			const seam = document.createTextNode(ZERO);
			prev.append(seam);
			if (!empty(u)) prev.append(...kids(u));
			u.remove();
			put(seam, 1);
			return true;
		}
		/** What a line begins with may be a sign for something. */
		function begun(u, t, data) {
			const m = data === " " && /^(#{1,3}|[-*+]|\d{1,4}[.)]|>)\s$/.exec(t);
			if (m) {
				const s = m[1];
				return s[0] === "#" ? [`h${s.length + 1}`] : s === ">" ? ["blockquote"] : /\d/.test(s) ? ["ol", parseInt(s, 10)] : ["ul"];
			}
			return t === "```" ? ["pre"] : t === "---" && !empty(u) && !after(u) ? ["hr"] : null;
		}
		/** What you typed may be a sign for something: `# `, `- `, `**bold**`. */
		function sign(data) {
			const r = range();
			if (!r || !r.collapsed || !isText(r.startContainer)) return;
			const n = r.startContainer, u = unit(n), at = r.startOffset;
			if (within(n, "code") || within(n, "pre")) return;
			const to = u.localName === "p" && u.parentNode === root && !u.querySelector("br + *") ? begun(u, before(u), data) : null;
			if (to) {
				snap();
				const a = own(u);
				a.setEnd(n, at);
				a.deleteContents();
				fill(u);
				if (empty(u)) put(u, 0);
				else toStart(u);
				return turn(to[0], u, to[1]);
			}
			const left = n.data.slice(0, at);
			(SIGNS[data] || []).some(([find, tag, single]) => {
				const m = find.exec(left);
				if (!m || single && left.slice(0, at - m[1].length - 2).slice(-1) === data) return false;
				snap();
				const size = single ? m[1].length + 2 : m[0].length, mid = n.splitText(at - size), rest = mid.splitText(size), e = make(tag, [m[1]]);
				if (m[2]) link(e, m[2]);
				mid.replaceWith(e);
				rest.insertData(0, ZERO);
				put(rest, 1);
				return true;
			});
		}
		function paste(text, read) {
			settle();
			let r = range();
			if (!r || !text) return;
			snap();
			let u = unit(r.startContainer);
			const url = /^https?:\/\/\S+$/.test(text.trim()) && text.trim();
			if (url && !r.collapsed && !within(r.startContainer, "pre")) {
				past.pop();
				return form("a", url);
			}
			if (!r.collapsed) {
				document.execCommand("delete");
				tidy();
				settle();
				r = range();
				u = unit(r.startContainer);
			}
			if (u.localName === "pre" || within(r.startContainer, "code")) {
				type(u.localName === "pre" ? text.replace(/\r\n?/g, "\n") : text.replace(/\s+/g, " "));
				return tell();
			}
			const all = drawn(read(text)), cell = /^t[dh]$/.test(u.localName);
			if (!all.length) {
				type(/\n/.test(text) ? " " : text);
				return tell();
			}
			if (cell || all.length === 1 && all[0].localName === "p") {
				const bits = cell ? [document.createTextNode(text.trim().replace(/\s+/g, " "))] : kids(all[0]), end = document.createTextNode(ZERO), f = document.createDocumentFragment();
				if (!cell && /^[ \t]/.test(text)) f.append(" ");
				f.append(...bits);
				if (!cell && /[ \t]$/.test(text)) f.append(" ");
				f.append(end);
				r.insertNode(f);
				put(end, 1);
			} else {
				const here = top(u);
				if (after(u).trim() && here === u) {
					enter();
					u.after(...all);
				} else here.after(...all);
				if (here === u && empty(u)) u.remove();
				toEnd(all[all.length - 1]);
			}
			tidy();
			tell();
		}
		/** What is marked, or nothing inside code. */
		function clip() {
			const r = range();
			return unit(r.startContainer).localName === "pre" ? null : make("div", [r.cloneContents()]);
		}
		return {
			snap,
			settle,
			tidy,
			turn,
			form,
			has,
			within,
			unit,
			top,
			before,
			after,
			empty,
			enter,
			erase,
			sign,
			paste,
			more,
			less,
			leave,
			type,
			range,
			put,
			toStart,
			toEnd,
			clip,
			was,
			fill,
			undo() {
				back(past, next);
			},
			redo() {
				back(next, past);
			}
		};
	}
	/** For the last letter typed: what to look for before it, and the form it gives. The third says that its sign is a single one. */
	var SIGNS = {
		"*": [[/\*\*([^\s*](?:[^*]*[^\s*])?)\*\*$/, "strong"], [
			/(?:^|[^*])\*([^\s*](?:[^*]*[^\s*])?)\*$/,
			"em",
			true
		]],
		"_": [[/__([^\s_](?:[^_]*[^\s_])?)__$/, "strong"], [
			/(?:^|[^\w_])_([^\s_](?:[^_]*[^\s_])?)_$/,
			"em",
			true
		]],
		"`": [[/`([^`]+)`$/, "code"]],
		"~": [[/~~([^\s~](?:[^~]*[^\s~])?)~~$/, "s"]],
		")": [[/\[([^\[\]]+)\]\((https?:\/\/[^\s()]+)\)$/, "a"]]
	};
	// src/ui/document.tsx
	var WORDS = "in-doc-words relative mx-auto box-content max-w-[calc(var(--prose)*35)] px-in-6 pt-in-6 pb-in-12 max-md:px-in-4";
	var HANDLE = "h-in-6 w-[calc(var(--unit)*5)] cursor-grab touch-none text-in-ink-faint part-hover:text-in-ink";
	var BAR = "in-doc-bar fixed z-11 flex w-max cursor-default items-center gap-in-0.5 rounded-in-md border border-in-raised-edge bg-in-raised p-in-1 shadow-in-md";
	var MARKED = "part-aria-pressed:bg-in-fill part-aria-pressed:text-in-active-ink";
	var ADDRESS = "w-[calc(var(--unit)*64)] max-w-[60vw] border-0 bg-transparent px-in-2 py-0 outline-none placeholder:text-in-ink-faint placeholder:opacity-100";
	var SLASH = "in-doc-slash fixed z-11 w-[calc(var(--unit)*56)] cursor-default";
	var TURNS = [
		[
			"p",
			"Text",
			"type"
		],
		[
			"h2",
			"Large title",
			"heading",
			"heading 1"
		],
		[
			"h3",
			"Title",
			"heading",
			"heading 2"
		],
		[
			"h4",
			"Small title",
			"heading",
			"heading 3"
		],
		[
			"ul",
			"List",
			"list",
			"bullets"
		],
		[
			"ol",
			"Numbered list",
			"list-ordered",
			"1."
		],
		[
			"blockquote",
			"Quote",
			"text-quote",
			">"
		],
		[
			"pre",
			"Code",
			"code",
			"```"
		],
		[
			"table",
			"Table",
			"table",
			"rows columns"
		],
		[
			"hr",
			"Line",
			"minus",
			"divider ---"
		]
	];
	/** The last one is its key. */
	var FORMS = [
		[
			"strong",
			"Bold",
			"bold",
			"b"
		],
		[
			"em",
			"Italic",
			"italic",
			"i"
		],
		[
			"s",
			"Strike out",
			"strikethrough"
		],
		[
			"code",
			"Code",
			"code",
			"e"
		],
		[
			"a",
			"Link",
			"link-2",
			"k"
		]
	];
	function spot(n, at) {
		const c = document.createRange();
		c.setStart(n, at);
		c.setEnd(n, at + 1);
		const b = c.getBoundingClientRect();
		return {
			x: b.left,
			y: b.bottom,
			over: b.top
		};
	}
	function light(range) {
		if (!window.CSS || !CSS.highlights || !window.Highlight) return;
		if (range) CSS.highlights.set("in-chosen", new Highlight(range));
		else CSS.highlights.delete("in-chosen");
	}
	/** For a text without words. It is made without tags, as those in the words are Markdown's to style and not this part's. */
	var EMPTY = (0, react.createElement)("p", null, (0, react.createElement)("br"));
	/** React draws the words once and then leaves them to you. */
	var Sheet = (0, react.memo)(function Sheet({ at, blocks }) {
		return /* @__PURE__ */ jsx("div", {
			ref: at,
			"data-slot": "in-doc-md",
			className: cx(MD, "in-doc-md max-w-none outline-none"),
			children: blocks.length ? blocks.map((b) => b.view) : EMPTY
		});
	}, () => true);
	/** Words that you read and write in the same place: what you type looks at once as it will be read, and nothing moves because you began. */
	function Document(p) {
		const sheet = (0, react.useRef)(null), box = (0, react.useRef)(null), ed = (0, react.useRef)(null), id = (0, react.useId)();
		const base = (0, react.useRef)(null), last = (0, react.useRef)(null), given = (0, react.useRef)(null);
		const [bar, setBar] = (0, react.useState)(null), [slash, setSlash] = (0, react.useState)(null), [grip, setGrip] = (0, react.useState)(null), [url, setUrl] = (0, react.useState)(null), [drop, setDrop] = (0, react.useState)(null);
		const late = (0, react.useRef)(0), held = (0, react.useRef)(null), press = (0, react.useRef)(false), now = (0, react.useRef)(p);
		now.current = p;
		const other = given.current !== p.text;
		given.current = p.text;
		if (other && last.current !== p.text) {
			clearTimeout(late.current);
			late.current = 0;
			last.current = p.text;
			base.current = {
				text: p.text,
				blocks: p.read(p.text),
				n: base.current ? base.current.n + 1 : 0
			};
		}
		const { n: gen, blocks } = base.current, live = !!p.edits && !p.picking, menu = slash ? TURNS.filter((t) => `${t[1]} ${t[3] || ""}`.toLowerCase().includes(slash.q)) : [];
		const state = (0, react.useRef)({
			slash,
			live,
			url
		});
		state.current = {
			slash,
			live,
			url
		};
		function mark(n) {
			sheet.current?.querySelector(":scope > [data-on]")?.removeAttribute("data-on");
			n?.setAttribute("data-on", "");
		}
		/** One part as text: as it was written, when nobody changed it. */
		function part(n) {
			const i = ed.current.was.get(n), b = i && base.current.blocks[i.at];
			return b && i.html === n.innerHTML && i.tag === n.localName ? b.text : now.current.write(n);
		}
		function flush() {
			if (!late.current) return;
			clearTimeout(late.current);
			late.current = 0;
			if (!sheet.current) return;
			const used = /* @__PURE__ */ new Set(), out = kids(sheet.current).filter((n) => n.nodeType === 1).map((n) => {
				const i = ed.current.was.get(n), twice = i && used.has(i.at);
				if (i) used.add(i.at);
				return {
					text: part(n),
					was: i && !twice ? i.at : -1,
					kept: !!i && i.tag === n.localName
				};
			}).filter((x) => x.text);
			const t = now.current.join(base.current.text, out);
			if (t !== last.current) {
				last.current = t;
				now.current.onChange?.(t);
			}
		}
		function tell() {
			clearTimeout(late.current);
			late.current = setTimeout(flush, 250);
		}
		(0, react.useLayoutEffect)(() => {
			const root = sheet.current, e = ed.current = editor(root, tell);
			root.querySelectorAll("pre").forEach((n) => n.removeAttribute("tabindex"));
			if (base.current.blocks.length) kids(root).forEach((n, at) => {
				e.was.set(n, {
					at,
					html: n.innerHTML,
					tag: n.localName
				});
			});
			setBar(null);
			setSlash(null);
			setGrip(null);
			return () => {
				if (late.current) flush();
			};
		}, [gen]);
		(0, react.useLayoutEffect)(() => {
			const root = sheet.current, a = live ? {
				role: "textbox",
				"aria-multiline": "true",
				"aria-label": p.label
			} : {
				role: "article",
				"aria-label": p.label
			};
			root.contentEditable = live ? "true" : "false";
			root.spellcheck = live;
			for (const k of [
				"role",
				"aria-multiline",
				"aria-label"
			]) if (a[k]) root.setAttribute(k, a[k]);
			else root.removeAttribute(k);
			if (p.picking) root.tabIndex = 0;
			else root.removeAttribute("tabindex");
			hint();
		}, [
			live,
			!!p.picking,
			gen,
			p.label
		]);
		(0, react.useEffect)(() => {
			if (p.picking) sheet.current.focus({ preventScroll: true });
		}, [p.picking]);
		(0, react.useEffect)(() => {
			if (p.begin && live) {
				sheet.current.focus({ preventScroll: true });
				ed.current.toStart(sheet.current);
			}
		}, [!!p.begin && live, gen]);
		(0, react.useEffect)(() => {
			if (!p.keep) {
				mark(null);
				light(null);
			}
		}, [p.keep]);
		(0, react.useEffect)(() => {
			const away = () => flush();
			window.addEventListener("pagehide", away);
			return () => {
				window.removeEventListener("pagehide", away);
				light(null);
			};
		}, []);
		/** An empty line says what you can do there. */
		function hint() {
			const root = sheet.current;
			if (!root) return;
			const e = ed.current, r = e?.range(), first = root.childNodes.length === 1 && root.firstElementChild;
			let u = r && document.activeElement === root ? e.unit(r.startContainer) : null;
			if (!u && first && first.localName === "p") u = first;
			root.querySelectorAll("[data-hint]").forEach((n) => {
				if (n !== u) n.removeAttribute("data-hint");
			});
			if (!u || !root.contains(u) || u === root) return;
			const says = !live ? "Nothing is written here yet" : u.localName === "p" ? "Write, or press / for more" : /^h/.test(u.localName) ? "Title" : null;
			if (says && e.empty(u)) u.setAttribute("data-hint", says);
			else u.removeAttribute("data-hint");
		}
		/** What you can do with the words that you marked. */
		function look() {
			const e = ed.current, r = e.range();
			if (press.current || state.current.url !== null) return;
			if (!r || r.collapsed || !r.toString().trim() || now.current.picking) return setBar(null);
			const a = r.getBoundingClientRect();
			if (!a.width) return setBar(null);
			setBar({
				x: a.left + a.width / 2,
				y: a.top,
				under: a.bottom,
				has: FORMS.map((f) => e.has(f[0], r)),
				code: !!e.within(r.startContainer, "pre")
			});
		}
		function did(again = true) {
			ed.current.tidy();
			tell();
			hint();
			if (again) look();
		}
		(0, react.useEffect)(() => {
			const root = sheet.current, e = ed.current, off = new AbortController(), signal = off.signal;
			function cut(x, away) {
				const r = e.range();
				if (!r || r.collapsed) return;
				const f = e.clip();
				if (!f) return;
				x.preventDefault();
				x.clipboardData.setData("text/plain", now.current.write(f).trim() || r.toString());
				if (away) {
					e.snap();
					document.execCommand("delete");
					did();
				}
			}
			root.addEventListener("beforeinput", (x) => {
				if (!state.current.live) return;
				const k = x.inputType;
				if (/^history/.test(k)) {
					x.preventDefault();
					if (k === "historyUndo") e.undo();
					else e.redo();
					return;
				}
				if (/^format|Drop$|ByDrag$/.test(k)) {
					x.preventDefault();
					return;
				}
				e.snap(/^(insertText|insertCompositionText|deleteContentBackward)$/.test(k) && e.range()?.collapsed ? "type" : "");
			}, { signal });
			root.addEventListener("input", (y) => {
				const x = y;
				if (!state.current.live) return;
				if (!x.isComposing && x.inputType === "insertText" && x.data) e.sign(x.data.slice(-1));
				e.tidy();
				tell();
				hint();
				const r = e.range(), s = state.current.slash, n = r?.startContainer;
				if (!r || !n || n.nodeType !== 3) return setSlash(null);
				const o = r.startOffset;
				if (s) {
					const q = n === s.node && n.data[s.at] === "/" && o > s.at ? n.data.slice(s.at + 1, o).toLowerCase() : null;
					setSlash(q === null || q.length > 20 ? null : {
						...s,
						q,
						i: 0
					});
				} else if (x.data === "/" && !e.within(n, "pre, code, td, th") && /(^|\s)\/$/.test(e.before(e.unit(n)))) setSlash({
					node: n,
					at: o - 1,
					q: "",
					i: 0,
					...spot(n, o - 1)
				});
			}, { signal });
			root.addEventListener("copy", (x) => cut(x, false), { signal });
			root.addEventListener("cut", (x) => {
				if (state.current.live) cut(x, true);
			}, { signal });
			root.addEventListener("paste", (x) => {
				if (!state.current.live) return;
				x.preventDefault();
				e.paste(x.clipboardData.getData("text/plain"), now.current.read);
				hint();
			}, { signal });
			for (const k of ["dragstart", "drop"]) root.addEventListener(k, (x) => x.preventDefault(), { signal });
			root.addEventListener("blur", () => {
				flush();
				hint();
			}, { signal });
			root.addEventListener("focus", hint, { signal });
			document.addEventListener("selectionchange", () => {
				const r = e.range(), s = state.current.slash;
				hint();
				look();
				if (s && (!r || r.startContainer !== s.node || r.startOffset <= s.at)) setSlash(null);
			}, { signal });
			document.addEventListener("pointerup", () => {
				press.current = false;
				setTimeout(() => {
					if (sheet.current) look();
				}, 0);
			}, { signal });
			document.addEventListener("scroll", () => {
				look();
				setSlash((s) => s && s.node.isConnected && s.at < s.node.length ? {
					...s,
					...spot(s.node, s.at)
				} : null);
			}, {
				capture: true,
				signal
			});
			return () => off.abort();
		}, [gen]);
		function take(t) {
			const s = state.current.slash, e = ed.current;
			e.snap();
			s.node.deleteData(s.at, s.q.length + 1);
			e.put(s.node, s.at);
			const u = e.unit(s.node);
			e.fill(u);
			if (e.empty(u)) e.put(u, 0);
			e.turn(t, u);
			setSlash(null);
			did();
		}
		function choose(x, stop) {
			const all = kids(sheet.current), at = all.indexOf(sheet.current.querySelector(":scope > [data-on]")), k = x.key;
			if (k === "Escape") {
				stop();
				p.onPiece?.(null);
			} else if (k === "ArrowDown" || k === "ArrowUp") {
				stop();
				pick(all[Math.max(0, Math.min(all.length - 1, at + (k === "ArrowDown" ? 1 : -1)))]);
			} else if (k === "Enter" && at >= 0) {
				stop();
				pick(all[at], true);
			}
		}
		function key(x) {
			const e = ed.current, k = x.key, s = state.current.slash, stop = () => {
				x.preventDefault();
				x.stopPropagation();
			};
			if (x.nativeEvent.isComposing) return;
			if (p.picking) return choose(x, stop);
			if (live) e.settle();
			const r = e.range();
			if (!live || !r) return;
			if (s && menu.length) {
				if (k === "ArrowDown" || k === "ArrowUp") {
					stop();
					return setSlash({
						...s,
						i: (s.i + (k === "ArrowDown" ? 1 : -1) + menu.length) % menu.length
					});
				}
				if (k === "Enter" || k === "Tab") {
					stop();
					return take(menu[s.i][0]);
				}
			}
			if (k === "Escape") {
				stop();
				if (s) setSlash(null);
				else sheet.current.blur();
				return;
			}
			if ((x.metaKey || x.ctrlKey) && !x.altKey) {
				const c = k.toLowerCase(), f = !x.shiftKey && FORMS.find((f) => f[3] === c);
				if (c === "z") {
					stop();
					if (x.shiftKey) e.redo();
					else e.undo();
					return hint();
				}
				if (c === "y") {
					stop();
					e.redo();
					return hint();
				}
				if (f) {
					stop();
					if (f[0] === "a") ask();
					else {
						e.form(f[0]);
						look();
					}
				}
				return;
			}
			const u = e.unit(r.startContainer), cell = u && /^T[DH]$/.test(u.tagName), table = cell ? u.closest("table") : null;
			if (k === "Enter" && !x.shiftKey) {
				stop();
				e.snap();
				e.enter();
				did();
			} else if (k === "Enter" && u.localName === "pre") {
				stop();
				e.snap();
				e.type("\n");
				did();
			} else if (k === "Enter" && cell) stop();
			else if (k === "Backspace" && r.collapsed) {
				e.snap("type");
				if (e.erase()) {
					stop();
					did();
				}
			} else if (k === "Tab" && table) {
				const cells = [...table.querySelectorAll("th, td")], i = cells.indexOf(u) + (x.shiftKey ? -1 : 1);
				if (i < 0) return;
				stop();
				if (cells[i]) return e.toEnd(cells[i]);
				e.snap();
				if (u.localName === "th") return e.leave(e.top(u));
				const row = u.parentNode.cloneNode(true);
				row.querySelectorAll("td, th").forEach((d) => {
					d.replaceChildren();
					e.fill(d);
				});
				table.tBodies[0].append(row);
				e.put(row.cells[0], 0);
				did();
			} else if (k === "Tab" && u.localName === "li") {
				stop();
				e.snap();
				const n = r.startContainer, o = r.startOffset;
				if (x.shiftKey ? e.less(u) : e.more(u)) {
					e.put(n, o);
					did();
				}
			} else if (k === "Tab" && u.localName === "pre" && !x.shiftKey) {
				stop();
				e.snap();
				e.type("  ");
				did();
			} else if (k === "ArrowDown" && !x.shiftKey && (u.localName === "pre" ? !e.top(u).nextElementSibling && !/\n./.test(e.after(u)) : table && u.parentNode === table.rows[table.rows.length - 1])) {
				stop();
				e.leave(e.top(u));
				hint();
			}
		}
		/** Asks for an address, for the words that you marked. */
		function ask() {
			const r = ed.current.range();
			if (!r || r.collapsed) return;
			held.current = r.cloneRange();
			light(held.current);
			const a = ed.current.within(r.startContainer, "a");
			if (!bar) {
				const b = r.getBoundingClientRect();
				setBar({
					x: b.left + b.width / 2,
					y: b.top,
					under: b.bottom,
					has: []
				});
			}
			setUrl(a ? a.href : "");
		}
		function answer(yes) {
			const r = held.current, s = getSelection();
			let to = url.trim();
			setUrl(null);
			state.current.url = null;
			light(null);
			sheet.current.focus({ preventScroll: true });
			s.removeAllRanges();
			s.addRange(r);
			if (!yes) return look();
			if (to && !/^[a-z]+:/i.test(to)) to = `https://${to}`;
			if (!to || /^https?:\/\/[^\s]+$/i.test(to)) ed.current.form("a", to);
			look();
		}
		function about() {
			const r = ed.current.range(), f = r && ed.current.clip();
			if (!r) return;
			mark(null);
			light(r.cloneRange());
			setBar(null);
			p.onPiece({
				text: (f && p.write(f) || r.toString()).trim().slice(0, 4e3),
				go: true
			});
		}
		function pick(n, go) {
			if (!n) return;
			mark(n);
			light(null);
			n.scrollIntoView({ block: "nearest" });
			p.onPiece?.({
				text: part(n).slice(0, 4e3),
				go
			});
		}
		function click(x) {
			const to = x.target, a = to.closest("a"), root = sheet.current;
			if (p.picking) {
				x.preventDefault();
				if (root.contains(to) && to !== root) pick(ed.current.top(to), true);
				return;
			}
			if (a && live && root.contains(a) && (x.metaKey || x.ctrlKey)) {
				x.preventDefault();
				window.open(a.href, "_blank", "noopener");
			}
		}
		function down(x) {
			const root = sheet.current, to = x.target;
			press.current = root.contains(to);
			if (!live || x.button || to.closest("[data-slot=in-doc-grip], [data-slot=in-menu]")) return;
			let end = root.lastElementChild;
			if (press.current || x.clientY < end.getBoundingClientRect().bottom) return;
			x.preventDefault();
			root.focus({ preventScroll: true });
			if (end.localName !== "p" || !ed.current.empty(end)) {
				end = ed.current.fill(document.createElement("p"));
				root.append(end);
			}
			ed.current.put(end, 0);
			hint();
		}
		function over(x) {
			if (!live || drop !== null || x.pointerType === "touch" || x.target.closest("[data-slot=in-doc-grip]")) return;
			const n = kids(sheet.current).find((n) => {
				const b = n.getBoundingClientRect();
				return x.clientY >= b.top - 6 && x.clientY <= b.bottom + 6;
			});
			if (n && (!grip || grip.n !== n || grip.y !== n.offsetTop)) setGrip({
				n,
				y: n.offsetTop,
				tall: n.localName === "hr" ? 0 : Math.min(n.offsetHeight, parseFloat(getComputedStyle(n).lineHeight) || 24)
			});
		}
		const act = (f) => () => {
			const n = grip.n;
			if (!n.isConnected) return;
			ed.current.snap();
			f(n);
			did(false);
			setGrip(null);
		};
		function lift(x) {
			if (x.button) return;
			const n = grip.n, from = x.clientY;
			let moved = false, to = null;
			function move(y) {
				if (!moved && Math.abs(y.clientY - from) < 5) return;
				moved = true;
				y.preventDefault();
				const all = kids(sheet.current), i = all.findIndex((o) => {
					const b = o.getBoundingClientRect();
					return y.clientY < b.top + b.height / 2;
				}), end = all[all.length - 1];
				to = i < 0 ? all.length : i;
				setDrop(i < 0 ? end.offsetTop + end.offsetHeight + 6 : all[i].offsetTop - 8);
				n.setAttribute("data-lifted", "");
			}
			function end() {
				window.removeEventListener("pointermove", move);
				window.removeEventListener("pointerup", end);
				window.removeEventListener("pointercancel", end);
				n.removeAttribute("data-lifted");
				setDrop(null);
				if (!moved) return;
				const hush = (c) => c.stopPropagation();
				window.addEventListener("click", hush, true);
				setTimeout(() => window.removeEventListener("click", hush, true), 0);
				const before = kids(sheet.current)[to] || null;
				if (before !== n && n.nextSibling !== before) {
					ed.current.snap();
					sheet.current.insertBefore(n, before);
					did(false);
				}
				setGrip(null);
			}
			window.addEventListener("pointermove", move);
			window.addEventListener("pointerup", end);
			window.addEventListener("pointercancel", end);
		}
		const items = [];
		if (grip) {
			const n = grip.n;
			if (/^(P|H[1-6]|PRE)$/.test(n.tagName)) items.push({ heading: "Turn into" }, ...TURNS.slice(0, 8).map((t) => ({
				label: t[1],
				icon: t[2],
				checked: n.localName === t[0] ? true : void 0,
				onSelect: act((n) => ed.current.turn(t[0], n))
			})), "-");
			if (p.onPiece) items.push({
				label: "Write to the agent about it",
				icon: "message-square",
				onSelect: () => pick(n, true)
			});
			items.push({
				label: "Move up",
				icon: "arrow-up",
				disabled: !n.previousElementSibling,
				onSelect: act((n) => n.previousElementSibling.before(n))
			}, {
				label: "Move down",
				icon: "arrow-down",
				disabled: !n.nextElementSibling,
				onSelect: act((n) => n.nextElementSibling.after(n))
			}, {
				label: "Take away",
				icon: "trash-2",
				danger: true,
				onSelect: act((n) => n.remove())
			});
		}
		const hold = (x) => x.preventDefault(), quiet = (x) => x.stopPropagation(), wide = bar || slash ? window.innerWidth : 0;
		let side = bar && box.current ? Math.max(0, box.current.parentNode.getBoundingClientRect().left) : 0;
		const half = url !== null ? 152 : 116;
		if (side + 2 * half > wide) side = 0;
		return /* @__PURE__ */ jsxs("div", {
			"data-slot": "in-doc",
			"data-picking": p.picking || void 0,
			className: cx("in-doc shrink-0 grow bg-in-ground", live && "cursor-text", p.className),
			onPointerDown: down,
			onPointerMove: over,
			onPointerLeave: () => {
				if (drop === null && !box.current?.querySelector("[data-slot=in-doc-grip] [aria-expanded=\"true\"]")) setGrip(null);
			},
			children: [
				/* @__PURE__ */ jsxs("div", {
					ref: box,
					"data-slot": "in-doc-words",
					className: WORDS,
					onKeyDown: key,
					onClick: click,
					children: [
						/* @__PURE__ */ jsx(Sheet, {
							at: sheet,
							blocks
						}, gen),
						live && grip && /* @__PURE__ */ jsx("div", {
							"data-slot": "in-doc-grip",
							className: "in-doc-grip absolute left-0 flex w-in-6 items-center justify-center",
							style: {
								top: grip.y,
								height: Math.max(grip.tall, 20)
							},
							onPointerDownCapture: (x) => {
								const t = x.target;
								if (t.closest("button") && !t.closest("[data-slot=in-menu]")) lift(x);
							},
							onKeyDown: quiet,
							children: /* @__PURE__ */ jsx(Menu, {
								label: "This part",
								trigger: /* @__PURE__ */ jsx(IconButton, {
									icon: "grip-vertical",
									label: "Move this part, or press for more",
									className: HANDLE
								}),
								items
							})
						}),
						drop !== null && /* @__PURE__ */ jsx("div", {
							"data-slot": "in-doc-drop",
							className: "pointer-events-none absolute inset-x-in-6 h-in-0.5 bg-in-active",
							style: { top: drop }
						})
					]
				}),
				bar && /* @__PURE__ */ jsx("div", {
					role: "toolbar",
					"aria-label": "What you marked",
					"data-slot": "in-doc-bar",
					className: cx(BAR, bar.y > 60 ? "transform-[translate(-50%,-100%)]" : "transform-[translateX(-50%)]"),
					style: {
						left: Math.max(side + half, Math.min(bar.x, wide - half)),
						top: bar.y > 60 ? bar.y - 8 : bar.under + 8
					},
					onPointerDown: quiet,
					onKeyDown: quiet,
					children: url !== null ? /* @__PURE__ */ jsxs("form", {
						"data-slot": "in-doc-link",
						className: "flex",
						onSubmit: (x) => {
							x.preventDefault();
							answer(true);
						},
						children: [/* @__PURE__ */ jsx("input", {
							"data-slot": "in-doc-address",
							className: ADDRESS,
							"aria-label": "Address",
							autoFocus: true,
							placeholder: "Address of the page",
							value: url,
							onChange: (x) => setUrl(x.target.value),
							onKeyDown: (x) => {
								if (x.key === "Escape") {
									x.preventDefault();
									answer(false);
								}
							}
						}), /* @__PURE__ */ jsx(IconButton, {
							icon: "check",
							label: "Set the link",
							type: "submit"
						})]
					}) : /* @__PURE__ */ jsxs(react.Fragment, { children: [live && !bar.code && FORMS.map((f, i) => /* @__PURE__ */ jsx(IconButton, {
						icon: f[2],
						label: f[1],
						className: MARKED,
						"aria-pressed": !!bar.has[i],
						onMouseDown: hold,
						onClick: () => {
							if (f[0] === "a") ask();
							else {
								ed.current.form(f[0]);
								look();
							}
						}
					}, f[0])), p.onPiece && /* @__PURE__ */ jsx(IconButton, {
						icon: "message-square",
						label: "Write to the agent",
						onMouseDown: hold,
						onClick: about
					})] })
				}),
				slash && menu.length > 0 && /* @__PURE__ */ jsx("div", {
					role: "listbox",
					id,
					"aria-label": "What comes here",
					"data-slot": "in-doc-slash",
					className: cx(MENU$1.box, MENU$1.list, SLASH),
					style: {
						left: Math.min(slash.x, wide - 240),
						...window.innerHeight - slash.y > 340 ? { top: slash.y + 4 } : { bottom: window.innerHeight - slash.over + 4 }
					},
					onMouseDown: hold,
					onPointerDown: quiet,
					children: menu.map((t, i) => /* @__PURE__ */ jsxs("div", {
						role: "option",
						"aria-selected": i === slash.i,
						"data-slot": "in-menu-item",
						className: cx(MENU$1.item, i === slash.i && MENU$1.on),
						onClick: () => take(t[0]),
						children: [/* @__PURE__ */ jsx("span", {
							"data-slot": "in-menu-mark",
							className: MENU$1.mark,
							children: /* @__PURE__ */ jsx(Icon, {
								name: t[2],
								size: 14
							})
						}), /* @__PURE__ */ jsx("span", {
							"data-slot": "in-menu-name",
							className: MENU$1.name,
							children: t[1]
						})]
					}, t[0]))
				}),
				/* @__PURE__ */ jsx("span", {
					role: "status",
					"data-slot": "in-heard",
					className: "in-heard sr-only",
					children: slash && menu[slash.i] ? menu[slash.i][1] : ""
				})
			]
		});
	}
	// src/index.ts
	var src_exports = /* @__PURE__ */ __exportAll({
		ANCHOR: () => ANCHOR,
		AgentLink: () => AgentLink,
		AsideSection: () => AsideSection,
		Ask: () => Ask,
		BAR: () => BAR$3,
		BAR_COUNT: () => BAR_COUNT,
		BAR_TITLE: () => BAR_TITLE,
		Badge: () => Badge,
		BarDetails: () => BarDetails,
		Blocks: () => Blocks,
		Board: () => Board,
		Breakdown: () => Breakdown,
		Button: () => Button,
		CARD: () => CARD$1,
		CHECKBOX: () => CHECKBOX,
		Canvas: () => Canvas,
		Checkbox: () => Checkbox,
		Choices: () => Choices,
		Command: () => Command,
		Composer: () => Composer,
		Contents: () => Contents,
		ContextSize: () => ContextSize,
		Days: () => Days,
		Decision: () => Decision,
		Dialog: () => Dialog,
		Diff: () => Diff,
		Document: () => Document,
		EventLog: () => EventLog,
		Facts: () => Facts,
		Field: () => Field,
		Flow: () => Flow,
		Form: () => Form,
		Frame: () => Frame,
		Hint: () => Hint,
		Icon: () => Icon,
		IconButton: () => IconButton,
		Input: () => Input,
		Inset: () => Inset,
		KEY_MARK: () => KEY_MARK,
		KEY_TONES: () => KEY_TONES,
		Key: () => Key,
		LargePicture: () => LargePicture,
		Limits: () => Limits,
		LineNote: () => LineNote,
		Loading: () => Loading,
		MD: () => MD,
		MENU: () => MENU$1,
		Maker: () => Maker,
		Markdown: () => Markdown,
		Menu: () => Menu,
		ModelMenu: () => ModelMenu,
		Numbers: () => Numbers,
		OVER: () => OVER$1,
		Output: () => Output,
		PATH: () => PATH,
		PageHeader: () => PageHeader,
		Palette: () => Palette,
		Path: () => Path,
		PickBar: () => PickBar,
		PickMenu: () => PickMenu,
		PickRows: () => PickRows,
		Pictures: () => Pictures,
		Place: () => Place,
		Plan: () => Plan,
		PlanName: () => PlanName,
		Popover: () => Popover,
		Process: () => Process,
		Progress: () => Progress,
		PullRequest: () => PullRequest,
		PullRequestCard: () => PullRequestCard,
		PullRequestCardOver: () => PullRequestCardOver,
		PullRequests: () => PullRequests,
		Questions: () => Questions,
		ROW_META: () => ROW_META,
		Row: () => Row$1,
		Rows: () => Rows,
		SEGMENTED: () => SEGMENTED,
		SOURCE: () => SOURCE,
		SectionBar: () => SectionBar,
		Segmented: () => Segmented,
		Select: () => Select,
		Setting: () => Setting,
		Setup: () => Setup,
		Several: () => Several,
		Shell: () => Shell,
		Source: () => Source,
		Stack: () => Stack,
		Stages: () => Stages,
		Start: () => Start,
		Status: () => Status,
		SuggestedProject: () => SuggestedProject,
		Switch: () => Switch,
		TABS: () => TABS,
		TALK: () => TALK,
		TEXT_BUTTON: () => TEXT_BUTTON,
		Table: () => Table,
		Tabs: () => Tabs,
		Talk: () => Talk,
		Tally: () => Tally,
		Team: () => Team,
		TeamBar: () => TeamBar,
		TextButton: () => TextButton,
		Timeline: () => Timeline,
		Timer: () => Timer,
		Trend: () => Trend,
		Unread: () => Unread,
		WORKING: () => WORKING,
		WithAside: () => WithAside,
		Working: () => Working,
		Workspace: () => Workspace,
		buttonLook: () => buttonLook,
		duration: () => duration,
		iconNames: () => iconNames,
		knownOf: () => knownOf,
		makerOf: () => makerOf,
		markOf: () => markOf,
		placeOf: () => placeOf,
		rowLook: () => rowLook,
		runsOn: () => runsOn,
		stepLook: () => stepLook
	});
	var iconNames = Object.keys(ICONS$1);
	// src/global.ts
	window.Intent = { ...src_exports };
})(React, ReactDOM, ReactDOM);
