File src/e2e-decision-memory-revert-fixture.ts, line 2:

Null config value reaches parseInt and yields NaN

The declared `string | null` parameter is passed straight to `parseInt`, which fails type-checking under `strict` and at runtime coerces `null` to "null" and returns `NaN` as a valid `number`. Narrow the parameter with an explicit null/undefined guard that returns a default or throws before parsing.

Suggested code:

if (raw == null) {
    throw new Error("Config value is missing");
}
return parseInt(raw, 10);
