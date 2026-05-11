import { useState, useEffect, useRef } from 'react';

export const usePolling = (callback, interval = 3000, active = true) => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const savedCallback = useRef();

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (!active) return;

    const poll = async () => {
      try {
        const result = await savedCallback.current();
        setData(result);
      } catch (err) {
        setError(err);
      }
    };

    poll(); // Initial call
    const timer = setInterval(poll, interval);

    return () => clearInterval(timer);
  }, [interval, active]);

  return { data, error };
};
