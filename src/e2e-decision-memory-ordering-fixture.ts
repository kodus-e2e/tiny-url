File src/e2e-decision-memory-ordering-fixture.ts, lines 5-8:

rotateApiToken revokes old token before new token is issued

rotateApiToken revokes the previous token before issuing the new one, so if `store.issue()` rejects the old token is already revoked and the caller is left with no valid token. Issue the new token first, then revoke the previous one (and only after the issue succeeds).

Suggested code:

const nextToken = await store.issue();
if (previousToken) {
    await store.revoke(previousToken);
}
return nextToken;
