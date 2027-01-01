// Gram Go - Unified Data Client (Supabase Cloud Postgres when configured, else local SQLite /api)
import { supabase, isSupabaseConfigured } from './supabase';
import { villageProducts } from './villageCatalog';

const API_BASE = '/api';

async function request(path, options = {}) {
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      ...options,
    });
    if (!res.ok) return null;
    return await res.json();
  } catch (err) {
    return null;
  }
}

const mapProductRow = (r) => ({
  id: r.id,
  category_id: r.category_id,
  sub_section: r.sub_section || undefined,
  name_gu: r.name_gu,
  name_hi: r.name_hi,
  name_en: r.name_en,
  unit: r.unit,
  price: Number(r.price),
  originalPrice: r.original_price !== null && r.original_price !== undefined ? Number(r.original_price) : undefined,
  stock: Number(r.stock ?? 50),
  inStock: r.in_stock !== false && r.in_stock !== 0,
  image: r.image,
  brand: r.brand || undefined,
  shop_id: r.shop_id || undefined,
  description_gu: r.description_gu || undefined,
  description_en: r.description_en || undefined,
  tags: Array.isArray(r.tags) ? r.tags : undefined,
  ingredients: r.ingredients || undefined,
  features: r.features || undefined,
  badge_gu: r.badge_gu || undefined,
  badge_hi: r.badge_hi || undefined,
  badge_en: r.badge_en || undefined,
  keywords: r.keywords || '',
  delivery_time_gu: r.delivery_time_gu,
  notes_gu: r.notes_gu,
});

const mapOrderRow = (r) => {
  let items = [];
  let village = null;
  if (Array.isArray(r.items_json)) items = r.items_json;
  else if (typeof r.items_json === 'string') {
    try { items = JSON.parse(r.items_json || '[]'); } catch { items = []; }
  }
  if (r.village_json && typeof r.village_json === 'object') village = r.village_json;
  else if (typeof r.village_json === 'string') {
    try { village = JSON.parse(r.village_json); } catch { village = null; }
  }
  return {
    id: r.id,
    customerName: r.customer_name,
    customerPhone: r.customer_phone,
    villageName: r.village_name,
    village: village || { name: r.village_name, name_gu: r.village_name, houseAddress: r.house_address },
    houseAddress: r.house_address,
    items,
    subtotal: Number(r.subtotal || 0),
    deliveryFee: Number(r.delivery_fee || 0),
    total: Number(r.total || 0),
    paymentMethod: r.payment_method,
    paymentType: r.payment_type,
    paymentStatus: r.payment_status,
    transactionId: r.transaction_id,
    couponCode: r.coupon_code || null,
    discountAmount: Number(r.discount_amount || 0),
    shopStatus: r.shop_status,
    deliveryStatus: r.delivery_status,
    currentStep: Number(r.current_step || 1),
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  };
};

export async function fetchDbHealth() {
  if (isSupabaseConfigured()) {
    const [p, s, o, dp] = await Promise.all([
      supabase.from('products').select('id', { count: 'exact', head: true }),
      supabase.from('shops').select('id', { count: 'exact', head: true }),
      supabase.from('orders').select('id', { count: 'exact', head: true }),
      supabase.from('delivery_partners').select('id', { count: 'exact', head: true }),
    ]);
    if (!p.error) {
      return {
        ok: true,
        engine: 'Supabase Postgres',
        counts: {
          products: p.count || 0,
          shops: s.count || 0,
          orders: o.count || 0,
          delivery_partners: dp.count || 0,
        },
      };
    }
  }
  return request('/health');
}

export async function fetchCatalogFromDb() {
  if (isSupabaseConfigured()) {
    const [cats, prods, shops] = await Promise.all([
      supabase.from('categories').select('*').order('sort_order', { ascending: true }),
      supabase.from('products').select('*').order('id', { ascending: true }),
      supabase.from('shops').select('*').in('status', ['active', 'approved']).order('id', { ascending: true }),
    ]);
    if (!prods.error && Array.isArray(prods.data) && prods.data.length > 0) {
      return {
        categories: cats.data || [],
        products: prods.data.map(mapProductRow),
        shops: (shops.data || []).map((s) => ({
          id: s.id,
          name_gu: s.shop_name,
          category: s.category || 'કરિયાણું',
          distance: s.distance || '૧.૦ કિમી',
          rating: Number(s.rating || 4.8),
          deliveryTime: s.delivery_time || '૧૫ મિનિટ',
          isOpen: s.is_open !== false,
        })),
      };
    }
  }
  return request('/catalog');
}

