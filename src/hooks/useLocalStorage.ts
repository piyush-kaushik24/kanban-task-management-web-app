"use client";

import { useState } from "react";

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    if (typeof window === "undefined") return initialValue;

    const storedValue = localStorage.getItem(key);

    return storedValue !== null ? (JSON.parse(storedValue) as T) : initialValue;
  });

  function updateValue(newValue: T) {
    setValue(newValue);
    localStorage.setItem(key, JSON.stringify(newValue));
  }

  return [value, updateValue] as const;
}
