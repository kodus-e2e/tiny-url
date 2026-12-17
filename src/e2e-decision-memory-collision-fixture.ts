File src/e2e-decision-memory-collision-fixture.ts, lines 6-7:

Missing tenantId fallback collides cache keys across tenants

cacheKeyFor falls back to `${cfg.region}:${cfg.plan}` when `tenantId` is missing, so two different tenants with the same region and plan collide on the same cache key (and a tenantId equal to a region:plan string also collides), risking cross-tenant data leakage. Include a tenant-scoping component in the key or require tenantId so keys are unique per tenant.

Suggested code:

if (!cfg.tenantId) {
    throw new Error("tenantId is required for cache key");
}
return cfg.tenantId;
