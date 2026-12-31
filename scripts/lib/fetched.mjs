import fs from "node:fs";

// Datoen rådataene ble hentet (YYYY-MM-DD). Eldre uttrekk mangler `fetched`;
// da brukes filas endringsdato i lokal tid.
export function fetchedDate(src, rawPath) {
  if (src.fetched) return src.fetched;
  const d = fs.statSync(rawPath).mtime;
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
