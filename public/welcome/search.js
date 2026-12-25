import { GAMES } from "/welcome/games.js";
import { PEOPLE } from "/welcome/paddles.js";

// A small copy of the app's search (lib/games/filter.ts): every word has to match a name,
// a score, a day or the kind of game, and "Dec 1" stays together so the 1 can't match a score.
const LAST = { alex: "Rivera", sam: "Ortiz", priya: "Shah", tom: "Becker", dana: "Castillo", lou: "Grant", nick: "Ward", mei: "Lin", jess: "Kim" };
const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
const day = (date, options) => new Intl.DateTimeFormat("en-US", { timeZone: "UTC", ...options }).format(new Date(date));

const list = GAMES.map((game) => {
  const [date, a, b, c, d, low] = game;
  const names = [a, b, c, d].map((id) => `${PEOPLE[id].name} ${LAST[id]}`);
  const days = [{ month: "short", day: "numeric" }, { month: "long", day: "numeric" }, { weekday: "long" }].map((o) => day(date, o));
  return { game, text: [...names, "doubles logged", ...days, `11-${low} 11–${low}`].join(" ").toLowerCase() };
});

export function search(text) {
  const all = text.toLowerCase().split(/\s+/).filter(Boolean);
  const dates = [];
  const words = [];
  for (let i = 0; i < all.length; i++) {
    const word = all[i].replace(/\.$/, "");
    const month = MONTHS.findIndex((m) => word === m || word === m.slice(0, 3) || (word === "sept" && m === "september"));
    const number = Number(/^(\d{1,2})(?:st|nd|rd|th)?,?$/.exec(all[i + 1] ?? "")?.[1]);
    if (month !== -1 && number >= 1 && number <= 31) {
      dates.push(`-${String(month + 1).padStart(2, "0")}-${String(number).padStart(2, "0")}`);
      i++;
    } else words.push(all[i]);
  }
  return list.filter((g) => dates.every((d) => g.game[0].endsWith(d)) && words.every((w) => g.text.includes(w))).map((g) => g.game);
}

const SHOWN = 3;
const face = (id) => `<span class="face-chip" style="--h:${PEOPLE[id].hue}">${PEOPLE[id].tag}</span>`;
const team = (ids, score, won) =>
  `<div class="${won ? "won" : ""}"><span class="faces" aria-hidden="true">${ids.map(face).join("")}</span><span>${ids.map((id) => PEOPLE[id].name).join(" & ")}</span><b>${score}</b></div>`;

export function searchBox(box) {
  const input = box.querySelector("input");
  const out = box.querySelector(".found");
  const count = box.querySelector(".count");
  const tries = [...box.querySelectorAll("[data-try]")];
  function draw() {
    const text = input.value.trim();
    const found = search(text);
    count.textContent = text ? `${found.length} ${found.length === 1 ? "game" : "games"} found` : `All ${found.length} games`;
    out.innerHTML = found.length
      ? found.slice(0, SHOWN).map(([date, a, b, c, d, low]) => `<li><small>${day(date, { weekday: "short", month: "short", day: "numeric" })}</small>${team([a, b], 11, true)}${team([c, d], low, false)}</li>`).join("")
      : `<li class="none">${out.dataset.none}</li>`;
    for (const t of tries) t.setAttribute("aria-pressed", String(t.dataset.try === input.value));
  }
  input.addEventListener("input", draw);
  for (const t of tries)
    t.addEventListener("click", () => {
      input.value = t.dataset.try;
      draw();
    });
  draw();
}
