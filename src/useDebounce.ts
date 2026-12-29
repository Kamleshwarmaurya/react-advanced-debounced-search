/**
 * Returns `value`, but only after it has stopped changing for `delay` ms.
 */
export function useDebounce<T>(value: T, delay = 300): T {
  // TODO: keep a debounced copy of `value` in state.
  // TODO: in a useEffect on [value, delay], start a setTimeout that updates it after `delay` ms,
  //       and clear the timer in the effect cleanup.
  void delay;
  return value;
}
