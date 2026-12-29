# Debounced user search

**Level:** Advanced · **Stack:** React 19 + TypeScript + Vite + Tailwind

Practise a generic `useDebounce` hook, effect cleanup and handling out-of-order API responses.

> You are on the **solution** branch. Switch to `main` for the starter.

## Open in StackBlitz

- Starter: https://stackblitz.com/github/Kamleshwarmaurya/react-advanced-debounced-search
- Solution: https://stackblitz.com/github/Kamleshwarmaurya/react-advanced-debounced-search/tree/solution

## Run locally

```bash
npm install
npm run start
npm test
```

## Your task

Build a search box for JSONPlaceholder users that only calls the API after the user stops typing for 300 ms.
Write a generic `useDebounce<T>(value, delay = 300)` hook, implement `searchUsers(q)` in `api.ts`, and wire the
two together in `UserSearch`. Make sure a slow, out-of-date response can never overwrite newer results.

## Requirements

- [ ] `useDebounce<T>(value: T, delay = 300): T` returns the latest value only after it has stopped changing for `delay` ms, and clears its timer in the effect cleanup.
- [ ] `searchUsers(q)` fetches `https://jsonplaceholder.typicode.com/users` and keeps users whose name contains `q` (case-insensitive).
- [ ] The search runs on the debounced query, not on every keystroke.
- [ ] An empty (or whitespace-only) query clears the results and does not call the API.
- [ ] Stale responses are ignored (use a cleanup flag such as `let ignore = false`).
- [ ] Show a loading state, an error message, an empty state and a "no matches" message.

## Test cases

1. useDebounce returns the new value only after 300 ms
2. does not search until there is a 300 ms pause in typing
3. only the last value is searched when typing quickly
4. an empty query does not search and clears the results
5. a stale slower response does not overwrite newer results

## Hints

- `useEffect` cleanup runs before the next effect and on unmount: clear the `setTimeout` there.
- Race conditions in effects: a local `ignore` flag set to `true` in the cleanup (or an `AbortController`).
- Generic hooks: `function useDebounce<T>(value: T, delay = 300): T`.
- Tests use `vi.useFakeTimers()` and `vi.mock('./api')`; time moves with `vi.advanceTimersByTime`.
- Angular equivalent: `valueChanges.pipe(debounceTime(300), distinctUntilChanged(), switchMap(...))` – `switchMap` is what drops stale responses.

## Files to work in

- `src/useDebounce.ts`
- `src/api.ts`
- `src/UserSearch.tsx`

← Back to the [React practice index](https://github.com/Kamleshwarmaurya/react-practice-index)
