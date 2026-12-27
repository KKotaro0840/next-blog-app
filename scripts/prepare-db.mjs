import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const directory = path.dirname(fileURLToPath(import.meta.url));
const file = path.join(directory, "..", "prisma", "dev.db");
if (!fs.existsSync(file)) fs.closeSync(fs.openSync(file, "a"));
