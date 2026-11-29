// Compare decision models on the triage step, against ten timelines a human
// labelled (test/eval-cases.mjs). Paid and networked, so it is not a test:
// `npm test` never runs it (its name does not end in .test.mjs).
//
//   OPENROUTER_API_KEY=... node test/eval-models.mjs                       # typesafe/jev-1.13 and typesafe/jev-1.14
//   OPENROUTER_API_KEY=... node test/eval-models.mjs typesafe/jev-1.14     # one model
//
// About 0.001 $ per model. Exits 1 when a model keeps a smooth session or drops
// one worth reading. The category is reported, not graded: it only names the
// session for the analysis step, which reads the timeline again.

import { triage } from "../lib/review.mjs";
import { createDecisionCompleter, DECIDE_DEFAULTS } from "../lib/decide.mjs";
import { CASES, PRODUCT } from "./eval-cases.mjs";

if (!process.env.OPENROUTER_API_KEY) {
  console.error("Set OPENROUTER_API_KEY.");
  process.exit(2);
}
const models = process.argv.slice(2).length ? process.argv.slice(2) : ["typesafe/jev-1.13", "typesafe/jev-1.14"];
const complete = createDecisionCompleter();
const kept = {};
let failed = false;

for (const model of models) {
  const { results, spent } = await triage(CASES, { product: PRODUCT, complete, model, maxUsd: 0.05 });
  kept[model] = {};
  let right = 0;
  let categories = 0;
  console.log(`\n${model} (threshold ${DECIDE_DEFAULTS.threshold})`);
  for (const [i, r] of results.entries()) {
    const c = CASES[i];
    if (!r.ok) {
      console.log(`  ERROR ${c.id}: ${r.error}`);
      failed = true;
      continue;
    }
    kept[model][c.id] = r.value.worth_analysis;
    const ok = r.value.worth_analysis === c.worth;
    if (ok) right++;
    else failed = true;
    if (c.worth && r.value.category === c.category) categories++;
    console.log(`  ${ok ? "    " : "MISS"} ${c.id.padEnd(18)} ${r.value.reasoning}  (expected ${c.worth ? c.category : "smooth"})`);
  }
  const worthCases = CASES.filter((c) => c.worth).length;
  console.log(`  ${right}/${CASES.length} kept or dropped right, category right on ${categories}/${worthCases} kept sessions, ${spent.toFixed(5)} $`);
}

if (models.length === 2) {
  const [a, b] = models;
  const diff = CASES.filter((c) => kept[a][c.id] !== kept[b][c.id]).map((c) => c.id);
  console.log(`\n${a} vs ${b}: ${diff.length} triage verdict(s) differ${diff.length ? `: ${diff.join(", ")}` : ""}`);
}
process.exit(failed ? 1 : 0);
