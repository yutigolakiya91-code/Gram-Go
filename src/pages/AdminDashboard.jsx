import React, { useState, useEffect } from 'react';
import { 
  Crown, 
  MapPin, 
  Store, 
  Bike, 
  TrendingUp, 
  Package, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  IndianRupee,
  ShieldCheck,
  Users,
  Layers,
  Search,
  Upload,
  RotateCcw,
  Save,
  Database,
  Tag,
  Trash2,
  Plus
} from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import { sampleVillages } from '../components/VillageModal';
import { villageCategories } from '../lib/villageCatalog';
import {
  getMergedCatalogProducts,
  saveProductOverride,
  resetProductOverride,
  syncCatalogFromDb
} from '../lib/catalogStore';
import {
  fetchAdminOverviewFromDb,
  fetchDbHealth,
  decideKycInDb,
  fetchCouponsFromDb,
  saveCouponInDb,
  deleteCouponInDb,
  uploadProductImageToStorage,
} from '../lib/api';
import t from '../lib/i18n';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('catalog');

  // Full Catalog Management State
  const [catalogProducts, setCatalogProducts] = useState(() => getMergedCatalogProducts());
  const [catalogSearch, setCatalogSearch] = useState('');
  const [catalogCategory, setCatalogCategory] = useState('all');
  const [priceDrafts, setPriceDrafts] = useState({});
  const [stockDrafts, setStockDrafts] = useState({});
  const [adminToast, setAdminToast] = useState('');

  const showAdminToast = (msg) => {
    setAdminToast(msg);
    setTimeout(() => setAdminToast(''), 2500);
  };

  const handleSavePriceStock = async (prod) => {
    const newPrice = priceDrafts[prod.id] !== undefined ? Number(priceDrafts[prod.id]) : prod.price;
    const newStock = stockDrafts[prod.id] !== undefined ? Number(stockDrafts[prod.id]) : (prod.stock ?? 50);
    if (isNaN(newPrice) || newPrice < 0) return;

    await saveProductOverride(prod.id, {
      price: newPrice,
      stock: Math.max(0, isNaN(newStock) ? 50 : newStock),
      inStock: newStock > 0,
    });
    setCatalogProducts(getMergedCatalogProducts());
    showAdminToast(`${prod.name_gu}: ₹${newPrice} — ${t.adminCatalog?.savedToast || 'માહિતી સેવ થઈ!'}`);
  };

  const handleToggleStock = async (prod) => {
    const nextInStock = prod.inStock === false;
    await saveProductOverride(prod.id, {
      inStock: nextInStock,
      stock: nextInStock ? (prod.stock > 0 ? prod.stock : 50) : 0,
    });
    setCatalogProducts(getMergedCatalogProducts());
  };

  const handleImageUpload = async (prodId, file) => {
    if (!file) return;
    showAdminToast('ફોટો અપલોડ થઈ રહ્યો છે...');
    const res = await uploadProductImageToStorage(prodId, file);
    if (res?.url) {
      await saveProductOverride(prodId, { image: res.url });
      setCatalogProducts(getMergedCatalogProducts());
      showAdminToast(
        res.storage === 'supabase-storage'
          ? '✓ ફોટો Supabase Cloud Storage માં અપલોડ થયો!'
          : '✓ પ્રોડક્ટ ફોટો સફળતાપૂર્વક અપલોડ થયો!'
      );
    }
  };

  const handleResetImage = async (prodId) => {
    await resetProductOverride(prodId);
    setCatalogProducts(getMergedCatalogProducts());
    showAdminToast('ફોટો અને કિંમત ડિફોલ્ટ પર રીસેટ થયા!');
  };

  const filteredCatalog = catalogProducts.filter((p) => {
    const catOk = catalogCategory === 'all' || p.category_id === catalogCategory;
    const q = catalogSearch.trim().toLowerCase();
    const qOk =
      !q ||
      (p.name_gu && p.name_gu.toLowerCase().includes(q)) ||
      (p.name_en && p.name_en.toLowerCase().includes(q));
    return catOk && qOk;
  });

  // Live SQLite DB Stats, Orders & Pending KYC Queue
  const [dbHealth, setDbHealth] = useState(null);
  const [overviewStats, setOverviewStats] = useState({
    totalRevenue: 48920,
    totalOrders: 142,
    activeShops: 18,
    onlinePartners: 12,
    orders: [],
  });

  const [pendingApprovals, setPendingApprovals] = useState([
    {
      id: 'KYC-SH-102',
      rawId: 6,
      type: 'shop',
      name: 'ગણેશ મેડિકલ સ્ટોર, માણસા',
      owner: 'દીપકભાઈ પટેલ',
      village: 'વિહાર & અંબોડ રૂટ',
      phone: '+91 98980 44332',
      status: 'pending',
    },
    {
      id: 'KYC-DL-408',
      rawId: 2,
      type: 'delivery',
      name: 'અલ્પેશભાઈ વાઘેલા',
      vehicle: 'Hero Splendor (GJ-18-AA-1234)',
      village: 'છત્રાલ & સેરથા રૂટ',
      phone: '+91 97240 55667',
      status: 'pending',
    }
  ]);

  const [villages, setVillages] = useState(sampleVillages);
  const [coupons, setCoupons] = useState([]);
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponTitle, setNewCouponTitle] = useState('');
  const [newCouponType, setNewCouponType] = useState('flat');
  const [newCouponValue, setNewCouponValue] = useState('');
  const [newCouponMinOrder, setNewCouponMinOrder] = useState('150');

  useEffect(() => {
    let mounted = true;
    (async () => {
      const [productsFromDb, overview, health, couponRes] = await Promise.all([
        syncCatalogFromDb(),
        fetchAdminOverviewFromDb(),
        fetchDbHealth(),
        fetchCouponsFromDb(),
      ]);
      if (!mounted) return;
      if (Array.isArray(productsFromDb) && productsFromDb.length > 0) {
        setCatalogProducts(productsFromDb);
      }
      if (health && health.ok) {
        setDbHealth(health);
      }
      if (couponRes && Array.isArray(couponRes.coupons)) {
        setCoupons(couponRes.coupons);
      }
      if (overview) {
        setOverviewStats({
          totalRevenue: overview.totalRevenue || 0,
          totalOrders: overview.totalOrders || 0,
          activeShops: overview.activeShops || 0,
          onlinePartners: overview.onlinePartners || 0,
          orders: overview.orders || [],
        });
        if (Array.isArray(overview.pendingApprovals)) {
          setPendingApprovals(overview.pendingApprovals);
        }
      }
    })();
    return () => { mounted = false; };
  }, []);

  const handleApprove = async (item) => {
    setPendingApprovals(prev => prev.filter(x => x.id !== item.id));
    if (item.rawId) {
      await decideKycInDb(item.type, item.rawId, 'active');
    }
    showAdminToast(`અરજી #${item.id} મંજૂર (Approved) થઈ ગઈ અને ડેટાબેઝમાં સેવ થયું!`);
  };

  const handleReject = async (item) => {
    setPendingApprovals(prev => prev.filter(x => x.id !== item.id));
    if (item.rawId) {
      await decideKycInDb(item.type, item.rawId, 'rejected');
    }
  };

  const handleCreateCoupon = async (e) => {
    e.preventDefault();
    if (!newCouponCode.trim() || !newCouponValue) return;
    const res = await saveCouponInDb({
      code: newCouponCode,
      title_gu: newCouponTitle || `${newCouponCode.toUpperCase()} સ્પેશિયલ છૂટ`,
      discount_type: newCouponType,
      discount_value: Number(newCouponValue),
      min_order: Number(newCouponMinOrder || 0),
      is_active: true,
    });
    if (res?.coupon) {
      setCoupons((prev) => [res.coupon, ...prev.filter((c) => c.code !== res.coupon.code)]);
      setNewCouponCode('');
      setNewCouponTitle('');
      setNewCouponValue('');
      showAdminToast(`✓ કૂપન ${res.coupon.code} સેવ થઈ ગયું!`);
    }
  };

  const handleDeleteCoupon = async (code) => {
    await deleteCouponInDb(code);
    setCoupons((prev) => prev.filter((c) => c.code !== code));
    showAdminToast(`કૂપન ${code} દૂર કરાયું.`);
  };

  const tabs = [
    { id: 'catalog', label: t.adminCatalog?.tabLabel || 'સામાન & કિંમત મેનેજમેન્ટ', icon: Layers, badge: `${catalogProducts.length}` },
    { id: 'coupons', label: 'કૂપન & ઓફર્સ', icon: Tag, badge: coupons.length ? `${coupons.length}` : null },
    { id: 'overview', label: 'એડમિન ઓવરવ્યૂ', icon: Crown },
    { id: 'kyc', label: 'KYC & મંજૂરીઓ', icon: ShieldCheck, badge: pendingApprovals.length ? `${pendingApprovals.length}` : null },
    { id: 'villages', label: 'ગામડાં મેનેજમેન્ટ', icon: MapPin },
    { id: 'orders', label: 'સમગ્ર ઓર્ડર હિસાબ', icon: Package },
  ];

  return (
    <DashboardLayout
      roleTitle="સુપર એડમિન ડેશબોર્ડ"
      roleBadge="સુપર એડમિન (Super Admin)"
      roleColor="emerald"
      tabs={tabs}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    >
      {/* Top Admin Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6">
        <div className="bg-white rounded-2xl p-4 border border-emerald-100 shadow-2xs">
          <span className="text-xs text-slate-500 font-medium">કુલ ઓર્ડર વેચાણ (DB)</span>
          <div className="text-xl sm:text-2xl font-black text-slate-900 mt-1">₹{overviewStats.totalRevenue.toLocaleString('en-IN')}</div>
          <span className="text-[11px] text-emerald-600 font-semibold">{overviewStats.totalOrders} લાઈવ ઓર્ડર્સ</span>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-emerald-100 shadow-2xs">
          <span className="text-xs text-slate-500 font-medium">{dbHealth?.engine || 'ડેટાબેઝ સ્ટેટસ'}</span>
          <div className="text-base sm:text-lg font-black text-village-greenDark mt-1 flex items-center gap-1.5">
            <Database className="w-4 h-4 text-emerald-600" />
            <span>{dbHealth?.ok ? 'લાઈવ કનેક્ટેડ' : 'લોકલ મોડ'}</span>
          </div>
          <span className="text-[11px] text-slate-500">
            {dbHealth?.counts ? `${dbHealth.counts.products} પ્રોડક્ટ્સ${dbHealth.dbSizeKB ? ` • ${dbHealth.dbSizeKB} KB` : ''}` : `${catalogProducts.length} પ્રોડક્ટ્સ`}
          </span>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-emerald-100 shadow-2xs">
          <span className="text-xs text-slate-500 font-medium">સક્રિય દુકાનો</span>
          <div className="text-xl sm:text-2xl font-black text-village-orange mt-1">{overviewStats.activeShops} દુકાનો</div>
          <span className="text-[11px] text-slate-500 font-medium">૦% કમિશન મોડેલ</span>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-emerald-100 shadow-2xs">
          <span className="text-xs text-slate-500 font-medium">ડિલિવરી પાર્ટનર્સ</span>
          <div className="text-xl sm:text-2xl font-black text-slate-900 mt-1">{overviewStats.onlinePartners} ઓનલાઇન</div>
          <span className="text-[11px] text-emerald-600 font-semibold">ગામડાં રૂટ કવરેજ</span>
        </div>
      </div>

      {/* Tab 0: Full Product Catalog, Price & Image Upload Management */}
      {activeTab === 'catalog' && (
        <div className="space-y-4">
          {adminToast && (
            <div className="p-3 rounded-2xl bg-emerald-900 text-white text-xs font-bold shadow-md flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-300" />
              <span>{adminToast}</span>
            </div>
          )}

          <div className="bg-white rounded-[24px] p-5 border border-emerald-100 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-black text-slate-900">
                  {t.adminCatalog?.title || 'સંપૂર્ણ પ્રોડક્ટ કેટલોગ & કિંમત નિયંત્રણ'} ({filteredCatalog.length} / {catalogProducts.length})
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {t.adminCatalog?.subtitle || 'કિંમત બદલો, સ્ટોક અપડેટ કરો અથવા નવો ફોટો અપલોડ કરો — તરત જ ગ્રાહક સ્ટોરમાં દેખાશે.'}
                </p>
              </div>
            </div>

            {/* Search & Category Filters */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="relative sm:col-span-2">
                <input
                  type="text"
                  value={catalogSearch}
                  onChange={(e) => setCatalogSearch(e.target.value)}
                  placeholder={t.adminCatalog?.searchPlaceholder || 'સામાન અથવા કેટેગરી શોધો...'}
                  className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm outline-none focus:border-emerald-500"
                />
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              </div>

              <select
                value={catalogCategory}
                onChange={(e) => setCatalogCategory(e.target.value)}
                className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-emerald-500"
              >
                <option value="all">{t.adminCatalog?.allCategories || 'તમામ કેટેગરી'} ({catalogProducts.length})</option>
                {villageCategories.filter(c => c.id !== 'all').map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name_gu} ({catalogProducts.filter(p => p.category_id === cat.id).length})
                  </option>
                ))}
              </select>
            </div>

            {/* Catalog Products Table */}
            <div className="overflow-x-auto max-h-[540px] border border-slate-200 rounded-2xl">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold sticky top-0 z-10">
                  <tr>
                    <th className="p-3">ફોટો</th>
                    <th className="p-3">ગુજરાતી & English નામ</th>
                    <th className="p-3">કેટેગરી</th>
                    <th className="p-3">કિંમત (₹)</th>
                    <th className="p-3">સ્ટોક</th>
                    <th className="p-3 text-right">ક્રિયા</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredCatalog.map((prod) => {
                    const priceVal = priceDrafts[prod.id] !== undefined ? priceDrafts[prod.id] : prod.price;
                    const stockVal = stockDrafts[prod.id] !== undefined ? stockDrafts[prod.id] : (prod.stock ?? 50);
                    return (
                      <tr key={prod.id} className="hover:bg-slate-50/70">
                        <td className="p-2.5">
                          <div className="flex items-center gap-2">
                            <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center overflow-hidden shrink-0">
                              {prod.image ? (
                                <img src={prod.image} alt={prod.name_gu} className="w-full h-full object-cover" />
                              ) : (
                                <Package className="w-4 h-4 text-slate-400" />
                              )}
                            </div>
                            <label className="cursor-pointer inline-flex items-center gap-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 px-2 py-1 rounded-lg text-[10px] font-bold">
                              <Upload className="w-3 h-3" />
                              <span>{t.adminCatalog?.uploadPhoto || 'ફોટો અપલોડ'}</span>
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => handleImageUpload(prod.id, e.target.files?.[0])}
                              />
                            </label>
                          </div>
                        </td>
                        <td className="p-2.5">
                          <div className="font-black text-slate-900 text-xs sm:text-sm">{prod.name_gu}</div>
                          <div className="text-[11px] text-slate-400">{prod.name_en} • {prod.unit}</div>
                        </td>
                        <td className="p-2.5">
                          <span className="bg-slate-100 text-slate-700 font-bold px-2 py-0.5 rounded-md text-[10px]">
                            {prod.category_id}
                          </span>
                        </td>
                        <td className="p-2.5">
                          <input
                            type="number"
                            value={priceVal}
                            onChange={(e) => setPriceDrafts(d => ({ ...d, [prod.id]: e.target.value }))}
                            className="w-20 px-2 py-1 bg-white border border-slate-300 rounded-lg font-black text-slate-900 text-xs"
                          />
                        </td>
                        <td className="p-2.5">
                          <div className="flex items-center gap-1.5">
                            <input
                              type="number"
                              value={stockVal}
                              onChange={(e) => setStockDrafts(d => ({ ...d, [prod.id]: e.target.value }))}
                              className="w-16 px-2 py-1 bg-white border border-slate-300 rounded-lg font-bold text-xs"
                            />
                            <button
                              onClick={() => handleToggleStock(prod)}
                              className={`px-2 py-1 rounded-lg text-[10px] font-bold cursor-pointer ${
                                prod.inStock !== false
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-rose-100 text-rose-800'
                              }`}
                            >
                              {prod.inStock !== false
                                ? (t.adminCatalog?.inStockLabel || 'સ્ટોકમાં છે')
                                : (t.adminCatalog?.outOfStockLabel || 'સ્ટોક પૂર્ણ')}
                            </button>
                          </div>
                        </td>
                        <td className="p-2.5 text-right">
                          <div className="inline-flex items-center gap-1">
                            <button
                              onClick={() => handleSavePriceStock(prod)}
                              className="inline-flex items-center gap-1 bg-village-green hover:bg-emerald-800 text-white px-2.5 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer"
                            >
                              <Save className="w-3 h-3" />
                              <span>{t.adminCatalog?.saveBtn || 'સાચવો'}</span>
                            </button>
                            <button
                              onClick={() => handleResetImage(prod.id)}
                              title={t.adminCatalog?.resetPhoto || 'રીસેટ'}
                              className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg cursor-pointer"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 1: Overview */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="bg-white rounded-[24px] p-6 border border-emerald-100 shadow-xs space-y-4">
            <h2 className="text-lg font-black text-slate-900">Gram Go (ગ્રામ ગો) તાલુકા & ગ્રામીણ નેટવર્ક કંટ્રોલ</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              સુપર એડમિન કંટ્રોલ પેનલ દ્વારા તમે તમામ ગામડાઓના ડિલિવરી સ્લોટ, દુકાનદારોની નવી અરજીઓ, ડિલિવરી બોય્સના રૂટ્સ અને રોજિંદા વેચાણ પર નજર રાખી શકો છો.
            </p>
            <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h4 className="font-bold text-slate-900 text-sm">TechManjari 2026 ડેમો રેડી</h4>
                <p className="text-xs text-slate-600 mt-0.5">ગામડાઓ માટે બ્લિન્કિટ જેવી સર્વિસનું લાઈવ પ્રોટોટાઇપ</p>
              </div>
              <span className="bg-emerald-600 text-white font-bold text-xs px-3 py-1.5 rounded-xl">
                સિસ્ટમ સક્રિય છે
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: KYC Approvals */}
      {activeTab === 'kyc' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-slate-900">પેન્ડિંગ KYC & મંજૂરીઓ</h2>
            <span className="text-xs text-slate-500">નવી દુકાન અને ડિલિવરી બોય</span>
          </div>

          {pendingApprovals.length === 0 ? (
            <div className="bg-white rounded-[24px] p-8 border border-slate-200 text-center text-slate-500">
              <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
              <p className="font-bold text-sm">કોઈ પેન્ડિંગ અરજી નથી</p>
              <p className="text-xs mt-1">તમામ પાર્ટનર્સ મંજૂર થયેલા છે.</p>
            </div>
          ) : (
            pendingApprovals.map((app) => (
              <div key={app.id} className="bg-white rounded-[24px] p-5 border border-emerald-100 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-slate-900 text-base">{app.name}</span>
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      app.type === 'shop' ? 'bg-rose-100 text-rose-800' : 'bg-orange-100 text-orange-800'
                    }`}>
                      {app.type === 'shop' ? 'દુકાનદાર KYC' : 'ડિલિવરી પાર્ટનર KYC'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">માલિક/નામ: {app.owner || app.vehicle}</p>
                  <p className="text-xs text-slate-500 mt-0.5">વિસ્તાર: {app.village} • ફોન: {app.phone}</p>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    onClick={() => handleReject(app)}
                    className="flex-1 sm:flex-none px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold cursor-pointer"
                  >
                    નકારો
                  </button>
                  <button
                    onClick={() => handleApprove(app)}
                    className="flex-1 sm:flex-none px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-xs cursor-pointer"
                  >
                    મંજૂરી આપો (Approve)
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 3: Village Management */}
      {activeTab === 'villages' && (
        <div className="bg-white rounded-[24px] p-6 border border-emerald-100 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-slate-900">ગામડાં ડિલિવરી સ્લોટ્સ & મિનિમમ ઓર્ડર</h2>
            <span className="text-xs text-slate-500">ગામવાઇઝ સેટિંગ્સ</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold">
                <tr>
                  <th className="p-3">ગામ</th>
                  <th className="p-3">તાલુકો & જિલ્લો</th>
                  <th className="p-3">ડિલિવરી સ્લોટ</th>
                  <th className="p-3">લઘુત્તમ ઓર્ડર</th>
                  <th className="p-3">સ્ટેટસ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {villages.map((v) => (
                  <tr key={v.id} className="hover:bg-slate-50/70">
                    <td className="p-3 font-bold text-slate-900">{v.name}</td>
                    <td className="p-3 text-slate-600">તા. {v.taluka}, જિ. {v.district}</td>
                    <td className="p-3 font-semibold text-emerald-700">{v.slot}</td>
                    <td className="p-3 font-bold">₹{v.minOrder}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        v.active ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {v.active ? 'સક્રિય ડિલિવરી' : 'ટૂંક સમયમાં'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 4: Orders */}
      {activeTab === 'orders' && (
        <div className="bg-white rounded-[24px] p-6 border border-emerald-100 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-black text-slate-900">સમગ્ર તાલુકાના લાઈવ ઓર્ડર્સ (SQLite DB)</h2>
              <p className="text-xs text-slate-500">બધા ગામડાઓ અને દુકાનોમાંથી આવતા લાઈવ ઓર્ડર ({overviewStats.orders.length})</p>
            </div>
          </div>
          <div className="space-y-2">
            {overviewStats.orders.map((ord) => (
              <div key={ord.id} className="p-3.5 bg-slate-50 rounded-2xl text-xs flex flex-wrap items-center justify-between gap-2 border border-slate-100">
                <div>
                  <span className="font-black text-slate-900">ઓર્ડર #{ord.id}</span>
                  <span className="text-slate-500 ml-2">({ord.villageName} • {ord.customerName})</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700 font-bold">
                    {ord.shopStatus} / સ્ટેપ {ord.currentStep}
                  </span>
                  <span className="text-emerald-700 font-black">₹{ord.total} ({ord.paymentType?.toUpperCase() || 'COD'})</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 5: Coupons & Discount Offers */}
      {activeTab === 'coupons' && (
        <div className="space-y-4">
          <div className="bg-white rounded-[24px] p-6 border border-emerald-100 shadow-xs space-y-4">
            <h2 className="text-lg font-black text-slate-900">કૂપન & ડિસ્કાઉન્ટ કોડ મેનેજમેન્ટ</h2>
            <form onSubmit={handleCreateCoupon} className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
              <input
                type="text"
                placeholder="કોડ (દા.ત. GRAM50)"
                value={newCouponCode}
                onChange={(e) => setNewCouponCode(e.target.value.toUpperCase())}
                className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-black uppercase"
                required
              />
              <input
                type="text"
                placeholder="ઓફરનું ગુજરાતી નામ"
                value={newCouponTitle}
                onChange={(e) => setNewCouponTitle(e.target.value)}
                className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:col-span-2"
              />
              <div className="flex gap-1.5">
                <select
                  value={newCouponType}
                  onChange={(e) => setNewCouponType(e.target.value)}
                  className="px-2 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                >
                  <option value="flat">₹ છૂટ</option>
                  <option value="percent">% છૂટ</option>
                </select>
                <input
                  type="number"
                  placeholder="રકમ"
                  value={newCouponValue}
                  onChange={(e) => setNewCouponValue(e.target.value)}
                  className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                  required
                />
              </div>
              <button
                type="submit"
                className="bg-village-green hover:bg-emerald-800 text-white font-black text-xs px-4 py-2 rounded-xl flex items-center justify-center gap-1 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>ઉમેરો</span>
              </button>
            </form>

            <div className="space-y-2 pt-2">
              {coupons.map((c) => (
                <div key={c.code} className="p-3.5 bg-emerald-50/60 border border-emerald-200 rounded-2xl flex items-center justify-between gap-3 text-xs">
                  <div>
                    <span className="font-black text-emerald-950 bg-white px-2.5 py-0.5 rounded-lg border border-emerald-300 mr-2">
                      {c.code}
                    </span>
                    <span className="font-bold text-slate-700">{c.title_gu}</span>
                    <span className="text-slate-500 ml-2">
                      ({c.discount_type === 'percent' ? `${c.discount_value}%` : `₹${c.discount_value}`} • Min ₹{c.min_order || 0})
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteCoupon(c.code)}
                    className="p-1.5 bg-white border border-rose-200 text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </DashboardLayout>
  );
}
