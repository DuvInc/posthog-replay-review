// Ten invented session timelines, in the exact text format `buildTimeline`
// writes, each labelled by a human: worth a founder's read or not, and if so
// the main category. Used by `test/eval-models.mjs`. No real session was used.

const tl = (id, duration, lines) => {
  const body = lines.map(([at, kind, text], i) => `${String(i + 1).padStart(3)} ${at} ${kind.padEnd(7)} ${text}`);
  return { id, text: [`session ${id}`, `duration ${duration}, viewport 1440px wide`, "signals: not scored", "", ...body].join("\n") + "\n" };
};

export const PRODUCT = "An online tool that translates CSV files with AI. People upload a file, pick columns and languages, pay with credits and download the translated file.";

export const CASES = [
  {
    worth: true, category: "blocked_by_price",
    ...tl("price-wall", "03:10", [
      ["00:00", "nav", "/app/new"], ["00:08", "click", "button \"Upload CSV\""], ["00:15", "screen", "catalog.csv, 4,200 rows, 6 columns"],
      ["00:31", "click", "checkbox \"German\""], ["00:33", "click", "checkbox \"Spanish\""], ["00:40", "click", "button \"Translate\""],
      ["00:41", "screen", "dialog: This translation needs 18,400 credits. You have 500."], ["00:58", "click", "link \"See plans\""],
      ["01:02", "nav", "/pricing"], ["02:40", "idle", "1 min 38 s without input"], ["03:10", "nav", "tab closed"],
    ]),
  },
  {
    worth: true, category: "bug",
    ...tl("download-broken", "02:05", [
      ["00:00", "nav", "/app/jobs/812"], ["00:05", "screen", "Your file is ready"], ["00:07", "click", "button \"Download\""],
      ["00:08", "console", "TypeError: Cannot read properties of undefined (reading 'url')"], ["00:12", "click", "button \"Download\""],
      ["00:13", "console", "TypeError: Cannot read properties of undefined (reading 'url')"], ["00:20", "click", "button \"Download\""],
      ["00:45", "nav", "/help"], ["01:30", "click", "link \"Contact support\""], ["02:05", "type", "message (masked)"],
    ]),
  },
  {
    worth: true, category: "ux_friction",
    ...tl("column-picker", "04:20", [
      ["00:00", "nav", "/app/new"], ["00:10", "screen", "products.csv, 900 rows, 14 columns"], ["00:20", "click", "checkbox \"sku\""],
      ["00:22", "click", "checkbox \"sku\""], ["00:30", "click", "checkbox \"title\""], ["00:35", "click", "checkbox \"description\""],
      ["00:50", "click", "button \"Next\""], ["00:51", "screen", "toast: Select at least one column to translate"],
      ["01:10", "click", "checkbox \"title\""], ["01:12", "click", "button \"Next\""], ["01:13", "screen", "toast: Select at least one column to translate"],
      ["02:30", "click", "label \"Translate this column\""], ["02:31", "click", "button \"Next\""], ["02:40", "screen", "Choose languages"],
    ]),
  },
  {
    worth: true, category: "confusion",
    ...tl("lost-in-settings", "05:40", [
      ["00:00", "nav", "/app"], ["00:20", "click", "link \"Settings\""], ["00:25", "nav", "/app/settings"], ["00:50", "click", "link \"Billing\""],
      ["01:10", "click", "link \"API keys\""], ["01:40", "click", "link \"Workspace\""], ["02:10", "nav", "/app"], ["02:30", "click", "link \"Docs\""],
      ["02:35", "nav", "/docs"], ["03:20", "nav", "/docs/getting-started"], ["04:40", "nav", "/app"], ["05:40", "idle", "1 min without input"],
    ]),
  },
  {
    worth: true, category: "unexpected_use",
    ...tl("used-as-glossary", "06:00", [
      ["00:00", "nav", "/app/new"], ["00:15", "screen", "glossary.csv, 12 rows, 2 columns"], ["00:30", "click", "checkbox \"term\""],
      ["00:35", "click", "checkbox \"Japanese\""], ["00:40", "click", "button \"Translate\""], ["00:55", "click", "button \"Download\""],
      ["01:10", "nav", "/app/new"], ["01:20", "screen", "glossary.csv, 1 row, 1 column"], ["01:30", "click", "button \"Translate\""],
      ["02:00", "nav", "/app/new"], ["02:10", "screen", "word.csv, 1 row, 1 column"], ["02:20", "click", "button \"Translate\""],
      ["03:00", "event", "job_created (rows=1)"], ["04:00", "event", "job_created (rows=1)"], ["05:00", "event", "job_created (rows=1)"],
    ]),
  },
  {
    worth: true, category: "ux_friction",
    ...tl("signup-abandon", "01:50", [
      ["00:00", "nav", "/signup"], ["00:10", "type", "email (masked)"], ["00:20", "type", "password (masked)"], ["00:22", "click", "button \"Create account\""],
      ["00:23", "screen", "Password must contain 12 characters, a number and a symbol"], ["00:40", "type", "password (masked)"],
      ["00:42", "click", "button \"Create account\""], ["00:43", "screen", "Password must contain 12 characters, a number and a symbol"],
      ["01:20", "type", "password (masked)"], ["01:22", "click", "button \"Create account\""], ["01:23", "screen", "Password must contain 12 characters, a number and a symbol"],
      ["01:50", "nav", "tab closed"],
    ]),
  },
  {
    worth: false, category: "smooth",
    ...tl("happy-path", "02:30", [
      ["00:00", "nav", "/app/new"], ["00:10", "screen", "shop.csv, 300 rows, 4 columns"], ["00:20", "click", "checkbox \"title\""],
      ["00:25", "click", "checkbox \"French\""], ["00:30", "click", "button \"Translate\""], ["00:31", "screen", "This translation uses 1,200 credits"],
      ["00:35", "click", "button \"Confirm\""], ["01:50", "screen", "Your file is ready"], ["01:55", "click", "button \"Download\""],
      ["02:00", "event", "file_downloaded"], ["02:30", "nav", "/app"],
    ]),
  },
  {
    worth: false, category: "smooth",
    ...tl("bounce-too-short", "00:06", [["00:00", "nav", "/pricing"], ["00:06", "nav", "tab closed"]]),
  },
  {
    worth: false, category: "smooth",
    ...tl("returning-user", "01:40", [
      ["00:00", "nav", "/app"], ["00:05", "click", "link \"Jobs\""], ["00:07", "nav", "/app/jobs"], ["00:15", "click", "row \"catalog.csv, German\""],
      ["00:16", "nav", "/app/jobs/790"], ["00:20", "click", "button \"Download\""], ["00:21", "event", "file_downloaded"], ["01:40", "nav", "tab closed"],
    ]),
  },
  {
    worth: false, category: "smooth",
    ...tl("reads-docs", "03:00", [
      ["00:00", "nav", "/docs"], ["00:40", "nav", "/docs/api"], ["01:30", "nav", "/docs/api/jobs"], ["02:20", "nav", "/docs/cli"], ["03:00", "nav", "tab closed"],
    ]),
  },
];
