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
  // TODO: fetch USERS_URL, throw if the response is not ok,
  //       then filter by name (case-insensitive) using `q`.
  void USERS_URL;
  void q;
  return [];
}
