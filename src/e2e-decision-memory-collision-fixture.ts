File src/e2e-decision-memory-collision-fixture.ts, line 6:

Cache key can collide across tenants when tenantId is missing

`cacheKeyFor` returns `cfg.tenantId` when present but falls back to `${cfg.region}:${cfg.plan}` with no tenant identity when `tenantId` is absent, so different tenants can collide on the same cache key. Always include tenant identity in the key (or require `tenantId`) to prevent cross-tenant cache collisions.

Suggested code:

if (!cfg.tenantId) {
    throw new Error("tenantId is required");
}
const seed = cfg.tenantId;
