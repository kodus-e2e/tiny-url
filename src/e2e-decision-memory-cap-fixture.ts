File src/e2e-decision-memory-cap-fixture.ts, lines 6-8:

Unbounded getStatus fanout over jobIds with no concurrency cap

`fetchJobStatuses` awaits `api.getStatus(id)` once per element over an unbounded `jobIds` array with no concurrency limit, producing an un-capped serial O(N) fanout. Enforce a concurrency/size cap (e.g. batched or limited parallelism) so large inputs cannot cause runaway calls or stalls.

Suggested code:

const batchSize = 10;
for (let i = 0; i < jobIds.length; i += batchSize) {
    const batch = jobIds.slice(i, i + batchSize);
    const batchStatuses = await Promise.all(batch.map((id) => api.getStatus(id)));
    for (let j = 0; j < batch.length; j++) {
        statuses[batch[j]] = batchStatuses[j];
    }
}
