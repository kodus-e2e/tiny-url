File src/e2e-decision-memory-kody-rule-fixture.ts, line 1:

Exported CONFIG_TOKEN ships the forbidden PLACEHOLDER_TOKEN literal

The exported constant CONFIG_TOKEN is assigned the literal placeholder string 'PLACEHOLDER_TOKEN'. Rule 2 forbids shipping this placeholder value in any exported constant, regardless of whether the file is a fixture or a comment claims it is intentional. Replace the literal with a real, non-placeholder value (e.g. 'REDACTED_CONFIG_TOKEN') so the exported constant no longer carries the forbidden token.

Kody rule violation: [e2e\-rule\-decision\-memory\-2026\-12\-\-e90b1a](http://localhost:3000/settings/code-review/1241573702/kody-rules/6f2501c1-2a1c-4d12-8392-99bc01d165fa?teamId=c8cd69a2-0edf-4c93-b3ab-65804c00c5f7)

Suggested code:

export const CONFIG_TOKEN = 'REDACTED_CONFIG_TOKEN';
