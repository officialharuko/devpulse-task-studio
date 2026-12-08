const STORAGE_KEY = "devpulse_tasks_v1";
const THEME_KEY = "devpulse_theme_v1";

const DEFAULT_TASKS = [
  {
    id: crypto.randomUUID(),
    title: "Calibrate ESP-NOW packet retry timeout",
    tag: "firmware",
    priority: "high",
    status: "in-progress",
    createdAt: new Date().toISOString()
  },
  {
    id: crypto.randomUUID(),
    title: "Add battery voltage chart to SolarFlow dashboard",
    tag: "frontend",
    priority: "medium",
    status: "backlog",
    createdAt: new Date().toISOString()
  },
  {
    id: crypto.randomUUID(),
    title: "Review rover motor PWM safety deadband",
    tag: "robotics",
    priority: "high",
    status: "review",
    createdAt: new Date().toISOString()
  },
  {
    id: crypto.randomUUID(),
    title: "Initialize Git repositories with clean .gitignore",
    tag: "devops",
    priority: "low",
    status: "done",
    createdAt: new Date().toISOString()
  }
];

/**
 * Load persisted tasks or seed defaults on first run.
 */
export function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [...DEFAULT_TASKS];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...DEFAULT_TASKS];
  } catch {
    return [...DEFAULT_TASKS];
  }
}

export function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export function loadTheme() {
  return localStorage.getItem(THEME_KEY) || "dark";
}

export function saveTheme(theme) {
  localStorage.setItem(THEME_KEY, theme);
}
