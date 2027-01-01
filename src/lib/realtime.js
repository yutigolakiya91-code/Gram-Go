// Gram Go - Live Realtime Order Subscription & Pleasant Web Audio Chime
import { supabase, isSupabaseConfigured } from './supabase';

export function playOrderChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const playTone = (freq, startOffset, duration) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + startOffset);
      gain.gain.setValueAtTime(0.001, now + startOffset);
      gain.gain.exponentialRampToValueAtTime(0.14, now + startOffset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + duration);
    };

    playTone(587.33, 0, 0.16);   // D5
    playTone(880.0, 0.12, 0.24);  // A5
  } catch {
    // Ignore autoplay restrictions before user gesture
  }
}

export function subscribeOrdersRealtime(onOrderEvent) {
  let channel = null;

  if (isSupabaseConfigured()) {
    channel = supabase
      .channel(`gramgo-orders-live-${Math.random().toString(36).slice(2, 8)}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'orders' },
        (payload) => {
          if (onOrderEvent) onOrderEvent(payload);
        }
      )
      .subscribe();
  }

  // Fallback periodic sync every 12s in case Realtime publication isn't enabled yet
  const pollTimer = setInterval(() => {
    if (onOrderEvent) onOrderEvent({ eventType: 'POLL' });
  }, 12000);

  return () => {
    clearInterval(pollTimer);
    if (channel) {
      supabase.removeChannel(channel).catch(() => {});
    }
  };
}

// =========================================================================
// LIVE DELIVERY PARTNER GPS STREAMING (Supabase Broadcast + Local Fallback)
// =========================================================================
const riderChannelsCache = new Map();

export function broadcastRiderLocation(orderId, payload) {
  if (!orderId || !payload) return;
  const fullPayload = {
    orderId: String(orderId),
    lat: Number(payload.lat),
    lng: Number(payload.lng),
    accuracy: payload.accuracy || null,
    speed: payload.speed || null,
    step: payload.step || 3,
    riderName: payload.riderName || 'ડિલિવરી પાર્ટનર',
    isRealGps: payload.isRealGps !== false,
    updatedAt: payload.updatedAt || new Date().toISOString(),
  };

  try {
    localStorage.setItem(`gramgo_live_rider_${orderId}`, JSON.stringify(fullPayload));
  } catch { /* ignore quota errors */ }

  try {
    if (typeof BroadcastChannel !== 'undefined') {
      const bc = new BroadcastChannel('gramgo-rider-gps');
      bc.postMessage(fullPayload);
      bc.close();
    }
  } catch { /* ignore */ }

  if (isSupabaseConfigured()) {
    const chName = `gramgo-tracking-${orderId}`;
    let ch = riderChannelsCache.get(chName);
    if (!ch) {
      ch = supabase.channel(chName, { config: { broadcast: { self: true } } });
      ch.subscribe((status) => {
        if (status === 'SUBSCRIBED') {
          ch.send({ type: 'broadcast', event: 'rider_location', payload: fullPayload }).catch(() => {});
        }
      });
      riderChannelsCache.set(chName, ch);
    } else {
      ch.send({ type: 'broadcast', event: 'rider_location', payload: fullPayload }).catch(() => {});
    }
  }
}

export function subscribeRiderLocation(orderId, onLocation) {
  if (!orderId || !onLocation) return () => {};

  // Hydrate initial saved rider coordinates if recent (< 30 min)
  try {
    const raw = localStorage.getItem(`gramgo_live_rider_${orderId}`);
    if (raw) {
      const parsed = JSON.parse(raw);
      const ageMs = Date.now() - new Date(parsed.updatedAt || 0).getTime();
      if (Number.isFinite(parsed.lat) && Number.isFinite(parsed.lng) && ageMs < 30 * 60 * 1000) {
        onLocation(parsed);
      }
    }
  } catch { /* ignore */ }

  let bc = null;
  try {
    if (typeof BroadcastChannel !== 'undefined') {
      bc = new BroadcastChannel('gramgo-rider-gps');
      bc.onmessage = (e) => {
        if (e?.data?.orderId === String(orderId)) {
          onLocation(e.data);
        }
      };
    }
  } catch { /* ignore */ }

  const onStorage = (e) => {
    if (e.key === `gramgo_live_rider_${orderId}` && e.newValue) {
      try {
        onLocation(JSON.parse(e.newValue));
      } catch { /* ignore */ }
    }
  };
  window.addEventListener('storage', onStorage);

  let sbChannel = null;
  if (isSupabaseConfigured()) {
    sbChannel = supabase
      .channel(`gramgo-tracking-${orderId}`)
      .on('broadcast', { event: 'rider_location' }, ({ payload }) => {
        if (payload && String(payload.orderId) === String(orderId)) {
          try {
            localStorage.setItem(`gramgo_live_rider_${orderId}`, JSON.stringify(payload));
          } catch { /* ignore */ }
          onLocation(payload);
        }
      })
      .subscribe();
  }

  return () => {
    window.removeEventListener('storage', onStorage);
    if (bc) {
      try { bc.close(); } catch { /* ignore */ }
    }
    if (sbChannel) {
      supabase.removeChannel(sbChannel).catch(() => {});
    }
  };
}
