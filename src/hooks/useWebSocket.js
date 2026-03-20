import { useState, useEffect, useRef } from 'react';

export function useWebSocket(url, onMessage) {
  const [isConnected, setIsConnected] = useState(false);
  const ws = useRef(null);

  useEffect(() => {
    let reconnectTimeout = null;
    let isMounted = true;
    
    function connect() {
      try {
        ws.current = new WebSocket(url);
      } catch(_e) {
          console.error('[useWebSocket] Invalid URL:', url);
          return;
      }
      
      ws.current.onopen = () => {
        if(isMounted) setIsConnected(true);
      };
      
      ws.current.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          if (onMessage && isMounted) onMessage(data);
        } catch (e) {
          console.error('[useWebSocket] parse error:', e);
        }
      };
      
      ws.current.onclose = () => {
        if(isMounted) setIsConnected(false);
        // Auto-reconnect
        reconnectTimeout = setTimeout(() => {
            if(isMounted) connect();
        }, 3000);
      };

      ws.current.onerror = (err) => {
        console.error('[useWebSocket] error:', err);
      };
    }
    
    // Do not connect if URL is missing or dummy
    if(url && url !== '') {
        connect();
    }

    return () => {
      isMounted = false;
      clearTimeout(reconnectTimeout);
      if (ws.current) {
        ws.current.onclose = null; // Prevent reconnect loop
        ws.current.close();
      }
    };
  }, [url, onMessage]);

  return isConnected;
}
