import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

function makeBadgeIcon(emoji, label, bgClass, extraStyle = '') {
  return L.divIcon({
    className: 'gramgo-leaflet-marker',
    html: `
      <div style="display:flex;flex-direction:column;align-items:center;transform:translate(-50%,-100%);pointer-events:auto;">
        <div style="background:${bgClass};color:#fff;padding:4px 9px;border-radius:9999px;font-size:11px;font-weight:800;white-space:nowrap;box-shadow:0 4px 12px rgba(0,0,0,0.3);border:2px solid #fff;${extraStyle}">
          ${emoji} ${label}
        </div>
        <div style="width:0;height:0;border-left:6px solid transparent;border-right:6px solid transparent;border-top:7px solid ${bgClass};margin-top:-1px;"></div>
      </div>
    `,
    iconSize: [0, 0],
    iconAnchor: [0, 0],
  });
}

async function fetchRoadRoute(waypoints) {
  if (!Array.isArray(waypoints) || waypoints.length < 2) return null;
  try {
    const coordStr = waypoints.map((p) => `${p[1]},${p[0]}`).join(';');
    const url = `https://router.project-osrm.org/route/v1/driving/${coordStr}?overview=full&geometries=geojson`;
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();
    const coords = data?.routes?.[0]?.geometry?.coordinates;
    if (!Array.isArray(coords) || coords.length < 2) return null;
    return coords.map(([lng, lat]) => [lat, lng]);
  } catch {
    return null;
  }
}

/**
 * Real Google Maps (Street + Satellite Hybrid) & Live Road Route Map via Leaflet
 */
