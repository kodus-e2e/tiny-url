File src/e2e-decision-memory-fixture.ts, lines 1-2:

getUserName dereferences nullable user without null guard

`getUserName` declares `user: { name: string } | null` but dereferences `user.name` with no null guard, so a `null` argument throws a TypeError at runtime despite being within the accepted type. Add a null check (e.g. return an empty/fallback string) or reject `null` in the parameter type.
