import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import initSqlJs from 'sql.js';
import { villageCategories, localShops, villageProducts } from '../src/lib/villageCatalog.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const DB_PATH = path.join(__dirname, 'gramgo.db');

let dbInstance = null;

function saveDatabase() {
  if (!dbInstance) return;
  const data = dbInstance.export();
  const buffer = Buffer.from(data);
  const tmpPath = `${DB_PATH}.tmp`;
  fs.writeFileSync(tmpPath, buffer);
  fs.renameSync(tmpPath, DB_PATH);
}

const cleanParams = (params = []) => params.map((v) => (v === undefined ? null : v));

export function queryAll(sql, params = []) {
  const stmt = dbInstance.prepare(sql);
  stmt.bind(cleanParams(params));
  const rows = [];
  while (stmt.step()) {
    rows.push(stmt.getAsObject());
  }
  stmt.free();
  return rows;
}

export function queryOne(sql, params = []) {
  const rows = queryAll(sql, params);
  return rows.length > 0 ? rows[0] : null;
}

export function runSql(sql, params = [], persist = true) {
  dbInstance.run(sql, cleanParams(params));
  if (persist) saveDatabase();
}

export function getLastInsertId() {
  const row = queryOne('SELECT last_insert_rowid() AS id');
  return row ? row.id : null;
}

function createSchema() {
  dbInstance.run(`
    CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY,
      name_gu TEXT NOT NULL,
      name_hi TEXT,
      name_en TEXT NOT NULL,
      icon TEXT,
      sort_order INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY,
      category_id TEXT NOT NULL,
      sub_section TEXT,
      name_gu TEXT NOT NULL,
      name_hi TEXT,
      name_en TEXT NOT NULL,
      unit TEXT NOT NULL,
      price REAL NOT NULL,
      original_price REAL,
      stock INTEGER NOT NULL DEFAULT 50,
      in_stock INTEGER NOT NULL DEFAULT 1,
      image TEXT,
      badge_gu TEXT,
      badge_hi TEXT,
      badge_en TEXT,
      keywords TEXT,
      delivery_time_gu TEXT DEFAULT '૧૫ મિનિટ ડિલિવરી',
      notes_gu TEXT,
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS shops (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      shop_name TEXT NOT NULL,
      owner_name TEXT,
      phone TEXT,
      category TEXT,
      address TEXT,
      village TEXT,
      opening_hours TEXT DEFAULT 'સવારે 8:00 થી રાત્રે 8:30',
      upi_id TEXT,
      gst_number TEXT,
      distance TEXT DEFAULT '૧.૦ કિમી',
      rating REAL DEFAULT 4.8,
      delivery_time TEXT DEFAULT '૧૫ મિનિટ',
      is_open INTEGER NOT NULL DEFAULT 1,
      status TEXT NOT NULL DEFAULT 'active',
      registered_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS shop_inventory (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      shop_id INTEGER DEFAULT 1,
      name TEXT NOT NULL,
      price REAL NOT NULL,
      stock INTEGER NOT NULL DEFAULT 10,
      category TEXT DEFAULT 'કરિયાણું',
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS delivery_partners (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      vehicle_type TEXT DEFAULT 'મોટરસાઇકલ / સ્કૂટર',
      vehicle_number TEXT NOT NULL,
      license_number TEXT,
      assigned_villages TEXT DEFAULT 'વિહાર, અંબોડ, છત્રાલ',
      upi_id TEXT,
      emergency_phone TEXT,
      is_online INTEGER NOT NULL DEFAULT 1,
      status TEXT NOT NULL DEFAULT 'pending',
      cash_collected REAL NOT NULL DEFAULT 0,
      earnings REAL NOT NULL DEFAULT 0,
      registered_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS customers (
      id TEXT PRIMARY KEY,
      full_name TEXT NOT NULL,
      phone TEXT,
      village_json TEXT,
      house_address TEXT,
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      customer_name TEXT DEFAULT 'રમેશભાઈ પટેલ',
      customer_phone TEXT DEFAULT '+91 98765 12345',
      village_name TEXT DEFAULT 'વિહાર',
      village_json TEXT,
      house_address TEXT,
      items_json TEXT NOT NULL,
      subtotal REAL NOT NULL DEFAULT 0,
      delivery_fee REAL NOT NULL DEFAULT 0,
      total REAL NOT NULL,
      payment_method TEXT,
      payment_type TEXT,
      payment_status TEXT DEFAULT 'PAID',
      transaction_id TEXT,
      shop_status TEXT NOT NULL DEFAULT 'pending',
      delivery_status TEXT NOT NULL DEFAULT 'waiting',
      current_step INTEGER NOT NULL DEFAULT 1,
      created_at TEXT,
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS cart_items (
      product_id INTEGER PRIMARY KEY,
      quantity INTEGER NOT NULL DEFAULT 1,
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS auth_sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      role TEXT NOT NULL,
      phone TEXT,
      logged_in_at TEXT DEFAULT (datetime('now'))
    );
  `);
}

