// SVG path data copied from the design (24×24 viewBox, stroke icons).
// Pages may also pass a raw `d` string to <Icon d="…"/>.
export const ICONS = {
  dash: 'M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z',
  home: 'M3 11l9-8 9 8v10h-6v-6H9v6H3z',
  zap: 'M13 2 3 14h9l-1 8 10-12h-9z',
  org: 'M4 21V3h10v18M14 9h6v12M8 7h2M8 11h2M8 15h2M3 21h18',
  src: 'M12 10a2 2 0 1 0 0 4a2 2 0 1 0 0-4M6 6a9 9 0 0 0 0 12M18 6a9 9 0 0 1 0 12',
  book: 'M4 4h11a4 4 0 0 1 4 4v13H8a4 4 0 0 1-4-4zM8 8h7',
  help: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8',
  spark: 'M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2zM19 15l1 2 2 1-2 1-1 2-1-2-2-1 2-1z',
  sparkSm: 'M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z',
  log: 'M15 3h4v18h-4M10 17l5-5-5-5M15 12H3',
  shield: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4',
  panel: 'M3 6h18l-3 9H6zM12 15v5M8 20h8',
  users: 'M9 11a4 4 0 1 0 0-8a4 4 0 1 0 0 8M2 21a7 7 0 0 1 14 0M17 11a3 3 0 1 0 0-6M22 21a6 6 0 0 0-4-5.6',
  ticket: 'M3 7h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4z',
  wrench: 'M14 7a4 4 0 0 0 5 5l-8 8-3-3 8-8a4 4 0 0 1-2-2z',
  cal: 'M4 5h16v16H4zM4 10h16M9 3v4M15 3v4',
  receipt: 'M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2zM9 8h6M9 12h6',
  report: 'M6 3h9l5 5v13H6zM14 3v6h6M9 17v-3M12 17v-6M15 17v-4',
  check: 'M9 11l3 3 8-8M20 12v7H4V5h11',
  data: 'M12 3c4.4 0 8 1.3 8 3v12c0 1.7-3.6 3-8 3s-8-1.3-8-3V6c0-1.7 3.6-3 8-3M4 6c0 1.7 3.6 3 8 3s8-1.3 8-3M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  bell: 'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0',
  pin: 'M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5a2.5 2.5 0 1 0 0 5',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
  user: 'M12 11a4 4 0 1 0 0-8a4 4 0 1 0 0 8M4 21a8 8 0 0 1 16 0',
  globe: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18',
  download: 'M12 4v11M7 10l5 5 5-5M5 20h14',
  search: 'M11 4a7 7 0 1 0 0 14a7 7 0 1 0 0-14M21 21l-4.3-4.3',
  close: 'M6 6l12 12M18 6L6 18',
  chevron: 'M9 6l6 6-6 6',
  plus: 'M12 5v14M5 12h14',
};

/** Name of an icon of ICONS. */
export type IconName = keyof typeof ICONS;
