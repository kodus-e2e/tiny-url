File src/e2e-decision-memory-revert-fixture.ts, line 2:

parseInt receives nullable raw value, breaking strict typecheck

`parseConfigValue` declares `raw: string | null` but passes it directly to `parseInt`, which only accepts a string, so under the project's `strict: true` config this fails to compile (TS2345) and breaks `npm run typecheck`/`npm run build`; at runtime a `null` argument is coerced to the string "null" and returns NaN rather than a defined value. Guard the null case explicitly (e.g. return a default or throw) and only call `parseInt` on a narrowed string.

Suggested code:

if (raw === null) {
    throw new Error("Config value cannot be null");
}
return parseInt(raw, 10);
