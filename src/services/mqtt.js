// MQTT-over-WebSocket client for V2N alert stream
// Connects to Mosquitto broker running with WebSocket listener on port 9001
// TODO: replace WS_URL with your deployed MQTT broker endpoint

const WS_URL = import.meta.env.REACT_APP_MQTT_URL || 'ws://localhost:9001';

let client = null;
const subscribers = new Map(); // topic -> [callback]

// ── CONNECT ───────────────────────────────────────────
export function mqttConnect(onConnect, onError) {
  if (client && (client.readyState === WebSocket.OPEN || client.readyState === WebSocket.CONNECTING)) {
    if (client.readyState === WebSocket.OPEN) onConnect?.();
    return;
  }
  
  try {
    client = new WebSocket(WS_URL);
  } catch (err) {
    console.error('[mqtt] Error establishing WebSocket connection:', err);
    onError?.(err);
    return;
  }

  client.onopen = () => {
    console.log('[mqtt] connected to', WS_URL);
    onConnect?.();
  };

  client.onmessage = (event) => {
    try {
      const { topic, payload } = JSON.parse(event.data);
      let data = payload;
      try {
          data = JSON.parse(payload);
      } catch (_e) {
          // payload might not be JSON, keep as string
      }
      
      // Deliver to all subscribers matching exact topic OR wildcard #
      subscribers.forEach((callbacks, subscribedTopic) => {
        if (subscribedTopic === topic || subscribedTopic.endsWith('#')) {
          const prefix = subscribedTopic.replace('#', '');
          if (topic.startsWith(prefix)) {
            callbacks.forEach(cb => cb(data, topic));
          }
        }
      });
    } catch (err) {
      console.error('[mqtt] parse error:', err);
    }
  };

  client.onerror = (err) => {
    console.error('[mqtt] connection error');
    onError?.(err);
  };

  client.onclose = () => {
    console.warn('[mqtt] disconnected — retrying in 3s');
    client = null;
    setTimeout(() => mqttConnect(onConnect, onError), 3000);
  };
}

// ── SUBSCRIBE ─────────────────────────────────────────
export function mqttSubscribe(topic, callback) {
  if (!subscribers.has(topic)) {
    subscribers.set(topic, []);
  }
  subscribers.get(topic).push(callback);

  if (client && client.readyState === WebSocket.OPEN) {
    client.send(JSON.stringify({ action: 'subscribe', topic }));
  }

  return () => {
    const callbacks = subscribers.get(topic) || [];
    const index = callbacks.indexOf(callback);
    if (index > -1) callbacks.splice(index, 1);
  };
}

// ── PUBLISH ───────────────────────────────────────────
export function mqttPublish(topic, payload) {
  if (!client || client.readyState !== WebSocket.OPEN) {
    console.warn('[mqtt] not connected — cannot publish to', topic);
    return;
  }
  client.send(JSON.stringify({ action: 'publish', topic, payload: JSON.stringify(payload) }));
}

// ── DISCONNECT ────────────────────────────────────────
export function mqttDisconnect() {
  if (client) {
    client.close();
    client = null;
    subscribers.clear();
  }
}

export function mqttIsConnected() {
  return client && client.readyState === WebSocket.OPEN;
}