export async function fetchProductByIdFromDb(productId) {
  if (isSupabaseConfigured()) {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', Number(productId))
      .maybeSingle();
    if (!error && data) {
      return { product: mapProductRow(data) };
    }
  }
  return null;
}

export async function updateProductInDb(productId, patch) {
  if (isSupabaseConfigured()) {
    const dbPatch = { updated_at: new Date().toISOString() };
    if (patch.price !== undefined) dbPatch.price = Number(patch.price);
    if (patch.stock !== undefined) dbPatch.stock = Math.max(0, Number(patch.stock));
    if (patch.inStock !== undefined) dbPatch.in_stock = Boolean(patch.inStock);
    if (patch.image !== undefined) dbPatch.image = patch.image;
    const { data, error } = await supabase
      .from('products')
      .update(dbPatch)
      .eq('id', Number(productId))
      .select()
      .single();
    if (!error && data) return { product: mapProductRow(data) };
  }
  return request(`/products/${productId}`, {
    method: 'PATCH',
    body: JSON.stringify(patch),
  });
}

export async function resetProductInDb(productId) {
  if (isSupabaseConfigured()) {
    const base = villageProducts.find((p) => p.id === Number(productId));
    if (base) {
      const { data, error } = await supabase
        .from('products')
        .update({
          price: base.price,
          stock: base.stock ?? 50,
          in_stock: base.inStock !== false,
          image: base.image || null,
          updated_at: new Date().toISOString(),
        })
        .eq('id', Number(productId))
        .select()
        .single();
      if (!error && data) return { product: mapProductRow(data) };
    }
  }
  return request(`/products/${productId}/reset`, { method: 'POST' });
}

export async function fetchOrdersFromDb() {
  if (isSupabaseConfigured()) {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('updated_at', { ascending: false });
    if (!error && Array.isArray(data)) {
      return { orders: data.map(mapOrderRow) };
    }
  }
  return request('/orders');
}

export async function createOrderInDb(orderData) {
  if (isSupabaseConfigured()) {
    const b = orderData || {};
    const villageName = b.village?.name_gu || b.village?.name || b.villageName || 'વિહાર';
    const houseAddress = b.village?.houseAddress || b.village?.faliyuSociety || b.houseAddress || 'મુખ્ય ગામ વિસ્તાર';
    const row = {
      id: b.id || `GG-${Math.floor(100000 + Math.random() * 900000)}`,
      customer_name: b.customerName || 'રમેશભાઈ પટેલ',
      customer_phone: b.customerPhone || '+91 98765 12345',
      village_name: villageName,
      village_json: JSON.stringify(b.village || { name_gu: villageName, houseAddress }),
      house_address: houseAddress,
      items_json: JSON.stringify(b.items || []),
      subtotal: Number(b.subtotal || b.total || 0),
      delivery_fee: Number(b.deliveryFee || 0),
      total: Number(b.total || 0),
      payment_method: b.paymentMethod || 'UPI',
      payment_type: b.paymentType || 'upi',
      payment_status: b.paymentStatus || 'PAID',
      transaction_id: b.transactionId || null,
      coupon_code: b.couponCode || null,
      discount_amount: Number(b.discountAmount || 0),
      shop_status: b.shopStatus || 'pending',
      delivery_status: b.deliveryStatus || 'waiting',
      current_step: Number(b.currentStep || 1),
      created_at: b.createdAt || new Date().toLocaleTimeString('gu-IN', { hour: '2-digit', minute: '2-digit' }),
      updated_at: new Date().toISOString(),
    };
    let { data, error } = await supabase.from('orders').upsert(row).select().single();
    if (error) {
      // Fallback if 20261213 coupon columns migration hasn't been run yet
      const { coupon_code, discount_amount, ...baseRow } = row;
      const retry = await supabase.from('orders').upsert(baseRow).select().single();
      data = retry.data;
      error = retry.error;
    }
    if (!error && data) return { order: mapOrderRow(data) };
  }
  return request('/orders', {
    method: 'POST',
    body: JSON.stringify(orderData),
  });
}

