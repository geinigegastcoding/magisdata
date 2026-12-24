// Zet de Lucide-iconen van de site om naar losse svg's voor de film. Gebruik: node video/icons.mjs
import { mkdirSync, writeFileSync } from "node:fs";
const names = ["mic", "mail", "calendar-days", "users", "receipt-text", "square-kanban", "table-2", "check", "file-text", "mouse-pointer-2"];
mkdirSync(new URL("./assets/", import.meta.url), { recursive: true });
for (const name of names) {
  const { __iconData } = await import(`../node_modules/lucide-react/dist/esm/icons/${name}.mjs`);
  const body = __iconData.node.map(([tag, { key, ...attrs }]) => `<${tag} ${Object.entries(attrs).map(([k, v]) => `${k}="${v}"`).join(" ")}/>`).join("");
  writeFileSync(new URL(`./assets/${name}.svg`, import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4f58ff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${body}</svg>\n`);
}
