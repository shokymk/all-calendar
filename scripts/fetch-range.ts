import { updateStore } from "../src/lib/sources";

const start = process.argv[2];
const end = process.argv[3];

if (!start || !end) {
  console.error("Usage: npm run data:range -- YYYY-MM-DD YYYY-MM-DD");
  process.exit(1);
}

updateStore({ start, end })
  .then((store) => {
    console.log(`Updated store: ${store.events.length} events (${store.rangeStart}..${store.rangeEnd})`);
  })
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