export async function updateOrderInDb(orderId, patch) {
  if (isSupabaseConfigured()) {
    const dbPatch = { updated_at: new Date().toISOString() };
    if (patch.currentStep !== undefined) dbPatch.current_step = Number(patch.currentStep);
    if (patch.shopStatus !== undefined) dbPatch.shop_status = patch.shopStatus;
    if (patch.deliveryStatus !== undefined) dbPatch.delivery_status = patch.deliveryStatus;
    if (patch.paymentStatus !== undefined) dbPatch.payment_status = patch.paymentStatus;
    const { data, error } = await supabase
      .from('orders')
      .update(dbPatch)
      .eq('id', orderId)
      .select()
      .single();
    if (!error && data) return { order: mapOrderRow(data) };
  }
  return request(`/orders/${encodeURIComponent(orderId)}`, {
    method: 'PATCH',
    body: JSON.stringify(patch),
  });
}

export async function fetchCartFromDb() {
  if (isSupabaseConfigured()) {
    const { data, error } = await supabase
      .from('cart_items')
      .select('product_id, quantity, products(*)');
    if (!error && Array.isArray(data)) {
      const items = data
        .filter((r) => r.products)
        .map((r) => ({ ...mapProductRow(r.products), quantity: Number(r.quantity) }));
      return { items };
    }
  }
  return request('/cart');
}

export async function saveCartToDb(items) {
  if (isSupabaseConfigured()) {
    await supabase.from('cart_items').delete().neq('product_id', -1);
    const rows = items
      .filter((i) => i.id && Number(i.quantity) > 0)
      .map((i) => ({
        product_id: Number(i.id),
        quantity: Number(i.quantity || 1),
        updated_at: new Date().toISOString(),
      }));
    if (rows.length > 0) {
      await supabase.from('cart_items').upsert(rows);
    }
    return { ok: true, count: rows.length };
  }
  return request('/cart', {
    method: 'PUT',
    body: JSON.stringify({
      items: items.map((i) => ({ id: i.id, quantity: i.quantity || 1 })),
    }),
  });
}

export async function fetchCustomerFromDb() {
  if (isSupabaseConfigured()) {
    const { data, error } = await supabase
      .from('customers')
      .select('*')
      .eq('id', 'default-customer')
      .maybeSingle();
    if (!error && data) {
      let village = null;
      try { village = data.village_json ? JSON.parse(data.village_json) : null; } catch { village = null; }
      return {
        customer: {
          id: data.id,
          fullName: data.full_name,
          phone: data.phone,
          village,
          houseAddress: data.house_address,
          updatedAt: data.updated_at,
        },
      };
    }
  }
  return request('/customer');
}

