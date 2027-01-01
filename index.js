import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { initDatabase, queryAll, queryOne, runSql, getLastInsertId, DB_PATH } from './db.js';
import { villageProducts } from '../src/lib/villageCatalog.js';

const PORT = Number(process.env.PORT || 5001);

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
  stock: Number(r.stock),
  inStock: Boolean(r.in_stock),
  image: r.image,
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
  try { items = JSON.parse(r.items_json || '[]'); } catch { items = []; }
  try { village = r.village_json ? JSON.parse(r.village_json) : null; } catch { village = null; }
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
    shopStatus: r.shop_status,
    deliveryStatus: r.delivery_status,
    currentStep: Number(r.current_step || 1),
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  };
};

async function startServer() {
  await initDatabase();

  const app = express();
  app.use(cors());
  app.use(express.json({ limit: '15mb' }));

  // Health & Live Table Counts
  app.get('/api/health', (_req, res) => {
    const dbSizeBytes = fs.existsSync(DB_PATH) ? fs.statSync(DB_PATH).size : 0;
    const counts = {
      categories: queryOne('SELECT COUNT(*) AS c FROM categories')?.c || 0,
      products: queryOne('SELECT COUNT(*) AS c FROM products')?.c || 0,
      shops: queryOne('SELECT COUNT(*) AS c FROM shops')?.c || 0,
      shop_inventory: queryOne('SELECT COUNT(*) AS c FROM shop_inventory')?.c || 0,
      delivery_partners: queryOne('SELECT COUNT(*) AS c FROM delivery_partners')?.c || 0,
      customers: queryOne('SELECT COUNT(*) AS c FROM customers')?.c || 0,
      orders: queryOne('SELECT COUNT(*) AS c FROM orders')?.c || 0,
      cart_items: queryOne('SELECT COUNT(*) AS c FROM cart_items')?.c || 0,
      auth_sessions: queryOne('SELECT COUNT(*) AS c FROM auth_sessions')?.c || 0,
    };
    res.json({
      ok: true,
      engine: 'SQLite (gramgo.db)',
      dbPath: DB_PATH,
      dbSizeKB: Math.round(dbSizeBytes / 1024),
      counts,
    });
  });

  // Catalog: Categories, Products, Verified Shops
  app.get('/api/catalog', (_req, res) => {
    const categories = queryAll('SELECT * FROM categories ORDER BY sort_order ASC');
    const products = queryAll('SELECT * FROM products ORDER BY id ASC').map(mapProductRow);
    const shops = queryAll("SELECT * FROM shops WHERE status = 'active' ORDER BY id ASC").map((s) => ({
      id: s.id,
      name_gu: s.shop_name,
      category: s.category,
      distance: s.distance || '૧.૦ કિમી',
      rating: Number(s.rating || 4.8),
      deliveryTime: s.delivery_time || '૧૫ મિનિટ',
      isOpen: Boolean(s.is_open),
    }));
    res.json({ categories, products, shops });
  });

  // Update product price, stock, inStock, image
  app.patch('/api/products/:id', (req, res) => {
    const id = Number(req.params.id);
    const existing = queryOne('SELECT * FROM products WHERE id = ?', [id]);
    if (!existing) return res.status(404).json({ error: 'Product not found' });

    const { price, stock, inStock, image } = req.body;
    const nextPrice = price !== undefined ? Number(price) : existing.price;
    const nextStock = stock !== undefined ? Math.max(0, Number(stock)) : existing.stock;
    const nextInStock = inStock !== undefined ? (inStock ? 1 : 0) : existing.in_stock;
    const nextImage = image !== undefined ? image : existing.image;

    runSql(
      `UPDATE products SET price = ?, stock = ?, in_stock = ?, image = ?, updated_at = datetime('now') WHERE id = ?`,
      [nextPrice, nextStock, nextInStock, nextImage, id]
    );
    const updated = queryOne('SELECT * FROM products WHERE id = ?', [id]);
    res.json({ product: mapProductRow(updated) });
  });

  // Reset product to villageCatalog defaults
  app.post('/api/products/:id/reset', (req, res) => {
    const id = Number(req.params.id);
    const base = villageProducts.find((p) => p.id === id);
    if (!base) return res.status(404).json({ error: 'Base product not found' });

    runSql(
      `UPDATE products SET price = ?, stock = ?, in_stock = ?, image = ?, updated_at = datetime('now') WHERE id = ?`,
      [base.price, base.stock ?? 50, base.inStock === false ? 0 : 1, base.image || null, id]
    );
    const updated = queryOne('SELECT * FROM products WHERE id = ?', [id]);
    res.json({ product: mapProductRow(updated) });
  });

  // Orders: list, create, update workflow step/status
  app.get('/api/orders', (_req, res) => {
    const rows = queryAll('SELECT * FROM orders ORDER BY rowid DESC');
    res.json({ orders: rows.map(mapOrderRow) });
  });

  app.post('/api/orders', (req, res) => {
    const b = req.body || {};
    const orderId = b.id || `GG-${Math.floor(100000 + Math.random() * 900000)}`;
    const villageName = b.village?.name_gu || b.village?.name || b.villageName || 'વિહાર';
    const houseAddress = b.village?.houseAddress || b.village?.faliyuSociety || b.houseAddress || 'મુખ્ય ગામ વિસ્તાર';

    runSql(
      `INSERT OR REPLACE INTO orders (
        id, customer_name, customer_phone, village_name, village_json, house_address,
        items_json, subtotal, delivery_fee, total, payment_method, payment_type,
        payment_status, transaction_id, shop_status, delivery_status, current_step, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        orderId,
        b.customerName || 'રમેશભાઈ પટેલ',
        b.customerPhone || '+91 98765 12345',
        villageName,
        JSON.stringify(b.village || { name_gu: villageName, houseAddress }),
        houseAddress,
        JSON.stringify(b.items || []),
        Number(b.subtotal || b.total || 0),
        Number(b.deliveryFee || 0),
        Number(b.total || 0),
        b.paymentMethod || 'UPI',
        b.paymentType || 'upi',
        b.paymentStatus || 'PAID',
        b.transactionId || null,
        b.shopStatus || 'pending',
        b.deliveryStatus || 'waiting',
        Number(b.currentStep || 1),
        b.createdAt || new Date().toLocaleTimeString('gu-IN', { hour: '2-digit', minute: '2-digit' }),
      ]
    );

    const created = queryOne('SELECT * FROM orders WHERE id = ?', [orderId]);
    res.status(201).json({ order: mapOrderRow(created) });
  });

  app.patch('/api/orders/:id', (req, res) => {
    const { id } = req.params;
    const existing = queryOne('SELECT * FROM orders WHERE id = ?', [id]);
    if (!existing) return res.status(404).json({ error: 'Order not found' });

    const { currentStep, shopStatus, deliveryStatus, paymentStatus } = req.body || {};
    runSql(
      `UPDATE orders SET current_step = ?, shop_status = ?, delivery_status = ?, payment_status = ?, updated_at = datetime('now') WHERE id = ?`,
      [
        currentStep !== undefined ? Number(currentStep) : existing.current_step,
        shopStatus !== undefined ? shopStatus : existing.shop_status,
        deliveryStatus !== undefined ? deliveryStatus : existing.delivery_status,
        paymentStatus !== undefined ? paymentStatus : existing.payment_status,
        id,
      ]
    );
    const updated = queryOne('SELECT * FROM orders WHERE id = ?', [id]);
    res.json({ order: mapOrderRow(updated) });
  });

  // Cart Persistence
  app.get('/api/cart', (_req, res) => {
    const rows = queryAll(`
      SELECT p.*, c.quantity
      FROM cart_items c
      JOIN products p ON p.id = c.product_id
      ORDER BY c.updated_at ASC
    `);
    res.json({
      items: rows.map((r) => ({ ...mapProductRow(r), quantity: Number(r.quantity) })),
    });
  });

  app.put('/api/cart', (req, res) => {
    const items = Array.isArray(req.body?.items) ? req.body.items : [];
    runSql('DELETE FROM cart_items', [], false);
    for (const item of items) {
      if (item.id && Number(item.quantity) > 0) {
        runSql(
          `INSERT INTO cart_items (product_id, quantity, updated_at) VALUES (?, ?, datetime('now'))`,
          [Number(item.id), Number(item.quantity)],
          false
        );
      }
    }
    const check = queryOne('SELECT COUNT(*) AS cnt FROM cart_items');
    // Persist explicitly
    runSql('DELETE FROM cart_items WHERE quantity <= 0', [], true);
    res.json({ ok: true, count: check?.cnt || 0 });
  });

  // Customer Profile & Selected Village
  app.get('/api/customer', (_req, res) => {
    const row = queryOne("SELECT * FROM customers WHERE id = 'default-customer'");
    if (!row) return res.json({ customer: null });
    let village = null;
    try { village = row.village_json ? JSON.parse(row.village_json) : null; } catch { village = null; }
    res.json({
      customer: {
        id: row.id,
        fullName: row.full_name,
        phone: row.phone,
        village,
        houseAddress: row.house_address,
        updatedAt: row.updated_at,
      },
    });
  });

  app.put('/api/customer', (req, res) => {
    const existing = queryOne("SELECT * FROM customers WHERE id = 'default-customer'");
    const b = req.body || {};
    const fullName = b.fullName ?? existing?.full_name ?? 'રમેશભાઈ પટેલ';
    const phone = b.phone ?? existing?.phone ?? '+91 98765 12345';
    const villageJson = b.village !== undefined ? JSON.stringify(b.village) : existing?.village_json ?? null;
    const houseAddress =
      b.houseAddress ??
      b.village?.houseAddress ??
      b.village?.faliyuSociety ??
      existing?.house_address ??
      'પટેલ વાસ';

    runSql(
      `INSERT OR REPLACE INTO customers (id, full_name, phone, village_json, house_address, updated_at)
       VALUES ('default-customer', ?, ?, ?, ?, datetime('now'))`,
      [fullName, phone, villageJson, houseAddress]
    );
    res.json({ ok: true });
  });

  // Shops & Registration
  app.get('/api/shops', (_req, res) => {
    const rows = queryAll('SELECT * FROM shops ORDER BY id DESC');
    res.json({
      shops: rows.map((s) => ({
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
        isOpen: Boolean(s.is_open),
        status: s.status,
        registeredAt: s.registered_at,
      })),
    });
  });

  app.post('/api/shops/register', (req, res) => {
    const b = req.body || {};
    runSql(
      `INSERT INTO shops (shop_name, owner_name, phone, category, address, village, opening_hours, upi_id, gst_number, is_open, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 'approved')`,
      [
        b.shopName || 'નવી ગ્રામીણ દુકાન',
        b.ownerName || '',
        b.phone || '',
        b.category || 'કરિયાણું',
        b.address || '',
        b.village || 'વિહાર',
        b.openingHours || 'સવારે 8:00 થી રાત્રે 8:30',
        b.upiId || '',
        b.gstNumber || '',
      ]
    );
    const id = getLastInsertId();
    const created = queryOne('SELECT * FROM shops WHERE id = ?', [id]);
    res.status(201).json({
      shop: {
        id: created.id,
        shopName: created.shop_name,
        ownerName: created.owner_name,
        phone: created.phone,
        category: created.category,
        address: created.address,
        village: created.village,
        openingHours: created.opening_hours,
        upiId: created.upi_id,
        gstNumber: created.gst_number,
        isOpen: Boolean(created.is_open),
        status: created.status,
        registeredAt: created.registered_at,
      },
    });
  });

  app.patch('/api/shops/:id', (req, res) => {
    const id = Number(req.params.id);
    const existing = queryOne('SELECT * FROM shops WHERE id = ?', [id]);
    if (!existing) return res.status(404).json({ error: 'Shop not found' });

    const { isOpen, status, openingHours } = req.body || {};
    runSql(
      'UPDATE shops SET is_open = ?, status = ?, opening_hours = ? WHERE id = ?',
      [
        isOpen !== undefined ? (isOpen ? 1 : 0) : existing.is_open,
        status !== undefined ? status : existing.status,
        openingHours !== undefined ? openingHours : existing.opening_hours,
        id,
      ]
    );
    res.json({ ok: true });
  });

  // Shop Inventory CRUD
  app.get('/api/shop-inventory', (_req, res) => {
    const items = queryAll('SELECT * FROM shop_inventory ORDER BY id DESC');
    res.json({ items });
  });

  app.post('/api/shop-inventory', (req, res) => {
    const { name, price, stock, category } = req.body || {};
    if (!name || price === undefined) return res.status(400).json({ error: 'name and price required' });
    runSql(
      'INSERT INTO shop_inventory (shop_id, name, price, stock, category) VALUES (1, ?, ?, ?, ?)',
      [name, Number(price), Number(stock || 10), category || 'કરિયાણું']
    );
    const id = getLastInsertId();
    const created = queryOne('SELECT * FROM shop_inventory WHERE id = ?', [id]);
    res.status(201).json({ item: created });
  });

  app.patch('/api/shop-inventory/:id', (req, res) => {
    const id = Number(req.params.id);
    const existing = queryOne('SELECT * FROM shop_inventory WHERE id = ?', [id]);
    if (!existing) return res.status(404).json({ error: 'Item not found' });
    const { price, stock, name, category } = req.body || {};
    runSql(
      'UPDATE shop_inventory SET name = ?, price = ?, stock = ?, category = ? WHERE id = ?',
      [
        name ?? existing.name,
        price !== undefined ? Math.max(1, Number(price)) : existing.price,
        stock !== undefined ? Math.max(0, Number(stock)) : existing.stock,
        category ?? existing.category,
        id,
      ]
    );
    res.json({ item: queryOne('SELECT * FROM shop_inventory WHERE id = ?', [id]) });
  });

  app.delete('/api/shop-inventory/:id', (req, res) => {
    runSql('DELETE FROM shop_inventory WHERE id = ?', [Number(req.params.id)]);
    res.json({ ok: true });
  });

  // Delivery Partners & Earnings
  app.get('/api/delivery-partners', (_req, res) => {
    const rows = queryAll('SELECT * FROM delivery_partners ORDER BY id DESC');
    res.json({
      partners: rows.map((p) => ({
        id: p.id,
        fullName: p.full_name,
        phone: p.phone,
        vehicleType: p.vehicle_type,
        vehicleNumber: p.vehicle_number,
        licenseNumber: p.license_number,
        assignedVillages: p.assigned_villages,
        upiId: p.upi_id,
        emergencyPhone: p.emergency_phone,
        isOnline: Boolean(p.is_online),
        status: p.status,
        cashCollected: Number(p.cash_collected || 0),
        earnings: Number(p.earnings || 0),
        registeredAt: p.registered_at,
      })),
    });
  });

  app.post('/api/delivery/register', (req, res) => {
    const b = req.body || {};
    runSql(
      `INSERT INTO delivery_partners (full_name, phone, vehicle_type, vehicle_number, license_number, assigned_villages, upi_id, emergency_phone, is_online, status, cash_collected, earnings)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, 'approved', 0, 0)`,
      [
        b.fullName || 'નવો પાર્ટનર',
        b.phone || '',
        b.vehicleType || 'મોટરસાઇકલ / સ્કૂટર',
        b.vehicleNumber || '',
        b.licenseNumber || '',
        b.assignedVillages || 'વિહાર, અંબોડ, છત્રાલ',
        b.upiId || '',
        b.emergencyPhone || '',
      ]
    );
    const id = getLastInsertId();
    const created = queryOne('SELECT * FROM delivery_partners WHERE id = ?', [id]);
    res.status(201).json({
      partner: {
        id: created.id,
        fullName: created.full_name,
        phone: created.phone,
        vehicleType: created.vehicle_type,
        vehicleNumber: created.vehicle_number,
        licenseNumber: created.license_number,
        assignedVillages: created.assigned_villages,
        upiId: created.upi_id,
        emergencyPhone: created.emergency_phone,
        isOnline: Boolean(created.is_online),
        status: created.status,
        cashCollected: Number(created.cash_collected || 0),
        earnings: Number(created.earnings || 0),
        registeredAt: created.registered_at,
      },
    });
  });

  app.patch('/api/delivery/:id', (req, res) => {
    const id = Number(req.params.id);
    const existing = queryOne('SELECT * FROM delivery_partners WHERE id = ?', [id]);
    if (!existing) return res.status(404).json({ error: 'Delivery partner not found' });

    const { isOnline, cashCollected, earnings, status } = req.body || {};
    runSql(
      'UPDATE delivery_partners SET is_online = ?, cash_collected = ?, earnings = ?, status = ? WHERE id = ?',
      [
        isOnline !== undefined ? (isOnline ? 1 : 0) : existing.is_online,
        cashCollected !== undefined ? Number(cashCollected) : existing.cash_collected,
        earnings !== undefined ? Number(earnings) : existing.earnings,
        status !== undefined ? status : existing.status,
        id,
      ]
    );
    res.json({ ok: true });
  });

  // Login Audit Session
  app.post('/api/auth/login', (req, res) => {
    const { role, phone } = req.body || {};
    runSql('INSERT INTO auth_sessions (role, phone) VALUES (?, ?)', [role || 'customer', phone || 'guest']);
    res.json({ ok: true, role: role || 'customer' });
  });

  // Admin Overview & KYC Approval
  app.get('/api/admin/overview', (_req, res) => {
    const orders = queryAll('SELECT * FROM orders ORDER BY rowid DESC').map(mapOrderRow);
    const totalRevenue = orders.reduce((s, o) => s + (o.total || 0), 0);
    const activeShops = queryOne("SELECT COUNT(*) AS c FROM shops WHERE status IN ('active', 'approved')")?.c || 0;
    const onlinePartners = queryOne('SELECT COUNT(*) AS c FROM delivery_partners WHERE is_online = 1')?.c || 0;

    const pendingShops = queryAll("SELECT * FROM shops WHERE status = 'pending'").map((s) => ({
      id: `shop-${s.id}`,
      rawId: s.id,
      type: 'shop',
      name: s.shop_name,
      owner: s.owner_name,
      village: s.village,
      phone: s.phone,
      status: s.status,
    }));

    const pendingPartners = queryAll("SELECT * FROM delivery_partners WHERE status = 'pending'").map((d) => ({
      id: `delivery-${d.id}`,
      rawId: d.id,
      type: 'delivery',
      name: d.full_name,
      vehicle: `${d.vehicle_type} (${d.vehicle_number})`,
      village: d.assigned_villages,
      phone: d.phone,
      status: d.status,
    }));

    res.json({
      totalRevenue,
      totalOrders: orders.length,
      activeShops,
      onlinePartners,
      pendingApprovals: [...pendingShops, ...pendingPartners],
      orders,
    });
  });

  app.post('/api/admin/kyc/:type/:rawId/decision', (req, res) => {
    const { type, rawId } = req.params;
    const { decision } = req.body || {}; // 'active' | 'rejected'
    const nextStatus = decision === 'rejected' ? 'rejected' : 'active';
    if (type === 'shop') {
      runSql('UPDATE shops SET status = ? WHERE id = ?', [nextStatus, Number(rawId)]);
    } else if (type === 'delivery') {
      runSql('UPDATE delivery_partners SET status = ? WHERE id = ?', [nextStatus, Number(rawId)]);
    } else {
      return res.status(400).json({ error: 'Invalid KYC type' });
    }
    res.json({ ok: true, status: nextStatus });
  });

  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const distDir = path.resolve(__dirname, '../dist');
  const distIndex = path.join(distDir, 'index.html');
  if (fs.existsSync(distIndex)) {
    app.use(express.static(distDir));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api/')) return next();
      res.sendFile(distIndex);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Gram Go SQLite Database API running at http://localhost:${PORT}`);
    console.log(`Database file: ${DB_PATH}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start Gram Go database server:', err);
  process.exit(1);
});
