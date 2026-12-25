// Turns one finished page into Markdown.
import { gfm } from '@joplin/turndown-plugin-gfm';
import domino from '@mixmark-io/domino';
import TurndownService from 'turndown';

// Things that only work, or only make sense, on the web page.
const LEAVE_OUT = 'script, style, svg, select, input, button, .tabs, .ring, .seek .box, .tries, .madeup button, [hidden], [aria-hidden="true"], .back';

export function toMarkdown(html, address) {
  const document = domino.createDocument(html);
  const all = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const main = document.querySelector('main');
  if (!main) throw new Error(`No <main> in ${address}`);
  const title = document.querySelector('title').textContent.trim();
  const description = document.querySelector('meta[name="description"]').getAttribute('content');

  all(LEAVE_OUT, main).forEach((el) => el.remove());
  const make = (tag, text) => Object.assign(document.createElement(tag), { textContent: text });
  // A card that's one big link becomes its words, with the heading as the link.
  for (const link of all('a', main)) {
    const heading = link.querySelector('h2, h3');
    if (!heading) continue;
    const inner = make('a', heading.textContent);
    inner.setAttribute('href', link.getAttribute('href'));
    heading.textContent = '';
    heading.appendChild(inner);
    const box = document.createElement('div');
    while (link.firstChild) box.appendChild(link.firstChild);
    all('.go', box).forEach((el) => el.remove());
    link.parentNode.replaceChild(box, link);
  }
  // Words that only the page's styling keeps apart: "Dana" "Can look".
  for (const el of all('span, b, strong, small', main)) {
    const next = el.nextSibling;
    if (next && next.nodeType === 1 && /^(SPAN|B|STRONG|SMALL)$/.test(next.nodeName)) el.parentNode.insertBefore(document.createTextNode(' '), next);
    else if (/\b(tapback|chip)\b/.test(el.className)) el.parentNode.insertBefore(document.createTextNode(' '), el);
  }
  // Questions that open when tapped.
  for (const summary of all('summary', main)) {
    const number = summary.querySelector('.num');
    if (number) number.textContent += '.';
    const more = summary.querySelector('small');
    if (more) summary.parentNode.insertBefore(make('p', more.parentNode.removeChild(more).textContent), summary.nextSibling);
    summary.parentNode.replaceChild(make('h3', summary.textContent.trim()), summary);
  }
  // Texts in the made-up group chat: "Sam: BEAT MEI."
  for (const text of all('.text', main)) {
    const name = text.querySelector('b');
    const words = text.querySelector('p');
    if (!name || !words) continue;
    const line = document.createElement('p');
    line.appendChild(make('b', `${name.textContent.trim()}:`));
    line.appendChild(document.createTextNode(` ${words.textContent.trim()}`));
    text.textContent = '';
    text.appendChild(line);
  }
  for (const small of all('th small', main)) small.textContent = ` (${small.textContent})`;
  for (const el of all('[href], [src]', main)) {
    for (const name of ['href', 'src']) if (el.getAttribute(name)) el.setAttribute(name, new URL(el.getAttribute(name), address).href);
  }

  const turndown = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', codeBlockStyle: 'fenced' });
  turndown.use(gfm);
  const body = turndown
    .turndown(main)
    // Invisible characters that keep a score like 11–7 on one line.
    .replace(/[\u2060\u200b]/g, '')
    .replace(/\u00a0/g, ' ')
    .replace(/^( *(?:-|\d+\.)) {2,}/gm, '$1 ')
    // Two buttons side by side.
    .replace(/\)\[/g, ')\n\n[')
    .replace(/ {2,}\|/g, ' |')
    .replace(/[ \t]+$/gm, '')
    .replace(/\n{3,}/g, '\n\n');
  return { title: title.replace(/ [|·] Pickleballers$/, ''), description, markdown: `${body}\n\n---\n\nThis page on the web: ${address}\n` };
}
