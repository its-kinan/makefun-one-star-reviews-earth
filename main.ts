// One-Star Reviews of Planet Earth — entry program (program/v1).
// Writes one one-line 1-star review of Planet Earth to /output/entry.txt.
// Deterministic: fixed string, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "One star. The ground shakes, the sky leaks, the sun burns, and the " +
  "moon — the moon watches, doing nothing, from 384,000 km away.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
