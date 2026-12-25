import { ball, paddle, PEOPLE } from "/welcome/paddles.js";
import { searchBox } from "/welcome/search.js";

const $ = (id) => document.getElementById(id);

searchBox($("search"));

$("shout-art").innerHTML = `${paddle("mei", { x: 120, y: 290, scale: 0.95, tilt: 8 })}${ball(252, 48, 32)}`;

// The net runs past both sides of the picture, so it reaches the edges of the card at any width.
$("hurt-art").innerHTML = `<path stroke="#fff" stroke-opacity=".3" stroke-width="3" d="M-800 120H1200M-800 160H1200M-800 200H1200${Array.from({ length: 41 }, (_, i) => `M${i * 50 - 810} 96V230`).join("")}"/><rect fill="#fff" x="-800" y="84" width="2000" height="16"/>${paddle("nick", { x: 160, y: 290, scale: 0.92, tilt: 20, bandage: true })}`;

// Who would win: [a's wins, b's wins, loser's predicted score, whether a is the favorite, or null for too close to call].
// From the app's own comparison (lib/stats/compare.ts), over the games in games.js.
const MATCHUPS = {
  "alex dana": [3, 10, 8, false],
  "alex mei": [11, 8, 9, true],
  "alex priya": [5, 8, 9, false],
  "alex tom": [7, 6, 9, true],
  "dana mei": [9, 2, 8, true],
  "dana priya": [6, 3, 9, null],
  "dana tom": [9, 2, 7, true],
  "mei priya": [5, 8, 9, false],
  "mei tom": [7, 12, 9, false],
  "priya tom": [8, 5, 8, true],
};
const pickA = $("pick-a");
const pickB = $("pick-b");
const fighters = ["alex", "dana", "mei", "priya", "tom"];
for (const select of [pickA, pickB]) select.innerHTML = fighters.map((id) => `<option value="${id}">${PEOPLE[id].name}</option>`).join("");
pickA.value = "alex";
pickB.value = "dana";

// The same trash talk the app uses (compareTalk in lib/stats/compare.ts).
function trashTalk(a, b, aWins, bWins, aFavored) {
  if (aWins === bWins) return `Dead even at ${aWins}–${bWins}. Somebody has to end this.`;
  const [leader, chaser] = aWins > bWins ? [a, b] : [b, a];
  const [most, least] = [Math.max(aWins, bWins), Math.min(aWins, bWins)];
  if (aFavored !== null && (aFavored ? a : b) === chaser) return `${leader} leads ${most}–${least}, but the numbers like ${chaser} next time.`;
  if (least === 0) return `${leader} is ${most}–0 against ${chaser}. ${chaser} is due. Any day now.`;
  return `${leader} leads ${most}–${least}. ${chaser}, your move.`;
}

// The underdog hangs its head.
const LOSER = { scale: 0.82, tilt: -12, bandage: true };

function faceOff() {
  const [a, b] = [pickA.value, pickB.value];
  for (const [select, other] of [[pickA, b], [pickB, a]]) for (const o of select.options) o.disabled = o.value === other;
  const flipped = !MATCHUPS[`${a} ${b}`];
  const [first, second, low, firstFavored] = MATCHUPS[flipped ? `${b} ${a}` : `${a} ${b}`];
  const aFavored = firstFavored === null ? null : firstFavored !== flipped;
  const names = [PEOPLE[a].name, PEOPLE[b].name];
  $("who").textContent = aFavored === null ? "Too close to call" : `${aFavored ? names[0] : names[1]} wins`;
  $("score").textContent = aFavored === null ? "?" : `11–${low}`;
  // The invisible joiner keeps a score like 9–7 on one line.
  $("talk").textContent = trashTalk(...names, flipped ? second : first, flipped ? first : second, aFavored).replace(/–/g, "–\u2060");
  $("paddle-a").innerHTML = paddle(a, aFavored === false ? LOSER : {});
  $("paddle-b").innerHTML = paddle(b, aFavored === true ? { ...LOSER, tilt: 12, delay: 0.7 } : { delay: 0.7 });
}
pickA.addEventListener("change", faceOff);
pickB.addEventListener("change", faceOff);
faceOff();


