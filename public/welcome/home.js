import { bubble, paddle } from "/welcome/paddles.js";

const $ = (id) => document.getElementById(id);

$("hero-art").innerHTML = `
  <rect fill="oklch(0.6 0.17 258)" y="330" width="1120" height="190"/>
  <path stroke="#fff" stroke-opacity=".22" stroke-width="3" d="M0 262H1120M0 292H1120M0 322H1120M0 352H1120${Array.from({ length: 37 }, (_, i) => `M${i * 31} 232V400`).join("")}"/>
  <rect fill="#fff" y="216" width="1120" height="20"/>
  ${paddle("nick", { x: 70, y: 600, scale: 0.98, tilt: -9, delay: 0.2 })}
  ${paddle("tom", { x: 1050, y: 600, scale: 0.98, tilt: 9, delay: 0.7 })}
  ${paddle("sam", { x: 214, y: 610, scale: 1.08, tilt: -6, delay: 0.3 })}
  ${paddle("lou", { x: 906, y: 610, scale: 1.08, tilt: 6, delay: 0.9 })}
  ${paddle("dana", { x: 390, y: 620, scale: 1.1, tilt: -4, delay: 1.1 })}
  ${paddle("priya", { x: 730, y: 620, scale: 1.1, tilt: 4, delay: 0.6 })}
  ${paddle("alex", { x: 560, y: 640, scale: 1.4 })}
  ${bubble(["Can we talk about", "that 11–4?"], { x: 566, y: 222, tilt: -3, size: 36 })}`;

// Each text pops in once, the first time you scroll to it. Nothing moves the page.
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const seen = new IntersectionObserver(
    (entries) => {
      let n = 0;
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        seen.unobserve(target);
        target.style.animationDelay = `${n++ * 0.14}s`;
        target.classList.replace("soon", "pop");
      }
    },
    { rootMargin: "0px 0px -8% 0px" },
  );
  for (const text of document.querySelectorAll(".texts .text")) {
    if (text.getBoundingClientRect().top < innerHeight) continue;
    text.classList.add("soon");
    seen.observe(text);
  }
}
