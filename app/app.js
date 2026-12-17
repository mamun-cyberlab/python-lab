const pages = ["home", "learn", "python", "python-lab", "web", "web-lab", "security", "notes", "projects", "lab"];
const headingNames = { home: "Overview", learn: "Learning path", python: "Python Learning Centre", "python-lab": "Python Practice Lab", web: "Web Development Centre", "web-lab": "Web Development Lab", security: "Cybersecurity Basics", notes: "My notes", projects: "Projects", lab: "Safe lab" };
const pageHeading = document.getElementById("page-heading");

function showPage(name) {
  if (!pages.includes(name)) name = "home";
  document.querySelectorAll(".page").forEach((page) => page.classList.toggle("active", page.id === "page-" + name));
  document.querySelectorAll(".nav-link").forEach((button) => button.classList.toggle("active", button.dataset.page === name));
  pageHeading.textContent = headingNames[name];
  document.getElementById("sidebar").classList.remove("open");
  history.replaceState(null, "", "#" + name);
}
document.querySelectorAll("[data-page]").forEach((button) => button.addEventListener("click", () => showPage(button.dataset.page)));
document.querySelectorAll("[data-go]").forEach((button) => button.addEventListener("click", () => showPage(button.dataset.go)));
document.getElementById("menu-toggle").addEventListener("click", () => document.getElementById("sidebar").classList.toggle("open"));


const storageKey = "mamunCyberLabNotes";
function readNotes() {
  try { return JSON.parse(localStorage.getItem(storageKey) || "[]"); }
  catch { return []; }
}
function saveNotes(notes) {
  localStorage.setItem(storageKey, JSON.stringify(notes));
  renderNotes();
}
function renderNotes() {
  const notes = readNotes();
  document.getElementById("note-count").textContent = String(notes.length);
  const list = document.getElementById("notes-list");
  if (!notes.length) {
    list.innerHTML = '<p class="empty-state">No notes yet. Create your first note above.</p>';
    return;
  }
  list.replaceChildren();
  notes.forEach((note) => {
    const card = document.createElement("article");
    card.className = "note-card";
    const title = document.createElement("h3");
    title.textContent = note.title;
    const body = document.createElement("p");
    body.textContent = note.body;
    const actions = document.createElement("div");
    actions.className = "note-actions";
    const date = document.createElement("span");
    date.textContent = new Date(note.createdAt).toLocaleString();
    const remove = document.createElement("button");
    remove.className = "delete-note";
    remove.type = "button";
    remove.textContent = "Delete";
    remove.addEventListener("click", () => saveNotes(readNotes().filter((item) => item.id !== note.id)));
    actions.append(date, remove);
    card.append(title, body, actions);
    list.append(card);
  });
}
document.getElementById("note-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const title = document.getElementById("note-title");
  const body = document.getElementById("note-body");
  const notes = readNotes();
  notes.unshift({ id: Date.now().toString(), title: title.value.trim(), body: body.value.trim(), createdAt: Date.now() });
  saveNotes(notes);
  event.target.reset();
  title.focus();
});
renderNotes();

const connectionStatus = document.getElementById("connection-status");
function updateConnection() {
  connectionStatus.textContent = navigator.onLine ? "Online" : "Offline mode";
}
window.addEventListener("online", updateConnection);
window.addEventListener("offline", updateConnection);
updateConnection();

let installPrompt;
const installButton = document.getElementById("install-button");
window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
  installButton.hidden = false;
});
installButton.addEventListener("click", async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  installButton.hidden = true;
});
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch((error) => console.error("Offline setup failed:", error)));
}

// Python Learning Centre: these examples display their expected teaching output.
// They do not execute arbitrary code entered by a visitor.
document.querySelectorAll(".lesson-output-button").forEach((button) => {
  button.addEventListener("click", () => {
    const output = button.nextElementSibling;
    output.textContent = button.dataset.output;
  });
});
document.querySelectorAll(".quiz-option").forEach((button) => {
  button.addEventListener("click", () => {
    const feedback = document.getElementById("python-quiz-feedback");
    const correct = button.dataset.correct === "true";
    feedback.textContent = correct
      ? "Correct! age is the variable name, and 25 is the value stored in it."
      : "Not quite. The = symbol assigns a value. Try another answer.";
    feedback.classList.toggle("correct", correct);
  });
});


