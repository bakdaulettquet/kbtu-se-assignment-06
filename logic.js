// FINAL (v2) - core logic and input validation. No HTML here.
const MAX_TASKS = 20;
const PRIORITIES = ["Low", "Medium", "High"];

// Fix #2: use LOCAL date, not UTC
function getToday(now = new Date()) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

// ---------- Input validation ----------
function cleanTitle(title) {
  return String(title || "").trim().replace(/\s+/g, " ");
}

function validateTask(input, tasks, today) {
  const errors = [];
  const title = cleanTitle(input.title); // Fix #3: trim spaces
  if (title.length < 3 || title.length > 60) {
    errors.push("Title must be 3 to 60 characters.");
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.dueDate || "")) {
    errors.push("Due date is required.");
  } else if (input.dueDate < today) {
    errors.push("Due date cannot be in the past.");
  }
  if (!PRIORITIES.includes(input.priority)) {
    errors.push("Priority must be Low, Medium or High.");
  }
  // Fix #3: duplicate check ignores upper/lower case
  if (tasks.some(t => t.title.toLowerCase() === title.toLowerCase() && t.dueDate === input.dueDate)) {
    errors.push("This task already exists for that date.");
  }
  if (tasks.length >= MAX_TASKS) {
    errors.push("Task list is full (maximum 20 tasks).");
  }
  return errors;
}

// ---------- Core logic ----------
function addTask(tasks, input, today) {
  const errors = validateTask(input, tasks, today);
  if (errors.length > 0) return { ok: false, errors, tasks };
  const newTask = { title: cleanTitle(input.title), dueDate: input.dueDate, priority: input.priority };
  const updated = [...tasks, newTask].sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  return { ok: true, errors: [], tasks: updated };
}

if (typeof module !== "undefined") module.exports = { getToday, validateTask, addTask, MAX_TASKS };
