/**
 * The drawings of the guide, as SVG. They share one mark: a hexagon with a ring of dots, from KinuKey's logo.
 * Filled, it's the stamp on someone's phone. As a line, it's the mark that the stamp leaves.
 *
 * Nothing here is looked up or random, so a page always builds to the same drawing. A drawing with a label is read out as
 * one picture. One without a label is decoration, because the words next to it say the same.
 */
const c = {
  night: '#0a0f12',
  surface: '#121a1f',
  chip: '#1c272d',
  line: '#2a3a41',
  frame: '#4a5c65',
  text: '#e9f1f4',
  body: '#a7b5bc',
  muted: '#8b9aa2',
  pink: '#f06fd2',
  lilac: '#b38dff',
  green: '#7fe0b0',
  red: '#ff9a8f',
  amber: '#ffc46b',
  paper: '#e9f1f4',
  paperLine: '#b9c6cc',
};

const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

function svg(width: number, height: number, inner: string, label = '', scale = 1): string {
  const name = label ? `role="img" aria-label="${escape(label)}"` : 'aria-hidden="true"';
  const size = `width="${Math.round(width * scale)}" height="${Math.round(height * scale)}"`;
  return `<svg ${name} ${size} viewBox="0 0 ${width} ${height}" fill="none">${inner}</svg>`;
}

/* ---------- pieces ---------- */

const HEXAGON =
  'M46 4c2 0 4 .8 6 2l30 17.5c4 2.3 6 5.5 6 10v36c0 4.5-2 7.7-6 10L52 97c-4 2.3-8 2.3-12 0L10 79.5c-4-2.3-6-5.5-6-10v-36c0-4.5 2-7.7 6-10L40 6c2-1.2 4-2 6-2z';

function ring(color: string): string {
  const dots = Array.from({ length: 8 }, (_, i) => {
    const angle = (i * Math.PI) / 4;
    const [x, y] = [46 + 19 * Math.cos(angle), 51.5 + 19 * Math.sin(angle)];
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${i % 2 ? 3.4 : 5.2}" fill="${color}"/>`;
  });
  return `<circle cx="46" cy="51.5" r="19" stroke="${color}" stroke-width="2.4"/>${dots.join('')}`;
}

type MarkKind = 'stamp' | 'line' | 'ink' | 'old';
/** Every gradient on a page needs a name of its own. */
let gradients = 0;

function hexagon(x: number, y: number, size: number, kind: MarkKind): string {
  const open = `<g transform="translate(${x} ${y}) scale(${(size / 92).toFixed(4)})">`;
  if (kind === 'stamp') {
    gradients += 1;
    const id = `mark-${gradients}`;
    return `${open}<defs><linearGradient id="${id}" x1="0" y1="103" x2="92" y2="0" gradientUnits="userSpaceOnUse"><stop stop-color="#e84cc4"/><stop offset="1" stop-color="#b38dff"/></linearGradient></defs><path d="${HEXAGON}" fill="url(#${id})"/>${ring('#16202a')}</g>`;
  }
  if (kind === 'old') {
    return `${open}<path d="${HEXAGON}" fill="${c.chip}" stroke="${c.frame}" stroke-width="4"/>${ring(c.frame)}</g>`;
  }
  // Darker on paper, so it can still be seen.
  const color = kind === 'ink' ? '#c93ba8' : c.pink;
  return `${open}<path d="${HEXAGON}" stroke="${color}" stroke-width="5" fill="${color}" fill-opacity="0.08"/>${ring(color)}</g>`;
}

const box = (x: number, y: number, w: number, h: number, r: number, fill: string, stroke = c.line, width = 2) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;

const line = (x1: number, y1: number, x2: number, y2: number, color = c.line, width = 2) =>
  `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;

type Font = 'Inter' | 'Sora' | 'JetBrains Mono';

const words = (
  x: number,
  y: number,
  size: number,
  text: string,
  { color = c.text, weight = 600, font = 'Inter' as Font, middle = false } = {},
) =>
  `<text x="${x}" y="${y}" font-family="${font}, ${font === 'JetBrains Mono' ? 'monospace' : 'sans-serif'}" font-size="${size}" font-weight="${weight}" fill="${color}"${middle ? ' text-anchor="middle"' : ''}>${text}</text>`;

const tick = (x: number, y: number, r: number) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c.green}"/><path d="M${x - r * 0.42} ${y + r * 0.04}l${r * 0.3} ${r * 0.32}l${r * 0.56} ${-r * 0.62}" stroke="${c.night}" stroke-width="${r * 0.2}" stroke-linecap="round" stroke-linejoin="round"/>`;

