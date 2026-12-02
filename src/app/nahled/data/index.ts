import type { PreviewFirm } from "./types";
import { rehak } from "./rehak";

// Every live preview. Add a new firm here (see README.md in this folder).
const firms: PreviewFirm[] = [rehak];

const SOOT = "#1d1c1a";

function luminance(hex: string) {
  const n = parseInt(hex.replace("#", ""), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}

function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// Catch mistakes at build time instead of in front of a client.
function check(f: PreviewFirm) {
  const problems: string[] = [];
  if (!/^[a-z0-9-]+$/.test(f.slug)) problems.push("slug: only a-z, 0-9 and -");
  if (f.services.length < 3 || f.services.length > 5) problems.push("services: 3 to 5 items");
  if (f.phone.replace(/\D/g, "").length !== 9) problems.push("phone: 9 digits, e.g. 702 335 229");
  if (!/^\d{8}$/.test(f.ico)) problems.push("ico: 8 digits");
  if (f.accent) {
    for (const [name, hex] of Object.entries(f.accent)) {
      if (!/^#[0-9a-fA-F]{6}$/.test(hex)) problems.push(`accent.${name}: use #rrggbb`);
      else if (contrast(hex, SOOT) < 4.5) problems.push(`accent.${name}: too dark for black text (needs 4.5:1)`);
    }
  }
  if (problems.length) throw new Error(`Preview "${f.slug}": ${problems.join("; ")}`);
  return f;
}

const bySlug = new Map(firms.map((f) => [f.slug, check(f)]));

export function getFirm(slug: string) {
  return bySlug.get(slug);
}

export function allSlugs() {
  return [...bySlug.keys()];
}
