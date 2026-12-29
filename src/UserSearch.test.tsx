import { act, fireEvent, render, screen } from '@testing-library/react';
import UserSearch from './UserSearch';
import { searchUsers, type User } from './api';

vi.mock('./api');
const mockSearch = vi.mocked(searchUsers);

const leanne: User = { id: 1, name: 'Leanne Graham', email: 'Sincere@april.biz', company: { name: 'Romaguera-Crona' } };
const clementine: User = { id: 3, name: 'Clementine Bauch', email: 'Nathan@yesenia.net', company: { name: 'Romaguera-Jacobson' } };

function type(value: string) {
  fireEvent.change(screen.getByLabelText('Search users'), { target: { value } });
}

/** Advance fake time inside act and let resolved promises settle. */
async function wait(ms: number) {
  await act(async () => {
    vi.advanceTimersByTime(ms);
  });
}

describe('UserSearch', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    mockSearch.mockReset();
    mockSearch.mockResolvedValue([leanne]);
  });
  afterEach(() => vi.useRealTimers());

  it('does not search until there is a 300 ms pause in typing', async () => {
    render(<UserSearch />);
    type('lea');

    await wait(299);
    expect(mockSearch).not.toHaveBeenCalled();

    await wait(1);
    expect(mockSearch).toHaveBeenCalledTimes(1);
    expect(mockSearch).toHaveBeenCalledWith('lea');
    expect(screen.getByText('Leanne Graham')).toBeInTheDocument();
  });

  it('only the last value is searched when typing quickly', async () => {
    render(<UserSearch />);
    type('l');
    await wait(100);
    type('le');
    await wait(100);
    type('lea');
    await wait(300);

    expect(mockSearch).toHaveBeenCalledTimes(1);
    expect(mockSearch).toHaveBeenCalledWith('lea');
  });

  it('an empty query does not search and clears the results', async () => {
    render(<UserSearch />);
    type('lea');
    await wait(300);
    expect(mockSearch).toHaveBeenCalledTimes(1);
    expect(screen.getByText('Leanne Graham')).toBeInTheDocument();

    type('');
    await wait(300);
    expect(mockSearch).toHaveBeenCalledTimes(1);
    expect(screen.queryByText('Leanne Graham')).not.toBeInTheDocument();
    expect(screen.getByText('Start typing to search users.')).toBeInTheDocument();
  });

  it('a stale slower response does not overwrite newer results', async () => {
    let resolveSlow!: (users: User[]) => void;
    mockSearch
      .mockImplementationOnce(() => new Promise<User[]>((resolve) => (resolveSlow = resolve)))
      .mockResolvedValueOnce([clementine]);

    render(<UserSearch />);
    type('a');
    await wait(300); // first (slow) request starts and stays pending
    type('clem');
    await wait(300); // second (fast) request resolves straight away
    expect(screen.getByText('Clementine Bauch')).toBeInTheDocument();

    await act(async () => resolveSlow([leanne])); // the old response arrives late
    expect(screen.getByText('Clementine Bauch')).toBeInTheDocument();
    expect(screen.queryByText('Leanne Graham')).not.toBeInTheDocument();
  });
});
