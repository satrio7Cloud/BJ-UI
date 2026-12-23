import { useEffect, useState } from "react";
import { getCustomers, type Customer } from "../../../../api/customer";
import { getServices, type ApiService } from "../../../../api/services";
import { getModels, type VehicleModel } from "../../../../api/vehicle";

export function useMasterData() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [services, setServices] = useState<ApiService[]>([]);
  const [models, setModels] = useState<VehicleModel[]>([]);
  const [isLoadingInitial, setIsLoadingInitial] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setIsLoadingInitial(true);
      try {
        const [custRes, srvRes, mdlRes] = await Promise.all([
          getCustomers().catch(() => ({ data: [] })),
          getServices().catch(() => ({ data: [] })),
          getModels().catch(() => ({ data: [] })),
        ]);

        if (custRes?.data) setCustomers(custRes.data);
        if (srvRes?.data) setServices(srvRes.data);
        if (mdlRes?.data) setModels(mdlRes.data);
      } catch (err) {
        if (import.meta.env.DEV) console.error("Gagal memuat master data admin order:", err);
      } finally {
        setIsLoadingInitial(false);
      }
    };

    loadData();
  }, []);

  return { customers, services, models, isLoadingInitial };
}
