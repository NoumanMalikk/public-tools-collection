import { useState, useEffect } from 'react';

/**
 * useLocalStorage Hook
 * Custom hook for syncing state with localStorage
 * Handles serialization, error handling, and SSR compatibility
 * 
 * Used across all tool platforms for persisting user preferences
 */

export function useLocalStorage(key, initialValue) {
  // State to store our value
  // Pass initial state function to useState so logic is only executed once
  const [storedValue, setStoredValue] = useState(() => {
    if (typeof window === 'undefined') {
      return initialValue;
    }

    try {
      // Get from local storage by key
      const item = window.localStorage.getItem(key);
      // Parse stored json or if none return initialValue
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      // If error also return initialValue
      console.warn(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Return a wrapped version of useState's setter function that ...
  // ... persists the new value to localStorage.
  const setValue = (value) => {
    try {
      // Allow value to be a function so we have same API as useState
      const valueToStore =
        value instanceof Function ? value(storedValue) : value;
      
      // Save state
      setStoredValue(valueToStore);
      
      // Save to local storage
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      // A more advanced implementation would handle the error case
      console.warn(`Error setting localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue];
}

/**
 * useLocalStorageWithExpiry Hook
 * Extended version with expiration time
 */
export function useLocalStorageWithExpiry(key, initialValue, expiryMinutes = 60) {
  const [storedValue, setStoredValue] = useState(() => {
    if (typeof window === 'undefined') {
      return initialValue;
    }

    try {
      const item = window.localStorage.getItem(key);
      
      if (!item) {
        return initialValue;
      }

      const parsedItem = JSON.parse(item);
      const now = new Date();

      // Check if expired
      if (parsedItem.expiry && now.getTime() > parsedItem.expiry) {
        window.localStorage.removeItem(key);
        return initialValue;
      }

      return parsedItem.value;
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore =
        value instanceof Function ? value(storedValue) : value;
      
      setStoredValue(valueToStore);
      
      if (typeof window !== 'undefined') {
        const now = new Date();
        const item = {
          value: valueToStore,
          expiry: now.getTime() + (expiryMinutes * 60 * 1000)
        };
        window.localStorage.setItem(key, JSON.stringify(item));
      }
    } catch (error) {
      console.warn(`Error setting localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue];
}

/**
 * useCalculatorState Hook
 * Custom hook specifically for calculator tools
 * Handles input state, validation, and result computation
 */
export function useCalculatorState(calculatorFn, initialInputs = {}) {
  const [inputs, setInputs] = useState(initialInputs);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const updateInput = (name, value) => {
    setInputs(prev => ({
      ...prev,
      [name]: value
    }));
    setError(null); // Clear error when input changes
  };

  const calculate = () => {
    setIsCalculating(true);
    setError(null);

    try {
      const calculatedResult = calculatorFn(inputs);
      setResult(calculatedResult);
    } catch (err) {
      setError(err.message || 'Calculation error');
      setResult(null);
    } finally {
      setIsCalculating(false);
    }
  };

  const reset = () => {
    setInputs(initialInputs);
    setResult(null);
    setError(null);
  };

  return {
    inputs,
    result,
    error,
    isCalculating,
    updateInput,
    calculate,
    reset
  };
}

/**
 * useDebounce Hook
 * Delays updating a value until after a specified time
 * Useful for search inputs and auto-saving
 */
export function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

// Example usage
export const ExampleUsage = () => {
  // Store user preferences
  const [theme, setTheme] = useLocalStorage('theme', 'light');
  
  // Store with expiration (60 minutes)
  const [cachedData, setCachedData] = useLocalStorageWithExpiry('api-cache', null, 60);
  
  // Calculator state management
  const gpaCalculator = useCalculatorState(
    (inputs) => {
      // Calculate GPA
      return { gpa: 3.5 };
    },
    { courses: [] }
  );

  return null;
};

export default useLocalStorage;
