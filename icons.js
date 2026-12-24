// ============================================================
//  THE ICONS, drawn with SVG shapes on a 100 x 100 square.
//  Each app in script.js uses the drawing with the same name.
// ============================================================

// Gradients (smooth colour changes) shared by all icons: name, top colour, bottom colour
const GRADIENTS = [
  ["white", "#ffffff", "#dfe2e8"], ["blue", "#5ac8fb", "#1468ee"], ["purple", "#c86df2", "#6238d8"],
  ["orange", "#ffb648", "#f0702a"], ["black", "#4a4a50", "#131316"], ["grey", "#e3e5ea", "#8d929c"],
  ["green", "#8be36b", "#24a344"], ["yellow", "#ffdc5e", "#f8b912"], ["folder", "#86d2fb", "#3fa4ec"],
  ["folderback", "#4fb0ee", "#2d86d0"], ["teal", "#57dccb", "#1273a6"], ["steel", "#767b85", "#3f434b"],
];
document.body.insertAdjacentHTML("afterbegin",
  `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${GRADIENTS.map(([id, top, low]) =>
    `<linearGradient id="g-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${low}"/></linearGradient>`).join("")}
    <clipPath id="app-shape"><rect x="4" y="4" width="92" height="92" rx="21"/></clipPath></defs></svg>`);

// The rounded square behind every app icon, with a thin light edge on top
const app = (color, drawing) => `
  <g clip-path="url(#app-shape)"><rect width="100" height="100" fill="url(#g-${color})"/>${drawing}</g>
  <rect x="4.700" y="4.700" width="90.600" height="90.600" rx="20.500" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.400"/>`;

const dots = (list, size, color) =>
  list.map(([x, y]) => `<rect x="${x}" y="${y}" width="${size}" height="${size}" rx="${size / 2}" fill="${color}"/>`).join("");

