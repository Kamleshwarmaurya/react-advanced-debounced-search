import { useEffect, useState } from 'react';
import { searchUsers, type User } from './api';
import { useDebounce } from './useDebounce';

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function UserSearch() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query.trim(), 300);
  const [results, setResults] = useState<User[]>([]);
  const [status, setStatus] = useState<Status>('idle');

  useEffect(() => {
    // Empty query: clear results and skip the API call.
    if (!debouncedQuery) {
      setResults([]);
      setStatus('idle');
      return;
    }

    // `ignore` is flipped by the cleanup when a newer query starts,
    // so a slow, out-of-date response can never overwrite newer results.
    let ignore = false;
    setStatus('loading');

    searchUsers(debouncedQuery)
      .then((users) => {
        if (ignore) return;
        setResults(users);
        setStatus('success');
      })
      .catch(() => {
        if (ignore) return;
        setResults([]);
        setStatus('error');
      });

    return () => {
      ignore = true;
    };
  }, [debouncedQuery]);

  return (
    <div className="space-y-4">
      <label className="block">
        <span className="mb-1 block text-sm font-medium text-slate-700">Search users by name</span>
        <input
          type="search"
          aria-label="Search users"
          placeholder="e.g. Leanne"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
        />
      </label>

      {status === 'loading' && (
        <p role="status" className="flex items-center gap-2 text-sm text-slate-500">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-indigo-500 border-t-transparent" />
          Searching…
        </p>
      )}

      {status === 'error' && (
        <p role="alert" className="text-sm text-red-600">
          Something went wrong. Please try again.
        </p>
      )}

      {status === 'idle' && (
        <p className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
          Start typing to search users.
        </p>
      )}

      {status === 'success' && results.length === 0 && (
        <p className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
          No users match “{debouncedQuery}”.
        </p>
      )}

      {results.length > 0 && (
        <ul aria-label="Results" className="divide-y divide-slate-200 rounded-lg border border-slate-200">
          {results.map((user) => (
            <li key={user.id} className="flex items-center justify-between px-4 py-3">
              <div>
                <p className="font-medium text-slate-900">{user.name}</p>
                <p className="text-sm text-slate-500">{user.email}</p>
              </div>
              <span className="text-xs text-slate-400">{user.company.name}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