export default function LiveMap({
  customerCoords, // { lat, lng, label? }
  riderCoords,    // { lat, lng, label? } | null
  shopCoords,     // { lat, lng, label? } | null
  draggableCustomer = false,
  onPickCoords,   // (lat, lng) => void
  heightClass = 'h-56 sm:h-64',
  defaultLayer = 'street', // 'street' | 'satellite'
}) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const layerRef = useRef(null);
  const markersRef = useRef({ customer: null, rider: null, shop: null, line: null });
  const lastFitSignatureRef = useRef('');
  const lastRouteKeyRef = useRef('');
  const [mapMode, setMapMode] = useState(defaultLayer);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const initialCenter =
      customerCoords?.lat && customerCoords?.lng
        ? [customerCoords.lat, customerCoords.lng]
        : riderCoords?.lat && riderCoords?.lng
        ? [riderCoords.lat, riderCoords.lng]
        : [23.2156, 72.6369];

    const map = L.map(containerRef.current, {
      center: initialCenter,
      zoom: 15,
      zoomControl: true,
      dragging: true,
      touchZoom: true,
      scrollWheelZoom: false,
      doubleClickZoom: true,
      boxZoom: true,
      tap: false,
      attributionControl: false,
    });

    mapRef.current = map;

    const sizeTimer = setTimeout(() => {
      try {
        map.invalidateSize();
      } catch {
        /* ignore */
      }
    }, 220);

    return () => {
      clearTimeout(sizeTimer);
      try {
        map.remove();
      } catch {
        /* ignore */
      }
      mapRef.current = null;
      layerRef.current = null;
      markersRef.current = { customer: null, rider: null, shop: null, line: null };
    };
  }, []);

  // Switch between Google Street Map (lyrs=m) and Google Satellite+Labels (lyrs=y)
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (layerRef.current) {
      map.removeLayer(layerRef.current);
      layerRef.current = null;
    }

    const tileUrl =
      mapMode === 'satellite'
        ? 'https://mt{s}.google.com/vt/lyrs=y&hl=gu&x={x}&y={y}&z={z}'
        : 'https://mt{s}.google.com/vt/lyrs=m&hl=gu&x={x}&y={y}&z={z}';

    const googleLayer = L.tileLayer(tileUrl, {
      subdomains: ['0', '1', '2', '3'],
      maxZoom: 20,
    }).addTo(map);

    layerRef.current = googleLayer;
  }, [mapMode]);

  // Touchpad / Mouse wheel moves map up/down/left/right cleanly (Ctrl+wheel zooms)
  useEffect(() => {
    const el = containerRef.current;
    const map = mapRef.current;
    if (!el || !map) return;

    const handleWheel = (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.ctrlKey || e.metaKey) {
        if (e.deltaY < 0) map.zoomIn();
        else if (e.deltaY > 0) map.zoomOut();
      } else {
        const dx = Math.abs(e.deltaX) > 0 ? e.deltaX : (e.shiftKey ? e.deltaY : 0);
        const dy = e.shiftKey ? 0 : e.deltaY;
        map.panBy([dx, dy], { animate: false });
      }
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, []);

  // Tap-on-map handler for pin selection mode (ignores drags)
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !onPickCoords) return;

    const handleClick = (e) => {
      onPickCoords(Number(e.latlng.lat.toFixed(6)), Number(e.latlng.lng.toFixed(6)));
    };
    map.on('click', handleClick);
    return () => {
      map.off('click', handleClick);
    };
  }, [onPickCoords]);

  // Sync markers, real road polyline, and viewport
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const m = markersRef.current;

    // 1. Customer Marker
    if (customerCoords?.lat && customerCoords?.lng) {
      const icon = makeBadgeIcon('🏠', customerCoords.label || 'તમારું લોકેશન', '#e11d48');
      if (!m.customer) {
        m.customer = L.marker([customerCoords.lat, customerCoords.lng], {
          icon,
          draggable: Boolean(draggableCustomer),
        }).addTo(map);
        if (draggableCustomer && onPickCoords) {
          m.customer.on('dragend', () => {
            const pos = m.customer.getLatLng();
            onPickCoords(Number(pos.lat.toFixed(6)), Number(pos.lng.toFixed(6)));
          });
        }
      } else {
        m.customer.setLatLng([customerCoords.lat, customerCoords.lng]);
        m.customer.setIcon(icon);
      }
    }

    // 2. Shop Marker
    if (shopCoords?.lat && shopCoords?.lng) {
      const icon = makeBadgeIcon('🏪', shopCoords.label || 'દુકાન', '#0f766e');
      if (!m.shop) {
        m.shop = L.marker([shopCoords.lat, shopCoords.lng], { icon }).addTo(map);
      } else {
        m.shop.setLatLng([shopCoords.lat, shopCoords.lng]);
        m.shop.setIcon(icon);
      }
    } else if (m.shop) {
      map.removeLayer(m.shop);
      m.shop = null;
    }

    // 3. Rider Live Scooter Marker
    if (riderCoords?.lat && riderCoords?.lng) {
      const icon = makeBadgeIcon('🛵', riderCoords.label || 'ડિલિવરી બોય (LIVE)', '#ea580c');
      if (!m.rider) {
        m.rider = L.marker([riderCoords.lat, riderCoords.lng], { icon, zIndexOffset: 500 }).addTo(map);
      } else {
        m.rider.setLatLng([riderCoords.lat, riderCoords.lng]);
        m.rider.setIcon(icon);
      }
    } else if (m.rider) {
      map.removeLayer(m.rider);
      m.rider = null;
    }

    // 4. Real Road Route Polyline
    const routePts = [];
    if (riderCoords?.lat && riderCoords?.lng) routePts.push([riderCoords.lat, riderCoords.lng]);
    else if (shopCoords?.lat && shopCoords?.lng) routePts.push([shopCoords.lat, shopCoords.lng]);
    if (customerCoords?.lat && customerCoords?.lng) routePts.push([customerCoords.lat, customerCoords.lng]);

    if (routePts.length >= 2) {
      const drawPath = (pts, isRoad) => {
        if (!mapRef.current) return;
        if (!m.line) {
          m.line = L.polyline(pts, {
            color: isRoad ? '#0c831f' : '#15803d',
            weight: isRoad ? 5 : 4,
            opacity: 0.9,
            dashArray: isRoad ? undefined : '8, 8',
          }).addTo(mapRef.current);
        } else {
          m.line.setLatLngs(pts);
          m.line.setStyle({ dashArray: isRoad ? undefined : '8, 8', weight: isRoad ? 5 : 4 });
        }
      };

      const rKey = routePts.map((p) => `${p[0].toFixed(4)},${p[1].toFixed(4)}`).join('->');
      if (rKey !== lastRouteKeyRef.current) {
        lastRouteKeyRef.current = rKey;
        drawPath(routePts, false);
        fetchRoadRoute(routePts).then((roadPts) => {
          if (roadPts && lastRouteKeyRef.current === rKey) {
            drawPath(roadPts, true);
          }
        });
      }
    } else if (m.line) {
      map.removeLayer(m.line);
      m.line = null;
      lastRouteKeyRef.current = '';
    }

    // 5. Fit Bounds Smoothly
    const pts = [];
    if (customerCoords?.lat && customerCoords?.lng) pts.push([customerCoords.lat, customerCoords.lng]);
    if (riderCoords?.lat && riderCoords?.lng) pts.push([riderCoords.lat, riderCoords.lng]);
    if (shopCoords?.lat && shopCoords?.lng) pts.push([shopCoords.lat, shopCoords.lng]);

    const sig = pts.map((p) => `${p[0].toFixed(4)},${p[1].toFixed(4)}`).join('|');
    if (pts.length >= 2 && sig !== lastFitSignatureRef.current) {
      lastFitSignatureRef.current = sig;
      try {
        map.fitBounds(L.latLngBounds(pts), { padding: [46, 46], maxZoom: 16 });
      } catch {
        /* ignore */
      }
    } else if (pts.length === 1 && sig !== lastFitSignatureRef.current) {
      lastFitSignatureRef.current = sig;
      map.setView(pts[0], 16, { animate: true });
    }
  }, [customerCoords, riderCoords, shopCoords, draggableCustomer, onPickCoords]);

  const gMapsFocusCoords = riderCoords?.lat
    ? `${riderCoords.lat},${riderCoords.lng}`
    : customerCoords?.lat
    ? `${customerCoords.lat},${customerCoords.lng}`
    : '23.2156,72.6369';

  const handlePanStep = (dx, dy) => {
    if (mapRef.current) {
      mapRef.current.panBy([dx, dy], { animate: true });
    }
  };

  const handleRecenter = () => {
    const map = mapRef.current;
    if (!map) return;
    if (riderCoords?.lat && riderCoords?.lng) {
      map.setView([riderCoords.lat, riderCoords.lng], 16, { animate: true });
    } else if (customerCoords?.lat && customerCoords?.lng) {
      map.setView([customerCoords.lat, customerCoords.lng], 16, { animate: true });
    }
  };

  return (
    <div
      className={`relative w-full ${heightClass} rounded-2xl overflow-hidden border border-emerald-200 bg-slate-100 shadow-inner z-0`}
      style={{ touchAction: 'none', overscrollBehavior: 'contain' }}
      onMouseDown={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
    >
      <div
        ref={containerRef}
        className="w-full h-full z-0 cursor-grab active:cursor-grabbing"
        style={{ touchAction: 'none' }}
      />

      {/* Quick Up / Down / Left / Right Pan Pad (bottom-left) */}
      <div className="absolute bottom-2 left-2 z-[400] grid grid-cols-3 gap-0.5 bg-white/90 backdrop-blur-xs p-1 rounded-xl border border-slate-200 shadow-md text-[10px] font-black text-slate-800">
        <div />
        <button type="button" onClick={() => handlePanStep(0, -110)} title="ઉપર ખસેડો" className="w-6 h-5 rounded bg-slate-100 hover:bg-emerald-100 flex items-center justify-center cursor-pointer">▲</button>
        <div />
        <button type="button" onClick={() => handlePanStep(-110, 0)} title="ડાબે ખસેડો" className="w-6 h-5 rounded bg-slate-100 hover:bg-emerald-100 flex items-center justify-center cursor-pointer">◄</button>
        <button type="button" onClick={handleRecenter} title="સેન્ટર કરો" className="w-6 h-5 rounded bg-emerald-50 hover:bg-emerald-200 text-emerald-800 flex items-center justify-center cursor-pointer">⌖</button>
        <button type="button" onClick={() => handlePanStep(110, 0)} title="જમણે ખસેડો" className="w-6 h-5 rounded bg-slate-100 hover:bg-emerald-100 flex items-center justify-center cursor-pointer">►</button>
        <div />
        <button type="button" onClick={() => handlePanStep(0, 110)} title="નીચે ખસેડો" className="w-6 h-5 rounded bg-slate-100 hover:bg-emerald-100 flex items-center justify-center cursor-pointer">▼</button>
        <div />
      </div>

      {/* Google Map / Satellite View Toggle */}
      <div className="absolute top-2 right-2 z-[400] flex items-center bg-white/95 backdrop-blur-xs rounded-xl border border-slate-200 shadow-md p-0.5 text-[10px] font-black">
        <button
          type="button"
          onClick={() => setMapMode('street')}
          className={`px-2 py-1 rounded-lg cursor-pointer transition-colors ${
            mapMode === 'street' ? 'bg-[#0c831f] text-white' : 'text-slate-700 hover:bg-slate-100'
          }`}
        >
          🗺️ નકશો
        </button>
        <button
          type="button"
          onClick={() => setMapMode('satellite')}
          className={`px-2 py-1 rounded-lg cursor-pointer transition-colors ${
            mapMode === 'satellite' ? 'bg-[#0c831f] text-white' : 'text-slate-700 hover:bg-slate-100'
          }`}
        >
          🛰️ સેટેલાઇટ
        </button>
      </div>

      {/* Direct Open in Google Maps Link */}
      <a
        href={`https://www.google.com/maps/search/?api=1&query=${gMapsFocusCoords}`}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-2 right-2 z-[400] bg-white/95 hover:bg-white text-slate-900 text-[10px] font-black px-2.5 py-1 rounded-lg border border-slate-200 shadow-md flex items-center gap-1"
      >
        <span>Google Maps ↗</span>
      </a>
    </div>
  );
}