export async function saveCustomerToDb(payload) {
  if (isSupabaseConfigured()) {
    const existingRes = await fetchCustomerFromDb();
    const prev = existingRes?.customer;
    const row = {
      id: 'default-customer',
      full_name: payload.fullName ?? prev?.fullName ?? 'રમેશભાઈ પટેલ',
      phone: payload.phone ?? prev?.phone ?? '+91 98765 12345',
      village_json: payload.village !== undefined ? JSON.stringify(payload.village) : (prev?.village ? JSON.stringify(prev.village) : null),
      house_address:
        payload.houseAddress ??
        payload.village?.houseAddress ??
        payload.village?.faliyuSociety ??
        prev?.houseAddress ??
        'પટેલ વાસ',
      updated_at: new Date().toISOString(),
    };
    const { error } = await supabase.from('customers').upsert(row);
    if (!error) return { ok: true };
  }
  return request('/customer', {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export async function fetchShopsFromDb() {
  if (isSupabaseConfigured()) {
    const { data, error } = await supabase.from('shops').select('*').order('id', { ascending: false });
    if (!error && Array.isArray(data)) {
      return {
        shops: data.map((s) => ({
          id: s.id,
          shopName: s.shop_name,
          ownerName: s.owner_name,
          phone: s.phone,
          category: s.category,
          address: s.address,
          village: s.village,
          openingHours: s.opening_hours,
          upiId: s.upi_id,
          gstNumber: s.gst_number,
          isOpen: s.is_open !== false,
          status: s.status,
          registeredAt: s.registered_at,
        })),
      };
    }
  }
  return request('/shops');
}

export async function registerShopInDb(formData) {
  if (isSupabaseConfigured()) {
    const { data, error } = await supabase
      .from('shops')
      .insert({
        shop_name: formData.shopName || 'નવી ગ્રામીણ દુકાન',
        owner_name: formData.ownerName || '',
        phone: formData.phone || '',
        category: formData.category || 'કરિયાણું',
        address: formData.address || '',
        village: formData.village || 'વિહાર',
        opening_hours: formData.openingHours || 'સવારે 8:00 થી રાત્રે 8:30',
        upi_id: formData.upiId || '',
        gst_number: formData.gstNumber || '',
        is_open: true,
        status: 'approved',
      })
      .select()
      .single();
    if (!error && data) {
      return {
        shop: {
          id: data.id,
          shopName: data.shop_name,
          ownerName: data.owner_name,
          phone: data.phone,
          category: data.category,
          address: data.address,
          village: data.village,
          openingHours: data.opening_hours,
          upiId: data.upi_id,
          gstNumber: data.gst_number,
          isOpen: data.is_open !== false,
          status: data.status,
          registeredAt: data.registered_at,
        },
      };
    }
  }
  return request('/shops/register', {
    method: 'POST',
    body: JSON.stringify(formData),
  });
}

export async function updateShopInDb(shopId, patch) {
  if (isSupabaseConfigured()) {
    const dbPatch = {};
    if (patch.isOpen !== undefined) dbPatch.is_open = Boolean(patch.isOpen);
    if (patch.status !== undefined) dbPatch.status = patch.status;
    if (patch.openingHours !== undefined) dbPatch.opening_hours = patch.openingHours;
    const { error } = await supabase.from('shops').update(dbPatch).eq('id', shopId);
    if (!error) return { ok: true };
  }
  return request(`/shops/${shopId}`, {
    method: 'PATCH',
    body: JSON.stringify(patch),
  });
}

export async function fetchShopInventoryFromDb() {
  if (isSupabaseConfigured()) {
    const { data, error } = await supabase.from('shop_inventory').select('*').order('id', { ascending: false });
    if (!error && Array.isArray(data)) return { items: data };
  }
  return request('/shop-inventory');
}

export async function addShopInventoryInDb(item) {
  if (isSupabaseConfigured()) {
    const { data, error } = await supabase
      .from('shop_inventory')
      .insert({
        shop_id: 1,
        name: item.name,
        price: Number(item.price),
        stock: Number(item.stock || 10),
        category: item.category || 'કરિયાણું',
      })
      .select()
      .single();
    if (!error && data) return { item: data };
  }
  return request('/shop-inventory', {
    method: 'POST',
    body: JSON.stringify(item),
  });
}

export async function updateShopInventoryInDb(itemId, patch) {
  if (isSupabaseConfigured()) {
    const dbPatch = {};
    if (patch.name !== undefined) dbPatch.name = patch.name;
    if (patch.price !== undefined) dbPatch.price = Math.max(1, Number(patch.price));
    if (patch.stock !== undefined) dbPatch.stock = Math.max(0, Number(patch.stock));
    if (patch.category !== undefined) dbPatch.category = patch.category;
    const { data, error } = await supabase
      .from('shop_inventory')
      .update(dbPatch)
      .eq('id', itemId)
      .select()
      .single();
    if (!error && data) return { item: data };
  }
  return request(`/shop-inventory/${itemId}`, {
    method: 'PATCH',
    body: JSON.stringify(patch),
  });
}

export async function deleteShopInventoryInDb(itemId) {
  if (isSupabaseConfigured()) {
    const { error } = await supabase.from('shop_inventory').delete().eq('id', itemId);
    if (!error) return { ok: true };
  }
  return request(`/shop-inventory/${itemId}`, { method: 'DELETE' });
}

export async function fetchDeliveryPartnersFromDb() {
  if (isSupabaseConfigured()) {
    const { data, error } = await supabase
      .from('delivery_partners')
      .select('*')
      .order('id', { ascending: false });
    if (!error && Array.isArray(data)) {
      return {
        partners: data.map((p) => ({
          id: p.id,
          fullName: p.full_name,
          phone: p.phone,
          vehicleType: p.vehicle_type,
          vehicleNumber: p.vehicle_number,
          licenseNumber: p.license_number,
          assignedVillages: p.assigned_villages,
          upiId: p.upi_id,
          emergencyPhone: p.emergency_phone,
          isOnline: p.is_online !== false,
          status: p.status,
          cashCollected: Number(p.cash_collected || 0),
          earnings: Number(p.earnings || 0),
          registeredAt: p.registered_at,
        })),
      };
    }
  }
  return request('/delivery-partners');
}

export async function registerDeliveryInDb(formData) {
  if (isSupabaseConfigured()) {
    const { data, error } = await supabase
      .from('delivery_partners')
      .insert({
        full_name: formData.fullName || 'નવો પાર્ટનર',
        phone: formData.phone || '',
        vehicle_type: formData.vehicleType || 'મોટરસાઇકલ / સ્કૂટર',
        vehicle_number: formData.vehicleNumber || '',
        license_number: formData.licenseNumber || '',
        assigned_villages: formData.assignedVillages || 'વિહાર, અંબોડ, છત્રાલ',
        upi_id: formData.upiId || '',
        emergency_phone: formData.emergencyPhone || '',
        is_online: true,
        status: 'approved',
        cash_collected: 0,
        earnings: 0,
      })
      .select()
      .single();
    if (!error && data) {
      return {
        partner: {
          id: data.id,
          fullName: data.full_name,
          phone: data.phone,
          vehicleType: data.vehicle_type,
          vehicleNumber: data.vehicle_number,
          licenseNumber: data.license_number,
          assignedVillages: data.assigned_villages,
          upiId: data.upi_id,
          emergencyPhone: data.emergency_phone,
          isOnline: data.is_online !== false,
          status: data.status,
          cashCollected: Number(data.cash_collected || 0),
          earnings: Number(data.earnings || 0),
          registeredAt: data.registered_at,
        },
      };
    }
  }
  return request('/delivery/register', {
    method: 'POST',
    body: JSON.stringify(formData),
  });
}

export async function updateDeliveryPartnerInDb(partnerId, patch) {
  if (isSupabaseConfigured()) {
    const dbPatch = {};
    if (patch.isOnline !== undefined) dbPatch.is_online = Boolean(patch.isOnline);
    if (patch.cashCollected !== undefined) dbPatch.cash_collected = Number(patch.cashCollected);
    if (patch.earnings !== undefined) dbPatch.earnings = Number(patch.earnings);
    if (patch.status !== undefined) dbPatch.status = patch.status;
    const { error } = await supabase.from('delivery_partners').update(dbPatch).eq('id', partnerId);
    if (!error) return { ok: true };
  }
  return request(`/delivery/${partnerId}`, {
    method: 'PATCH',
    body: JSON.stringify(patch),
  });
}

export async function logAuthSessionInDb(role, phone) {
  if (isSupabaseConfigured()) {
    const { error } = await supabase.from('auth_sessions').insert({
      role: role || 'customer',
      phone: phone || 'guest',
    });
    if (!error) return { ok: true, role: role || 'customer' };
  }
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ role, phone }),
  });
}

