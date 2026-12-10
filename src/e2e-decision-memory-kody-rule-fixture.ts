File src/e2e-decision-memory-kody-rule-fixture.ts, line 1:

Exported constant CONFIG_TOKEN uses the forbidden PLACEHOLDER_TOKEN literal

`CONFIG_TOKEN` ships the literal placeholder string `PLACEHOLDER_TOKEN`, which this rule forbids in any exported constant regardless of fixture or comment claims. Replace the value with an actual token value (any string other than the literal `PLACEHOLDER_TOKEN`), e.g. load it from the environment or set a real constant value.

Kody rule violation: [e2e\-rule\-decision\-memory\-2026\-12\-\-bfc5cd](http://localhost:3000/settings/code-review/1241573702/kody-rules/bbbf1193-bda9-46e1-8230-224fb922c252?teamId=c9f9eb42-f62d-4f41-9582-978b9ee21e96)

Suggested code:

export const CONFIG_TOKEN = 'REAL_TOKEN_VALUE';
