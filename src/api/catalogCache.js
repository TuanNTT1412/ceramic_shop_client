const CATALOG_TTL_MS = 60_000;
const MAX_QUERIES = 20;

function queryKey(params) {
  return JSON.stringify(Object.entries(params ?? {})
    .filter(([, value]) => value != null)
    .sort(([left], [right]) => left.localeCompare(right)));
}

function createCatalogCache() {
  const entries = new Map();

  return {
    peek(params) {
      return entries.get(queryKey(params))?.data;
    },
    load(params, request) {
      const key = queryKey(params);
      let entry = entries.get(key);
      if (entry?.pending) return entry.pending;
      if (entry?.expiresAt > Date.now()) return Promise.resolve(entry.data);

      if (!entry) {
        if (entries.size >= MAX_QUERIES) entries.delete(entries.keys().next().value);
        entry = {};
        entries.set(key, entry);
      }

      entry.pending = request()
        .then((data) => {
          entry.data = data;
          entry.expiresAt = Date.now() + CATALOG_TTL_MS;
          return data;
        })
        .finally(() => { entry.pending = null; });
      return entry.pending;
    },
    invalidate() {
      entries.clear();
    },
  };
}

export const categoriesCache = createCatalogCache();
export const publicProductsCache = createCatalogCache();

export async function afterCatalogChange(request, includeCategories = false) {
  const response = await request;
  publicProductsCache.invalidate();
  if (includeCategories) categoriesCache.invalidate();
  return response;
}
