import { totals } from "../app/api/visits/store.mjs";
const counts = await totals(null);
console.table(counts);
console.log(
  "Total visits",
  Object.values(counts).reduce((a, b) => a + b, 0),
);
