const pages = ["home", "learn", "python", "notes", "projects", "lab"];
const headingNames = { home: "Overview", learn: "Learning path", python: "Python Learning Centre", notes: "My notes", projects: "Projects", lab: "Safe lab" };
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
showPage(location.hash.slice(1) || "home");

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
