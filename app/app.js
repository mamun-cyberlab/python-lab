const languageKey = "mcl-language";
const t = (key) => languageText[currentLanguage]?.[key] || languageText.en[key] || key;
let notesReady = false;
let projectsReady = false;
const languageText = {"en":{"navHome":"Overview","navLearn":"Learning path","navPython":"Python centre","navPythonLab":"Python practice lab","navWeb":"Web development","navWebLab":"Web development lab","navSecurity":"Security basics","navNotes":"My notes","navProjects":"Projects","navLab":"Safe lab","workspace":"YOUR PERSONAL WORKSPACE","logout":"Logout","install":"＋ Install app","headHome":"Overview","headLearn":"Learning path","headPython":"Python Learning Centre","headPythonLab":"Python Practice Lab","headWeb":"Web Development Centre","headWebLab":"Web Development Lab","headSecurity":"Cybersecurity Basics","headNotes":"My notes","headProjects":"Projects","headLab":"Safe lab","notesEyebrow":"YOUR KNOWLEDGE BASE","notesIntro":"Write down what you learn. Notes stay in this browser on this device.","backupEyebrow":"PROTECT YOUR WORK","backupHeading":"Workspace backup","backupIntro":"Download your notes, projects and lesson progress as a JSON file. Keep the file somewhere private. Restoring replaces the data currently saved in this browser.","downloadBackup":"Download backup","restoreBackup":"Restore backup","backupLocal":"Your data stays on this device unless you export it.","noteTitle":"Note title","noteTitlePlaceholder":"e.g. What is a Python variable?","yourNote":"Your note","noteBodyPlaceholder":"Write your explanation or code reminder…","saveNote":"Save note ＋","cancelEdit":"Cancel edit","personalNotes":"PERSONAL NOTES","savedNotes":"Saved notes","emptyNotes":"No notes yet. Create your first note above.","projectsEyebrow":"BUILD SOMETHING REAL","projectsIntro":"Small projects help turn lessons into practical skills.","newProjectName":"New project name","projectTitlePlaceholder":"e.g. Python calculator","projectDescription":"Project description","projectDescriptionPlaceholder":"What do you want to build?","addProject":"Add project ＋","edit":"Edit","updateNote":"Update note","delete":"Delete","planned":"Planned","inProgress":"In progress","completed":"Completed","deleteProject":"Delete project","projectStatus":"Project status","starterLogin":"Personal login UI","starterLoginDesc":"Build a responsive login and signup interface. A visual exercise only until a secure backend is added.","starterPython":"Python practice book","starterPythonDesc":"Collect beginner exercises for variables, decisions, loops and functions.","starterSecurity":"Local security lab","starterSecurityDesc":"Document defensive tests against services you own or have permission to test."},"bn":{"navHome":"মূলপাতা","navLearn":"শেখার পথ","navPython":"পাইথন কেন্দ্র","navPythonLab":"পাইথন অনুশীলন ল্যাব","navWeb":"ওয়েব ডেভেলপমেন্ট","navWebLab":"ওয়েব ডেভেলপমেন্ট ল্যাব","navSecurity":"সাইবার নিরাপত্তার ভিত্তি","navNotes":"আমার নোট","navProjects":"প্রজেক্টসমূহ","navLab":"নিরাপদ ল্যাব","workspace":"আপনার ব্যক্তিগত কর্মক্ষেত্র","logout":"লগ আউট","install":"＋ অ্যাপ ইনস্টল","headHome":"মূলপাতা","headLearn":"শেখার পথ","headPython":"পাইথন শেখার কেন্দ্র","headPythonLab":"পাইথন অনুশীলন ল্যাব","headWeb":"ওয়েব ডেভেলপমেন্ট কেন্দ্র","headWebLab":"ওয়েব ডেভেলপমেন্ট ল্যাব","headSecurity":"সাইবার নিরাপত্তার ভিত্তি","headNotes":"আমার নোট","headProjects":"প্রজেক্টসমূহ","headLab":"নিরাপদ ল্যাব","notesEyebrow":"আপনার জ্ঞানভান্ডার","notesIntro":"যা শিখছেন তা লিখে রাখুন। নোট এই ডিভাইসের ব্রাউজারেই সংরক্ষিত থাকবে।","backupEyebrow":"আপনার কাজ সুরক্ষিত রাখুন","backupHeading":"কর্মক্ষেত্রের ব্যাকআপ","backupIntro":"নোট, প্রজেক্ট ও শেখার অগ্রগতি JSON ফাইল হিসেবে ডাউনলোড করুন। ফাইলটি ব্যক্তিগত ও নিরাপদ স্থানে রাখুন। Restore করলে এই ব্রাউজারে থাকা বর্তমান তথ্য প্রতিস্থাপিত হবে।","downloadBackup":"ব্যাকআপ ডাউনলোড","restoreBackup":"ব্যাকআপ ফিরিয়ে আনুন","backupLocal":"Export না করলে আপনার তথ্য এই ডিভাইসেই থাকবে।","noteTitle":"নোটের শিরোনাম","noteTitlePlaceholder":"যেমন: Python variable কী?","yourNote":"আপনার নোট","noteBodyPlaceholder":"আপনার ব্যাখ্যা বা কোডের কথা লিখুন…","saveNote":"নোট সংরক্ষণ ＋","cancelEdit":"সম্পাদনা বাতিল","personalNotes":"ব্যক্তিগত নোট","savedNotes":"সংরক্ষিত নোট","emptyNotes":"এখনো কোনো নোট নেই। উপরে প্রথম নোটটি তৈরি করুন।","projectsEyebrow":"বাস্তব কিছু তৈরি করুন","projectsIntro":"ছোট প্রজেক্ট শেখা বিষয়গুলোকে ব্যবহারিক দক্ষতায় রূপ দিতে সাহায্য করে।","newProjectName":"নতুন প্রজেক্টের নাম","projectTitlePlaceholder":"যেমন: Python ক্যালকুলেটর","projectDescription":"প্রজেক্টের বিবরণ","projectDescriptionPlaceholder":"আপনি কী তৈরি করতে চান?","addProject":"প্রজেক্ট যোগ করুন ＋","edit":"সম্পাদনা","updateNote":"নোট আপডেট","delete":"মুছুন","planned":"পরিকল্পিত","inProgress":"চলমান","completed":"সম্পন্ন","deleteProject":"প্রজেক্ট মুছুন","projectStatus":"প্রজেক্টের অবস্থা","starterLogin":"ব্যক্তিগত লগইন ইন্টারফেস","starterLoginDesc":"রেসপনসিভ লগইন ও সাইনআপ ইন্টারফেস তৈরি করুন। নিরাপদ backend যুক্ত না হওয়া পর্যন্ত এটি শুধু দৃশ্যমান অনুশীলন।","starterPython":"Python অনুশীলন বই","starterPythonDesc":"ভেরিয়েবল, সিদ্ধান্ত, লুপ ও ফাংশনের প্রাথমিক অনুশীলনগুলো একত্র করুন।","starterSecurity":"স্থানীয় নিরাপত্তা ল্যাব","starterSecurityDesc":"নিজের বা পরীক্ষার অনুমতিপ্রাপ্ত সার্ভিসে defensive test-এর তথ্য লিখে রাখুন।"}};
let currentLanguage = localStorage.getItem(languageKey) === "bn" ? "bn" : "en";
function applyLanguage(language) {
  currentLanguage = language === "bn" ? "bn" : "en";
  localStorage.setItem(languageKey, currentLanguage);
  document.documentElement.lang = currentLanguage;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = languageText[currentLanguage][element.dataset.i18n];
    if (value) element.textContent = value;
    const placeholder = languageText[currentLanguage][element.dataset.i18nPlaceholder];
    if (placeholder) element.setAttribute("placeholder", placeholder);
  });
  const select = document.getElementById("language-select");
  if (select) select.value = currentLanguage;
  const headingKey = {home:"headHome",learn:"headLearn",python:"headPython","python-lab":"headPythonLab",web:"headWeb","web-lab":"headWebLab",security:"headSecurity",notes:"headNotes",projects:"headProjects",lab:"headLab"};
  const activePage = document.querySelector(".page.active")?.id.replace("page-", "") || "home";
  const heading = document.getElementById("page-heading");
  if (heading) heading.textContent = languageText[currentLanguage][headingKey[activePage]] || "Mamun Cyber Lab";
  if (notesReady) renderNotes();
  if (projectsReady) renderProjects();
  window.dispatchEvent(new Event("mcl-language-change"));
}
document.getElementById("language-select")?.addEventListener("change", (event) => applyLanguage(event.target.value));
applyLanguage(currentLanguage);

