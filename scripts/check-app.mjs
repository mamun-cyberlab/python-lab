import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const appDir = resolve(root, "app");
const jsFiles = ["app.js", "python-worker.js", "auth-v2.js", "auth-pages-v2.js", "auth-session-v2.js", "python-academy.js"];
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
const academy = readFileSync(join(appDir, "python-academy.js"), "utf8");
for (const topic of ["Docstrings", "Keyword-only Arguments", "Closures", "Yield From", "Walrus Operator", "Environment Variables"]) {
  if (!academy.includes('"' + topic + '"')) fail("Python Academy is missing topic: " + topic);
}
if (!academy.includes("১৯৭টি topic") || !academy.includes("0 / 197 completed")) {
  fail("Python Academy topic count and progress summary must be updated to 197.");
}
console.log("OK: Python Academy expanded topics and progress summary");

const worker = readFileSync(join(appDir, "python-worker.js"), "utf8");
if (!worker.includes("loadPyodide") || !worker.includes("setStdout")) fail("Python worker is missing Pyodide setup or stdout handling.");
const sw = readFileSync(join(appDir, "sw.js"), "utf8");
for (const file of ["./index.html", "./app.js", "./python-worker.js", "./login-v2.html", "./signup-v2.html"]) {
  if (!sw.includes('"' + file + '"')) fail("Service worker precache list is missing " + file);
}

if (!sw.includes('/\\.(?:html|css|js)$/i')) fail("Service worker must use a correctly escaped extension matcher for fresh app code.");


// Catch broken learning content and duplicate HTML IDs before deployment.
const appJs = readFileSync(join(appDir, "app.js"), "utf8");
const lessonIds = [...index.matchAll(/data-lesson-id="([^"]+)"/g)].map((match) => match[1]);
const missingGuides = lessonIds.filter((id) => !appJs.includes('"' + id + '":['));
if (lessonIds.length < 30) fail("Expected at least 30 guided lessons; found " + lessonIds.length + ".");
if (new Set(lessonIds).size !== lessonIds.length) fail("Duplicate data-lesson-id values found in app/index.html.");
for (const id of missingGuides) fail("Lesson has no guide definition: " + id);

for (const file of ["index.html", "login-v2.html", "signup-v2.html"]) {
  const html = readFileSync(join(appDir, file), "utf8");
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  if (new Set(ids).size !== ids.length) fail("Duplicate HTML id found in app/" + file);
}
if (!index.includes('sandbox="allow-scripts"') || index.includes('sandbox="allow-scripts allow-same-origin"')) {
  fail("Web preview must allow scripts without granting same-origin access.");
}
if (!appJs.includes("setTimeout") || !appJs.includes("execution exceeded 15 seconds")) {
  fail("Python lab must keep its execution timeout guard.");
}
if (!worker.includes("self.close()") || !worker.includes("v0.27.7")) {
  fail("Python worker must support stop messages and use a pinned Pyodide version.");
}
const auth = readFileSync(join(appDir, "auth-v2.js"), "utf8");
const authPages = readFileSync(join(appDir, "auth-pages-v2.js"), "utf8");
if (!auth.includes("PBKDF2") || !auth.includes("SHA-256")) fail("Local demo authentication must derive password hashes with PBKDF2/SHA-256.");
if (!authPages.includes("password.length<10")) fail("Signup must enforce the minimum password length.");
if (!auth.includes("SESSION_TTL_MS") || !auth.includes("createdAt")) fail("Local demo sessions must expire.");
if (!auth.includes("session.email !== account.email")) fail("Local demo sessions must be checked against the saved account.");
if (!auth.includes("crypto.getRandomValues") || !auth.includes("PBKDF2")) fail("Account creation must use secure random salt and PBKDF2.");
if (!readFileSync(join(appDir, "login-v2.html"), "utf8").includes("Local demo only")) {
  fail("Login page must clearly disclose that authentication is local-demo only.");
}
console.log("OK: guided lesson IDs and guide definitions (" + lessonIds.length + ")");
console.log("OK: unique HTML IDs, isolated web preview, Python stop/timeout and auth safeguards");

if (failures) {
  console.error("\n" + failures + " check(s) failed.");
  process.exitCode = 1;
} else {
  console.log("\nAll Mamun Cyber Lab source checks passed.");
}