function cross(x: number, y: number, r: number): string {
  const d = r * 0.34;
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${c.chip}" stroke="${c.red}" stroke-width="2.5"/><path d="M${x - d} ${y - d}L${x + d} ${y + d}M${x + d} ${y - d}L${x - d} ${y + d}" stroke="${c.red}" stroke-width="${r * 0.2}" stroke-linecap="round"/>`;
}

const phone = (x: number, y: number, w: number, h: number, inner = '', stroke = c.frame) =>
  `${box(x, y, w, h, w * 0.17, c.night, stroke, 3)}<rect x="${x + w * 0.36}" y="${y + 7}" width="${w * 0.28}" height="4" rx="2" fill="${c.line}"/>${inner}`;

const laptop = (x: number, y: number, w: number, h: number, inner = '') =>
  `${box(x, y, w, h, 10, c.night, c.frame, 3)}<path d="M${x - 14} ${y + h + 4}h${w + 28}l-6 10a6 6 0 0 1-5 3H${x - 3}a6 6 0 0 1-5-3z" fill="${c.chip}" stroke="${c.frame}" stroke-width="3" stroke-linejoin="round"/>${inner}`;

function arrow(x1: number, y1: number, x2: number, y2: number): string {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const wing = (turn: number) =>
    `${(x2 - 9 * Math.cos(angle + turn)).toFixed(1)} ${(y2 - 9 * Math.sin(angle + turn)).toFixed(1)}`;
  return `<path d="M${x1} ${y1}L${x2} ${y2}M${wing(0.6)}L${x2} ${y2}L${wing(-0.6)}" stroke="${c.pink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
}

/** Looks like a QR code and holds nothing. */
function code(x: number, y: number, size: number, color = c.text): string {
  const cells = 17;
  const u = size / cells;
  const inCorner = (a: number, b: number) => (a < 6 && b < 6) || (a > 10 && b < 6) || (a < 6 && b > 10);
  let seed = 7;
  let out = '';
  for (let b = 0; b < cells; b += 1) {
    for (let a = 0; a < cells; a += 1) {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      if (inCorner(a, b) || !((seed >> 16) & 1)) continue;
      out += `M${(x + a * u).toFixed(2)} ${(y + b * u).toFixed(2)}h${u.toFixed(2)}v${u.toFixed(2)}h-${u.toFixed(2)}z`;
    }
  }
  const corners = [[0, 0], [12, 0], [0, 12]].map(
    ([a, b]) =>
      `<rect x="${x + (a! + 0.5) * u}" y="${y + (b! + 0.5) * u}" width="${4 * u}" height="${4 * u}" stroke="${color}" stroke-width="${u}"/><rect x="${x + (a! + 1.6) * u}" y="${y + (b! + 1.6) * u}" width="${1.8 * u}" height="${1.8 * u}" fill="${color}"/>`,
  );
  return `<path d="${out}" fill="${color}" stroke="${color}" stroke-width="0.2"/>${corners.join('')}`;
}

const lock = (x: number, y: number, size: number, color: string) =>
  `<g transform="translate(${x} ${y}) scale(${size / 24})" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></g>`;

const file = (x: number, y: number, scale = 1) =>
  `<g transform="translate(${x} ${y}) scale(${scale})"><path d="M10 0h70l24 24v96a10 10 0 0 1-10 10H10a10 10 0 0 1-10-10V10A10 10 0 0 1 10 0z" fill="${c.surface}" stroke="${c.frame}" stroke-width="3" stroke-linejoin="round"/><path d="M80 0v14a10 10 0 0 0 10 10h14" stroke="${c.frame}" stroke-width="3" stroke-linejoin="round"/>${hexagon(26, 38, 52, 'line')}${lock(66, 86, 30, c.text)}</g>`;

const paper = (x: number, y: number, w: number, h: number, turn: number, inner: string) =>
  `<g transform="rotate(${turn} ${x + w / 2} ${y + h / 2})"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${c.paper}"/>${inner}</g>`;

type Point = readonly [number, number];
const CENTER: Point = [46, 51.5];
/** The mark's hexagon in three equal parts, each with the center as one corner. */
const PARTS: readonly (readonly Point[])[] = [
  [CENTER, [5, 28.5], [46, 5], [87, 28.5]],
  [CENTER, [87, 28.5], [87, 74.5], [46, 98]],
  [CENTER, [46, 98], [5, 74.5], [5, 28.5]],
];

/** One part, a little smaller than its place, with the middle cut out in a curve. */
function partPath(corners: readonly Point[]): string {
  const middle = [0, 1].map((axis) => corners.reduce((sum, corner) => sum + corner[axis]!, 0) / 4);
  const [center, from, far, to] = corners.map(([x, y]): Point => [middle[0]! + (x - middle[0]!) * 0.85, middle[1]! + (y - middle[1]!) * 0.85]) as [Point, Point, Point, Point];
  const cut = 17;
  const near = ([x, y]: Point): Point => {
    const length = Math.hypot(x - center[0], y - center[1]);
    return [center[0] + ((x - center[0]) * cut) / length, center[1] + ((y - center[1]) * cut) / length];
  };
  const at = ([x, y]: Point) => `${x.toFixed(1)} ${y.toFixed(1)}`;
  return `M${at(near(from))}L${at(from)}L${at(far)}L${at(to)}L${at(near(to))}A${cut} ${cut} 0 0 0 ${at(near(from))}Z`;
}

/** The mark in three parts. `have` lists the ones that are there. The others are dashed, or left out with `alone`. */
function pieces(x: number, y: number, size: number, have: readonly number[], { alone = false, onPaper = false, dash = 3.4 } = {}): string {
  gradients += 1;
  const id = `mark-${gradients}`;
  const [low, high, gap] = onPaper ? ['#c93ba8', '#8a5ce0', c.muted] : ['#e84cc4', '#b38dff', c.frame];
  const parts = PARTS.map((corners, i) => {
    if (have.includes(i)) return `<path d="${partPath(corners)}" fill="url(#${id})" stroke="url(#${id})" stroke-width="5" stroke-linejoin="round"/>`;
    if (alone) return '';
    return `<path d="${partPath(corners)}" stroke="${gap}" stroke-width="${dash}" stroke-dasharray="7 7" stroke-linecap="round" stroke-linejoin="round"/>`;
  });
  return `<g transform="translate(${x} ${y}) scale(${(size / 92).toFixed(4)})"><defs><linearGradient id="${id}" x1="0" y1="103" x2="92" y2="0" gradientUnits="userSpaceOnUse"><stop stop-color="${low}"/><stop offset="1" stop-color="${high}"/></linearGradient></defs>${parts.join('')}</g>`;
}

const person = (x: number, y: number, color = c.body, scale = 1) =>
  `<g transform="translate(${x} ${y}) scale(${scale})" fill="${color}"><circle cx="0" cy="-9" r="6.5"/><path d="M-12 12a12 11 0 0 1 24 0z"/></g>`;

/** The made-up recovery code from the wallet's own screens. */
const recoveryCode = (x: number, y: number, size: number) =>
  ['K7QD', '2M9X', 'VR4T', '8HNB', 'P3WZ', '6YCE']
    .map((group, i) =>
      words(x + (i % 2) * size * 3.1, y + Math.floor(i / 2) * size * 1.7, size, group, {
        color: c.night,
        weight: 500,
        font: 'JetBrains Mono',
      }),
    )
    .join('');

const wallPart = (x: number, y: number, w: number, h: number) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${c.line}"/>`;

/* ---------- small ones, for use next to words ---------- */

export const mark = (size: number, kind: MarkKind = 'line') => svg(92, 103, hexagon(0, 0, 92, kind), '', size / 92);
export const dot = (leaves: boolean, size = 16) =>
  svg(
    16,
    16,
    leaves ? `<circle cx="8" cy="8" r="8" fill="${c.pink}"/>` : `<circle cx="8" cy="8" r="7" stroke="${c.muted}" stroke-width="2"/>`,
    '',
    size / 16,
  );
export const check = (size: number) => svg(24, 24, tick(12, 12, 11), '', size / 24);
export const arrowRight = (width: number, height = 36) => svg(width, height, arrow(3, height / 2, width - 3, height / 2));
export const arrowDown = (height: number, width = 36) => svg(width, height, arrow(width / 2, 3, width / 2, height - 3));

const ICONS = {
  next: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  down: '<path d="M6 9l6 6 6-6"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>',
  site: '<path d="M4 9l1.5-4h13L20 9M4 9v10h16V9M4 9c0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0"/>',
  phone: '<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2"/>',
  page: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M8 13h8M8 16h5"/>',
  person: '<circle cx="12" cy="8" r="4.5"/><path d="M4 21a8 7.5 0 0 1 16 0"/>',
  office: '<path d="M4 20h16M6 20V10M10 20V10M14 20V10M18 20V10M3 10l9-6 9 6z"/>',
};
export type IconName = keyof typeof ICONS;

/** Takes the color of the words around it. */
export const icon = (name: IconName, size = 20) =>
  svg(
    24,
    24,
    `<g stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</g>`,
    '',
    size / 24,
  );

/* ---------- front page ---------- */

export const fanRight = () =>
  svg(
    90,
    214,
    [31, 107, 183]
      .map((y) => `<path d="M0 107C45 107 45 ${y} 86 ${y}" stroke="${c.pink}" stroke-width="2.5"/><circle cx="84" cy="${y}" r="5" fill="${c.pink}"/>`)
      .join(''),
  );
export const fanDown = () =>
  svg(
    300,
    56,
    [48, 150, 252]
      .map((x) => `<path d="M150 0C150 34 ${x} 22 ${x} 52" stroke="${c.pink}" stroke-width="2.5"/><circle cx="${x}" cy="50" r="5" fill="${c.pink}"/>`)
      .join(''),
  );

/** One for each page of the guide, in order. */
export const tiles = [
  svg(120, 76, hexagon(14, 14, 43, 'stamp') + hexagon(64, 14, 43, 'line')),
  svg(120, 76, box(12, 10, 66, 48, 6, c.night, c.frame, 2.5) + line(6, 64, 84, 64, c.frame, 3) + code(31, 19, 29) + phone(80, 18, 30, 52, '', c.pink)),
  svg(120, 76, `${wallPart(56, 4, 8, 20)}${wallPart(56, 50, 8, 22)}${arrow(14, 37, 104, 37)}<circle cx="18" cy="37" r="7" fill="${c.pink}"/>${line(18, 60, 42, 60, c.line, 3)}${line(18, 14, 42, 14, c.line, 3)}`),
  svg(120, 76, `${box(16, 8, 88, 60, 9, c.night, c.frame, 2.5)}<circle cx="31" cy="25" r="5.5" fill="${c.pink}"/>${line(44, 25, 90, 25, c.text, 5)}${[40, 54].map((y) => `<circle cx="31" cy="${y}" r="4.6" stroke="${c.muted}" stroke-width="1.8"/>${line(44, y, 84, y, c.line, 5)}`).join('')}`),
  svg(120, 76, `<g transform="translate(14 8) scale(.46)"><path d="M10 0h70l24 24v96a10 10 0 0 1-10 10H10a10 10 0 0 1-10-10V10A10 10 0 0 1 10 0z" fill="${c.surface}" stroke="${c.frame}" stroke-width="3" stroke-linejoin="round"/><path d="M80 0v14a10 10 0 0 0 10 10h14" stroke="${c.frame}" stroke-width="3" stroke-linejoin="round"/>${hexagon(26, 48, 52, 'line')}</g>${words(73, 46, 20, '+', { color: c.body, middle: true })}${paper(84, 20, 26, 36, 6, line(89, 30, 104, 30, c.muted, 3) + line(89, 38, 104, 38, c.muted, 3) + line(89, 46, 100, 46, c.muted, 3))}`),
  svg(120, 76, `${[17, 39, 61].map((y, i) => person(22, y, i < 2 ? c.pink : c.frame, 0.6)).join('')}${arrow(37, 18, 54, 30)}${arrow(37, 39, 54, 39)}${pieces(64, 12, 46, [0, 1], { dash: 5 })}`),
];

/* ---------- your identity ---------- */

export const stampOnPhone = () =>
  svg(
    240,
    230,
    phone(
      55,
      6,
      130,
      218,
      `<path d="M120 48a17 17 0 0 1 10 31c-4 4-4 12-3 20h22a8 8 0 0 1 8 8v8H83v-8a8 8 0 0 1 8-8h22c1-8 1-16-3-20a17 17 0 0 1 10-31z" fill="${c.chip}" stroke="${c.body}" stroke-width="3" stroke-linejoin="round"/>${hexagon(89, 124, 62, 'stamp')}`,
    ),
    'A phone with a stamp in it. The stamp stands for your secret key.',
  );

export const stampedNote = () =>
  svg(
    200,
    230,
    `<g transform="rotate(-4 100 115)"><path d="M30 26a8 8 0 0 1 8-8h124a8 8 0 0 1 8 8v176l-14-9-14 9-14-9-14 9-14-9-14 9-14-9-14 9-14-9-14 9z" fill="${c.paper}"/>${words(50, 56, 17, 'Yes, it’s me.', { color: c.night })}${line(51, 76, 146, 76, c.paperLine, 5)}${line(51, 92, 122, 92, c.paperLine, 5)}${hexagon(98, 108, 56, 'ink')}</g>`,
    'A note that says “Yes, it’s me”, with the mark of your stamp on it.',
  );

export const publicPage = () =>
  svg(
    260,
    230,
    `${box(14, 14, 232, 202, 16, c.night, c.frame, 3)}${line(14, 48, 246, 48, c.frame)}${[32, 46, 60].map((x) => `<circle cx="${x}" cy="31" r="4" fill="${c.frame}"/>`).join('')}<rect x="78" y="22" width="150" height="18" rx="9" fill="${c.chip}"/>${hexagon(97, 66, 66, 'line')}${words(130, 166, 14, 'The mark of this stamp', { middle: true })}${words(130, 190, 13, 'No name. No email.', { color: c.body, weight: 500, middle: true })}`,
    'A web page that shows the mark your stamp makes. It has no name and no email on it.',
  );

/* ---------- signing in ---------- */

export const scan = () =>
  svg(
    260,
    190,
    laptop(28, 26, 150, 104, code(69, 44, 68)) +
      phone(
        172,
        66,
        66,
        116,
        `<path d="M186 98v-7h7M217 91h7v7M224 134v7h-7M193 141h-7v-7" stroke="${c.pink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${code(192, 103, 26, c.body)}`,
      ),
    'A phone’s camera is pointed at a square code on a laptop.',
  );

export const whoIsAsking = () =>
  svg(
    260,
    190,
    // The phone goes on below the picture's edge.
    `<path d="M46 190V36.56A28.56 28.56 0 0 1 74.56 8h110.88A28.56 28.56 0 0 1 214 36.56V190" fill="${c.night}" stroke="${c.frame}" stroke-width="3"/><rect x="106.5" y="15" width="47" height="4" rx="2" fill="${c.line}"/><rect x="62" y="34" width="32" height="32" rx="9.6" fill="${c.chip}"/>${words(78, 56.4, 17.6, 'S', { weight: 700, font: 'Sora', middle: true })}${words(103, 47, 14, 'Demo Shop')}${words(103, 64, 12, 'Known site', { color: c.green, weight: 500 })}${words(62, 98, 17, 'Sign in?', { weight: 700, font: 'Sora' })}<circle cx="69" cy="122" r="5.5" fill="${c.pink}"/>${words(82, 126.5, 12.5, 'Identity address')}<circle cx="69" cy="144" r="4.8" stroke="${c.muted}" stroke-width="1.8"/>${words(82, 148.5, 12.5, 'Your name stays', { color: c.body, weight: 500 })}<path d="M62 190v-10a18 18 0 0 1 18-18h100a18 18 0 0 1 18 18v10z" fill="${c.lilac}"/>${words(130, 183, 13, 'Sign in', { color: c.night, middle: true })}`,
    'KinuKey shows that Demo Shop is asking, and what it would get.',
  );

export const sayYes = () =>
  svg(
    260,
    190,
    `<circle cx="130" cy="95" r="76" fill="${c.surface}" stroke="${c.line}" stroke-width="2"/><g transform="translate(76 41) scale(4.5)" stroke="${c.pink}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M9 9v1M15 9v1M12 9v4h-1M9 15.5c1.8 1.3 4.2 1.3 6 0"/></g>${tick(188, 146, 20)}`,
    'Your face, with a green tick.',
  );

export function typeTheNumber(): string {
  const typed = ['4', '8', '2', '9', '', ''];
  const boxes = typed.map(
    (digit, i) =>
      box(134 + i * 17, 78, 14, 22, 4, c.surface, digit ? c.pink : c.line, 1.8) +
      (digit ? words(141 + i * 17, 93.5, 12, digit, { weight: 500, font: 'JetBrains Mono', middle: true }) : ''),
  );
  const big = { weight: 500, font: 'JetBrains Mono' as Font, middle: true };
  return svg(
    260,
    190,
    `${phone(14, 22, 84, 146, words(56, 62, 12.5, 'Type this', { color: c.body, weight: 500, middle: true }) + words(56, 94, 18, '482', big) + words(56, 118, 18, '913', big))}${laptop(126, 48, 116, 84, boxes.join(''))}<path d="M104 34C116 24 128 24 139 36M130 34L139.5 37L141 27" stroke="${c.pink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
    'The phone shows a six-digit number, and it’s typed in on the laptop.',
  );
}

/* ---------- what a site sees ---------- */

/** Beside the list on the phone: `open` is the middle of the row that gets through, `others` are the rows that don't. */
export const wall = (width: number, height: number, open: number, others: readonly number[]) => {
  const x = width / 2;
  return svg(
    width,
    height,
    wallPart(x - 5, 0, 10, open - 24) +
      wallPart(x - 5, open + 24, 10, height - open - 24) +
      others.map((y) => `${line(0, y, x - 22, y)}<circle cx="${x - 17}" cy="${y}" r="5" stroke="${c.muted}" stroke-width="2"/>`).join('') +
      arrow(0, open, width - 3, open),
  );
};
/** The same, lying down, for a narrow screen. */
export const wallDown = () => svg(420, 92, wallPart(0, 41, 36, 10) + wallPart(84, 41, 336, 10) + arrow(60, 0, 60, 89));

/* ---------- losing your phone ---------- */

export const makeKit = () =>
  svg(
    320,
    210,
    file(34, 40) + words(161, 118, 34, '+', { color: c.body, middle: true }) + paper(184, 54, 104, 104, 5, recoveryCode(198, 86, 13)),
    'A locked file, and a sheet of paper with six groups of letters and numbers.',
  );

export const openKit = () =>
  svg(
    320,
    210,
    file(22, 14, 0.7) +
      paper(22, 122, 76, 74, -4, recoveryCode(31, 146, 9.5)) +
      arrow(112, 64, 158, 88) +
      arrow(112, 158, 158, 134) +
      phone(178, 12, 104, 186, `<circle cx="230" cy="102" r="36" fill="${c.surface}" stroke="${c.line}" stroke-width="2"/>${lock(206, 76, 48, c.pink)}`, c.body),
    'The file and the code both go into a new phone.',
  );

export const back = () =>
  svg(
    320,
    210,
    phone(44, 26, 92, 160, `${hexagon(65, 76, 50, 'old')}<path d="M58 30l14 22-10 14 16 20" stroke="${c.frame}" stroke-width="2.5" stroke-linejoin="round"/>`, '#3a4a52') +
      cross(136, 166, 19) +
      phone(182, 12, 104, 186, hexagon(201, 68, 66, 'stamp'), c.body) +
      tick(286, 176, 20),
    'The old phone is crossed out. The new phone has your mark.',
  );

/* ---------- people you trust ---------- */

export const givePieces = () =>
  svg(
    260,
    190,
    phone(17, 10, 58, 100, pieces(28, 40, 36, [0])) +
      paper(98, 16, 64, 92, -4, pieces(112, 30, 36, [1], { onPaper: true }) + line(108, 82, 152, 82, c.paperLine, 4) + line(108, 92, 138, 92, c.paperLine, 4)) +
      `<g transform="translate(184 14) scale(.62)"><path d="M10 0h62l24 24v116a10 10 0 0 1-10 10H10a10 10 0 0 1-10-10V10A10 10 0 0 1 10 0z" fill="${c.surface}" stroke="${c.frame}" stroke-width="3" stroke-linejoin="round"/><path d="M72 0v14a10 10 0 0 0 10 10h14" stroke="${c.frame}" stroke-width="3" stroke-linejoin="round"/>${pieces(19, 34, 58, [2])}${lock(58, 108, 32, c.text)}</g>` +
      [[46, 'Sara'] as const, [130, 'Omar'] as const, [214, 'Lena'] as const].map(([x, name]) => person(x, 138) + words(x, 172, 14, name, { middle: true })).join(''),
    'Sara keeps a piece on a phone, Omar on a printed card, and Lena in a locked file.',
  );

export function twoPieces(): string {
  const people = [
    { name: 'Sara', y: 38, helps: true },
    { name: 'Omar', y: 95, helps: true },
    { name: 'Lena', y: 152, helps: false },
  ];
  const rows = people.map(
    ({ name, y, helps }, i) =>
      person(22, y + 1, helps ? c.body : c.frame, 0.9) +
      words(42, y + 5, 14, name, helps ? {} : { color: c.muted, weight: 500 }) +
      pieces(84, y - 20, 36, helps ? [i] : [], { alone: helps }),
  );
  return svg(
    260,
    190,
    rows.join('') +
      arrow(130, 38, 160, 66) +
      arrow(130, 95, 160, 92) +
      phone(168, 8, 84, 172, pieces(181, 58, 58, [0, 1]) + words(210, 150, 13, '2 of 3', { middle: true }), c.body),
    'Two of the three pieces go into a new phone. The third one isn’t needed.',
  );
}

export function waitAWeek(): string {
  const days = Array.from({ length: 7 }, (_, i) => {
    const [x, y, gone] = [20 + (i % 4) * 27, 74 + Math.floor(i / 4) * 29, i < 3];
    return (
      box(x, y, 21, 22, 5, gone ? c.pink : c.surface, gone ? c.pink : c.line, 1.8) +
      words(x + 10.5, y + 15.5, 12, String(i + 1), { color: gone ? c.night : c.body, weight: 500, font: 'JetBrains Mono', middle: true })
    );
  });
  return svg(
    260,
    190,
    box(8, 28, 128, 116, 14, c.night, c.frame, 3) +
      line(40, 20, 40, 36, c.frame, 5) +
      line(104, 20, 104, 36, c.frame, 5) +
      words(72, 60, 15, '7 days', { middle: true }) +
      days.join('') +
      phone(
        158,
        8,
        94,
        172,
        `<path d="M205 40l17 29h-34z" stroke="${c.amber}" stroke-width="3" stroke-linejoin="round"/>${line(205, 51, 205, 59, c.amber, 3)}<circle cx="205" cy="64.5" r="1.7" fill="${c.amber}"/>${words(205, 95, 12.5, 'Is this you?', { middle: true })}<rect x="169" y="132" width="72" height="28" rx="14" fill="${c.lilac}"/>${words(205, 150.5, 12.5, 'Stop it', { color: c.night, middle: true })}`,
      ),
    'A calendar with seven days, three of them gone. The old phone asks: Is this you? It has a button to stop it.',
  );
}

export const backThroughPeople = () =>
  svg(
    260,
    190,
    phone(26, 26, 80, 140, `${hexagon(44, 70, 44, 'old')}<path d="M38 30l12 19-9 12 14 18" stroke="${c.frame}" stroke-width="2.5" stroke-linejoin="round"/>`, '#3a4a52') +
      cross(106, 150, 17) +
      phone(142, 8, 94, 172, hexagon(160, 60, 58, 'stamp'), c.body) +
      tick(236, 160, 18),
    'The old phone is crossed out. The new phone has your mark.',
  );