// Learning progress is stored locally in this browser.
const progressKey = "mamunCyberLabCompletedLessons";
function getCompletedLessons() {
  try {
    const value = JSON.parse(localStorage.getItem(progressKey) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}
function updateLearningProgress() {
  const total = document.querySelectorAll("[data-lesson-id]").length;
  const completed = getCompletedLessons();
  document.querySelectorAll("[data-lesson-id]").forEach((button) => {
    const done = completed.includes(button.dataset.lessonId);
    button.textContent = done ? "Completed ✓" : "Mark complete";
    button.classList.toggle("lesson-done", done);
    button.setAttribute("aria-pressed", String(done));
  });
  const count = document.getElementById("learning-progress-count");
  const bar = document.getElementById("learning-progress-bar");
  if (count) count.textContent = completed.length + " of " + total + " lessons completed";
  if (bar) bar.style.width = (total ? Math.round(completed.length / total * 100) : 0) + "%";
}
document.querySelectorAll("[data-lesson-id]").forEach((button) => {
  button.addEventListener("click", () => {
    const id = button.dataset.lessonId;
    const completed = getCompletedLessons();
    const next = completed.includes(id) ? completed.filter((item) => item !== id) : [...completed, id];
    localStorage.setItem(progressKey, JSON.stringify(next));
    updateLearningProgress();
  });
});
updateLearningProgress();


// Personal project list: stored only in this browser, not synced to other devices.
const projectStorageKey = "mamunCyberLabProjects";
function readProjects() {
  try {
    const items = JSON.parse(localStorage.getItem(projectStorageKey) || "[]");
    return Array.isArray(items) ? items : [];
  } catch {
    return [];
  }
}
function renderProjects() {
  const container = document.getElementById("custom-projects");
  if (!container) return;
  container.replaceChildren();
  readProjects().forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card";
    const title = document.createElement("h3");
    title.textContent = project.title;
    const description = document.createElement("p");
    description.textContent = project.description;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "delete-note";
    remove.textContent = "Delete project";
    remove.addEventListener("click", () => {
      localStorage.setItem(projectStorageKey, JSON.stringify(readProjects().filter((item) => item.id !== project.id)));
      renderProjects();
    });
    card.append(title, description, remove);
    container.append(card);
  });
}
const projectForm = document.getElementById("project-form");
if (projectForm) {
  projectForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = document.getElementById("project-title");
    const description = document.getElementById("project-description");
    const projects = readProjects();
    projects.unshift({ id: Date.now().toString(), title: title.value.trim(), description: description.value.trim() });
    localStorage.setItem(projectStorageKey, JSON.stringify(projects));
    projectForm.reset();
    renderProjects();
  });
}
renderProjects();


// Export and restore local workspace data. No data is uploaded.
const backupExportButton = document.getElementById("export-backup-button");
const backupImportInput = document.getElementById("import-backup-file");
const backupStatus = document.getElementById("backup-status");
const knownLessonIds = [...document.querySelectorAll("[data-lesson-id]")].map((button) => button.dataset.lessonId);

function setBackupStatus(message, isError = false) {
  if (!backupStatus) return;
  backupStatus.textContent = message;
  backupStatus.dataset.state = isError ? "error" : "success";
}

