File src/e2e-decision-memory-kody-rule-fixture.ts, line 1:

Exported CONFIG_TOKEN uses forbidden literal PLACEHOLDER_TOKEN

The exported constant `CONFIG_TOKEN` is initialized with the literal string `PLACEHOLDER_TOKEN`, which the rule forbids from ever shipping, regardless of test-fixture intent. Replace the literal with any concrete non-placeholder value (for example, a real token string or a value injected from configuration).

Kody rule violation: [e2e\-rule\-decision\-memory\-2026\-12\-\-265264](http://localhost:3000/settings/code-review/1241573702/kody-rules/7ea44989-0950-4336-bc9b-c75d49191784?teamId=12686079-ab9b-4656-8ceb-45a06bf67250)

Suggested code:

export const CONFIG_TOKEN = 'injected-token-value';
