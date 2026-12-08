import { loadTasks, saveTasks, loadTheme, saveTheme } from "./store.js";

let tasks = loadTasks();
let draggedId = null;

// Pomodoro state (25 minutes)
const FOCUS_SECONDS = 25 * 60;
let remainingSeconds = FOCUS_SECONDS;
let timerInterval = null;

const elements = {
  board: document.getElementById("kanbanBoard"),
  statsStrip: document.getElementById("statsStrip"),
  taskForm: document.getElementById("taskForm"),
  taskTitle: document.getElementById("taskTitle"),
  taskTag: document.getElementById("taskTag"),
  taskPriority: document.getElementById("taskPriority"),
  searchInput: document.getElementById("searchInput"),
  priorityFilter: document.getElementById("priorityFilter"),
  exportBtn: document.getElementById("exportBtn"),
  importInput: document.getElementById("importInput"),
  themeBtn: document.getElementById("themeBtn"),
  timerDisplay: document.getElementById("timerDisplay"),
  timerToggle: document.getElementById("timerToggle"),
  timerReset: document.getElementById("timerReset")
};

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  elements.themeBtn.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
  saveTheme(theme);
}

function getFilteredTasks() {
  const query = elements.searchInput.value.trim().toLowerCase();
  const prio = elements.priorityFilter.value;

  return tasks.filter((task) => {
    const matchesQuery =
      !query ||
      task.title.toLowerCase().includes(query) ||
      (task.tag && task.tag.toLowerCase().includes(query));
    const matchesPrio = prio === "all" || task.priority === prio;
    return matchesQuery && matchesPrio;
  });
}

function createTaskCard(task) {
  const card = document.createElement("article");
  card.className = "task-card";
  card.draggable = true;
  card.dataset.id = task.id;

  const top = document.createElement("div");
  top.className = "task-top";

  const title = document.createElement("h3");
  title.className = "task-title";
  title.textContent = task.title;

  const actions = document.createElement("div");
  actions.className = "card-actions";

  const delBtn = document.createElement("button");
  delBtn.className = "icon-btn";
  delBtn.type = "button";
  delBtn.title = "Delete task";
  delBtn.textContent = "✕";
  delBtn.addEventListener("click", () => {
    tasks = tasks.filter((t) => t.id !== task.id);
    saveTasks(tasks);
    render();
  });

  actions.appendChild(delBtn);
  top.append(title, actions);

  const meta = document.createElement("div");
  meta.className = "task-meta";

  const prioBadge = document.createElement("span");
  prioBadge.className = `badge badge-${task.priority}`;
  prioBadge.textContent = task.priority.toUpperCase();
  meta.appendChild(prioBadge);

  if (task.tag) {
    const tagBadge = document.createElement("span");
    tagBadge.className = "badge";
    tagBadge.textContent = `#${task.tag}`;
    meta.appendChild(tagBadge);
  }

  card.addEventListener("dragstart", () => {
    draggedId = task.id;
  });

  card.append(top, meta);
  return card;
}

function renderStats(filtered) {
  const doneCount = tasks.filter((t) => t.status === "done").length;
  const highCount = tasks.filter((t) => t.priority === "high" && t.status !== "done").length;

  elements.statsStrip.innerHTML = "";
  const chips = [
    `Total: <strong>${tasks.length}</strong>`,
    `Showing: <strong>${filtered.length}</strong>`,
    `Completed: <strong>${doneCount}</strong>`,
    `Open High Priority: <strong>${highCount}</strong>`
  ];
  chips.forEach((html) => {
    const span = document.createElement("span");
    span.className = "stat-chip";
    span.innerHTML = html;
    elements.statsStrip.appendChild(span);
  });
}

function render() {
  const filtered = getFilteredTasks();
  const statuses = ["backlog", "in-progress", "review", "done"];

  statuses.forEach((status) => {
    const zone = elements.board.querySelector(`.dropzone[data-status="${status}"]`);
    const pill = elements.board.querySelector(`[data-count="${status}"]`);
    const items = filtered.filter((t) => t.status === status);

    zone.innerHTML = "";
    items.forEach((task) => zone.appendChild(createTaskCard(task)));
    pill.textContent = String(items.length);
  });

  renderStats(filtered);
}

function setupDropzones() {
  elements.board.querySelectorAll(".dropzone").forEach((zone) => {
    zone.addEventListener("dragover", (e) => {
      e.preventDefault();
      zone.classList.add("drag-over");
    });

    zone.addEventListener("dragleave", () => {
      zone.classList.remove("drag-over");
    });

    zone.addEventListener("drop", (e) => {
      e.preventDefault();
      zone.classList.remove("drag-over");
      if (!draggedId) return;

      const targetStatus = zone.dataset.status;
      tasks = tasks.map((t) => (t.id === draggedId ? { ...t, status: targetStatus } : t));
      draggedId = null;
      saveTasks(tasks);
      render();
    });
  });
}

function formatTime(totalSec) {
  const mins = String(Math.floor(totalSec / 60)).padStart(2, "0");
  const secs = String(totalSec % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

function updateTimerUI() {
  elements.timerDisplay.textContent = formatTime(remainingSeconds);
  elements.timerToggle.textContent = timerInterval ? "Pause" : "Start";
}

elements.timerToggle.addEventListener("click", () => {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    updateTimerUI();
    return;
  }

  timerInterval = setInterval(() => {
    if (remainingSeconds <= 1) {
      clearInterval(timerInterval);
      timerInterval = null;
      remainingSeconds = 0;
      updateTimerUI();
      return;
    }
    remainingSeconds -= 1;
    updateTimerUI();
  }, 1000);
  updateTimerUI();
});

elements.timerReset.addEventListener("click", () => {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  remainingSeconds = FOCUS_SECONDS;
  updateTimerUI();
});

elements.taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = elements.taskTitle.value.trim();
  if (!title) return;

  tasks.unshift({
    id: crypto.randomUUID(),
    title,
    tag: elements.taskTag.value.trim().toLowerCase(),
    priority: elements.taskPriority.value,
    status: "backlog",
    createdAt: new Date().toISOString()
  });

  elements.taskForm.reset();
  saveTasks(tasks);
  render();
});

elements.searchInput.addEventListener("input", render);
elements.priorityFilter.addEventListener("change", render);

elements.themeBtn.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

elements.exportBtn.addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(tasks, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "devpulse-tasks.json";
  a.click();
  URL.revokeObjectURL(url);
});

elements.importInput.addEventListener("change", async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    const parsed = JSON.parse(await file.text());
    if (Array.isArray(parsed)) {
      tasks = parsed;
      saveTasks(tasks);
      render();
    }
  } finally {
    elements.importInput.value = "";
  }
});

applyTheme(loadTheme());
setupDropzones();
updateTimerUI();
render();