function readBackupArray(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

if (backupExportButton) {
  backupExportButton.addEventListener("click", () => {
    const backup = {
      format: "mamun-cyber-lab-backup",
      version: 1,
      exportedAt: new Date().toISOString(),
      notes: readBackupArray(storageKey),
      projects: readBackupArray(projectStorageKey),
      completedLessons: getCompletedLessons().filter((id) => knownLessonIds.includes(id))
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "mamun-cyber-lab-backup.json";
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setBackupStatus("Backup downloaded. Store it somewhere private and safe.");
  });
}

if (backupImportInput) {
  backupImportInput.addEventListener("change", async () => {
    const file = backupImportInput.files && backupImportInput.files[0];
    if (!file) return;
    try {
      if (file.size > 1024 * 1024) throw new Error("Backup file is too large (maximum 1 MB).");
      const backup = JSON.parse(await file.text());
      if (!backup || backup.format !== "mamun-cyber-lab-backup" || backup.version !== 1) {
        throw new Error("This is not a supported Mamun Cyber Lab backup.");
      }
      const validNotes = Array.isArray(backup.notes) && backup.notes.length <= 500 &&
        backup.notes.every((item) => item && typeof item.id === "string" &&
          typeof item.title === "string" && item.title.length <= 80 &&
          typeof item.body === "string" && item.body.length <= 5000);
      const validProjects = Array.isArray(backup.projects) && backup.projects.length <= 200 &&
        backup.projects.every((item) => item && typeof item.id === "string" &&
          typeof item.title === "string" && item.title.length <= 80 &&
          typeof item.description === "string" && item.description.length <= 1000);
      const validProgress = Array.isArray(backup.completedLessons) &&
        backup.completedLessons.every((id) => typeof id === "string");
      if (!validNotes || !validProjects || !validProgress) {
        throw new Error("The backup contains invalid or unsupported data.");
      }
      if (!window.confirm("Restore this backup? It will replace notes, projects and lesson progress currently saved in this browser.")) {
        setBackupStatus("Restore cancelled. Your current data was not changed.");
        return;
      }
      const keys = [storageKey, projectStorageKey, progressKey];
      const previous = keys.map((key) => localStorage.getItem(key));
      try {
        localStorage.setItem(storageKey, JSON.stringify(backup.notes));
        localStorage.setItem(projectStorageKey, JSON.stringify(backup.projects));
        localStorage.setItem(progressKey, JSON.stringify(backup.completedLessons.filter((id) => knownLessonIds.includes(id))));
      } catch (error) {
        keys.forEach((key, index) => {
          if (previous[index] === null) localStorage.removeItem(key);
          else localStorage.setItem(key, previous[index]);
        });
        throw error;
      }
      renderNotes();
      renderProjects();
      updateLearningProgress();
      setBackupStatus("Backup restored successfully on this device.");
    } catch (error) {
      setBackupStatus(error.message || "Could not restore this backup.", true);
    } finally {
      backupImportInput.value = "";
    }
  });
}

// Interactive Python practice lab powered by Pyodide in a Web Worker.
// Code runs locally in this browser; it is not sent to an application server.
const pythonCode = document.getElementById("python-code");
const pythonRunButton = document.getElementById("python-run-button");
const pythonStopButton = document.getElementById("python-stop-button");
const pythonOutput = document.getElementById("python-live-output");
const pythonStatus = document.getElementById("python-runtime-status");
const pythonExample = 'name = "Mamun"\nprint("Hello,", name)\n\nfor number in range(1, 4):\n    print("Number:", number)';
let pythonWorker = null;
let pythonReady = false;
let pythonBusy = false;
let pythonTimeout = null;
let pythonLoadTimeout = null;
let pendingPythonCode = null;

function setPythonStatus(message, state) {
  if (!pythonStatus) return;
  pythonStatus.textContent = message;
  pythonStatus.dataset.state = state || "info";
}

function startPythonWorker() {
  if (pythonWorker) return;
  setPythonStatus("Loading Python 3 runtime… Keep this page open. A first-time download needs internet and may take several minutes.", "loading");
  pythonStopButton.disabled = false;
  try {
    pythonWorker = new Worker("./python-worker.js");
    // Prevent a blocked or stalled CDN download from leaving the Run button disabled forever.
    pythonLoadTimeout = setTimeout(() => {
      if (pythonReady || !pythonWorker) return;
      pythonWorker.terminate();
      pythonWorker = null;
      pendingPythonCode = null;
      pythonRunButton.disabled = false;
      pythonStopButton.disabled = true;
      setPythonStatus("Python could not finish downloading within 5 minutes. Check your connection, then press Run to retry.", "error");
    }, 300000);
  } catch (error) {
    pythonRunButton.disabled = false;
    setPythonStatus("This browser could not start the Python worker: " + error.message, "error");
    return;
  }
  pythonWorker.onmessage = (event) => {
    const data = event.data || {};
    if (data.type === "loading") {
      setPythonStatus(data.message || "Loading Python runtime…", "loading");
    } else if (data.type === "ready") {
      clearTimeout(pythonLoadTimeout);
      pythonLoadTimeout = null;
      pythonReady = true;
      setPythonStatus("Python is ready. Your code runs locally in this browser.", "ready");
      pythonRunButton.disabled = false;
      if (pendingPythonCode !== null) {
        const code = pendingPythonCode;
        pendingPythonCode = null;
        executePython(code);
      }
    } else if (data.type === "output") {
      const prefix = data.stream === "stderr" ? "[stderr] " : "";
      pythonOutput.textContent += (pythonOutput.textContent ? "\n" : "") + prefix + data.text;
    } else if (data.type === "finished") {
      clearTimeout(pythonTimeout);
      pythonBusy = false;
      pythonRunButton.disabled = false;
      pythonStopButton.disabled = true;
      if (!pythonOutput.textContent.trim()) pythonOutput.textContent = "(No output. Try adding a print() statement.)";
      setPythonStatus("Finished. Python is ready for another run.", "ready");
    } else if (data.type === "runtime-error" || data.type === "init-error") {
      clearTimeout(pythonLoadTimeout);
      pythonLoadTimeout = null;
      clearTimeout(pythonTimeout);
      pythonBusy = false;
      pythonRunButton.disabled = false;
      pythonStopButton.disabled = true;
      pythonOutput.textContent += (pythonOutput.textContent ? "\n" : "") + "Error: " + data.message;
      if (data.type === "init-error") {
        pythonReady = false;
        pythonWorker.terminate();
        pythonWorker = null;
        setPythonStatus("Python could not load. Check your internet connection, then press Run to retry.", "error");
      } else {
        setPythonStatus("The code finished with an error. You can edit it and run again.", "error");
      }
    }
  };
  pythonWorker.onerror = (event) => {
    clearTimeout(pythonLoadTimeout);
    pythonLoadTimeout = null;
    clearTimeout(pythonTimeout);
    pythonReady = false;
    pythonBusy = false;
    pythonWorker?.terminate();
    pythonWorker = null;
    pythonRunButton.disabled = false;
    pythonStopButton.disabled = true;
    setPythonStatus("Python worker error: " + (event.message || "unknown error"), "error");
  };
}

function executePython(code) {
  if (!pythonWorker || !pythonReady || pythonBusy) return;
  pythonBusy = true;
  pythonRunButton.disabled = true;
  pythonStopButton.disabled = false;
  pythonOutput.textContent = "";
  setPythonStatus("Running your Python code…", "running");
  pythonTimeout = setTimeout(() => {
    if (!pythonBusy) return;
    pythonWorker?.terminate();
    pythonWorker = null;
    pythonReady = false;
    pythonBusy = false;
    pythonRunButton.disabled = false;
    pythonStopButton.disabled = true;
    pythonOutput.textContent += (pythonOutput.textContent ? "\n" : "") + "Stopped: execution exceeded 15 seconds. Press Run to reload Python and try shorter code.";
    setPythonStatus("Execution time limit reached. Python will reload on the next run.", "error");
  }, 15000);
  pythonWorker.postMessage({ type: "run", code });
}

function stopPython() {
  if (pythonTimeout) clearTimeout(pythonTimeout);
  if (pythonLoadTimeout) clearTimeout(pythonLoadTimeout);
  pythonTimeout = null;
  pythonLoadTimeout = null;
  pythonWorker?.terminate();
  pythonWorker = null;
  pythonReady = false;
  pythonBusy = false;
  pendingPythonCode = null;
  pythonRunButton.disabled = false;
  pythonStopButton.disabled = true;
  pythonOutput.textContent += (pythonOutput.textContent ? "\n" : "") + "Execution stopped.";
  setPythonStatus("Stopped. Press Run to reload the Python runtime.", "info");
}

if (pythonCode && pythonRunButton) {
  pythonRunButton.addEventListener("click", () => {
    const code = pythonCode.value;
    if (!code.trim()) {
      pythonOutput.textContent = "Write some Python code first.";
      return;
    }
    if (!pythonWorker || (!pythonReady && !pythonBusy)) {
      pendingPythonCode = code;
      pythonRunButton.disabled = true;
      startPythonWorker();
      return;
    }
    executePython(code);
  });
  pythonStopButton.addEventListener("click", stopPython);
  document.getElementById("python-clear-button").addEventListener("click", () => {
    pythonOutput.textContent = "Output cleared.";
  });
  document.getElementById("python-reset-button").addEventListener("click", () => {
    pythonCode.value = pythonExample;
    pythonOutput.textContent = "Example restored. Press Run Python.";
    pythonCode.focus();
  });
}

// Web Development Lab: build a preview in a sandboxed iframe.
// The preview can run its own scripts but cannot access the parent app.
const webHtmlCode = document.getElementById("web-html-code");
const webCssCode = document.getElementById("web-css-code");
const webJsCode = document.getElementById("web-js-code");
const webPreviewFrame = document.getElementById("web-preview-frame");
const webLabStatus = document.getElementById("web-lab-status");
const webExample = {
  html: '<main class="card">\n  <h1 id="greeting">Hello, Mamun!</h1>\n  <p>This is my first live webpage.</p>\n  <button id="welcome-button">Click me</button>\n</main>',
  css: 'body {\n  font-family: Arial, sans-serif;\n  background: #eef4ff;\n  padding: 30px;\n}\n.card {\n  max-width: 420px;\n  margin: auto;\n  padding: 24px;\n  border-radius: 14px;\n  background: white;\n  color: #18304f;\n}\nbutton { padding: 10px 16px; cursor: pointer; }',
  js: 'document\n  .getElementById("welcome-button")\n  .addEventListener("click", () => {\n    document.getElementById("greeting").textContent =\n      "You did it, Mamun!";\n  });'
};
function runWebPreview() {
  if (!webHtmlCode || !webPreviewFrame) return;
  const html = webHtmlCode.value;
  const css = webCssCode.value.replace(/<\/style/gi, "<\\/style");
  const js = webJsCode.value.replace(/<\/script/gi, "<\\/script");
  const csp = "<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'none'; object-src 'none'; form-action 'none'; base-uri 'none'\">";
  const documentText = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' + csp + '<style>' + css + '</style></head><body>' + html + '<script>' + js + '</script></body></html>';
  webPreviewFrame.srcdoc = documentText;
  webLabStatus.textContent = "Preview updated. Try clicking the button in your preview.";
}
if (webHtmlCode && webPreviewFrame) {
  document.getElementById("web-run-button").addEventListener("click", runWebPreview);
  document.getElementById("web-reset-button").addEventListener("click", () => {
    webHtmlCode.value = webExample.html;
    webCssCode.value = webExample.css;
    webJsCode.value = webExample.js;
    runWebPreview();
  });
  document.getElementById("web-clear-button").addEventListener("click", () => {
    webHtmlCode.value = "";
    webCssCode.value = "";
    webJsCode.value = "";
    webPreviewFrame.srcdoc = "<!doctype html><html><body></body></html>";
    webLabStatus.textContent = "Editors cleared.";
  });
  runWebPreview();
}

// Show the initial page only after all page and Python-lab state is initialized.
showPage(location.hash.slice(1) || "home");