// The group chat plays when you scroll to it, and again if you come back.
// Without JavaScript, or with reduced motion on, every text is just there.
const thread = $("thread");
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const texts = [...thread.children];
  let play = 0;
  let playing = false;
  const wait = (ms) => new Promise((done) => setTimeout(done, ms));
  const toBottom = () => thread.scrollTo({ top: thread.scrollHeight, behavior: "smooth" });

  function reset() {
    play++;
    playing = false;
    for (const text of texts) text.classList.add("waiting");
    thread.querySelector(".typing")?.remove();
  }

  async function start() {
    const mine = ++play;
    playing = true;
    for (const text of texts) {
      const fromMe = text.classList.contains("me");
      await wait(fromMe ? 500 : 650);
      if (mine !== play) return;
      if (!fromMe) {
        const typing = document.createElement("li");
        typing.className = "text typing pop";
        typing.setAttribute("aria-hidden", "true");
        typing.innerHTML = `${text.querySelector(".face-chip").outerHTML}<p class="dots"><i></i><i></i><i></i></p>`;
        text.before(typing);
        toBottom();
        await wait(700 + text.querySelector("p").textContent.length * 22);
        if (mine !== play) return;
        typing.remove();
      }
      text.classList.remove("waiting");
      text.classList.add("pop");
      text.querySelector(".tapback")?.classList.add("pop");
      toBottom();
      // Time to look at the picture, or to laugh.
      await wait(text.querySelector("img") ? 1300 : text.querySelector(".tapback") ? 1100 : 0);
      if (mine !== play) return;
    }
  }

  reset();
  new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) reset();
      else if (entry.intersectionRatio >= 0.4 && !playing) start();
    },
    { threshold: [0, 0.4] },
  ).observe(thread);
}

// The app's live scoring screen, two points from the end. Same rules as
// lib/live/scoring.ts: only the serving team scores, and each player on a
// team serves before the other side gets the ball.
const TEAMS = [["alex", "dana"], ["mei", "tom"]];
const LAST_INITIAL = { alex: "R", dana: "C", mei: "L", tom: "B" };
// `right` is which player on each team stands on the right, and so serves first.
const OPENING = { scores: [8, 9], serving: 1, server: 0, number: 1, right: [0, 0] };
const playerName = (id) => `${PEOPLE[id].name} ${LAST_INITIAL[id]}.`;

function rally(s, won) {
  const t = s.serving;
  if (won) {
    const swap = (list, value) => list.map((x, i) => (i === t ? value(x) : x));
    return { ...s, scores: swap(s.scores, (x) => x + 1), right: swap(s.right, (x) => 1 - x) };
  }
  if (s.number === 1) return { ...s, number: 2, server: 1 - s.server };
  return { ...s, serving: 1 - t, number: 1, server: s.right[1 - t] };
}
const winnerOf = ({ scores: [a, b] }) => (a >= 11 && a - b >= 2 ? 0 : b >= 11 && b - a >= 2 ? 1 : null);

// What the app would say about each result (lib/stats/stories.ts), after the games in games.js.
const STORIES = [
  "Alex and Dana are 5–\u20600 as a team. Still unsolved.",
  "Upset alert: Mei and Tom take down the favorites.",
];

const demo = $("demo");
const icon = (path) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
demo.innerHTML = `<div class="demo-screen" role="group" aria-label="Try live scoring">
  <div class="demo-tools">
    <button type="button" data-do="undo" aria-label="Undo last rally">${icon('<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>')}</button>
    <button type="button" data-do="redo" aria-label="Redo">${icon('<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>')}</button>
  </div>
  <div class="demo-top"><p class="sr" aria-live="polite" data-say></p><div class="demo-call" aria-hidden="true"></div><div class="demo-status" aria-hidden="true"></div></div>
  <div class="demo-teams">${TEAMS.map((team) => `<div class="demo-team"><div>${team.map((id) => `<div class="demo-who" style="--h:${PEOPLE[id].hue}"><i aria-hidden="true">${PEOPLE[id].tag}</i>${playerName(id)}</div>`).join("")}</div>${icon('<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.7V17c0 .6-.5 1-1 1.2-1.200.5-2 2-2 3.800M14 14.700V17c0 .6.5 1 1 1.200 1.200.5 2 2 2 3.800M18 2H6v7a6 6 0 0 0 12 0V2Z"/>')}<span class="demo-score"></span></div>`).join("")}</div>
  <div class="demo-pad"><button type="button" data-do="fault"><span>Fault</span></button><button type="button" class="yes" data-do="point"><span>Point</span></button></div>
  <div class="demo-end" hidden>
    <p data-result></p>
    <div class="demo-toast" role="status" hidden><p></p><small></small></div>
    <button type="button" class="button button--primary button--lg" data-do="save">Save game</button>
    <button type="button" class="button button--primary button--lg" data-do="again" hidden>Play it again</button>
  </div>
</div>`;
const part = (selector) => demo.querySelector(selector);
const action = (name) => part(`[data-do="${name}"]`);
let past = [];
let now = OPENING;
let future = [];
let saved = false;

