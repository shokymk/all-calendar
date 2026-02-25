import { updateStore } from "../src/lib/sources";

const start = "2025-01-01";
const end = new Date().toISOString().slice(0, 10);

updateStore({ start, end })
  .then((store) => {
    console.log(`Seeded historical store: ${store.events.length} events (${store.rangeStart}..${store.rangeEnd})`);
  })
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
