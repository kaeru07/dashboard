'use client';

import { useState, useEffect, useCallback } from 'react';

function getStorageValue<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue;
  try {
    const stored = window.localStorage.getItem(key);
    if (stored === null) return defaultValue;
    return JSON.parse(stored) as T;
  } catch {
    return defaultValue;
  }
}

export function useLocalStorage<T>(
  key: string,
  defaultValue: T
): [T, (value: T | ((prev: T) => T)) => void] {
  const [value, setValue] = useState<T>(() => getStorageValue(key, defaultValue));

  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
    setValue(getStorageValue(key, defaultValue));

    const handler = (e: Event) => {
      const detail = (e as CustomEvent<{ key: string; value: unknown }>).detail;
      if (detail.key === key) {
        setIsHydrated(true);
        setValue(detail.value as T);
      }
    };
    window.addEventListener('ls-update', handler);
    return () => window.removeEventListener('ls-update', handler);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const setStoredValue = useCallback(
    (newValue: T | ((prev: T) => T)) => {
      // ユーザー操作があった時点で即座に hydrated とみなす。
      // これがないと setStoredValue 直後の再レンダリングで isHydrated=false のまま
      // defaultValue が返り、同時にセットした他の state と整合しない。
      setIsHydrated(true);
      setValue((prev) => {
        const resolved = typeof newValue === 'function'
          ? (newValue as (prev: T) => T)(prev)
          : newValue;
        if (typeof window !== 'undefined') {
          try {
            window.localStorage.setItem(key, JSON.stringify(resolved));
            window.dispatchEvent(new CustomEvent('ls-update', { detail: { key, value: resolved } }));
          } catch {
            // Ignore storage errors (quota exceeded, etc.)
          }
        }
        return resolved;
      });
    },
    [key]
  );

  // Return defaultValue before hydration to avoid SSR mismatch
  return [isHydrated ? value : defaultValue, setStoredValue];
}
