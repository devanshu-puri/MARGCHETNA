import { useState, useEffect } from 'react';

export function usePolling(fetcher, intervalMs, initialData = null) {
  const [data, setData] = useState(initialData);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    let timeoutId;
    let isMounted = true;

    async function poll() {
      if (!isMounted) return;
      setIsLoading(true);
      try {
        const result = await fetcher();
        if (isMounted) {
          setData(result);
          setError(null);
        }
      } catch (err) {
        if (isMounted) setError(err);
      } finally {
        if (isMounted) {
          setIsLoading(false);
          timeoutId = setTimeout(poll, intervalMs);
        }
      }
    }

    poll();

    return () => {
      isMounted = false;
      clearTimeout(timeoutId);
    };
  }, [fetcher, intervalMs]);

  return { data, error, isLoading };
}
