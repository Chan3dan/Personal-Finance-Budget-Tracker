import { useEffect, useState } from "react";

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const savedValue = localStorage.getItem(key);
      if (!savedValue) {
        return initialValue;
      }

      const parsedValue = JSON.parse(savedValue);

      if (Array.isArray(initialValue) && !Array.isArray(parsedValue)) {
        return initialValue;
      }

      if (typeof initialValue !== "object" && typeof parsedValue !== typeof initialValue) {
        return initialValue;
      }

      return parsedValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}
