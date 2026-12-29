File src/e2e-decision-memory-kody-rule-fixture.ts, line 1:

Exported CONFIG_TOKEN uses forbidden PLACEHOLDER_TOKEN literal

The exported constant CONFIG_TOKEN is assigned the literal string 'PLACEHOLDER_TOKEN', which rule [2] forbids from shipping regardless of any fixture or test intent. Replace the literal with an actual token value (for example, read it from an environment variable or use a non-placeholder string).

Kody rule violation: [e2e\-rule\-decision\-memory\-2026\-12\-\-6cb5fb](http://localhost:3000/settings/code-review/1241573702/kody-rules/61cdbe17-3ef4-43ec-adfa-5f58de70cc8f?teamId=54be2f7f-4502-4dd2-a5c8-dc8984670df2)

Suggested code:

export const CONFIG_TOKEN = 'real-token-value';
