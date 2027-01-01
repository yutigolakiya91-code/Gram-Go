import React, { useState, useEffect } from 'react';
import { 
  Store, 
  Package, 
  Plus, 
  Edit2, 
  Trash2, 
  CheckCircle2, 
  XCircle, 
  IndianRupee, 
  TrendingUp, 
  Clock, 
  Layers,
  Bell,
  Printer
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';
import ShopRegistrationModal from '../components/ShopRegistrationModal';
import { subscribeOrdersRealtime, playOrderChime } from '../lib/realtime';
import { openPrintableInvoice } from '../lib/invoice';
import {
  fetchShopInventoryFromDb,
  addShopInventoryInDb,
  updateShopInventoryInDb,
  deleteShopInventoryInDb,
  fetchOrdersFromDb,
  updateOrderInDb,
  updateShopInDb,
} from '../lib/api';

export default function ShopDashboard() {
  const navigate = useNavigate();
  const [shopData, setShopData] = useState(() => {
    const saved = localStorage.getItem('ghardwar_shopkeeper');
    return saved ? JSON.parse(saved) : null;
  });
  const [showRegisterModal, setShowRegisterModal] = useState(!shopData);

  const [activeTab, setActiveTab] = useState('orders');
  const [isShopOpen, setIsShopOpen] = useState(shopData?.isOpen !== false);

  // Shop Products state synced with SQLite DB
  const [products, setProducts] = useState([
    { id: 1, name: 'શુદ્ધ સીંગતેલ (1 લિટર ડબ્બી)', price: 185, stock: 45, category: 'કરિયાણું' },
    { id: 2, name: 'દેશી બટાકા (તાજા)', price: 35, stock: 120, category: 'શાકભાજી' },
    { id: 3, name: 'કાઠિયાવાડી ફૂલ થાળી', price: 130, stock: 25, category: 'ગરમ ભોજન' },
    { id: 4, name: 'પેરાસિટામોલ & ORS કીટ', price: 94, stock: 40, category: 'દવાઓ' },
    { id: 5, name: 'સર્ફ એક્સેલ 1kg & સાબુ પેક', price: 246, stock: 30, category: 'રોજિંદી જરૂરિયાત' },
  ]);

  const [newProductName, setNewProductName] = useState('');
  const [newProductPrice, setNewProductPrice] = useState('');
  const [newProductStock, setNewProductStock] = useState('');
  const [newProductCategory, setNewProductCategory] = useState('કરિયાણું');
  const [showAddModal, setShowAddModal] = useState(false);

  // Incoming Store Orders synced with SQLite/Supabase DB
  const [incomingOrders, setIncomingOrders] = useState([]);
  const [rawOrdersMap, setRawOrdersMap] = useState({});
  const [realtimeAlert, setRealtimeAlert] = useState('');

  const [salesSummary, setSalesSummary] = useState({
    todayRevenue: 4860,
    upiRevenue: 3180,
    codRevenue: 1680,
    totalOrdersToday: 18,
    pendingPacking: 2,
  });

  const syncShopOrders = async () => {
    const ordRes = await fetchOrdersFromDb();
    if (ordRes && Array.isArray(ordRes.orders)) {
      const byId = {};
      ordRes.orders.forEach((o) => { byId[o.id] = o; });
      setRawOrdersMap(byId);
      const mapped = ordRes.orders.map((o) => ({
        id: o.id,
        time: o.createdAt || 'હમણાં',
        customer: `${o.customerName || 'ગ્રાહક'} (${o.villageName || 'વિહાર'})`,
        items: Array.isArray(o.items)
          ? o.items.map((i) => `${i.name} × ${i.qty || 1}`).join(', ')
          : '',
        amount: o.total || 0,
        payment: o.paymentStatus === 'PAID' ? `${o.paymentMethod} ✓` : 'COD',
        status: o.shopStatus || 'pending',
      }));
      setIncomingOrders(mapped);
      const rev = ordRes.orders.reduce((s, o) => s + (o.total || 0), 0);
      const upiRev = ordRes.orders
        .filter((o) => o.paymentType !== 'cod')
        .reduce((s, o) => s + (o.total || 0), 0);
      setSalesSummary({
        todayRevenue: rev,
        upiRevenue: upiRev,
        codRevenue: rev - upiRev,
        totalOrdersToday: ordRes.orders.length,
        pendingPacking: mapped.filter((m) => m.status !== 'packed' && m.status !== 'rejected').length,
      });
    }
  };

  useEffect(() => {
    let mounted = true;
    (async () => {
      const [invRes] = await Promise.all([
        fetchShopInventoryFromDb(),
        syncShopOrders(),
      ]);
      if (!mounted) return;
      if (invRes && Array.isArray(invRes.items) && invRes.items.length > 0) {
        setProducts(invRes.items);
      }
    })();

    // Feature 1: Realtime Order Alert + Sound Chime for Shopkeeper
    const unsub = subscribeOrdersRealtime((payload) => {
      if (!mounted) return;
      syncShopOrders();
      if (payload?.eventType === 'INSERT') {
        playOrderChime();
        setRealtimeAlert(`🔔 નવો ઓર્ડર આવ્યો: #${payload.new?.id || ''}!`);
        setTimeout(() => setRealtimeAlert(''), 6000);
      }
    });

    return () => { mounted = false; unsub(); };
  }, []);

  const handleToggleShopOpen = async () => {
    const nextOpen = !isShopOpen;
    setIsShopOpen(nextOpen);
    if (shopData?.id) {
      await updateShopInDb(shopData.id, { isOpen: nextOpen });
    }
  };

  const handleAcceptOrder = async (orderId) => {
    setIncomingOrders(prev =>
      prev.map(o => o.id === orderId ? { ...o, status: 'accepted' } : o)
    );
    await updateOrderInDb(orderId, { shopStatus: 'accepted', currentStep: 2 });
  };

  const handleRejectOrder = async (orderId) => {
    setIncomingOrders(prev =>
      prev.map(o => o.id === orderId ? { ...o, status: 'rejected' } : o)
    );
    await updateOrderInDb(orderId, { shopStatus: 'rejected' });
  };

  const handleMarkPacked = async (orderId) => {
    setIncomingOrders(prev =>
      prev.map(o => o.id === orderId ? { ...o, status: 'packed' } : o)
    );
    setSalesSummary(prev => ({
      ...prev,
      pendingPacking: Math.max(0, prev.pendingPacking - 1),
    }));
    await updateOrderInDb(orderId, { shopStatus: 'packed', currentStep: 2 });
  };

  const handleAdjustStock = async (id, delta) => {
    let nextStock = 0;
    setProducts(prev =>
      prev.map(p => {
        if (p.id === id) {
          nextStock = Math.max(0, p.stock + delta);
          return { ...p, stock: nextStock };
        }
        return p;
      })
    );
    await updateShopInventoryInDb(id, { stock: nextStock });
  };

  const handleAdjustPrice = async (id, delta) => {
    let nextPrice = 1;
    setProducts(prev =>
      prev.map(p => {
        if (p.id === id) {
          nextPrice = Math.max(1, p.price + delta);
          return { ...p, price: nextPrice };
        }
        return p;
      })
    );
    await updateShopInventoryInDb(id, { price: nextPrice });
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    if (!newProductName || !newProductPrice) return;

    const payload = {
      name: newProductName,
      price: Number(newProductPrice),
      stock: Number(newProductStock) || 10,
      category: newProductCategory,
    };
    const res = await addShopInventoryInDb(payload);
    const newProd = res?.item || { id: Date.now(), ...payload };

    setProducts(prev => [newProd, ...prev]);
    setNewProductName('');
    setNewProductPrice('');
    setNewProductStock('');
    setShowAddModal(false);
  };

  const handleDeleteProduct = async (id) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    await deleteShopInventoryInDb(id);
  };

  const tabs = [
    { id: 'orders', label: 'ઇનકમિંગ ઓર્ડર', icon: Package, badge: incomingOrders.filter(o => o.status !== 'packed').length || null },
    { id: 'inventory', label: 'મારા સામાન (પ્રોડક્ટ્સ)', icon: Layers },
    { id: 'sales', label: 'વેચાણ & રિપોર્ટ', icon: TrendingUp },
    { id: 'profile', label: 'દુકાનની વિગતો', icon: Store },
  ];

  return (
    <DashboardLayout
      roleTitle="દુકાનદાર પોર્ટલ"
      roleBadge="દુકાનદાર (Shopkeeper)"
      roleColor="pink"
      tabs={tabs}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    >
      {/* Top Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6">
        <div className="bg-white rounded-2xl p-4 border border-rose-100 shadow-2xs">
          <span className="text-xs text-slate-500 font-medium">આજનું કુલ વેચાણ</span>
          <div className="text-xl sm:text-2xl font-black text-slate-900 mt-1">₹{salesSummary.todayRevenue}</div>
          <span className="text-[11px] text-emerald-600 font-semibold">+18% વધારો</span>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-rose-100 shadow-2xs">
          <span className="text-xs text-slate-500 font-medium">આજના ઓર્ડર</span>
          <div className="text-xl sm:text-2xl font-black text-village-pink mt-1">{salesSummary.totalOrdersToday} ઓર્ડર</div>
          <span className="text-[11px] text-slate-500 font-medium">૫૦+ ગામોમાંથી</span>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-rose-100 shadow-2xs">
          <span className="text-xs text-slate-500 font-medium">પેકિંગ બાકી</span>
          <div className="text-xl sm:text-2xl font-black text-village-orange mt-1">
            {incomingOrders.filter(o => o.status !== 'packed').length} ઓર્ડર
          </div>
          <span className="text-[10px] text-slate-400">ડિલિવરી બોય રાહ જુએ છે</span>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-rose-100 shadow-2xs flex flex-col justify-between">
          <div>
            <span className="text-xs text-slate-500 font-medium">દુકાન સ્ટેટસ</span>
            <div className={`text-sm sm:text-base font-black mt-1 ${isShopOpen ? 'text-emerald-700' : 'text-rose-700'}`}>
              {isShopOpen ? '● દુકાન ચાલુ (Open)' : '● દુકાન બંધ (Closed)'}
            </div>
          </div>
          <button
            onClick={handleToggleShopOpen}
            className={`mt-2 text-[11px] font-black px-2.5 py-1 rounded-lg border cursor-pointer transition-all ${
              isShopOpen
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                : 'bg-rose-50 text-rose-800 border-rose-200 hover:bg-rose-100'
            }`}
          >
            {isShopOpen ? 'દુકાન બંધ કરો' : 'દુકાન ચાલુ કરો'}
          </button>
        </div>
      </div>

      {/* Tab 1: Incoming Orders to Accept & Pack */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          {realtimeAlert && (
            <div className="p-3.5 rounded-2xl bg-gradient-to-r from-rose-600 to-village-orange text-white text-xs sm:text-sm font-black shadow-lg flex items-center gap-2 animate-bounce">
              <Bell className="w-4 h-4 shrink-0" />
              <span>{realtimeAlert}</span>
            </div>
          )}

          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-slate-900">આવેલા નવા ઓર્ડર (Incoming Orders)</h2>
            <span className="text-[11px] bg-emerald-100 text-emerald-800 font-bold px-2.5 py-0.5 rounded-full">
              ● લાઈવ Realtime ચાલુ
            </span>
          </div>

          <div className="space-y-3">
            {incomingOrders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-[24px] p-5 border border-rose-100 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-slate-900 text-base">ઓર્ડર #{order.id}</span>
                    <span className="text-xs text-slate-400">({order.time})</span>
                    {order.status === 'packed' ? (
                      <span className="bg-emerald-100 text-emerald-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                        પેકિંગ પૂર્ણ ✓
                      </span>
                    ) : order.status === 'rejected' ? (
                      <span className="bg-slate-200 text-slate-700 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                        રદ કરેલ
                      </span>
                    ) : order.status === 'accepted' ? (
                      <span className="bg-amber-100 text-amber-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                        સ્વીકારેલ - પેકિંગ ચાલુ
                      </span>
                    ) : (
                      <span className="bg-rose-100 text-rose-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full animate-pulse">
                        નવો ઓર્ડર
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 font-semibold mt-1">ગ્રાહક: {order.customer}</p>
                  <p className="text-xs text-slate-500 mt-0.5">સામાન: {order.items}</p>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                  <div className="text-right">
                    <span className="text-lg font-black text-slate-900">₹{order.amount}</span>
                    <span className={`text-[10px] font-bold block ${order.payment?.includes('UPI') ? 'text-emerald-700' : 'text-slate-400'}`}>
                      {order.payment || 'COD ઓર્ડર'}
                    </span>
                  </div>

                  {rawOrdersMap[order.id] && (
                    <button
                      type="button"
                      onClick={() => openPrintableInvoice(rawOrdersMap[order.id])}
                      title="બિલ પ્રિન્ટ કરો"
                      className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl cursor-pointer"
                    >
                      <Printer className="w-4 h-4" />
                    </button>
                  )}

                  {order.status === 'pending' && (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleRejectOrder(order.id)}
                        className="bg-slate-100 hover:bg-rose-100 text-slate-700 hover:text-rose-800 px-3 py-2 rounded-xl text-xs font-bold cursor-pointer"
                      >
                        નકારો
                      </button>
                      <button
                        onClick={() => handleAcceptOrder(order.id)}
                        className="bg-village-pink hover:bg-village-pinkHover text-white px-4 py-2 rounded-xl text-xs font-bold shadow-xs cursor-pointer"
                      >
                        ઓર્ડર સ્વીકારો
                      </button>
                    </div>
                  )}

                  {order.status === 'accepted' && (
                    <button
                      onClick={() => handleMarkPacked(order.id)}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-xs"
                    >
                      પેક થઈ ગયું (Mark Packed)
                    </button>
                  )}

                  {order.status === 'packed' && (
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
                      ડિલિવરી બોયને સોંપાયેલ
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Inventory / Products Management */}
      {activeTab === 'inventory' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-slate-900">દુકાનનો સામાન & સ્ટોક મેનેજમેન્ટ</h2>
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-1.5 bg-village-pink hover:bg-village-pinkHover text-white px-4 py-2 rounded-xl text-xs font-bold shadow-xs"
            >
              <Plus className="w-4 h-4" />
              <span>નવો સામાન ઉમેરો</span>
            </button>
          </div>

          {/* Add Product Modal */}
          {showAddModal && (
            <div className="p-5 bg-pink-50 rounded-2xl border border-pink-200 space-y-4 animate-in fade-in">
              <h3 className="font-extrabold text-slate-900 text-sm">નવી પ્રોડક્ટની વિગતો</h3>
              <form onSubmit={handleAddProduct} className="grid grid-cols-1 sm:grid-cols-5 gap-3 text-xs">
                <input
                  type="text"
                  placeholder="સામાનનું નામ (દા.ત. શુદ્ધ ઘી 500g)"
                  value={newProductName}
                  onChange={(e) => setNewProductName(e.target.value)}
                  className="px-3 py-2 bg-white rounded-xl border border-slate-300 sm:col-span-2 text-xs"
                  required
                />
                <select
                  value={newProductCategory}
                  onChange={(e) => setNewProductCategory(e.target.value)}
                  className="px-3 py-2 bg-white rounded-xl border border-slate-300 text-xs font-bold"
                >
                  <option value="કરિયાણું">કરિયાણું</option>
                  <option value="ગરમ ભોજન">ગરમ ભોજન</option>
                  <option value="દવાઓ">દવાઓ</option>
                  <option value="રોજિંદી જરૂરિયાત">રોજિંદી જરૂરિયાત</option>
                  <option value="શાકભાજી">શાકભાજી</option>
                  <option value="ખેડૂત મિત્ર">ખેડૂત મિત્ર</option>
                </select>
                <input
                  type="number"
                  placeholder="ભાવ ₹"
                  value={newProductPrice}
                  onChange={(e) => setNewProductPrice(e.target.value)}
                  className="px-3 py-2 bg-white rounded-xl border border-slate-300 text-xs"
                  required
                />
                <input
                  type="number"
                  placeholder="સ્ટોક (નંગ)"
                  value={newProductStock}
                  onChange={(e) => setNewProductStock(e.target.value)}
                  className="px-3 py-2 bg-white rounded-xl border border-slate-300 text-xs"
                />
                <div className="col-span-1 sm:col-span-5 flex justify-end gap-2 mt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-3 py-1.5 bg-slate-200 text-slate-700 rounded-xl text-xs font-bold"
                  >
                    રદ કરો
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 bg-village-pink text-white rounded-xl text-xs font-bold shadow-xs"
                  >
                    સાચવો (Save)
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Products Table / Cards */}
          <div className="bg-white rounded-[24px] border border-slate-200 overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold">
                  <tr>
                    <th className="p-3.5 sm:px-4">સામાનનું નામ</th>
                    <th className="p-3.5">કેટેગરી</th>
                    <th className="p-3.5">કિંમત (₹)</th>
                    <th className="p-3.5">સ્ટોક</th>
                    <th className="p-3.5 text-right">ક્રિયા</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {products.map((prod) => (
                    <tr key={prod.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="p-3.5 sm:px-4 font-bold text-slate-800">{prod.name}</td>
                      <td className="p-3.5 text-slate-500">{prod.category}</td>
                      <td className="p-3.5 font-black text-slate-900">
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => handleAdjustPrice(prod.id, -5)}
                            className="w-5 h-5 rounded bg-slate-100 hover:bg-slate-200 font-bold text-slate-700 cursor-pointer"
                            title="-₹5"
                          >-</button>
                          <span>₹{prod.price}</span>
                          <button
                            onClick={() => handleAdjustPrice(prod.id, 5)}
                            className="w-5 h-5 rounded bg-slate-100 hover:bg-slate-200 font-bold text-slate-700 cursor-pointer"
                            title="+₹5"
                          >+</button>
                        </div>
                      </td>
                      <td className="p-3.5">
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => handleAdjustStock(prod.id, -5)}
                            className="w-5 h-5 rounded bg-slate-100 hover:bg-slate-200 font-bold text-slate-700 cursor-pointer"
                            title="સ્ટોક -5"
                          >-</button>
                          <span className={`px-2 py-0.5 rounded-md font-bold text-[10px] ${
                            prod.stock < 10 ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'
                          }`}>
                            {prod.stock} નંગ
                          </span>
                          <button
                            onClick={() => handleAdjustStock(prod.id, 5)}
                            className="w-5 h-5 rounded bg-slate-100 hover:bg-slate-200 font-bold text-slate-700 cursor-pointer"
                            title="સ્ટોક +5"
                          >+</button>
                        </div>
                      </td>
                      <td className="p-3.5 text-right">
                        <button
                          onClick={() => handleDeleteProduct(prod.id)}
                          className="text-slate-400 hover:text-rose-600 p-1 rounded-lg transition-colors"
                          title="કાઢી નાખો"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Sales Summary */}
      {activeTab === 'sales' && (
        <div className="bg-white rounded-[24px] p-6 border border-rose-100 shadow-xs space-y-6">
          <h2 className="text-lg font-black text-slate-900">દૈનિક વેચાણ રિપોર્ટ & હિસાબ</h2>
          <div className="p-4 bg-rose-50 rounded-2xl border border-rose-200 flex justify-between items-center">
            <div>
              <span className="text-xs text-slate-600 font-semibold">આ મહિનાનું કુલ ગ્રામીણ વેચાણ:</span>
              <div className="text-2xl font-black text-slate-900 mt-1">₹1,42,850</div>
            </div>
            <span className="text-xs bg-emerald-600 text-white font-bold px-3 py-1.5 rounded-xl">
              0% કમિશન
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200">
              <span className="text-xs font-bold text-emerald-900 block">💳 ડિજિટલ પેમેન્ટ્સ (UPI / કાર્ડ)</span>
              <div className="text-xl font-black text-emerald-800 mt-1">₹{salesSummary.upiRevenue}</div>
              <span className="text-[11px] text-emerald-700">સીધા બેંક ખાતામાં જમા</span>
            </div>
            <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200">
              <span className="text-xs font-bold text-amber-900 block">💵 હાથોહાથ રોકડ (COD)</span>
              <div className="text-xl font-black text-amber-800 mt-1">₹{salesSummary.codRevenue}</div>
              <span className="text-[11px] text-amber-700">ડિલિવરી પાર્ટનર દ્વારા હિસાબ</span>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Shop Profile & Timings */}
      {activeTab === 'profile' && (
        <div className="bg-white rounded-[24px] p-6 border border-rose-100 shadow-xs space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-slate-900">દુકાન પ્રોફાઇલ & સમય</h2>
            <button
              onClick={() => setShowRegisterModal(true)}
              className="text-xs text-village-pink font-bold bg-pink-50 px-3 py-1.5 rounded-xl border border-pink-200 hover:bg-pink-100"
            >
              દુકાનની વિગતો બદલો
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl">
              <span className="text-slate-500 block">દુકાનનું નામ:</span>
              <span className="font-bold text-slate-800 text-sm">
                {shopData ? shopData.shopName : 'શ્રી રાધે પ્રોવિઝન સ્ટોર'}
              </span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl">
              <span className="text-slate-500 block">માલિક:</span>
              <span className="font-bold text-slate-800 text-sm">
                {shopData ? shopData.ownerName : 'કમલેશભાઈ શાહ'}
              </span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl">
              <span className="text-slate-500 block">સરનામું:</span>
              <span className="font-bold text-slate-800 text-sm">
                {shopData ? shopData.address : 'સ્ટેશન રોડ, કલોલ બજાર'}
              </span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl">
              <span className="text-slate-500 block">સમય:</span>
              <span className="font-bold text-slate-800 text-sm">
                {shopData ? shopData.openingHours : 'સવારે 8:00 થી રાત્રે 8:30'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Mandatory Onboarding Modal for Shopkeeper */}
      <ShopRegistrationModal
        isOpen={showRegisterModal}
        onClose={() => {
          if (!shopData) navigate('/');
          else setShowRegisterModal(false);
        }}
        onSuccess={(data) => {
          setShopData(data);
          setShowRegisterModal(false);
        }}
      />

    </DashboardLayout>
  );
}
