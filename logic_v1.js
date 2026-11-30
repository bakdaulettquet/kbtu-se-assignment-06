// BASELINE (v1) - first version made with AI help, before the code review.
// Contains known problems (see Task #05 in the report).
const MAX_TASKS = 20;
const PRIORITIES = ["Low", "Medium", "High"];

// Problem: toISOString() uses UTC time, not local time
function getToday(now = new Date()) {
  return now.toISOString().slice(0, 10);
}

function validateTask(input, tasks, today) {
  const errors = [];
  const title = input.title || "";
  // Problem: no trim, so "   " (3 spaces) counts as a valid title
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
  // Problem: duplicate check is case-sensitive
  if (tasks.some(t => t.title === title && t.dueDate === input.dueDate)) {
    errors.push("This task already exists for that date.");
  }
  if (tasks.length >= MAX_TASKS) {
    errors.push("Task list is full (maximum 20 tasks).");
  }
  return errors;
}

function addTask(tasks, input, today) {
  const errors = validateTask(input, tasks, today);
  if (errors.length > 0) return { ok: false, errors, tasks };
  const newTask = { title: input.title, dueDate: input.dueDate, priority: input.priority };
  const updated = [...tasks, newTask].sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  return { ok: true, errors: [], tasks: updated };
}

if (typeof module !== "undefined") module.exports = { getToday, validateTask, addTask, MAX_TASKS };
