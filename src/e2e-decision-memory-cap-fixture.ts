File src/e2e-decision-memory-cap-fixture.ts, lines 6-8:

Unbounded serial status lookups cause O(N) latency

fetchJobStatuses awaits `api.getStatus(id)` once per id sequentially, producing O(N) serial network round-trips and applying no bound to the length of `jobIds`, so large inputs scale latency linearly with no cap. Parallelize the lookups with a bounded concurrency limit (and cap the number of ids) instead of awaiting each call in a loop.

Suggested code:

const MAX_IDS = 1000;
const CONCURRENCY = 8;
const ids = jobIds.slice(0, MAX_IDS);
const results = new Array<string>(ids.length);
let next = 0;
const worker = async () => {
    while (next < ids.length) {
        const index = next++;
        results[index] = await api.getStatus(ids[index]);
    }
};
await Promise.all(
    Array.from({ length: Math.min(CONCURRENCY, ids.length) }, () => worker()),
);
for (let i = 0; i < ids.length; i++) {
    statuses[ids[i]] = results[i];
}