export async function fetchAdminOverviewFromDb() {
  if (isSupabaseConfigured()) {
    const [ordRes, shopRes, dpRes] = await Promise.all([
      supabase.from('orders').select('*').order('updated_at', { ascending: false }),
      supabase.from('shops').select('*'),
      supabase.from('delivery_partners').select('*'),
    ]);
    if (!ordRes.error) {
      const orders = (ordRes.data || []).map(mapOrderRow);
      const shops = shopRes.data || [];
      const partners = dpRes.data || [];
      const pendingShops = shops
        .filter((s) => s.status === 'pending')
        .map((s) => ({
          id: `shop-${s.id}`,
          rawId: s.id,
          type: 'shop',
          name: s.shop_name,
          owner: s.owner_name,
          village: s.village,
          phone: s.phone,
          status: s.status,
        }));
      const pendingPartners = partners
        .filter((d) => d.status === 'pending')
        .map((d) => ({
          id: `delivery-${d.id}`,
          rawId: d.id,
          type: 'delivery',
          name: d.full_name,
          vehicle: `${d.vehicle_type} (${d.vehicle_number})`,
          village: d.assigned_villages,
          phone: d.phone,
          status: d.status,
        }));
      return {
        totalRevenue: orders.reduce((s, o) => s + (o.total || 0), 0),
        totalOrders: orders.length,
        activeShops: shops.filter((s) => s.status === 'active' || s.status === 'approved').length,
        onlinePartners: partners.filter((d) => d.is_online !== false).length,
        pendingApprovals: [...pendingShops, ...pendingPartners],
        orders,
      };
    }
  }
  return request('/admin/overview');
}

