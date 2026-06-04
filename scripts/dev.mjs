import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const tmpDir = path.join(root, ".tmp");
fs.mkdirSync(tmpDir, { recursive: true });

const env = {
  ...process.env,
  TMP: tmpDir,
  TEMP: tmpDir,
};

const child = spawn(
  process.platform === "win32" ? "npx.cmd" : "npx",
  ["next", "dev", "--turbopack", "-p", "3003"],
  { cwd: root, stdio: "inherit", env, shell: process.platform === "win32" }
);

child.on("exit", (code) => process.exit(code ?? 0));