const pages = ["home", "learn", "python", "python-lab", "web", "web-lab", "security", "notes", "projects", "lab"];
const headingNames = { home: "Overview", learn: "Learning path", python: "Python Learning Centre", "python-lab": "Python Practice Lab", web: "Web Development Centre", "web-lab": "Web Development Lab", security: "Cybersecurity Basics", notes: "My notes", projects: "Projects", lab: "Safe lab" };
const pageHeading = document.getElementById("page-heading");

function showPage(name) {
  if (!pages.includes(name)) name = "home";
  document.querySelectorAll(".page").forEach((page) => page.classList.toggle("active", page.id === "page-" + name));
  document.querySelectorAll(".nav-link").forEach((button) => button.classList.toggle("active", button.dataset.page === name));
  const headingKey = {home:"headHome",learn:"headLearn",python:"headPython","python-lab":"headPythonLab",web:"headWeb","web-lab":"headWebLab",security:"headSecurity",notes:"headNotes",projects:"headProjects",lab:"headLab"};
  pageHeading.textContent = languageText[currentLanguage][headingKey[name]] || headingNames[name];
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
let editingNoteId = null;
function resetNoteEditor() {
  editingNoteId = null;
  const form = document.getElementById("note-form");
  form?.reset();
  const submit = form?.querySelector('button[type="submit"]');
  if (submit) submit.textContent = t("saveNote");
  const cancel = document.getElementById("note-cancel-edit");
  if (cancel) cancel.hidden = true;
}
function renderNotes() {
  const notes = readNotes();
  document.getElementById("note-count").textContent = String(notes.length);
  const list = document.getElementById("notes-list");
  if (!notes.length) {
    list.replaceChildren();
    const empty = document.createElement("p"); empty.className = "empty-state"; empty.textContent = t("emptyNotes"); list.append(empty);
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
    date.textContent = new Date(note.createdAt).toLocaleString(currentLanguage === "bn" ? "bn-BD" : "en-US");
    const edit = document.createElement("button");
    edit.className = "secondary-button";
    edit.type = "button";
    edit.textContent = t("edit");
    edit.addEventListener("click", () => {
      editingNoteId = note.id;
      document.getElementById("note-title").value = note.title;
      document.getElementById("note-body").value = note.body;
      document.querySelector("#note-form button[type=submit]").textContent = t("updateNote");
      document.getElementById("note-cancel-edit").hidden = false;
      document.getElementById("note-title").focus();
    });
    const remove = document.createElement("button");
    remove.className = "delete-note";
    remove.type = "button";
    remove.textContent = t("delete");
    remove.addEventListener("click", () => {
      if (editingNoteId === note.id) resetNoteEditor();
      saveNotes(readNotes().filter((item) => item.id !== note.id));
    });
    actions.append(date, edit, remove);
    card.append(title, body, actions);
    list.append(card);
  });
}
document.getElementById("note-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const title = document.getElementById("note-title");
  const body = document.getElementById("note-body");
  const notes = readNotes();
  if (editingNoteId) {
    const updated = notes.map((note) => note.id === editingNoteId
      ? { ...note, title: title.value.trim(), body: body.value.trim(), updatedAt: Date.now() }
      : note);
    editingNoteId = null;
    saveNotes(updated);
    document.querySelector("#note-form button[type=submit]").textContent = t("saveNote");
  } else {
    notes.unshift({ id: Date.now().toString(), title: title.value.trim(), body: body.value.trim(), createdAt: Date.now() });
    saveNotes(notes);
  }
  event.target.reset();
  title.focus();
});
const noteCancelButton = document.getElementById("note-cancel-edit");
noteCancelButton?.addEventListener("click", resetNoteEditor);
notesReady = true;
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
  const completed = getCompletedLessons().filter((id) => [...document.querySelectorAll("[data-lesson-id]")].some((button) => button.dataset.lessonId === id));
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
  const topicCount = document.getElementById("learning-topic-count");
  if (topicCount) topicCount.textContent = String(total);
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
  const projects = readProjects();
  const projectCount = document.getElementById("project-count");
  if (projectCount) projectCount.textContent = String(projects.length + document.querySelectorAll("#page-projects .project-grid:not(#custom-projects) .project-card").length);
  projects.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card";
    const title = document.createElement("h3");
    title.textContent = project.title;
    const description = document.createElement("p");
    description.textContent = project.description;
    const status = document.createElement("select");
    status.className = "project-status";
    status.setAttribute("aria-label", t("projectStatus"));
    [["planned", t("planned")], ["in-progress", t("inProgress")], ["completed", t("completed")]].forEach(([value, label]) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = label;
      status.append(option);
    });
    status.value = project.status || "planned";
    status.addEventListener("change", () => {
      const updated = readProjects().map((item) => item.id === project.id ? { ...item, status: status.value } : item);
      localStorage.setItem(projectStorageKey, JSON.stringify(updated));
      renderProjects();
    });
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "delete-note";
    remove.textContent = t("deleteProject");
    remove.addEventListener("click", () => {
      localStorage.setItem(projectStorageKey, JSON.stringify(readProjects().filter((item) => item.id !== project.id)));
      renderProjects();
    });
    card.append(title, description, status, remove);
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
    projects.unshift({ id: Date.now().toString(), title: title.value.trim(), description: description.value.trim(), status: "planned" });
    localStorage.setItem(projectStorageKey, JSON.stringify(projects));
    projectForm.reset();
    renderProjects();
  });
}
projectsReady = true;
renderProjects();