const ART = {
  about: app("white", `
    <rect x="84" y="20" width="12" height="17" fill="#f2a33c"/><rect x="84" y="41" width="12" height="17" fill="#58b957"/><rect x="84" y="62" width="12" height="17" fill="#3f8ff0"/>
    <circle cx="46" cy="50" r="31" fill="url(#g-grey)"/>
    <circle cx="46" cy="42" r="11" fill="#fff"/><path d="M25 70c3-13 11-17 21-17s18 4 21 17a31 31 0 0 1-42 0Z" fill="#fff"/>`),

  projects: app("white", `
    <path d="M18 33a6 6 0 0 1 6-6h16l7 7h29a6 6 0 0 1 6 6v8H18Z" fill="url(#g-folderback)"/>
    <rect x="18" y="41" width="64" height="35" rx="6" fill="url(#g-folder)"/><path d="M20 42.500h60" stroke="#fff" stroke-opacity=".6" stroke-width="1.500"/>`),

  skills: app("purple", `<path d="m50 20 9.200 19.300 21.100 2.800-15.500 14.700 3.900 21L50 67.500 31.300 77.800l3.900-21-15.500-14.700 21.100-2.800Z" fill="#fff" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>`),

  experience: app("orange", `
    <path d="M39 36v-7a4 4 0 0 1 4-4h14a4 4 0 0 1 4 4v7" fill="none" stroke="#fff" stroke-width="6"/>
    <rect x="19" y="35" width="62" height="40" rx="7" fill="#fff"/><path d="M19 53h62" stroke="#ee7a30" stroke-width="3"/><rect x="44" y="48" width="12" height="11" rx="2.500" fill="#ee7a30"/>`),

  contact: app("blue", `
    <rect x="17" y="28" width="66" height="45" rx="7" fill="#fff"/>
    <path d="m20 69 22-20M80 69 58 49" stroke="#b9cfe8" stroke-width="2.500"/>
    <path d="m19 32 26 22a8 8 0 0 0 10 0l26-22" fill="none" stroke="#7fa9d8" stroke-width="3" stroke-linejoin="round"/>`),

  cv: `
    <path d="M22 4h38l20 20v66a6 6 0 0 1-6 6H22a6 6 0 0 1-6-6V10a6 6 0 0 1 6-6Z" fill="url(#g-white)"/>
    <path d="M60 4v14a6 6 0 0 0 6 6h14Z" fill="#b9bec8"/>
    <path d="M27 31h30M27 39h42M27 82h42" stroke="#b4b9c4" stroke-width="3" stroke-linecap="round"/>
    <rect x="8" y="48" width="66" height="25" rx="4" fill="#e5443b"/>
    <text x="41" y="67" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-weight="700" font-size="19" fill="#fff">PDF</text>`,

  github: app("black", `<path transform="translate(20 20) scale(2.500)" fill="#fff" d="M12 .3a12 12 0 0 0-3.800 23.380c.6.110.820-.260.820-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.070 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.230a11.500 11.500 0 0 1 6.009 0c2.291-1.552 3.297-1.230 3.297-1.230.653 1.653.242 2.874.118 3.176.770.840 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.430.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576A12 12 0 0 0 12 .3Z"/>`),

  music: app("black", `
    <circle cx="50" cy="50" r="31" fill="#1ed760"/>
    <g fill="none" stroke="#131316" stroke-linecap="round"><path d="M32 41c13-4 26-3 37 3.500" stroke-width="6"/><path d="M34 52c11-3 22-2 31 3.500" stroke-width="5"/><path d="M36 62c9-2.500 18-1.500 25 3" stroke-width="4"/></g>`),

  terminal: app("grey", `
    <rect x="10" y="10" width="80" height="80" rx="16" fill="#16161a"/>
    <path d="m22 27 13 11-13 11M41 50h18" fill="none" stroke="#fff" stroke-width="5.500" stroke-linecap="round" stroke-linejoin="round"/>`),

  notes: app("white", `
    <rect width="100" height="32" fill="url(#g-yellow)"/><path d="M4 32.500h92" stroke="#d29c12" stroke-width="1.500"/>
    ${dots([12, 22, 32, 42, 52, 62, 72, 82].map((x) => [x, 37]), 3.5, "#b9bcc4")}
    <path d="M16 53h68M16 66h68M16 79h44" stroke="#c4c7cf" stroke-width="3" stroke-linecap="round"/>`),

  calculator: app("steel", `
    <rect x="18" y="16" width="64" height="17" rx="5" fill="#1d1f24"/><path d="M73 21v7" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/>
    ${dots([18, 35, 52].flatMap((x) => [39, 54, 69].map((y) => [x, y])), 12.5, "#eceef2")}
    ${dots([39, 54, 69].map((y) => [69, y]), 12.5, "#ff9f1c")}`),

  snake: app("green", `
    <path d="M24 72h38a11 11 0 0 0 0-22H40a11 11 0 0 1 0-22h27" fill="none" stroke="#0f6a2b" stroke-width="15" stroke-linecap="round"/>
    <path d="M24 71h38a10.500 10.500 0 0 0 0-21H40a11 11 0 0 1 0-22h27" fill="none" stroke="#f3ffe9" stroke-width="11" stroke-linecap="round"/>
    <circle cx="67" cy="26" r="2.300" fill="#17351d"/><path d="M73 29h8" stroke="#e5443b" stroke-width="3" stroke-linecap="round"/>`),

  neural: app("teal", `
    <path d="M27 34 50 24 73 50M27 34 50 50 73 50M27 34 50 76M27 66 50 24M27 66 50 50M27 66 50 76 73 50" stroke="#fff" stroke-opacity=".6" stroke-width="2.500" fill="none"/>
    <g fill="#fff"><circle cx="27" cy="34" r="7"/><circle cx="27" cy="66" r="7"/><circle cx="50" cy="24" r="7"/><circle cx="50" cy="50" r="7"/><circle cx="50" cy="76" r="7"/></g><circle cx="73" cy="50" r="9" fill="#ffd166"/>`),

  settings: app("grey", `
    <circle cx="50" cy="50" r="33" fill="none" stroke="#4d525c" stroke-width="7" stroke-dasharray="4.320 4.320"/>
    <circle cx="50" cy="50" r="28" fill="none" stroke="#4d525c" stroke-width="6"/>
    <path d="M50 50V24M50 50 27.500 63M50 50l22.500 13" stroke="#4d525c" stroke-width="5.500"/>
    <circle cx="50" cy="50" r="10" fill="#4d525c"/><circle cx="50" cy="50" r="4.500" fill="#d5d8de"/>`),
};

// A blue desktop folder with a small symbol pressed into it
const folder = (symbol) => `
  <path d="M6 23a8 8 0 0 1 8-8h21a8 8 0 0 1 5.500 2.200l6 5.800H86a8 8 0 0 1 8 8v18H6Z" fill="url(#g-folderback)"/>
  <rect x="6" y="31" width="88" height="55" rx="8" fill="url(#g-folder)"/>
  <path d="M12 32h76" stroke="#fff" stroke-opacity=".65" stroke-width="1.600" stroke-linecap="round"/>
  <g transform="translate(34.400 43) scale(1.300)" fill="none" stroke="#1f78c2" stroke-opacity=".75" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${symbol}</g>`;
