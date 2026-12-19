import * as clock from "./widgets/clock.js";

async function loadTheme(name) {
  const res = await fetch(`/themes/${name}.json`);
  if (!res.ok) throw new Error(`theme "${name}" not found (${res.status})`);
  return res.json();
}

function applyTheme(theme) {
  const root = document.documentElement;
  for (const [key, value] of Object.entries(theme)) {
    if (key === "name" || key === "colors") continue;   // scalars: font, radius, gap…
    root.style.setProperty(`--${key}`, value);
  }
  for (const [key, value] of Object.entries(theme.colors ?? {})) {
    root.style.setProperty(`--${key}`, value);          // colors: --bg-from, --accent…
  }
}

async function boot() {
  const theme = await loadTheme("silver-dark");
  applyTheme(theme);

  const app = document.getElementById("app");
  const ctx = { size: "8x4", sendAction: () => {} };
  clock.mount(app, ctx);
}

boot();