File src/e2e-decision-memory-ordering-fixture.ts, lines 5-8:

Token rotation revokes previous token before issuing the new one

`rotateApiToken` revokes `previousToken` before `store.issue()` succeeds; if issue fails the caller is left with a revoked old token and no new one. Issue the new token first and only revoke the previous one after the new token is successfully returned.

Suggested code:

const newToken = await store.issue();
if (previousToken) {
    await store.revoke(previousToken);
}
return newToken;
