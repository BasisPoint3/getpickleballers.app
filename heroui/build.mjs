// Builds public/welcome/heroui.css from heroui/heroui.css. Run with `npm run heroui`.
import fs from "node:fs";
import path from "node:path";
import { compile, optimize } from "@tailwindcss/node";

const here = import.meta.dirname;
const out = path.join(here, "../public/welcome/heroui.css");
const { build } = await compile(fs.readFileSync(path.join(here, "heroui.css"), "utf8"), { base: here, onDependency() {} });
const { code } = optimize(build([]), { minify: true });
fs.writeFileSync(out, `/* Made by \`npm run heroui\` from heroui/heroui.css. HeroUI styles, Apache-2.0: https://heroui.com */\n${code}`);
console.log(`public/welcome/heroui.css: ${Math.round(code.length / 1024)} KB`);
