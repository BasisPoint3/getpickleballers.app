// Makes the two PDFs in public/print/. Run it after changing a chart: node print/make.mjs
// The charts are read from the articles, so the PDF can't say something else.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const article = (name) => fs.readFileSync(path.join(root, `src/content/articles/${name}.md`), 'utf8');

/** The first table under a heading, as rows of cells. */
function chart(markdown, heading) {
  const section = markdown.split(/^## /m).find((part) => part.startsWith(heading));
  if (!section) throw new Error(`No heading "${heading}"`);
  const rows = section.match(/^\|.*\|$/gm).map((row) => row.slice(1, -1).split('|').map((cell) => cell.trim()));
  return { head: rows[0], body: rows.slice(2) };
}

const page = (title, body) => `<!doctype html><html lang="en"><meta charset="utf-8"><title>${title}</title><style>
@font-face { font-family: Inter; src: url("file://${root}/public/welcome/fonts/Inter-Variable.woff2"); font-weight: 100 900; }
@page { size: Letter; margin: 0; }
* { box-sizing: border-box; margin: 0; }
body { font: 11pt/1.35 Inter; color: #111; }
section { height: 11in; padding: .55in .6in .45in; display: flex; flex-direction: column; break-after: page; }
section:last-child { break-after: auto; }
h1 { font-size: 23pt; letter-spacing: -.03em; line-height: 1.1; }
h2 { font-size: 13pt; letter-spacing: -.02em; margin: .2in 0 .06in; }
p { color: #444; margin-top: .06in; }
table { width: 100%; border-collapse: collapse; }
th { text-align: left; font-size: 9pt; font-weight: 600; color: #444; padding: 3pt 6pt; }
td { border: .75pt solid #999; padding: 3.2pt 6pt; font-variant-numeric: tabular-nums; }
.roomy td { padding-block: 5.5pt; font-size: 12.5pt; }
.names { display: grid; grid-auto-flow: column; gap: .07in .3in; margin-top: .14in; }
.names span { border-bottom: .75pt solid #999; font-weight: 600; padding-bottom: 1pt; }
.top { display: flex; gap: .3in; margin: .14in 0 .1in; }
.top span { flex: 1; border-bottom: .75pt solid #999; padding-bottom: 2pt; color: #444; }
footer { margin-top: auto; padding-top: .12in; display: flex; align-items: center; gap: 6pt; font-size: 9.5pt; color: #444; }
footer img { width: 18pt; } footer b { color: #111; }
</style>${body}</html>`;

const footer = (line) => `<footer><img src="file://${root}/public/welcome/img/ball-small.png" alt=""><b>Pickleballers</b> ${line} getpickleballers.app</footer>`;
const table = ({ head, body }) =>
  `<table><tr>${head.map((cell) => `<th>${cell}</th>`).join('')}</tr>${body.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('')}</table>`;
const names = (count) =>
  `<div class="names" style="grid-template-rows:repeat(${Math.ceil(count / 3)},auto)">${[...'ABCDEFGHIJKL'].slice(0, count).map((letter) => `<span>${letter}</span>`).join('')}</div>`;

const one = article('how-to-rotate-pickleball-players-on-one-court');
const more = article('pickleball-round-robin-charts');
const sheets = [
  ['5, 6 or 7 players, 1 court', 7, [['5 players', one, 'Five players'], ['6 players', one, 'Six players'], ['7 players', one, 'Seven players']]],
  ['8 or 9 players, 2 courts', 9, [['8 players', more, '8 players, 2 courts'], ['9 players', more, '9 players, 2 courts']]],
  ['10 or 12 players, 2 courts', 12, [['10 players', more, '10 players, 2 courts'], ['12 players', more, '12 players, 2 courts']]],
  ['12 players, 3 courts', 12, [['12 players', more, '12 players, 3 courts']]],
];
const charts = sheets.map(([title, count, list]) =>
  `<section${list.length < 3 ? ' class="roomy"' : ''}><h1>${title}</h1><p>Give everyone a letter. ${count === 7 ? 'A + C means A and C are on the same team.' : 'CF v EH means C and F play against E and H.'}</p>${names(count)}${list
    .map(([name, from, heading]) => `<h2>${name}</h2>${table(chart(from, heading))}`).join('')}${footer('keeps the scores, so you can argue about something else.')}</section>`);

const blank = (columns, rows, first = () => '') =>
  Array.from({ length: rows }, (_, i) => `<tr>${Array.from({ length: columns }, (_, j) => `<td>${j === 0 ? first(i) : ''}&nbsp;</td>`).join('')}</tr>`).join('');
const cols = (...widths) => `<colgroup>${widths.map((width) => `<col style="width:${width}%">`).join('')}</colgroup>`;
const score = `<section><h1>Pickleball score sheet</h1><div class="top"><span>Date</span><span>Place</span></div>
<table>${cols(8, 35, 11, 35, 11)}<tr><th>Game</th><th>Team 1</th><th>Score</th><th>Team 2</th><th>Score</th></tr>${blank(5, 20, (i) => i + 1)}</table>
<h2>Adding up the night</h2>
<table>${cols(23, 8, 8, 11, 23, 8, 8, 11)}<tr>${'<th>Player</th><th>Games</th><th>Wins</th><th>Points +/−</th>'.repeat(2)}</tr>${blank(8, 6)}</table>
<p style="font-size:9pt">Points +/−: win 11–7 and you get +4. Lose 9–11 and you get −2. Add up every game.</p>
${footer('does the adding up for you.')}</section>`;

const work = fs.mkdtempSync(path.join(os.tmpdir(), 'print-'));
for (const [name, title, body] of [
  ['pickleball-rotation-charts', 'Pickleball rotation charts for 5 to 12 players', charts.join('')],
  ['pickleball-score-sheet', 'Pickleball score sheet', score],
]) {
  const html = path.join(work, `${name}.html`);
  fs.writeFileSync(html, page(title, body));
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--allow-file-access-from-files', `--user-data-dir=${path.join(work, 'profile')}`, `--print-to-pdf=${path.join(root, 'public/print', `${name}.pdf`)}`, `file://${html}`], { stdio: 'ignore', timeout: 40000 });
}
fs.rmSync(work, { recursive: true, force: true });
