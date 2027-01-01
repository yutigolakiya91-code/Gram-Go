import React, { useState, useEffect, useMemo } from 'react';
import { 
  X, 
  MapPin, 
  Search, 
  Check, 
  Clock, 
  AlertCircle, 
  Navigation, 
  Loader2, 
  Sparkles,
  CheckCircle2,
  Zap,
  Building2,
  Home,
  ArrowLeft,
  ChevronRight,
  Filter,
  Compass,
  MapPinned
} from 'lucide-react';
import { 
  gujaratDistricts, 
  allVillagesFlat, 
  searchGujaratLocations
} from '../data/gujaratDistrictsData';
import LiveMap from './LiveMap';
import { reverseGeocodeCoords, buildRealGpsLocation, searchRealPlaces } from '../lib/location';

// For backwards-compatibility across the app
export const sampleVillages = allVillagesFlat;

export default function VillageModal({ 
  isOpen, 
  onClose, 
  onSelectVillage, 
  currentVillage 
}) {
  // Navigation step in modal: 'select-village' | 'enter-address'
  const [modalStep, setModalStep] = useState('select-village');

  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDistrictId, setSelectedDistrictId] = useState('all');
  const [selectedTalukaName, setSelectedTalukaName] = useState('all');
  const [selectedRegion, setSelectedRegion] = useState('all');

  // Active village being configured
  const [activeVillage, setActiveVillage] = useState(() => currentVillage || allVillagesFlat[0]);

  // Home Address fields
  const [houseNumber, setHouseNumber] = useState(() => currentVillage?.houseNumber || '');
  const [faliyuSociety, setFaliyuSociety] = useState(() => currentVillage?.faliyuSociety || '');
  const [landmark, setLandmark] = useState(() => currentVillage?.landmark || '');
  const [addressSearchQuery, setAddressSearchQuery] = useState('');

  // GPS detection & Blinkit live place search state
  const [isDetecting, setIsDetecting] = useState(false);
  const [gpsMessage, setGpsMessage] = useState('');
  const [autoGpsTrack, setAutoGpsTrack] = useState(() => Boolean(currentVillage?.isAutoGps));
  const [livePlaces, setLivePlaces] = useState([]);
  const [isSearchingPlaces, setIsSearchingPlaces] = useState(false);

  // Debounced Blinkit-style live location search via OpenStreetMap
  useEffect(() => {
    const q = searchTerm.trim();
    if (q.length < 3) {
      setLivePlaces([]);
      return;
    }
    let active = true;
    const timer = setTimeout(async () => {
      setIsSearchingPlaces(true);
      const found = await searchRealPlaces(q);
      if (active) {
        setLivePlaces(found);
        setIsSearchingPlaces(false);
      }
    }, 350);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [searchTerm]);

  // When currentVillage changes or modal opens, sync state
  useEffect(() => {
    if (currentVillage) {
      setActiveVillage(currentVillage);
      setHouseNumber(currentVillage.houseNumber || '');
      setFaliyuSociety(currentVillage.faliyuSociety || currentVillage.houseAddress || '');
      setLandmark(currentVillage.landmark || '');
    }
  }, [currentVillage, isOpen]);

  // Filtered village list (must be declared before early return to follow Rules of Hooks)
  const filteredVillages = useMemo(() => {
    let list = allVillagesFlat;

    if (searchTerm.trim()) {
      return searchGujaratLocations(searchTerm);
    }

    if (selectedRegion !== 'all') {
      list = list.filter(v => v.region === selectedRegion);
    }

    if (selectedDistrictId !== 'all') {
      list = list.filter(v => v.districtId === selectedDistrictId);
    }

    if (selectedTalukaName !== 'all') {
      list = list.filter(v => v.taluka_gu === selectedTalukaName || v.taluka_en === selectedTalukaName);
    }

    return list;
  }, [searchTerm, selectedRegion, selectedDistrictId, selectedTalukaName]);

  if (!isOpen) return null;

  // Regions of Gujarat
  const regions = [
    { id: 'all', label: `સમગ્ર ગુજરાત (${gujaratDistricts.length} જિલ્લા)` },
    { id: 'ઉત્તર ગુજરાત', label: 'ઉત્તર ગુજરાત' },
    { id: 'મધ્ય ગુજરાત', label: 'મધ્ય ગુજરાત' },
    { id: 'દક્ષિણ ગુજરાત', label: 'દક્ષિણ ગુજરાત' },
    { id: 'સૌરાષ્ટ્ર', label: 'સૌરાષ્ટ્ર' },
    { id: 'કચ્છ', label: 'કચ્છ' },
  ];

  // Filtered districts by region
  const availableDistricts = selectedRegion === 'all'
    ? gujaratDistricts
    : gujaratDistricts.filter(d => d.region === selectedRegion);

  // Available talukas for selected district
  const selectedDistrictObj = gujaratDistricts.find(d => d.id === selectedDistrictId);
  const availableTalukas = selectedDistrictObj ? selectedDistrictObj.talukas : [];

  // Popular sample village shortcuts
  const popularHubs = allVillagesFlat.filter(v => v.popular).slice(0, 8);

  // Auto GPS Detection Handler (fetches REAL exact phone coordinates + street/village via OpenStreetMap)
  const handleDetectLocation = () => {
    setIsDetecting(true);
    setGpsMessage('તમારા ફોનનું સાચું GPS લોકેશન શોધી રહ્યા છીએ...');

    if (!navigator.geolocation) {
      setIsDetecting(false);
      setGpsMessage('તમારા બ્રાઉઝરમાં જીપીએસ સપોર્ટ નથી. કૃપા કરી નીચેના લિસ્ટમાંથી ગામ પસંદ કરો.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        setGpsMessage('સરનામું તપાસી રહ્યા છીએ...');
        const geoInfo = await reverseGeocodeCoords(latitude, longitude);
        const realLoc = buildRealGpsLocation(latitude, longitude, geoInfo, { accuracy });

        setIsDetecting(false);
        setActiveVillage(realLoc);
        if (realLoc.faliyuSociety) setFaliyuSociety(realLoc.faliyuSociety);
        setAutoGpsTrack(true);
        setGpsMessage(
          `📍 તમારું હાલનું લોકેશન મળ્યું: ${realLoc.name_gu}${realLoc.district_gu ? ` (${realLoc.district_gu})` : ''}${accuracy ? ` [±${Math.round(accuracy)}m]` : ''}`
        );

        setTimeout(() => {
          setModalStep('enter-address');
        }, 450);
      },
      (error) => {
        setIsDetecting(false);
        if (error?.code === 1) {
          setGpsMessage('⚠️ ફોન/બ્રાઉઝરમાં Location પરમિશન બંધ છે. કૃપા કરી Location ચાલુ (Allow) કરો અથવા નીચેથી જગ્યા પસંદ કરો.');
        } else {
          setGpsMessage('⚠️ GPS સિગ્નલ નબળું છે. ફરી પ્રયાસ કરો અથવા નીચેથી તમારું ગામ પસંદ કરો.');
        }
      },
      { timeout: 12000, enableHighAccuracy: true, maximumAge: 0 }
    );
  };

  // Pin drag / tap update on Interactive Live Map
  const handlePickMapCoords = async (lat, lng) => {
    setGpsMessage('નવી પિન મુજબ સરનામું અપડેટ કરી રહ્યા છીએ...');
    const geoInfo = await reverseGeocodeCoords(lat, lng);
    const updated = buildRealGpsLocation(lat, lng, geoInfo, {
      fallbackArea: faliyuSociety,
    });
    setActiveVillage(updated);
    if (updated.faliyuSociety) setFaliyuSociety(updated.faliyuSociety);
    setGpsMessage(`📍 નક્કી કરેલ જગ્યા: ${updated.name_gu} (${lat.toFixed(4)}, ${lng.toFixed(4)})`);
  };

  // When user selects a village from the list
  const handlePickVillage = (village) => {
    setActiveVillage(village);
    // Move to step 2: Enter Home Address inside this village
    setModalStep('enter-address');
  };

  // When user types a custom village name not listed yet
  const handlePickCustomVillage = (rawName) => {
    const cleanName = (rawName || '').trim();
    if (!cleanName) return;

    const districtObj = selectedDistrictObj || gujaratDistricts[0];
    const talukaLabel = selectedTalukaName !== 'all'
      ? selectedTalukaName
      : (districtObj?.talukas?.[0]?.name_gu || 'ગ્રામીણ');

    const customVillage = {
      id: `custom-${Date.now()}`,
      name_gu: cleanName,
      name_en: cleanName,
      taluka_gu: talukaLabel,
      taluka_en: talukaLabel,
      district_gu: districtObj?.name_gu || 'ગુજરાત',
      district_en: districtObj?.name_en || 'Gujarat',
      region: districtObj?.region || 'ગુજરાત',
      slot: '૨૦-૩૦ મિનિટ',
      minOrder: 120,
      landmarks: ['પટેલ વાસ', 'રામજી મંદિર ચોક', 'દૂધ ડેરી સામે', 'પ્રાથમિક શાળા પાસે', 'પંચાયત ચોક'],
      isCustom: true,
    };

    setActiveVillage(customVillage);
    setModalStep('enter-address');
  };

  // Save the full home address + village
  const handleSaveFullAddress = () => {
    const formattedHouseAddress = [houseNumber ? `ઘર નં. ${houseNumber}` : '', faliyuSociety, landmark]
      .filter(Boolean)
      .join(', ');

    const fullDoorstepAddress = `${formattedHouseAddress ? formattedHouseAddress + ', ' : ''}${activeVillage.name_gu || activeVillage.name}, તા. ${activeVillage.taluka_gu || activeVillage.taluka}, જિ. ${activeVillage.district_gu || activeVillage.district}`;

    const completeLocation = {
      ...activeVillage,
      name: activeVillage.name_gu || activeVillage.name,
      houseNumber,
      faliyuSociety,
      landmark,
      houseAddress: formattedHouseAddress || activeVillage.houseAddress || 'મુખ્ય ગામ વિસ્તાર',
      fullAddress: fullDoorstepAddress,
      taluka: activeVillage.taluka_gu || activeVillage.taluka,
      district: activeVillage.district_gu || activeVillage.district,
      lat: activeVillage.lat,
      lng: activeVillage.lng,
      isAutoGps: autoGpsTrack,
    };

    onSelectVillage(completeLocation);
    onClose();
  };

  // Autocomplete landmark click
  const handleSelectLandmarkChip = (lm) => {
    if (!faliyuSociety) {
      setFaliyuSociety(lm);
    } else if (!landmark) {
      setLandmark(lm);
    } else {
      setLandmark(lm);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200 font-gujarati">
      <div className="bg-white rounded-[28px] max-w-xl w-full p-4 sm:p-6 shadow-2xl border border-emerald-100 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* ================= MODAL HEADER ================= */}
        <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            {modalStep === 'enter-address' ? (
              <button
                onClick={() => setModalStep('select-village')}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-emerald-100 text-slate-700 hover:text-emerald-800 flex items-center justify-center transition-all cursor-pointer"
                title="પાછા જાઓ"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            ) : (
              <div className="w-9 h-9 rounded-2xl bg-emerald-100 text-village-greenDark flex items-center justify-center shrink-0 shadow-xs">
                <MapPin className="w-5 h-5 text-emerald-700 animate-bounce" />
              </div>
            )}

            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-black text-slate-900 text-base sm:text-lg">
                  {modalStep === 'select-village' 
                    ? 'ગુજરાતના તમામ ૩૪ જિલ્લાનું લોકેશન' 
                    : 'તમારા ઘરનું સરનામું (Home Address)'}
                </h3>
                <span className="text-[10px] bg-emerald-100 text-village-greenDark font-black px-2 py-0.5 rounded-full uppercase">
                  ૧૫ મિનિટ સેવા
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                {modalStep === 'select-village'
                  ? 'તમારો જિલ્લો, તાલુકો અથવા ગામ શોધો અને પસંદ કરો'
                  : `પસંદ કરેલું ગામ: ${activeVillage?.name_gu || activeVillage?.name} (તા. ${activeVillage?.taluka_gu || activeVillage?.taluka})`}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors cursor-pointer shrink-0 ml-2"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* ================= STEP TABS ================= */}
        <div className="grid grid-cols-2 gap-2 mt-3 p-1 bg-slate-100 rounded-2xl text-xs font-bold text-center">
          <button
            onClick={() => setModalStep('select-village')}
            className={`py-2 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              modalStep === 'select-village'
                ? 'bg-white text-village-greenDark shadow-xs font-black'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <MapPinned className="w-3.5 h-3.5 text-emerald-600" />
            <span>૧. જિલ્લો & ગામ પસંદગી</span>
          </button>

          <button
            onClick={() => setModalStep('enter-address')}
            className={`py-2 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              modalStep === 'enter-address'
                ? 'bg-white text-village-greenDark shadow-xs font-black'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Home className="w-3.5 h-3.5 text-village-orange" />
            <span>૨. ઘરનું સરનામું (ઓટલે ડિલિવરી)</span>
          </button>
        </div>

        {/* =========================================================================
            STEP 1: SELECT VILLAGE ACROSS ALL 34 DISTRICTS OF GUJARAT
           ========================================================================= */}
        {modalStep === 'select-village' && (
          <div className="flex-1 overflow-y-auto mt-3 pr-1 space-y-3">
            
            {/* BLINKIT-STYLE "CHANGE LOCATION": DETECT MY LOCATION + OR + LIVE SEARCH */}
            <div className="bg-slate-50/90 border border-slate-200 rounded-2xl p-3 space-y-2.5">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <button
                  onClick={handleDetectLocation}
                  disabled={isDetecting}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0c831f] hover:bg-emerald-800 text-white text-xs sm:text-sm font-black shadow-xs active:scale-95 transition-all cursor-pointer shrink-0"
                >
                  {isDetecting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Navigation className="w-4 h-4" />
                  )}
                  <span>{isDetecting ? 'શોધી રહ્યા છીએ...' : 'Detect my location'}</span>
                </button>

                <span className="text-[10px] font-black text-slate-400 text-center uppercase px-1">
                  — OR —
                </span>

                <div className="relative flex-1">
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="સોસાયટી, વિસ્તાર, ગામ કે શહેર શોધો (Search delivery location)..."
                    className="w-full pl-8 pr-8 py-2.5 bg-white border border-slate-300 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 rounded-xl text-xs sm:text-sm outline-none transition-all font-medium"
                  />
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-3" />
                  {searchTerm && (
                    <button
                      onClick={() => setSearchTerm('')}
                      className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Live Real Place Search Results (OSM) */}
              {(isSearchingPlaces || livePlaces.length > 0) && searchTerm.trim().length >= 3 && (
                <div className="bg-white rounded-xl border border-emerald-200 divide-y divide-slate-100 overflow-hidden shadow-sm">
                  <div className="px-3 py-1.5 bg-emerald-50/70 text-[10px] font-black text-emerald-800 flex items-center justify-between">
                    <span>📍 લાઈવ મેપ લોકેશન પરિણામો</span>
                    {isSearchingPlaces && <Loader2 className="w-3 h-3 animate-spin" />}
                  </div>
                  {livePlaces.map((pl) => (
                    <button
                      key={pl.id}
                      type="button"
                      onClick={async () => {
                        await handlePickMapCoords(pl.lat, pl.lng);
                        setModalStep('enter-address');
                      }}
                      className="w-full px-3 py-2 text-left hover:bg-emerald-50 flex items-start gap-2 transition-colors cursor-pointer"
                    >
                      <MapPin className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <span className="text-xs font-black text-slate-900 block truncate">{pl.title}</span>
                        <span className="text-[10px] text-slate-500 block truncate">{pl.subtitle}</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {/* GPS Message */}
              {gpsMessage && (
                <p className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl animate-in fade-in">
                  {gpsMessage}
                </p>
              )}

              {/* Real Interactive Google Map right on Step 1 */}
              <LiveMap
                customerCoords={{
                  lat: activeVillage?.lat || 23.2156,
                  lng: activeVillage?.lng || 72.6369,
                  label: activeVillage?.name_gu || 'તમારું લોકેશન',
                }}
                draggableCustomer
                onPickCoords={async (lat, lng) => {
                  await handlePickMapCoords(lat, lng);
                }}
                heightClass="h-40 sm:h-44"
              />
            </div>

            {/* GUJARAT REGION TABS */}
            <div>
              <div className="flex items-center gap-1 overflow-x-auto no-scrollbar pb-1">
                {regions.map((reg) => (
                  <button
                    key={reg.id}
                    onClick={() => {
                      setSelectedRegion(reg.id);
                      setSelectedDistrictId('all');
                      setSelectedTalukaName('all');
                    }}
                    className={`text-[11px] font-bold px-3 py-1.5 rounded-xl border whitespace-nowrap transition-all shrink-0 cursor-pointer ${
                      selectedRegion === reg.id
                        ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                        : 'bg-white hover:bg-slate-100 text-slate-600 border-slate-200'
                    }`}
                  >
                    {reg.label}
                  </button>
                ))}
              </div>
            </div>

            {/* DISTRICT & TALUKA FILTER DROPDOWNS */}
            <div className="grid grid-cols-2 gap-2 bg-slate-50 p-2.5 rounded-2xl border border-slate-200/80">
              <div>
                <label className="text-[10px] font-extrabold text-slate-500 block mb-1">
                  📍 જિલ્લો પસંદ કરો ({availableDistricts.length})
                </label>
                <select
                  value={selectedDistrictId}
                  onChange={(e) => {
                    setSelectedDistrictId(e.target.value);
                    setSelectedTalukaName('all');
                  }}
                  className="w-full bg-white border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs font-bold text-slate-800 outline-none focus:border-emerald-500 cursor-pointer"
                >
                  <option value="all">તમામ જિલ્લાઓ (All)</option>
                  {availableDistricts.map((dist) => (
                    <option key={dist.id} value={dist.id}>
                      {dist.name_gu} ({dist.name_en})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[10px] font-extrabold text-slate-500 block mb-1">
                  🏛️ તાલુકો પસંદ કરો
                </label>
                <select
                  value={selectedTalukaName}
                  onChange={(e) => setSelectedTalukaName(e.target.value)}
                  disabled={selectedDistrictId === 'all'}
                  className={`w-full bg-white border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs font-bold text-slate-800 outline-none focus:border-emerald-500 cursor-pointer ${
                    selectedDistrictId === 'all' ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  <option value="all">તમામ તાલુકાઓ</option>
                  {availableTalukas.map((t) => (
                    <option key={t.name_en} value={t.name_gu}>
                      તા. {t.name_gu} ({t.name_en})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* QUICK POPULAR VILLAGE CHIPS */}
            <div>
              <span className="text-[11px] font-bold text-slate-500 block mb-1.5">
                લોકપ્રિય ગામો (૧-ટેપ પસંદગી):
              </span>
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                {popularHubs.map((village) => {
                  const isSelected = activeVillage && activeVillage.id === village.id;
                  return (
                    <button
                      key={village.id}
                      onClick={() => handlePickVillage(village)}
                      className={`text-xs font-bold px-3 py-1.5 rounded-xl border whitespace-nowrap transition-all shrink-0 cursor-pointer ${
                        isSelected
                          ? 'bg-village-green text-white border-emerald-700 shadow-xs'
                          : 'bg-white hover:bg-emerald-50 text-slate-700 border-slate-200 hover:border-emerald-300'
                      }`}
                    >
                      📍 {village.name_gu}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* VILLAGE LIST ACCORDING TO FILTER/SEARCH */}
            <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
              <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 px-1">
                <span>ઉપલબ્ધ ગામો ({filteredVillages.length})</span>
                <span className="text-emerald-700">ગામ પર ક્લિક કરી ઘરનું સરનામું લખો ➔</span>
              </div>

              {filteredVillages.length === 0 ? (
                <div className="text-center py-6 px-4 text-slate-500 space-y-2.5 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                  <AlertCircle className="w-7 h-7 mx-auto text-amber-500" />
                  <p className="text-xs font-bold text-slate-700">આ નામથી યાદીમાં ગામ મળ્યું નથી</p>
                  <p className="text-[11px] text-slate-400">
                    તમે ઉપરથી જિલ્લો અથવા તાલુકો બદલી શકો છો, અથવા તમારું ગામ સીધું ઉમેરી શકો છો.
                  </p>
                  {searchTerm.trim() && (
                    <button
                      type="button"
                      onClick={() => handlePickCustomVillage(searchTerm)}
                      className="inline-flex items-center gap-1.5 bg-village-green hover:bg-emerald-800 text-white text-xs font-black px-4 py-2 rounded-xl shadow-xs transition-all cursor-pointer"
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      <span>"{searchTerm.trim()}" ગામ ઉમેરો અને આગળ વધો</span>
                    </button>
                  )}
                </div>
              ) : (
                filteredVillages.map((village) => {
                  const isSelected = activeVillage && activeVillage.id === village.id;

                  return (
                    <div
                      key={village.id}
                      onClick={() => handlePickVillage(village)}
                      className={`p-3 rounded-2xl border transition-all flex items-center justify-between cursor-pointer group ${
                        isSelected
                          ? 'bg-emerald-50 border-emerald-500 shadow-xs ring-1 ring-emerald-300'
                          : 'bg-white hover:bg-emerald-50/60 border-slate-200/90 hover:border-emerald-300'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                          isSelected ? 'bg-village-green text-white shadow-xs' : 'bg-slate-100 text-slate-500 group-hover:bg-emerald-100 group-hover:text-emerald-700'
                        }`}>
                          <MapPin className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-extrabold text-slate-900 text-xs sm:text-sm">
                              {village.name_gu}
                            </span>
                            {isSelected && (
                              <span className="text-[10px] bg-emerald-600 text-white font-black px-1.5 py-0.2 rounded-md">
                                સિલેક્ટ થયેલું ✓
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-500 mt-0.5">
                            તા. {village.taluka_gu}, જિ. {village.district_gu} ({village.region})
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <div className="text-right">
                          <div className="flex items-center gap-1 text-[11px] font-black text-emerald-800 justify-end">
                            <Zap className="w-3 h-3 text-village-orange" />
                            <span>{village.slot || '૧૫-૨૦ મિનિટ'}</span>
                          </div>
                          <span className="text-[10px] text-slate-400 block font-medium">
                            ઓછામાં ઓછું ₹{village.minOrder || 100}
                          </span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </div>
                  );
                })
              )}
            </div>

          </div>
        )}

        {/* =========================================================================
            STEP 2: HOME ADDRESS SEARCH & ENTRY INSIDE SELECTED VILLAGE
           ========================================================================= */}
        {modalStep === 'enter-address' && (
          <div className="flex-1 overflow-y-auto mt-3 pr-1 space-y-3.5">
            
            {/* CURRENT SELECTED VILLAGE BADGE */}
            <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-village-green text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-xs font-black text-emerald-950">
                      {activeVillage?.name_gu || activeVillage?.name}
                    </span>
                    <span className="text-[10px] bg-emerald-200/80 text-emerald-900 font-bold px-1.5 py-0.2 rounded-md">
                      {activeVillage?.district_gu || activeVillage?.district}
                    </span>
                  </div>
                  <span className="text-[11px] text-emerald-700 font-medium block">
                    ⚡ {activeVillage?.slot || '૧૫-૨૦ મિનિટ'}માં તમારા ઘરના ઓટલે ડિલિવરી
                  </span>
                </div>
              </div>

              <button
                onClick={() => setModalStep('select-village')}
                className="text-xs font-black text-emerald-800 hover:text-emerald-950 underline px-2 py-1 rounded-lg hover:bg-emerald-100 transition-colors cursor-pointer shrink-0"
              >
                બદલો
              </button>
            </div>

            {/* INTERACTIVE LIVE PIN MAP FOR EXACT HOUSE LOCATION */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-black text-slate-800 flex items-center gap-1">
                  <MapPinned className="w-3.5 h-3.5 text-rose-600" />
                  <span>નકશા પર તમારી સાચી જગ્યા (પિન ખસેડી/ક્લિક કરી શકો છો):</span>
                </span>
                <button
                  type="button"
                  onClick={handleDetectLocation}
                  disabled={isDetecting}
                  className="text-[11px] font-black text-emerald-700 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Navigation className="w-3 h-3" />
                  <span>{isDetecting ? 'શોધે છે...' : 'ફરી GPS લો'}</span>
                </button>
              </div>
              <LiveMap
                customerCoords={{
                  lat: activeVillage?.lat || 23.2156,
                  lng: activeVillage?.lng || 72.6369,
                  label: activeVillage?.name_gu || 'તમારું ઘર',
                }}
                draggableCustomer
                onPickCoords={handlePickMapCoords}
                heightClass="h-44 sm:h-48"
              />
              <label className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200 text-[11px] cursor-pointer">
                <span className="font-bold text-emerald-900">
                  📡 ફોનનું લોકેશન ચાલુ હોય ત્યારે આપોઆપ લાઈવ જગ્યા અપડેટ રાખો (Auto Live GPS)
                </span>
                <input
                  type="checkbox"
                  checked={autoGpsTrack}
                  onChange={(e) => setAutoGpsTrack(e.target.checked)}
                  className="w-4 h-4 accent-emerald-600 cursor-pointer"
                />
              </label>
            </div>

            {/* VILLAGE POPULAR LANDMARKS / FALIYA CHIPS */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-black text-slate-800 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  ગામના લોકપ્રિય ફળિયા / લેન્ડમાર્ક (૧-ક્લિક પસંદગી):
                </span>
                <span className="text-[10px] text-slate-400">ક્લિક કરો</span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(activeVillage?.landmarks && activeVillage.landmarks.length > 0 
                  ? activeVillage.landmarks 
                  : ['પટેલ વાસ', 'રામજી મંદિર ચોક', 'દૂધ ડેરી સામે', 'પ્રાથમિક શાળા પાસે', 'પંચાયત ચોક', 'બસ સ્ટેન્ડ રોડ']
                ).map((lm, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectLandmarkChip(lm)}
                    className="text-xs font-bold px-2.5 py-1 rounded-xl bg-slate-100 hover:bg-amber-50 text-slate-700 hover:text-amber-900 border border-slate-200 hover:border-amber-300 transition-all cursor-pointer flex items-center gap-1 active:scale-95"
                  >
                    <span>📍</span>
                    <span>{lm}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* HOME ADDRESS INPUT FIELDS */}
            <div className="space-y-2.5 bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
              
              {/* House Number / Name */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  ૧. મકાન / ઘર નંબર અથવા બ્લોક (House / Plot No.):
                </label>
                <input
                  type="text"
                  value={houseNumber}
                  onChange={(e) => setHouseNumber(e.target.value)}
                  placeholder="દા.ત. ઘર નં. ૨૪ / વાડી વિસ્તાર / ઓટલો"
                  className="w-full px-3 py-2 bg-white border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 rounded-xl text-xs sm:text-sm outline-none transition-all shadow-inner font-medium"
                />
              </div>

              {/* Faliyu / Society / Mohalla */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  ૨. સોસાયટી, ફળિયું કે વાસનું નામ (Society / Faliyu / Vaas): <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={faliyuSociety}
                  onChange={(e) => setFaliyuSociety(e.target.value)}
                  placeholder="દા.ત. પટેલ વાસ, ઠાકોર વાસ, સરદાર સોસાયટી, ગામનો ચોક"
                  className="w-full px-3 py-2 bg-white border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 rounded-xl text-xs sm:text-sm outline-none transition-all shadow-inner font-bold text-slate-900"
                />
              </div>

              {/* Landmark / Known Street */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  ૩. જાણીતી જગ્યા / લેન્ડમાર્ક (Landmark):
                </label>
                <input
                  type="text"
                  value={landmark}
                  onChange={(e) => setLandmark(e.target.value)}
                  placeholder="દા.ત. રામજી મંદિર પાસે, દૂધ મંડળી સામે, પ્રાથમિક શાળા બાજુમાં"
                  className="w-full px-3 py-2 bg-white border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 rounded-xl text-xs sm:text-sm outline-none transition-all shadow-inner font-medium"
                />
              </div>

            </div>

            {/* LIVE ADDRESS PREVIEW CARD */}
            <div className="p-3 bg-gradient-to-r from-emerald-50 via-teal-50 to-emerald-50 border border-emerald-200 rounded-2xl">
              <span className="text-[10px] font-black text-emerald-800 uppercase tracking-wider block mb-1">
                🏠 ડિલિવરી બોય માટે સરનામું (Live Preview):
              </span>
              <p className="text-xs sm:text-sm font-black text-slate-900 leading-snug">
                {[houseNumber ? `ઘર નં. ${houseNumber}` : '', faliyuSociety, landmark]
                  .filter(Boolean)
                  .join(', ') || 'મુખ્ય ગામ વિસ્તાર'}
                , {activeVillage?.name_gu || activeVillage?.name}, તા. {activeVillage?.taluka_gu || activeVillage?.taluka}, જિ. {activeVillage?.district_gu || activeVillage?.district}
              </p>
              <div className="flex items-center gap-2 mt-1.5 text-[11px] text-emerald-800 font-bold">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>૧૫ મિનિટમાં તમારા ઘરના ઓટલે સીધો ઓર્ડર પહોંચશે</span>
              </div>
            </div>

            {/* CONFIRM ADDRESS ACTION BUTTON */}
            <button
              onClick={handleSaveFullAddress}
              className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-emerald-600 via-village-green to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-black text-sm shadow-lg shadow-emerald-200 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Check className="w-4 h-4 stroke-[3]" />
              <span>આ સરનામું કન્ફર્મ કરો અને સામાન ખરીદો</span>
            </button>

          </div>
        )}

        {/* ================= MODAL FOOTER ================= */}
        <div className="mt-3.5 pt-3 border-t border-slate-100 text-center flex items-center justify-between text-[11px] text-slate-500">
          <span>ગુજરાતના તમામ {gujaratDistricts.length} જિલ્લામાં ગ્રામ ગો (Gram Go) સેવા</span>
          <span className="font-bold text-village-greenDark">હેલ્પલાઇન: +91 98765 43210</span>
        </div>

      </div>
    </div>
  );
}
