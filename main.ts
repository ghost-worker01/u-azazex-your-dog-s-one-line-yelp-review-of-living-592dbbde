import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "★★★★☆ He apologizes to every chair he bumps, but stepped on my tail Tuesday and called me 'underfoot.' Still, he cries at dog movies and hugs me like I directed them — would live here again.";

const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), review);