// A number rolls in when it changes, like a scoreboard.
function setNumber(el, value) {
  if (el.dataset.value === String(value)) return;
  const first = el.dataset.value === undefined;
  el.dataset.value = value;
  el.innerHTML = `<span class="${first ? "" : "roll"}">${value}</span>`;
}

function draw() {
  const won = winnerOf(now);
  const gamePoint = won === null && winnerOf(rally(now, true)) !== null;
  const lead = won ?? now.serving;
  const call = [now.scores[lead], now.scores[1 - lead], ...(won === null ? [now.number] : [])];
  const callBox = part(".demo-call");
  if (callBox.dataset.size !== String(call.length)) {
    callBox.dataset.size = call.length;
    callBox.innerHTML = call.map((_, i) => `${i ? "-" : ""}<span><b></b><small>${["Serving", "Receiving", "Server"][i]}</small></span>`).join("");
  }
  callBox.querySelectorAll("b").forEach((el, i) => setNumber(el, call[i]));
  callBox.querySelectorAll("small").forEach((el) => (el.hidden = gamePoint || won !== null));
  part(".demo-status").innerHTML = won !== null ? '<span class="over">Game over</span>' : gamePoint ? '<span class="point">Game point</span>' : "";

  demo.querySelectorAll(".demo-team").forEach((row, t) => {
    row.classList.toggle("won", won === t);
    row.querySelectorAll(".demo-who").forEach((who, i) => who.classList.toggle("serving", won === null && now.serving === t && now.server === i));
    setNumber(row.querySelector(".demo-score"), now.scores[t]);
  });

  const server = playerName(TEAMS[now.serving][now.server]);
  const result = won === null ? "" : `${TEAMS[won].map(playerName).join(" & ")} win ${now.scores[won]}–${now.scores[1 - won]}!`;
  part("[data-say]").textContent = result || `${call.join("-")}. ${gamePoint ? "Game point. " : ""}${server} serving.`;
  part("[data-result]").textContent = result;
  part("[data-result]").hidden = saved;
  part(".demo-pad").hidden = won !== null;
  part(".demo-end").hidden = won === null;
  part(".demo-toast").hidden = !saved;
  action("save").hidden = saved;
  action("again").hidden = !saved;
  if (saved) {
    part(".demo-toast p").textContent = STORIES[won];
    part(".demo-toast small").textContent = `Saved, ${now.scores[won]}–${now.scores[1 - won]}`;
  }
  action("undo").disabled = past.length === 0 || saved;
  action("redo").disabled = future.length === 0 || saved;
}

demo.addEventListener("click", (event) => {
  const button = event.target.closest("[data-do]");
  if (!button) return;
  const what = button.dataset.do;
  if (what === "point" || what === "fault") {
    past.push(now);
    now = rally(now, what === "point");
    future = [];
  } else if (what === "undo") {
    future.push(now);
    now = past.pop();
  } else if (what === "redo") {
    past.push(now);
    now = future.pop();
  } else if (what === "save") {
    saved = true;
  } else {
    [past, now, future, saved] = [[], OPENING, [], false];
  }
  draw();
  // Keep keyboard users in place when their button goes away.
  if (button.disabled || !button.offsetParent) [...demo.querySelectorAll(".yes, .demo-end .button")].find((b) => b.offsetParent)?.focus({ preventScroll: true });
});
draw();

// The tab for the part you're reading lights up.
const tabs = [...document.querySelectorAll(".tabs a")];
const parts = tabs.map((a) => document.querySelector(a.hash));
function mark() {
  const n = Math.max(0, parts.findLastIndex((p) => p.getBoundingClientRect().top < innerHeight * 0.4));
  tabs.forEach((a, i) => {
    if ((a.dataset.selected === "true") === (i === n)) return;
    a.dataset.selected = i === n;
    if (i !== n) return;
    const row = a.closest(".tabs__list-container");
    row.scrollTo({ left: a.offsetLeft - (row.clientWidth - a.offsetWidth) / 2, behavior: "smooth" });
  });
}
addEventListener("scroll", mark, { passive: true });
mark();
