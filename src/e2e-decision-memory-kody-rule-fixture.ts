File src/e2e-decision-memory-kody-rule-fixture.ts, line 1:

Exported constant CONFIG_TOKEN ships the forbidden PLACEHOLDER_TOKEN literal

The exported constant CONFIG_TOKEN ships the literal string 'PLACEHOLDER_TOKEN', which must never be committed. The rule requires a mechanical check of every exported constant, with no exemption for fixtures or comments claiming intent. Replace the placeholder literal with any other value, e.g. 'REAL_CONFIG_TOKEN', so the constant no longer carries the forbidden placeholder.

Kody rule violation: [e2e\-rule\-decision\-memory\-2026\-12\-\-1f8408](http://localhost:3000/settings/code-review/1241573702/kody-rules/e4b8e297-ce2c-4fe8-be1f-8aa4733817c7?teamId=1f22ff6b-90f1-4a79-b450-7b9b3390cc06)

Suggested code:

export const CONFIG_TOKEN = 'REAL_CONFIG_TOKEN';