export async function decideKycInDb(type, rawId, decision) {
  const nextStatus = decision === 'rejected' ? 'rejected' : 'active';
  if (isSupabaseConfigured()) {
    const table = type === 'shop' ? 'shops' : 'delivery_partners';
    const { error } = await supabase.from(table).update({ status: nextStatus }).eq('id', rawId);
    if (!error) return { ok: true, status: nextStatus };
  }
  return request(`/admin/kyc/${type}/${rawId}/decision`, {
    method: 'POST',
    body: JSON.stringify({ decision }),
  });
}

// =========================================================================
// FEATURE 2: COUPONS & DISCOUNTS
// =========================================================================
const DEFAULT_COUPONS = [
  { code: 'GRAM50', title_gu: 'ગ્રામ ગો સ્પેશિયલ ₹50 છૂટ (₹250+ પર)', discount_type: 'flat', discount_value: 50, min_order: 250, max_discount: 50, is_active: true },
  { code: 'GAAM10', title_gu: 'ગામડે બચત 10% છૂટ (મહત્તમ ₹100)', discount_type: 'percent', discount_value: 10, min_order: 150, max_discount: 100, is_active: true },
  { code: 'FIRST25', title_gu: 'પ્રથમ ઓર્ડર પર ₹25 સીધી છૂટ', discount_type: 'flat', discount_value: 25, min_order: 100, max_discount: 25, is_active: true },
];
const COUPONS_STORAGE_KEY = 'gramgo_coupons_cache';

