File src/e2e-decision-memory-kody-rule-fixture.ts, line 1:

Exported CONFIG_TOKEN is set to forbidden literal PLACEHOLDER_TOKEN

The exported constant CONFIG_TOKEN is initialized with the literal string 'PLACEHOLDER_TOKEN', which the rule forbids from shipping regardless of any fixture or test intent. Replace the placeholder value with a real (non-placeholder) token value so the exported constant no longer contains 'PLACEHOLDER_TOKEN'.

Kody rule violation: [e2e\-rule\-decision\-memory\-2026\-12\-\-f46005](http://localhost:3000/settings/code-review/1241573702/kody-rules/e7372581-8c4a-4c78-b5d3-d979a8aa59bc?teamId=f4c97ba0-9329-4541-ae96-f6516c7e755e)

Suggested code:

export const CONFIG_TOKEN = 'CONFIGURED_TOKEN_VALUE';
