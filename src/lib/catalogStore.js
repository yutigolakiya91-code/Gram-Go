import { villageProducts } from './villageCatalog';
import { supabase } from './supabase';
import { fetchCatalogFromDb, updateProductInDb, resetProductInDb } from './api';

const OVERRIDES_KEY = 'gramgo_product_overrides';
export const CATALOG_UPDATED_EVENT = 'gramgo_catalog_updated';

let dbProductsCache = null;

function isSupabaseConfigured() {
  const url = import.meta.env.VITE_SUPABASE_URL;
  return Boolean(url && !url.includes('demo-ghardwar-placeholder'));
}

export function getProductOverrides() {
  try {
    const raw = localStorage.getItem(OVERRIDES_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

const baseById = new Map(villageProducts.map((p) => [p.id, p]));

export function matchesProductCategory(product, categoryId) {
  if (!categoryId || categoryId === 'all') return true;
  if (product.category_id === categoryId) return true;
  return Array.isArray(product.tags) && product.tags.includes(categoryId);
}

export function getMergedCatalogProducts() {
  if (Array.isArray(dbProductsCache) && dbProductsCache.length > 0) {
    return dbProductsCache;
  }
  const overrides = getProductOverrides();
  return villageProducts.map((prod) => {
    const patch = overrides[prod.id];
    return patch ? { ...prod, ...patch } : prod;
  });
}

export async function syncCatalogFromDb() {
  const data = await fetchCatalogFromDb();
  if (data && Array.isArray(data.products) && data.products.length > 0) {
    const seen = new Set();
    const merged = data.products.map((dbProd) => {
      seen.add(dbProd.id);
      const base = baseById.get(dbProd.id) || {};
      return {
        ...base,
        ...dbProd,
        brand: dbProd.brand || base.brand || 'Gram Go',
        shop_id: dbProd.shop_id || base.shop_id || 'shop-1',
        description_gu: dbProd.description_gu || base.description_gu,
        description_en: dbProd.description_en || base.description_en,
        tags: Array.isArray(dbProd.tags) && dbProd.tags.length > 0 ? dbProd.tags : (base.tags || [dbProd.category_id]),
      };
    });
    // Include any new local catalog items not yet synced to DB
    for (const base of villageProducts) {
      if (!seen.has(base.id)) merged.push(base);
    }
    dbProductsCache = merged;
    window.dispatchEvent(new Event(CATALOG_UPDATED_EVENT));
    return merged;
  }
  return getMergedCatalogProducts();
}

export async function saveProductOverride(productId, patch) {
  // 1. Persist directly to SQLite backend DB
  const dbRes = await updateProductInDb(productId, patch);
  if (dbRes && dbRes.product) {
    if (Array.isArray(dbProductsCache)) {
      dbProductsCache = dbProductsCache.map((p) => (p.id === productId ? dbRes.product : p));
    }
  }

  // 2. Keep localStorage fallback cache synced
  const overrides = getProductOverrides();
  const nextOverrides = {
    ...overrides,
    [productId]: {
      ...(overrides[productId] || {}),
      ...patch,
    },
  };
  localStorage.setItem(OVERRIDES_KEY, JSON.stringify(nextOverrides));
  window.dispatchEvent(new Event(CATALOG_UPDATED_EVENT));

  // 3. Optional Supabase sync when cloud keys are configured
  if (isSupabaseConfigured()) {
    const dbPatch = {};
    if (patch.price !== undefined) dbPatch.price = patch.price;
    if (patch.stock !== undefined) dbPatch.stock = patch.stock;
    if (patch.inStock !== undefined) dbPatch.in_stock = patch.inStock;
    if (patch.image !== undefined) dbPatch.image = patch.image;
    if (Object.keys(dbPatch).length > 0) {
      await supabase.from('products').update(dbPatch).eq('id', productId);
    }
  }
}

export async function resetProductOverride(productId) {
  const dbRes = await resetProductInDb(productId);
  if (dbRes && dbRes.product && Array.isArray(dbProductsCache)) {
    dbProductsCache = dbProductsCache.map((p) => (p.id === productId ? dbRes.product : p));
  }

  const overrides = getProductOverrides();
  if (overrides[productId]) {
    delete overrides[productId];
    localStorage.setItem(OVERRIDES_KEY, JSON.stringify(overrides));
  }
  window.dispatchEvent(new Event(CATALOG_UPDATED_EVENT));
}
