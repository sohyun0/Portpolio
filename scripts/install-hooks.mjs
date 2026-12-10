// Only configure hooks for the repository that owns this package.
import { existsSync } from "node:fs";
import husky from "husky";

if (existsSync(".git") && process.env.HUSKY !== "0") {
  const message = husky();
  if (message) console.warn(message);
}
