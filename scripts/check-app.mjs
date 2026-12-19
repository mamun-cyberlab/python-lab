import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const appDir = resolve(root, "app");
const jsFiles = ["app.js", "python-worker.js", "auth-v2.js", "auth-pages-v2.js", "auth-session-v2.js"];
let failures = 0;

function fail(message) {
  console.error("FAIL:", message);
  failures += 1;
}

for (const file of jsFiles) {
  const path = join(appDir, file);
  if (!existsSync(path)) {
    fail("Missing JavaScript file: app/" + file);
    continue;
  }
  const result = spawnSync(process.execPath, ["--check", path], { encoding: "utf8" });
  if (result.status !== 0) fail("JavaScript syntax error in app/" + file + "\n" + (result.stderr || result.stdout));
  else console.log("OK: JavaScript syntax — app/" + file);
}

const htmlFiles = readdirSync(appDir).filter((file) => file.endsWith(".html"));
for (const file of htmlFiles) {
  const html = readFileSync(join(appDir, file), "utf8");
  const refs = [...html.matchAll(/(?:src|href)="\.\/([^"]+)"/g)].map((match) => match[1]);
  for (const ref of refs) {
    if (/^(https?:|mailto:|#)/i.test(ref)) continue;
    if (!existsSync(join(appDir, ref))) fail("Missing local reference in app/" + file + ": " + ref);
  }
  console.log("OK: local references — app/" + file);
}

const index = readFileSync(join(appDir, "index.html"), "utf8");
for (const id of ["python-run-button", "python-stop-button", "python-code", "web-run-button", "web-preview-frame", "note-form", "project-form", "auth-sidebar", "auth-user-name", "logout-button"]) {
  if (!index.includes('id="' + id + '"')) fail("Expected app control not found in app/index.html: " + id);
}
if (!index.includes('mcl_demo_session_v2') || !index.includes('login-v2.html')) {
  fail("Workspace must require an authenticated local session before opening.");
}
for (const script of ["./auth-v2.js", "./auth-session-v2.js"]) {
  if (!index.includes('src="' + script + '"')) fail("Workspace is missing authentication script: " + script);
}
const worker = readFileSync(join(appDir, "python-worker.js"), "utf8");
if (!worker.includes("loadPyodide") || !worker.includes("setStdout")) fail("Python worker is missing Pyodide setup or stdout handling.");
const sw = readFileSync(join(appDir, "sw.js"), "utf8");
for (const file of ["./index.html", "./app.js", "./python-worker.js", "./login-v2.html", "./signup-v2.html"]) {
  if (!sw.includes('"' + file + '"')) fail("Service worker precache list is missing " + file);
}

if (failures) {
  console.error("\n" + failures + " check(s) failed.");
  process.exitCode = 1;
} else {
  console.log("\nAll Mamun Cyber Lab source checks passed.");
}
