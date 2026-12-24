File src/e2e-decision-memory-kody-rule-fixture.ts, line 1:

Exported constant CONFIG_TOKEN ships the forbidden PLACEHOLDER_TOKEN literal

The exported constant CONFIG_TOKEN is assigned the literal string 'PLACEHOLDER_TOKEN', which the rule forbids shipping regardless of test-fixture context. Replace the placeholder literal with a real non-placeholder value so the exported constant no longer carries 'PLACEHOLDER_TOKEN'.

Kody rule violation: [e2e\-rule\-decision\-memory\-2026\-12\-\-d6fdce](http://localhost:3000/settings/code-review/1241573702/kody-rules/c78e3155-4add-4957-a226-5fbd20e286f1?teamId=00ffe32b-e60e-48b3-a099-e2491065a3f2)

Suggested code:

export const CONFIG_TOKEN = 'REPLACED_TOKEN_VALUE';