function seedInitialData() {
  // 1. Seed / sync all categories
  const insertCat = dbInstance.prepare(`
    INSERT OR IGNORE INTO categories (id, name_gu, name_hi, name_en, icon, sort_order)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  villageCategories.forEach((cat, idx) => {
    insertCat.run(cleanParams([cat.id, cat.name_gu, cat.name_hi || cat.name_gu, cat.name_en, cat.icon || null, idx]));
  });
  insertCat.free();

  // 2. Seed / sync all 388 products (INSERT OR IGNORE preserves Admin price/stock/image edits)
  const insertProd = dbInstance.prepare(`
    INSERT OR IGNORE INTO products (
      id, category_id, sub_section, name_gu, name_hi, name_en, unit,
      price, original_price, stock, in_stock, image, badge_gu, badge_hi, badge_en,
      keywords, delivery_time_gu, notes_gu
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (const p of villageProducts) {
    const deliveryTime = p.category_id === 'food' ? '૨૫-૩૫ મિનિટ (તાજું બનશે)' : '૧૫ મિનિટ ડિલિવરી';
    const notesGu = p.category_id === 'farming' ? 'નોંધ: માત્ર લાયસન્સ ધરાવતા વિક્રેતા પાસેથી' : null;
    insertProd.run(cleanParams([
      p.id,
      p.category_id,
      p.sub_section || null,
      p.name_gu,
      p.name_hi || p.name_gu,
      p.name_en,
      p.unit,
      p.price,
      p.originalPrice || null,
      p.stock ?? 50,
      p.inStock === false ? 0 : 1,
      p.image || null,
      p.badge_gu || null,
      p.badge_hi || null,
      p.badge_en || null,
      p.keywords || '',
      deliveryTime,
      notesGu,
    ]));
  }
  insertProd.free();

  // 3. Seed verified shops + 1 pending KYC shop if empty
  const shopCount = queryOne('SELECT COUNT(*) AS cnt FROM shops')?.cnt || 0;
  if (shopCount === 0) {
    const insertShop = dbInstance.prepare(`
      INSERT INTO shops (shop_name, owner_name, phone, category, address, village, opening_hours, distance, rating, delivery_time, is_open, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const s of localShops) {
      insertShop.run(cleanParams([
        s.name_gu,
        'સ્થાનિક વેપારી',
        '+91 98250 11223',
        s.category,
        s.name_gu,
        'વિહાર & આસપાસના ગામો',
        'સવારે 8:00 થી રાત્રે 8:30',
        s.distance || '૧.૦ કિમી',
        s.rating || 4.8,
        s.deliveryTime || '૧૫ મિનિટ',
        s.isOpen === false ? 0 : 1,
        'active',
      ]));
    }
    insertShop.run(cleanParams([
      'ગણેશ મેડિકલ સ્ટોર, માણસા',
      'દીપકભાઈ પટેલ',
      '+91 98980 44332',
      'દવાઓ & ફર્સ્ટ એઇડ',
      'બસ સ્ટેન્ડ સામે, માણસા',
      'વિહાર & અંબોડ રૂટ',
      'સવારે 8:00 થી રાત્રે 10:00',
      '૨.૩ કિમી',
      4.7,
      '૧૮ મિનિટ',
      1,
      'pending',
    ]));
    insertShop.free();
  }

  // 4. Seed shop inventory if empty
  const invCount = queryOne('SELECT COUNT(*) AS cnt FROM shop_inventory')?.cnt || 0;
  if (invCount === 0) {
    const defaultInv = [
      ['શુદ્ધ સીંગતેલ (1 લિટર ડબ્બી)', 185, 45, 'કરિયાણું'],
      ['દેશી બટાકા (તાજા)', 35, 120, 'શાકભાજી'],
      ['કાઠિયાવાડી ફૂલ થાળી', 130, 25, 'ગરમ ભોજન'],
      ['પેરાસિટામોલ & ORS કીટ', 94, 40, 'દવાઓ'],
      ['સર્ફ એક્સેલ 1kg & સાબુ પેક', 246, 30, 'રોજિંદી જરૂરિયાત'],
    ];
    const stmt = dbInstance.prepare('INSERT INTO shop_inventory (shop_id, name, price, stock, category) VALUES (1, ?, ?, ?, ?)');
    for (const row of defaultInv) stmt.run(cleanParams(row));
    stmt.free();
  }

  // 5. Seed delivery partners if empty
  const dpCount = queryOne('SELECT COUNT(*) AS cnt FROM delivery_partners')?.cnt || 0;
  if (dpCount === 0) {
    dbInstance.run(`
      INSERT INTO delivery_partners (full_name, phone, vehicle_type, vehicle_number, license_number, assigned_villages, upi_id, is_online, status, cash_collected, earnings)
      VALUES
        ('રાજેશભાઈ ઠાકોર', '+91 98765 11122', 'મોટરસાઇકલ / સ્કૂટર', 'GJ-18-BQ-4912', 'GJ18-20190044112', 'વિહાર, અંબોડ, છત્રાલ', 'rajesh@okicici', 1, 'active', 665, 480),
        ('અલ્પેશભાઈ વાઘેલા', '+91 97240 55667', 'Hero Splendor', 'GJ-18-AA-1234', 'GJ18-20210088123', 'છત્રાલ & સેરથા રૂટ', 'alpesh@okaxis', 0, 'pending', 0, 0)
    `);
  }

  // 6. Seed default customer profile if empty
  const custCount = queryOne('SELECT COUNT(*) AS cnt FROM customers')?.cnt || 0;
  if (custCount === 0) {
    const defaultVillage = {
      id: 'vihar',
      name: 'વિહાર (Vihar)',
      name_gu: 'વિહાર',
      taluka: 'માણસા',
      district: 'ગાંધીનગર',
      slot: '૧૫-૨૦ મિનિટ',
      minOrder: 99,
      active: true,
      houseAddress: 'પટેલ વાસ, ઘર નં. 45, રામજી મંદિર પાસે',
    };
    runSql(
      'INSERT INTO customers (id, full_name, phone, village_json, house_address) VALUES (?, ?, ?, ?, ?)',
      ['default-customer', 'રમેશભાઈ પટેલ', '+91 98765 12345', JSON.stringify(defaultVillage), defaultVillage.houseAddress],
      false
    );
  }

  // 7. Seed initial orders if empty
  const orderCount = queryOne('SELECT COUNT(*) AS cnt FROM orders')?.cnt || 0;
  if (orderCount === 0) {
    const seedOrders = [
      {
        id: 'GG-284733',
        customer_name: 'રમેશભાઈ પટેલ',
        customer_phone: '+91 98765 12345',
        village_name: 'વિહાર',
        house_address: 'પટેલ વાસ, રામજી મંદિર પાસે',
        items: [
          { id: 101, name: 'શુદ્ધ સીંગતેલ (1 લિટર ડબ્બી)', qty: 1, price: 185 },
          { id: 201, name: 'દેશી બટાકા (તાજા)', qty: 2, price: 70 },
          { id: 501, name: 'તાજા ભાવનગરી ગાંઠિયા', qty: 1, price: 90 },
        ],
        subtotal: 345,
        delivery_fee: 0,
        total: 345,
        payment_method: 'UPI (GPay)',
        payment_type: 'upi',
        payment_status: 'PAID',
        transaction_id: 'GGPAY-8473301',
        shop_status: 'packed',
        delivery_status: 'picked_up',
        current_step: 3,
        created_at: 'આજે, હમણાં',
      },
      {
        id: 'GG-84920',
        customer_name: 'રમેશભાઈ (વિહાર)',
        customer_phone: '+91 98765 12345',
        village_name: 'વિહાર',
        house_address: 'પટેલ વાસ, રામજી મંદિર પાસે',
        items: [
          { id: 101, name: 'સીંગતેલ 1L', qty: 1, price: 185 },
          { id: 201, name: 'બટાકા 2kg', qty: 2, price: 70 },
          { id: 501, name: 'ગાંઠિયા 250g', qty: 1, price: 90 },
        ],
        subtotal: 345,
        delivery_fee: 0,
        total: 345,
        payment_method: 'UPI Paid ✓',
        payment_type: 'upi',
        payment_status: 'PAID',
        transaction_id: 'GGPAY-8492001',
        shop_status: 'pending',
        delivery_status: 'waiting',
        current_step: 1,
        created_at: '15 મિનિટ પહેલાં',
      },
      {
        id: 'GG-84955',
        customer_name: 'પ્રકાશભાઈ (અંબોડ)',
        customer_phone: '+91 98251 33445',
        village_name: 'અંબોડ',
        house_address: 'સરપંચ ફળિયું',
        items: [
          { id: 801, name: 'કાઠિયાવાડી થાળી', qty: 2, price: 260 },
          { id: 802, name: 'મસાલા ચા ફ્લાસ્ક', qty: 1, price: 60 },
        ],
        subtotal: 320,
        delivery_fee: 0,
        total: 320,
        payment_method: 'Cash on Delivery (COD)',
        payment_type: 'cod',
        payment_status: 'COD_PENDING',
        transaction_id: null,
        shop_status: 'pending',
        delivery_status: 'waiting',
        current_step: 1,
        created_at: '5 મિનિટ પહેલાં',
      },
      {
        id: 'GG-71044',
        customer_name: 'રમેશભાઈ પટેલ',
        customer_phone: '+91 98765 12345',
        village_name: 'વિહાર',
        house_address: 'પટેલ વાસ, રામજી મંદિર પાસે',
        items: [{ id: 301, name: 'હાઇબ્રિડ બાજરી બિયારણ', qty: 1, price: 320 }],
        subtotal: 320,
        delivery_fee: 0,
        total: 320,
        payment_method: 'UPI (PhonePe) • PAID ✓',
        payment_type: 'upi',
        payment_status: 'PAID',
        transaction_id: 'GGPAY-7104499',
        shop_status: 'packed',
        delivery_status: 'delivered',
        current_step: 4,
        created_at: 'ગઈકાલે, સાંજે 5:40',
      },
    ];

    const stmt = dbInstance.prepare(`
      INSERT INTO orders (
        id, customer_name, customer_phone, village_name, village_json, house_address,
        items_json, subtotal, delivery_fee, total, payment_method, payment_type,
        payment_status, transaction_id, shop_status, delivery_status, current_step, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const o of seedOrders) {
      stmt.run(cleanParams([
        o.id,
        o.customer_name,
        o.customer_phone,
        o.village_name,
        JSON.stringify({ name: o.village_name, name_gu: o.village_name, houseAddress: o.house_address }),
        o.house_address,
        JSON.stringify(o.items),
        o.subtotal,
        o.delivery_fee,
        o.total,
        o.payment_method,
        o.payment_type,
        o.payment_status,
        o.transaction_id,
        o.shop_status,
        o.delivery_status,
        o.current_step,
        o.created_at,
      ]));
    }
    stmt.free();
  }

  saveDatabase();
}

export async function initDatabase() {
  if (dbInstance) return dbInstance;
  const SQL = await initSqlJs();
  if (fs.existsSync(DB_PATH)) {
    const fileBuffer = fs.readFileSync(DB_PATH);
    dbInstance = new SQL.Database(fileBuffer);
  } else {
    dbInstance = new SQL.Database();
  }
  createSchema();
  seedInitialData();
  return dbInstance;
}