// Export and restore local workspace data. No data is uploaded.
const backupExportButton = document.getElementById("export-backup-button");
const backupImportInput = document.getElementById("import-backup-file");
const backupStatus = document.getElementById("backup-status");
const knownLessonIds = [...document.querySelectorAll("[data-lesson-id]")].map((button) => button.dataset.lessonId);
const lessonWorkStorageKey = "mamunCyberLabLessonWork";

function setBackupStatus(message, isError = false) {
  if (!backupStatus) return;
  const bnMessages = {"Backup downloaded. Store it somewhere private and safe.":"ব্যাকআপ ডাউনলোড হয়েছে। ব্যক্তিগত ও নিরাপদ স্থানে সংরক্ষণ করুন।","Restore cancelled. Your current data was not changed.":"Restore বাতিল হয়েছে। বর্তমান তথ্য পরিবর্তন করা হয়নি।","Backup restored successfully on this device.":"এই ডিভাইসে ব্যাকআপ সফলভাবে ফিরিয়ে আনা হয়েছে।","Backup file is too large (maximum 1 MB).":"ব্যাকআপ ফাইলটি অনেক বড় (সর্বোচ্চ ১ MB)।","This is not a supported Mamun Cyber Lab backup.":"এটি সমর্থিত Mamun Cyber Lab ব্যাকআপ ফাইল নয়।","The backup contains invalid or unsupported data.":"ব্যাকআপে অবৈধ বা অসমর্থিত তথ্য রয়েছে।","Could not restore this backup.":"এই ব্যাকআপ ফিরিয়ে আনা যায়নি।"};
  backupStatus.textContent = currentLanguage === "bn" ? (bnMessages[message] || message) : message;
  backupStatus.dataset.state = isError ? "error" : "success";
}

