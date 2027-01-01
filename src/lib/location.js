// Gram Go - Real Phone GPS, Reverse Geocoding (OpenStreetMap Nominatim) & Distance Helpers
import { getNearestGujaratVillage } from '../data/gujaratDistrictsData';

export function haversineKm(lat1, lng1, lat2, lng2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export function formatDistanceLabel(km) {
  if (km === null || km === undefined || Number.isNaN(km)) return '';
  if (km < 1) return `${Math.max(20, Math.round(km * 1000))} મીટર`;
  return `${km.toFixed(1)} કિમી`;
}

export function estimateEtaMinutes(distanceKm) {
  if (!Number.isFinite(distanceKm)) return 15;
  return Math.max(2, Math.min(60, Math.round((distanceKm / 24) * 60 + 2)));
}

export async function reverseGeocodeCoords(lat, lng) {
  try {
    const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(
      lat
    )}&lon=${encodeURIComponent(lng)}&zoom=18&addressdetails=1&accept-language=gu,en`;
    const res = await fetch(url, {
      headers: {
        Accept: 'application/json',
      },
    });
    if (!res.ok) return null;
    const data = await res.json();
    const addr = data?.address || {};

    const placeName =
      addr.village ||
      addr.town ||
      addr.hamlet ||
      addr.suburb ||
      addr.neighbourhood ||
      addr.city_district ||
      addr.city ||
      addr.county ||
      '';

    const roadOrArea = [addr.house_number, addr.road, addr.neighbourhood || addr.suburb]
      .filter(Boolean)
      .join(', ');

    const taluka = addr.county || addr.suburb || addr.town || addr.city || '';
    const district = (addr.state_district || addr.city || '').replace(/\s+District$/i, '');
    const state = addr.state || '';
    const postcode = addr.postcode || '';

    return {
      placeName,
      roadOrArea,
      taluka,
      district,
      state,
      postcode,
      displayName: data?.display_name || '',
    };
  } catch {
    return null;
  }
}

export async function searchRealPlaces(query) {
  const q = (query || '').trim();
  if (q.length < 2) return [];
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&countrycodes=in&addressdetails=1&limit=6&accept-language=gu,en&q=${encodeURIComponent(
      q
    )}`;
    const res = await fetch(url, { headers: { Accept: 'application/json' } });
    if (!res.ok) return [];
    const list = await res.json();
    if (!Array.isArray(list)) return [];
    return list.map((item) => {
      const addr = item.address || {};
      const title =
        addr.village ||
        addr.town ||
        addr.suburb ||
        addr.neighbourhood ||
        addr.city ||
        item.name ||
        item.display_name.split(',')[0];
      return {
        id: `osm-${item.place_id}`,
        lat: Number(Number(item.lat).toFixed(6)),
        lng: Number(Number(item.lon).toFixed(6)),
        title,
        subtitle: item.display_name,
        district: (addr.state_district || addr.city || 'ગુજરાત').replace(/\s+District$/i, ''),
        postcode: addr.postcode || '',
      };
    });
  } catch {
    return [];
  }
}

export function buildRealGpsLocation(lat, lng, geoInfo, options = {}) {
  const cleanLat = Number(Number(lat).toFixed(6));
  const cleanLng = Number(Number(lng).toFixed(6));
  const nearest = getNearestGujaratVillage(cleanLat, cleanLng);

  const realPlace = geoInfo?.placeName || nearest?.name_gu || 'મારું હાલનું લોકેશન';
  const realTaluka = geoInfo?.taluka || nearest?.taluka_gu || '';
  const realDistrict = geoInfo?.district || nearest?.district_gu || 'ગુજરાત';
  const realArea = geoInfo?.roadOrArea || '';
  const pinCode = geoInfo?.postcode ? ` - ${geoInfo.postcode}` : '';

  const fullAddress =
    geoInfo?.displayName ||
    [realArea, realPlace, realTaluka, realDistrict].filter(Boolean).join(', ') + pinCode;

  return {
    ...(nearest || {}),
    id: `gps-${cleanLat.toFixed(4)}-${cleanLng.toFixed(4)}`,
    name: realPlace,
    name_gu: realPlace,
    name_en: realPlace,
    taluka: realTaluka,
    taluka_gu: realTaluka,
    district: realDistrict,
    district_gu: realDistrict,
    lat: cleanLat,
    lng: cleanLng,
    accuracy: options.accuracy ? Math.round(options.accuracy) : undefined,
    faliyuSociety: realArea || options.fallbackArea || '',
    houseAddress: realArea || realPlace,
    fullAddress,
    postcode: geoInfo?.postcode || '',
    slot: nearest?.distanceKm <= 12 ? nearest.slot : '૧૫-૨૫ મિનિટ',
    isAutoGps: true,
    gpsUpdatedAt: new Date().toISOString(),
  };
}
