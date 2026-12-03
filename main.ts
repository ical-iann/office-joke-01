import { mkdirSync, writeFileSync } from "node:fs";

// One-line office joke: calendar invites that breed, with a manager cc'd as the kicker.
const JOKE =
  "My calendar invite had a baby — now I have a recurring meeting to discuss the meeting I already declined, and the baby cc'd my manager.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
