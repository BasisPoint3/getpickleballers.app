import { paddle } from "/welcome/paddles.js";

// Twelve players, one $5 bill.
const crowd = ["jess", "omar", "bea", "raj", "nick", "lou", "alex", "dana", "mei", "tom", "priya", "sam"];
document.getElementById("split-art").innerHTML = `
  ${crowd.map((id, i) => paddle(id, i < 6 ? { x: 75 + i * 98, y: 372, scale: 0.74, tilt: (i - 2.5) * 4, delay: i * 0.3 } : { x: 52 + (i - 6) * 107, y: 520, scale: 0.9, tilt: (i - 8.5) * 4, delay: i * 0.3 })).join("")}
  <g transform="translate(320 66) rotate(-4)"><rect fill="oklch(0.9 0.07 145)" x="-135" y="-62" width="270" height="124" rx="14"/><rect fill="none" stroke="oklch(0.42 0.11 155)" stroke-width="4" x="-121" y="-48" width="242" height="96" rx="8"/><text fill="oklch(0.42 0.11 155)" text-anchor="middle" y="27" font-size="78" font-weight="900" letter-spacing="-3">$5</text></g>`;
