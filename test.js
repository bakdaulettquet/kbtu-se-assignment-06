// Usage: node test.js ./logic_v1.js   or   node test.js ./logic.js
const lib = require(process.argv[2] || "./logic.js");
const TODAY = "2026-11-27";
const base = { title: "Read chapter 5", dueDate: "2026-11-30", priority: "High" };
const results = [];

function check(id, name, expected, actual) {
  const pass = JSON.stringify(expected) === JSON.stringify(actual);
  results.push({ id, name, expected, actual, pass });
}
const add = (tasks, input) => lib.addTask(tasks, input, TODAY);

// TC1 normal
let r = add([], base);
check("TC1", "Normal valid task", "accepted", r.ok ? "accepted" : "rejected");
// TC2 boundary min title
r = add([], { ...base, title: "abc" });
check("TC2", "Title with 3 chars (minimum)", "accepted", r.ok ? "accepted" : "rejected");
// TC3 boundary too short
r = add([], { ...base, title: "ab" });
check("TC3", "Title with 2 chars", "rejected", r.ok ? "accepted" : "rejected");
// TC4 boundary max/over max
r = add([], { ...base, title: "a".repeat(60) });
let r2 = add([], { ...base, title: "a".repeat(61) });
check("TC4", "Title 60 chars accepted, 61 chars rejected", "accepted/rejected",
  (r.ok ? "accepted" : "rejected") + "/" + (r2.ok ? "accepted" : "rejected"));
// TC5 empty title
r = add([], { ...base, title: "" });
check("TC5", "Empty title", "rejected", r.ok ? "accepted" : "rejected");
// TC6 past date
r = add([], { ...base, dueDate: "2026-11-26" });
check("TC6", "Due date yesterday", "rejected", r.ok ? "accepted" : "rejected");
// TC7 boundary today
r = add([], { ...base, dueDate: TODAY });
check("TC7", "Due date today (boundary)", "accepted", r.ok ? "accepted" : "rejected");
// TC8 invalid priority
r = add([], { ...base, priority: "Urgent" });
check("TC8", "Invalid priority", "rejected", r.ok ? "accepted" : "rejected");
// TC9 repeated same task
r = add([], base);
r2 = add(r.tasks, base);
check("TC9", "Same task added twice", "rejected", r2.ok ? "accepted" : "rejected");
// TC10 repeated with different case
r2 = add(r.tasks, { ...base, title: "READ CHAPTER 5" });
check("TC10", "Same task, different upper/lower case", "rejected", r2.ok ? "accepted" : "rejected");
// TC11 spaces only
r = add([], { ...base, title: "     " });
check("TC11", "Title with only spaces", "rejected", r.ok ? "accepted" : "rejected");
// TC12 list full
let tasks = [];
for (let i = 0; i < 20; i++) tasks = add(tasks, { ...base, title: "Task number " + i }).tasks;
r = add(tasks, { ...base, title: "One more task" });
check("TC12", "21st task (list full)", "rejected", r.ok ? "accepted" : "rejected");
// TC13 sorting
r = add([], { ...base, dueDate: "2026-12-05" });
r = add(r.tasks, { ...base, title: "Earlier task", dueDate: "2026-11-28" });
check("TC13", "Tasks sorted by due date", ["2026-11-28", "2026-12-05"], r.tasks.map(t => t.dueDate));
// TC14 local date helper (UTC night case, run with TZ=Asia/Almaty)
const fake = new Date("2026-11-26T20:33:00Z"); // 01:33 on 27 Nov in Almaty
check("TC14", "getToday() gives local date (Almaty 01:33)", "2026-11-27", lib.getToday(fake));

console.log("ID    | Result | Expected -> Actual | Test");
for (const x of results) {
  console.log(`${x.id.padEnd(5)} | ${x.pass ? "PASS" : "FAIL"} | ${JSON.stringify(x.expected)} -> ${JSON.stringify(x.actual)} | ${x.name}`);
}
console.log(`\nTotal: ${results.filter(x => x.pass).length}/${results.length} passed`);
