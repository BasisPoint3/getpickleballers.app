// The same paddles as the league recap (components/recaps/gear.tsx), as plain SVG text.
// (0, 0) is the end of the handle; a paddle is 144 wide and 292 tall. The people are
// made up, and their colors match the app pictures in img/.
export const PEOPLE = {
  alex: { name: "Alex", tag: "AR", hue: 20 },
  dana: { name: "Dana", tag: "DC", hue: 260 },
  mei: { name: "Mei", tag: "ML", hue: 350 },
  priya: { name: "Priya", tag: "PS", hue: 320 },
  tom: { name: "Tom", tag: "TB", hue: 110 },
  sam: { name: "Sam", tag: "SO", hue: 170 },
  lou: { name: "Lou", tag: "LG", hue: 50 },
  nick: { name: "Nick", tag: "NW", hue: 200 },
  jess: { name: "Jess", tag: "JK", hue: 140 },
  omar: { name: "Omar", tag: "OB", hue: 230 },
  bea: { name: "Bea", tag: "BV", hue: 290 },
  raj: { name: "Raj", tag: "RP", hue: 80 },
};
const BANDAGE = '<g transform="translate(28 -66) rotate(-28)"><rect fill="oklch(0.9 0.05 75)" x="-34" y="-11" width="68" height="22" rx="11"/><rect class="fo" opacity=".12" x="-11" y="-11" width="22" height="22"/></g>';

export function paddle(id, { x = 0, y = 0, scale = 1, tilt = 0, bandage = false, delay = 0 } = {}) {
  const p = PEOPLE[id];
  return `<g transform="translate(${x} ${y}) rotate(${tilt}) scale(${scale})"><g class="bob" style="--h:${p.hue};animation-delay:${-delay}s"><g transform="translate(0 -182)">
    <rect class="fo" x="-17" y="70" width="34" height="160" rx="10"/>
    <path d="M-17 104l34 -12M-17 126l34 -12M-17 148l34 -12M-17 170l34 -12" stroke="#fff" stroke-opacity=".25" stroke-width="4"/>
    <path class="edge" d="M-72 -72Q-72 -110 -34 -110H34Q72 -110 72 -72V30Q72 66 38 74L20 92H-20L-38 74Q-72 66 -72 30Z"/>
    <path class="face" d="M-63 -70Q-63 -101 -32 -101H32Q63 -101 63 -70V28Q63 58 34 65H-34Q-63 58 -63 28Z"/>
    <path fill="#fff" opacity=".18" d="M-63 -70Q-63 -101 -32 -101H32L-63 20Z"/>
    <text class="edge" y="4" text-anchor="middle" font-size="58" font-weight="900" letter-spacing="-1.5">${p.tag}</text>${bandage ? BANDAGE : ""}</g></g></g>`;
}

/** A ball in the same flat style as the paddles. (The logo is a photo, and looks odd next to them.) */
export const ball = (x, y, r = 34) => `<g transform="translate(${x} ${y}) scale(${r / 34})"><circle class="fo" r="38"/><circle fill="oklch(0.9 0.19 115)" r="32"/><path fill="#fff" opacity=".3" d="M-25 -20A32 32 0 0 1 12 -30A40 40 0 0 0 -25 -20Z"/><g fill="oklch(0.6 0.14 118)"><circle cx="-13" cy="-9" r="5"/><circle cx="8" cy="-15" r="5"/><circle cx="19" cy="4" r="5"/><circle cx="-1" cy="5" r="5"/><circle cx="-19" cy="11" r="5"/><circle cx="8" cy="21" r="5"/></g></g>`;

/** Something a paddle says: up to two lines, with the tail at (0, 0). */
export function bubble(lines, { x, y, tilt = 0, size = 30, flip = false }) {
  const width = Math.max(...lines.map((l) => l.length)) * size * 0.55 + size * 1.7;
  const height = lines.length * size * 1.2 + size * 1.1;
  const f = flip ? -1 : 1;
  return `<g transform="translate(${x} ${y}) rotate(${tilt})">
    <path class="fp" d="M0 0L${-6 * f} ${-size * 1.3}H${30 * f}Z"/>
    <rect class="fp" x="${-width / 2}" y="${-height - size * 0.7}" width="${width}" height="${height}" rx="${size}"/>
    <text class="fo" text-anchor="middle" font-size="${size}" font-weight="800" letter-spacing="-.7">${lines.map((l, i) => `<tspan x="0" y="${-height - size * 0.7 + size * (1.4 + i * 1.2)}">${l}</tspan>`).join("")}</text></g>`;
}

/** The row at the bottom of every page: a few paddles waiting for a game. */
for (const art of document.querySelectorAll("[data-crowd]")) {
  art.innerHTML = ["tom", "priya", "alex", "nick", "dana", "lou", "sam"]
    .map((id, i) => paddle(id, { x: 80 + i * 107, y: i % 2 ? 330 : 350, scale: i === 3 ? 1.02 : 0.86, tilt: (i - 3) * 3, delay: i * 0.4 }))
    .join("");
}

// The phone menu closes when you tap away from it.
const menu = document.querySelector(".menu");
document.addEventListener("click", (event) => menu?.open && !menu.contains(event.target) && (menu.open = false));
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !menu?.open) return;
  menu.open = false;
  menu.querySelector("summary").focus();
});
