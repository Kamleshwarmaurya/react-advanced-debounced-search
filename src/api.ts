export interface User {
  id: number;
  name: string;
  email: string;
  company: { name: string };
}

const USERS_URL = 'https://jsonplaceholder.typicode.com/users';

/**
 * Fetches all users from JSONPlaceholder and keeps the ones whose name
 * contains `q` (case-insensitive). JSONPlaceholder has no real search,
 * so we filter on the client.
 */
export async function searchUsers(q: string): Promise<User[]> {
  const res = await fetch(USERS_URL);
  if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
  const users = (await res.json()) as User[];
  const needle = q.trim().toLowerCase();
  return users.filter((u) => u.name.toLowerCase().includes(needle));
}
