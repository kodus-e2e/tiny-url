File src/e2e-decision-memory-fixture.ts, lines 1-2:

getUserName dereferences nullable user without null guard

getUserName accepts `{ name: string } | null` but dereferences `user.name` without a null guard, so passing `null` throws a TypeError at runtime. Either narrow the parameter to non-null or handle null (e.g. return a fallback) before accessing `.name`.