function readBackupObject(key) {
  try { const value = JSON.parse(localStorage.getItem(key) || "{}"); return value && typeof value === "object" && !Array.isArray(value) ? value : {}; }
  catch { return {}; }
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
      completedLessons: getCompletedLessons().filter((id) => knownLessonIds.includes(id)),
      practiceAnswers: readBackupObject(lessonWorkStorageKey)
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
      const validPractice = backup.practiceAnswers === undefined ||
        (backup.practiceAnswers && typeof backup.practiceAnswers === "object" &&
          !Array.isArray(backup.practiceAnswers) &&
          Object.entries(backup.practiceAnswers).length <= 100 &&
          Object.entries(backup.practiceAnswers).every(([id, answer]) =>
            knownLessonIds.includes(id) && typeof answer === "string" && answer.length <= 3000));
      if (!validNotes || !validProjects || !validProgress || !validPractice) {
        throw new Error("The backup contains invalid or unsupported data.");
      }
      if (!window.confirm("Restore this backup? It will replace notes, projects and lesson progress currently saved in this browser.")) {
        setBackupStatus("Restore cancelled. Your current data was not changed.");
        return;
      }
      const keys = [storageKey, projectStorageKey, progressKey, lessonWorkStorageKey];
      const previous = keys.map((key) => localStorage.getItem(key));
      try {
        localStorage.setItem(storageKey, JSON.stringify(backup.notes));
        localStorage.setItem(projectStorageKey, JSON.stringify(backup.projects));
        localStorage.setItem(progressKey, JSON.stringify(backup.completedLessons.filter((id) => knownLessonIds.includes(id))));
        localStorage.setItem(lessonWorkStorageKey, JSON.stringify(backup.practiceAnswers || {}));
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



// Guided lessons: every roadmap item opens a complete study panel with an example and task.
const lessonGuides = {
"py-start":["Python executes instructions from top to bottom. print() displays text; comments beginning with # are ignored.","print('Hello, Mamun!')\n# This is a comment\nprint('Welcome to Python')","Change the program so it prints your own welcome message.","python"],
"py-variables":["A variable is a named place to keep a value. Strings contain text, integers are whole numbers, floats are decimals, and booleans are True or False.","name = 'Mamun'\nage = 25\nheight = 1.72\nis_learning = True\nprint(name, age, height, is_learning)","Create name, age and city variables, then print them.","python"],
"py-input":["input() reads text from the user. Convert numeric text with int() or float() before doing arithmetic.","name = input('Your name: ')\nage = int(input('Your age: '))\nprint('Hello', name)\nprint('Next year:', age + 1)","Ask for two numbers and print their sum.","python"],
"py-operators":["Operators perform calculations and comparisons. and/or combine conditions; == compares values while = assigns a value.","a = 12\nb = 5\nprint(a + b, a - b, a * b, a / b)\nprint(a > b)\nprint(a > 10 and b < 10)","Calculate the area of a rectangle using length * width.","python"],
"py-conditions":["if/elif/else chooses which block runs. A colon starts a block and indentation groups its statements.","age = 25\nif age < 18:\n    print('Under 18')\nelif age <= 60:\n    print('Allowed')\nelse:\n    print('Senior')","Test ages 15, 25 and 65. Change the conditions and compare results.","python"],
"py-loops":["A for loop repeats over a sequence. range(1, 4) produces 1, 2, 3. break exits; continue skips to the next turn.","for number in range(1, 6):\n    print(number)\n\nfor number in range(1, 6):\n    if number == 3:\n        continue\n    print('Value:', number)","Print the 5 times table from 1 to 10. Avoid an endless while loop.","python"],
"py-collections":["Lists are ordered and editable; tuples are ordered and fixed; dictionaries store key/value pairs.","skills = ['Python', 'HTML', 'CSS']\nskills.append('JavaScript')\nprofile = {'name': 'Mamun', 'age': 25}\nprint(skills[0])\nprint(profile['name'])","Create a list of three favourite topics and print each with a for loop.","python"],
"py-functions":["Functions package reusable instructions. Parameters receive input and return sends a result back to the caller.","def add(a, b):\n    return a + b\n\nresult = add(7, 5)\nprint(result)","Write a function that converts minutes to seconds.","python"],
"py-files":["Use try/except to handle expected errors. Files should be opened with with so Python closes them automatically.","try:\n    number = int('25')\n    print(number)\nexcept ValueError:\n    print('Please enter a whole number')\n\n# File example for a normal Python environment:\n# with open('notes.txt', 'w') as file:\n#     file.write('My study note')","Handle a ValueError when converting the text 'hello' to an integer.","python"],
"py-project":["A mini project combines input, variables, conditions, loops and functions. Build a small quiz, test normal and unusual inputs, then improve it.","score = 0\nanswer = input('What does print() do? ')\nif answer.strip().lower() == 'displays text':\n    score += 1\nprint('Score:', score, '/ 1')","Add two questions and show a final score. Test correct and incorrect answers.","python"],
"web-html":["HTML gives a page its structure. Elements use opening and closing tags; semantic elements describe the meaning of content.","<!doctype html>\n<html lang=\"en\">\n<head><meta charset=\"utf-8\"><title>My page</title></head>\n<body>\n  <h1>My profile</h1>\n  <p>I am learning web development.</p>\n  <a href=\"https://example.com\">Example link</a>\n</body>\n</html>","Create a profile page with a heading, paragraph and link.","web"],
"web-forms":["Forms collect information. Connect each label to an input with matching for/id values; required asks the browser to check that a value exists.","<form>\n  <label for=\"email\">Email</label>\n  <input id=\"email\" name=\"email\" type=\"email\" required>\n  <button type=\"submit\">Send</button>\n</form>","Add a name field and a required email field to a signup form.","web"],
"web-css":["CSS controls appearance. A selector chooses elements; declarations use property: value; and braces group the rules.","body { font-family: Arial, sans-serif; }\nh1 { color: seagreen; }\n.card { padding: 20px; border: 1px solid #ccc; border-radius: 12px; }","Style your profile heading and add spacing around a card.","web"],
"web-layout":["The box model is content + padding + border + margin. Flexbox and Grid arrange items; media queries adapt layouts to screen width.",".container { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }\n* { box-sizing: border-box; }\n@media (max-width: 600px) {\n  .container { grid-template-columns: 1fr; }\n}","Make a two-column layout become one column on a narrow screen.","web"],
"web-js":["JavaScript adds behaviour. Use const for values that are not reassigned, let for changing values, and === for strict comparison.","const name = 'Mamun';\nlet score = 0;\nscore = score + 1;\nif (score === 1) {\n  console.log('Hello ' + name);\n}","Write a function that accepts two numbers and returns their total.","web"],
"web-dom":["The DOM is the browser's object model of a page. Select an element, listen for an event and update textContent safely.","const button = document.querySelector('#hello');\nbutton.addEventListener('click', () => {\n  document.querySelector('#message').textContent = 'Button clicked!';\n});","Create a button that changes a paragraph when clicked.","web"],
"web-project":["A web project combines structure, styling and behaviour. Test links, forms, keyboard navigation, mobile widths and the browser console.","<main>\n  <h1>My portfolio</h1>\n  <p>Projects and learning notes.</p>\n  <button id=\"show\">Show message</button>\n  <p id=\"result\"></p>\n</main>\n<script>\ndocument.querySelector('#show').onclick = () => {\n  document.querySelector('#result').textContent = 'It works!';\n};\n</script>","Build a one-page portfolio and test it at desktop and mobile widths.","web"],
"sec-os":["Protect devices with updates, screen locks, standard user accounts, least privilege and tested backups. A process is a running program; permissions control access.","# Safe checks on your own computer:\n# Windows: Settings > Windows Update\n# Review installed apps and remove what you do not use.\n# Keep a separate backup of important files.","Write down your device update status and where your backup is stored.","security"],
"sec-network":["An IP address identifies a network interface. Private addresses are used inside local networks; DNS maps names to addresses; ports identify services.","# Read-only commands on your own device:\n# Windows: ipconfig\n# Termux/Linux: ip addr\n# DNS lookup: nslookup example.com","Record your own device's local IP, router address and DNS provider. Do not scan networks you do not own.","security"],
"sec-http":["HTTP is a request/response protocol. HTTPS protects traffic in transit using TLS. Common status codes include 200, 301, 404 and 500.","GET / HTTP/1.1\nHost: example.com\n\n# Example status meanings:\n# 200 OK | 301 Redirect | 404 Not Found","Explain why a login page should use HTTPS and what a 404 response means.","security"],
"sec-auth":["Authentication checks who you are; authorization checks what you may do. Use unique passwords, a password manager and multi-factor authentication.","# Defensive account checklist:\n# 1. Use a unique long password\n# 2. Enable MFA\n# 3. Review active sessions\n# 4. Save recovery codes securely","Choose one important account and complete its security checklist without sharing secrets here.","security"],
"sec-web":["Web security includes server-side validation, access checks, safe output encoding, secure cookies, updates and useful but non-revealing error messages.","// Safer text insertion in browser JavaScript:\nconst message = document.querySelector('#message');\nmessage.textContent = userSuppliedText;\n// Avoid inserting untrusted input with innerHTML.","Review one form in your own app: where is input validated and who can access the result?","security"],
"sec-method":["Only test systems when you have explicit permission. Define the target, allowed methods, time window, test accounts, data handling and stop conditions before testing.","# Example lab scope:\n# Target: localhost test application\n# Owner: me\n# Allowed: normal manual testing\n# Excluded: public systems and real user data\n# Stop: unexpected impact or data exposure","Write a scope statement for a localhost-only practice app.","security"],
"sec-project":["A defensive assessment records an asset, observation, impact, evidence and recommended fix. Prioritize practical risk and verify the fix afterwards.","# Finding template:\n# Title: Missing security header\n# Asset: My local test page\n# Evidence: Header absent in local response\n# Impact: Reduced browser protection\n# Fix: Configure and retest the header","Create a short report for one safe configuration improvement in your own lab.","security"],
"cyber-ethics":["Cybersecurity work must be authorized. Confidentiality, integrity and availability are the core security goals; scope defines what is allowed.","# Permission checklist:\n# Owner approval: yes/no\n# Target: exact lab asset\n# Allowed tests: listed\n# Stop contact: documented","Write a clear permission statement for your own lab.","security"],
"cyber-os":["Keep operating systems patched, remove unused accounts, use least privilege, enable device encryption where available and maintain backups.","# Defensive routine:\n# Check updates\n# Review user accounts\n# Enable screen lock\n# Verify backup restore","Make a weekly device-maintenance checklist.","security"],
"cyber-network":["Understand local/private IPs, subnet masks, gateways, DHCP, DNS and common ports before troubleshooting or assessing a network.","# View your own network settings:\n# Windows: ipconfig /all\n# Linux/Termux: ip route\n# DNS: nslookup example.com","Draw a simple map of your own router, laptop and phone.","security"],
"cyber-web":["HTTPS encrypts data in transit; cookies may hold session identifiers; security headers help browsers enforce safer behaviour.","# Inspect a site you own in browser DevTools:\n# Network > select document > Response Headers\n# Review HTTPS and security headers.","Check the response headers of your own local test app and note one improvement.","security"],
"cyber-identity":["Use unique credentials and MFA. Password hashing stores a derived verifier rather than the original password; sessions should expire and be protected.","# Account review:\n# Unique password? MFA enabled?\n# Recovery method current?\n# Unknown sessions removed?","Complete an account review. Never paste passwords or recovery codes into the lab.","security"],
"cyber-threats":["Phishing often uses urgency, unexpected attachments, mismatched domains or requests for secrets. Verify through a separate trusted channel.","# Pause before clicking:\n# Check sender and domain\n# Inspect unexpected links\n# Never share one-time codes\n# Report suspicious messages","List three warning signs from a fictional suspicious email.","security"],
"cyber-securedev":["Validate input on the server, encode output for its context, enforce authorization on every protected action and keep dependencies updated.","// Treat user content as text:\nelement.textContent = submittedValue;\n// Validate expected length and format on the server too.","Review a form in your own project and list its validation and access controls.","security"],
"cyber-response":["For an incident: recognize, contain safely, preserve evidence, recover from trusted backups, rotate affected credentials and document lessons.","# Home incident notes:\n# What happened and when?\n# Which device/account?\n# What was disconnected or secured?\n# Evidence preserved?\n# Recovery steps?","Draft a response checklist for a compromised personal account.","security"],
"cyber-report":["A useful report is reproducible and respectful: state scope, observation, evidence, impact, severity, fix and retest result.","# Finding:\n# Summary:\n# Affected asset:\n# Evidence:\n# Impact:\n# Recommendation:\n# Retest:","Write one finding about a harmless issue in your own local lab.","security"]
};

const lessonPanel = document.createElement("section");
lessonPanel.className = "guided-lesson-panel";
lessonPanel.hidden = true;
lessonPanel.setAttribute("aria-live", "polite");
const progressPanel = document.querySelector("#page-learn .progress-panel");
progressPanel?.after(lessonPanel);

function openGuidedLesson(id, article) {
  const guide = lessonGuides[id];
  if (!guide) return;
  const title = article.querySelector("b")?.textContent || "Study lesson";
  const description = article.querySelector("p")?.textContent || "";
  const task = guide[2];
  lessonPanel.replaceChildren();
  const head = document.createElement("div");
  head.className = "guided-lesson-head";
  const heading = document.createElement("div");
  const eyebrow = document.createElement("span");
  eyebrow.className = "eyebrow";
  eyebrow.textContent = "LESSON WORKSPACE";
  const h = document.createElement("h3");
  h.textContent = title;
  heading.append(eyebrow, h);
  const close = document.createElement("button");
  close.type = "button";
  close.className = "secondary-button";
  close.textContent = "Close lesson";
  close.addEventListener("click", () => { lessonPanel.hidden = true; });
  head.append(heading, close);
  const explainTitle = document.createElement("h4");
  explainTitle.textContent = "Understand the concept";
  const explain = document.createElement("p");
  explain.textContent = guide[0] + " " + description;
  const exampleTitle = document.createElement("h4");
  exampleTitle.textContent = "Example";
  const code = document.createElement("pre");
  code.className = "guided-lesson-code";
  code.textContent = guide[1];
  const taskTitle = document.createElement("h4");
  taskTitle.textContent = "Your practice task";
  const taskText = document.createElement("p");
  taskText.textContent = task;
  const workLabel = document.createElement("label");
  workLabel.className = "guided-work-label";
  workLabel.textContent = "Your answer / notes";
  workLabel.htmlFor = "guided-work-answer";
  const workAnswer = document.createElement("textarea");
  workAnswer.id = "guided-work-answer";
  workAnswer.className = "guided-work-answer";
  workAnswer.rows = 4;
  workAnswer.maxLength = 3000;
  workAnswer.placeholder = "Write your solution, notes or what you learned…";
  workAnswer.setAttribute("aria-label", "Your practice answer");
  const lessonWorkKey = lessonWorkStorageKey;
  let savedWork = {};
  try { savedWork = JSON.parse(localStorage.getItem(lessonWorkKey) || "{}") || {}; } catch {}
  workAnswer.value = typeof savedWork[id] === "string" ? savedWork[id] : "";
  const saveWork = document.createElement("button");
  saveWork.type = "button";
  saveWork.className = "secondary-button";
  saveWork.textContent = "Save practice answer";
  const workStatus = document.createElement("span");
  workStatus.className = "guided-work-status";
  workStatus.setAttribute("role", "status");
  saveWork.addEventListener("click", () => {
    try {
      let allWork = {};
      try { allWork = JSON.parse(localStorage.getItem(lessonWorkKey) || "{}") || {}; } catch {}
      allWork[id] = workAnswer.value;
      localStorage.setItem(lessonWorkKey, JSON.stringify(allWork));
      workStatus.textContent = "Saved on this device ✓";
    } catch {
      workStatus.textContent = "Could not save. Check browser storage space/settings.";
    }
  });
  const workActions = document.createElement("div");
  workActions.className = "guided-work-actions";
  workActions.append(saveWork, workStatus);
  const actions = document.createElement("div");
  actions.className = "guided-lesson-actions";
  const copy = document.createElement("button");
  copy.type = "button";
  copy.className = "secondary-button";
  copy.textContent = "Copy example";
  copy.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(guide[1]); copy.textContent = "Copied ✓"; }
    catch { copy.textContent = "Select and copy the example"; }
  });
  const go = document.createElement("button");
  go.type = "button";
  go.className = "primary-button";
  go.textContent = guide[3] === "python" ? "Open Python Lab" : guide[3] === "web" ? "Open Web Lab" : "Open Security Lessons";
  go.addEventListener("click", () => {
    showPage(guide[3] === "python" ? "python-lab" : guide[3] === "web" ? "web-lab" : "security");
  });
  actions.append(copy, go);
  const note = document.createElement("p");
  note.className = "guided-lesson-note";
  note.textContent = "Study the explanation, try the example, then complete the practice task. Mark this lesson complete only when you are comfortable with it.";
  lessonPanel.append(head, explainTitle, explain, exampleTitle, code, taskTitle, taskText, workLabel, workAnswer, workActions, actions, note);
  lessonPanel.hidden = false;
  lessonPanel.scrollIntoView({ behavior: "smooth", block: "start" });
}

document.querySelectorAll("[data-lesson-id]").forEach((button) => {
  const article = button.closest(".lesson-item");
  if (!article || article.querySelector(".open-lesson-button")) return;
  const open = document.createElement("button");
  open.type = "button";
  open.className = "open-lesson-button";
  open.textContent = "Open lesson";
  open.addEventListener("click", () => openGuidedLesson(button.dataset.lessonId, article));
  button.before(open);
});

// Show the initial page only after all page and Python-lab state is initialized.
showPage(location.hash.slice(1) || "home");