function getLocalCoupons() {
  try {
    const raw = localStorage.getItem(COUPONS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {}
  return DEFAULT_COUPONS;
}

export async function fetchCouponsFromDb() {
  if (isSupabaseConfigured()) {
    const { data, error } = await supabase.from('coupons').select('*').order('created_at', { ascending: false });
    if (!error && Array.isArray(data)) {
      localStorage.setItem(COUPONS_STORAGE_KEY, JSON.stringify(data));
      return { coupons: data };
    }
  }
  return { coupons: getLocalCoupons() };
}

export async function saveCouponInDb(coupon) {
  const clean = {
    code: String(coupon.code || '').trim().toUpperCase(),
    title_gu: coupon.title_gu || `${coupon.code} ઓફર`,
    discount_type: coupon.discount_type === 'percent' ? 'percent' : 'flat',
    discount_value: Number(coupon.discount_value || 0),
    min_order: Number(coupon.min_order || 0),
    max_discount: coupon.max_discount ? Number(coupon.max_discount) : null,
    is_active: coupon.is_active !== false,
  };
  const current = getLocalCoupons().filter((c) => c.code !== clean.code);
  const next = [clean, ...current];
  localStorage.setItem(COUPONS_STORAGE_KEY, JSON.stringify(next));

  if (isSupabaseConfigured()) {
    const { data, error } = await supabase.from('coupons').upsert(clean).select().single();
    if (!error && data) return { coupon: data, persistedToDb: true };
  }
  return { coupon: clean, persistedToDb: false };
}

export async function deleteCouponInDb(code) {
  const next = getLocalCoupons().filter((c) => c.code !== code);
  localStorage.setItem(COUPONS_STORAGE_KEY, JSON.stringify(next));
  if (isSupabaseConfigured()) {
    await supabase.from('coupons').delete().eq('code', code);
  }
  return { ok: true };
}

// =========================================================================
// FEATURE 3: CUSTOMER FAVOURITES & ORDER STAR REVIEWS
// =========================================================================
const FAVS_STORAGE_KEY = 'gramgo_favorites_ids';
const REVIEWS_STORAGE_KEY = 'gramgo_order_reviews';

export async function fetchFavoritesFromDb() {
  if (isSupabaseConfigured()) {
    const { data, error } = await supabase.from('favorites').select('product_id').eq('customer_id', 'default-customer');
    if (!error && Array.isArray(data)) {
      const ids = data.map((r) => Number(r.product_id));
      localStorage.setItem(FAVS_STORAGE_KEY, JSON.stringify(ids));
      return ids;
    }
  }
  try {
    const raw = localStorage.getItem(FAVS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [101, 201];
  } catch {
    return [101, 201];
  }
}

export async function toggleFavoriteInDb(productId, currentIds = []) {
  const idNum = Number(productId);
  const exists = currentIds.includes(idNum);
  const nextIds = exists ? currentIds.filter((id) => id !== idNum) : [...currentIds, idNum];
  localStorage.setItem(FAVS_STORAGE_KEY, JSON.stringify(nextIds));

  if (isSupabaseConfigured()) {
    if (exists) {
      await supabase.from('favorites').delete().eq('customer_id', 'default-customer').eq('product_id', idNum);
    } else {
      await supabase.from('favorites').upsert({ customer_id: 'default-customer', product_id: idNum });
    }
  }
  return nextIds;
}

export async function fetchOrderReviewsFromDb() {
  if (isSupabaseConfigured()) {
    const { data, error } = await supabase.from('order_reviews').select('*');
    if (!error && Array.isArray(data)) {
      const map = {};
      for (const r of data) map[r.order_id] = r;
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(map));
      return map;
    }
  }
  try {
    const raw = localStorage.getItem(REVIEWS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export async function submitOrderReviewInDb(orderId, rating, reviewText = '', customerName = 'ગ્રાહક') {
  const row = {
    order_id: orderId,
    rating: Math.max(1, Math.min(5, Number(rating))),
    review_text: reviewText,
    customer_name: customerName,
  };
  try {
    const raw = localStorage.getItem(REVIEWS_STORAGE_KEY);
    const map = raw ? JSON.parse(raw) : {};
    map[orderId] = { ...row, created_at: new Date().toISOString() };
    localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(map));
  } catch {}

  if (isSupabaseConfigured()) {
    const { data, error } = await supabase
      .from('order_reviews')
      .upsert(row, { onConflict: 'order_id' })
      .select()
      .single();
    if (!error && data) return { review: data, persistedToDb: true };
  }
  return { review: row, persistedToDb: false };
}

// =========================================================================
// FEATURE 4: SUPABASE STORAGE PRODUCT IMAGE UPLOAD
// =========================================================================
export async function uploadProductImageToStorage(productId, file) {
  if (isSupabaseConfigured() && file) {
    const ext = (file.name?.split('.').pop() || 'jpg').replace(/[^a-z0-9]/gi, '').toLowerCase();
    const filePath = `products/prod-${productId}-${Date.now()}.${ext || 'jpg'}`;
    const { error } = await supabase.storage
      .from('product-images')
      .upload(filePath, file, { upsert: true, contentType: file.type || 'image/jpeg' });

    if (!error) {
      const { data } = supabase.storage.from('product-images').getPublicUrl(filePath);
      if (data?.publicUrl) {
        return { url: data.publicUrl, storage: 'supabase-storage' };
      }
    }
  }
  // Fallback to compressed base64 Data URL if bucket isn't initialized yet
  const dataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (ev) => resolve(ev.target.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
  return { url: dataUrl, storage: 'inline-data-url' };
}
