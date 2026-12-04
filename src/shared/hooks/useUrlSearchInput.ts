import { useEffect, useRef, useState } from 'react';
import { useDebouncedValue } from './useDebouncedValue';

export function useUrlSearchInput(urlValue: string, commit: (value: string) => void, delayMs: number) {
  const [input, setInput] = useState(urlValue);
  const [prevUrlValue, setPrevUrlValue] = useState(urlValue);

  if (urlValue !== prevUrlValue) {
    setPrevUrlValue(urlValue);
    if (urlValue !== input.trim()) setInput(urlValue);
  }

  const debounced = useDebouncedValue(input.trim(), delayMs);

  const latest = useRef({ urlValue, commit });
  useEffect(() => {
    latest.current = { urlValue, commit };
  });

  useEffect(() => {
    if (debounced !== latest.current.urlValue) latest.current.commit(debounced);
  }, [debounced]);

  return { input, setInput, isWaiting: input.trim() !== urlValue };
}
