import { getServices, type ApiService } from "../../../../../api/services";

let servicesCache: ApiService[] | null = null;
let servicesPromise: Promise<ApiService[]> | null = null;

export const getCachedCalculatorServices = (): ApiService[] | null =>
  servicesCache;

export const loadCalculatorServices = (): Promise<ApiService[]> => {
  if (servicesCache) return Promise.resolve(servicesCache);

  if (!servicesPromise) {
    servicesPromise = getServices()
      .then((res) => {
        const data = res.data || [];
        servicesCache = data;
        return data;
      })
      .catch((error) => {
        servicesPromise = null;
        throw error;
      });
  }

  return servicesPromise;
};

export const preloadTaxCalculatorServices = (): Promise<ApiService[]> =>
  loadCalculatorServices().catch(() => []);
