"use client";

import { useSyncExternalStore } from "react";

export function useLocalStorage<T>(key: string, initialValue: T) {
  const value = useSyncExternalStore(
    (callback) => {
      window.addEventListener("storage", callback);
      window.addEventListener("local-storage", callback);

      return () => {
        window.removeEventListener("storage", callback);
        window.removeEventListener("local-storage", callback);
      };
    },

    () => localStorage.getItem(key),

    () => null,
  );

  const storedValue = (() => {
    if (value === null) return initialValue;

    try {
      return JSON.parse(value) as T;
    } catch {
      return initialValue;
    }
  })();

  function setValue(newValue: T) {
    localStorage.setItem(key, JSON.stringify(newValue));
    window.dispatchEvent(new Event("local-storage"));
  }

  return [storedValue, setValue] as const;
}
