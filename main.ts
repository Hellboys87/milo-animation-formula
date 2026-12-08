// Scene-Locked: The Milo Animation Formula.
// Writes one compact, paste-ready production formula for animating
// "Milo the Orange Cat and the Rain Lantern" with locked character,
// sound and visual quality across every scene.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA = [
  "CHAR LOCK (verbatim every scene): Milo, orange tabby, amber-striped coat, round green eyes, pink nose, chubby (head=1/3 body), red collar, brass bell.",
  "LANTERN LOCK: dented brass lantern, warm amber glass, soft halo, mouth-held by ring.",
  "TEMPLATE: [CHAR LOCK]+[LANTERN LOCK]+SCENE:{action}; wet cobblestones, rain, 2.5D storybook, teal-amber grade.",
  "NEG: no coat/color change, extra limbs, collar loss, style shift, text.",
  "TOOLS: MJ v6 keyframes --cref milo-sheet --cw 80, seed 4217; Runway Gen-3 img2vid, locked/slow-push cam, motion 5; Topaz 2x; DaVinci grade pass.",
  "FLOW: 1 ref sheet 2 keyframe/scene, same seed/cref 3 animate keyframes 4 grade+cut.",
  "SOUND LOCK: piano motif in D minor, rain bed -18dB under all, chime on glow beats, no dialogue, -14 LUFS.",
  "SCENES: S1 shelter under awning, rain sheeting. S2 lantern seen in a puddle reflection. S3 nose-touch: glow blooms, rain turns gold. S4 carried home past shuttered shops, glow on wet stone. S5 dawn; rain stops, Milo sleeps curled around it.",
].join(" ");

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("formula must be non-blank");
  }
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`formula length ${text.length} outside 1-1000`);
  }
}

function main(): void {
  validate(FORMULA);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, FORMULA, "utf8");
  // Read back what actually landed on disk: a short or corrupted write must
  // fail loudly here instead of silently submitting a broken entry.
  const written = readFileSync(outPath, "utf8");
  if (written !== FORMULA) {
    throw new Error(
      `entry.txt mismatch: wrote ${FORMULA.length} chars, read back ${written.length}`,
    );
  }
}

main();
