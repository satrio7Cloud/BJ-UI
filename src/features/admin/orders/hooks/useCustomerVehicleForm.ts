import { useEffect, useMemo, useState, type Dispatch, type SetStateAction } from "react";
import { getCustomerVehicles, type CustomerVehicle } from "../../../../api/customerVehicle";
import type { Customer } from "../../../../api/customer";
import type { NewCustomerForm, NewVehicleForm } from "../types";

/**
 * State pemilihan/pendaftaran pelanggan dan kendaraan, termasuk autofill
 * alamat pelanggan ke form pengiriman.
 */
export function useCustomerVehicleForm(
  customers: Customer[],
  setPickupAddress: Dispatch<SetStateAction<string>>,
  setPostalCode: Dispatch<SetStateAction<string>>,
) {
  const [isNewCustomer, setIsNewCustomer] = useState(false);
  const [selectedCustomerId, setSelectedCustomerId] = useState("");
  const [customerSearchQuery, setCustomerSearchQuery] = useState("");
  const [newCustomerData, setNewCustomerData] = useState<NewCustomerForm>({
    fullname: "",
    phone_number: "",
    nik: "",
    email: "",
    address: "",
  });

  const [isNewVehicle, setIsNewVehicle] = useState(false);
  const [selectedVehicleId, setSelectedVehicleId] = useState("");
  const [vehicles, setVehicles] = useState<CustomerVehicle[]>([]);
  const [isLoadingVehicles, setIsLoadingVehicles] = useState(false);
  const [newVehicleData, setNewVehicleData] = useState<NewVehicleForm>({
    model_id: "",
    year: new Date().getFullYear().toString(),
  });

  const currentYear = new Date().getFullYear();
  const availableYears = useMemo(() => {
    const years: number[] = [];
    for (let y = currentYear + 1; y >= 1970; y--) {
      years.push(y);
    }
    return years;
  }, [currentYear]);

  // Muat kendaraan & autofill alamat saat pelanggan terpilih berubah
  useEffect(() => {
    if (!selectedCustomerId || isNewCustomer) {
      setVehicles([]);
      setSelectedVehicleId("");
      return;
    }

    const chosenCust = customers.find((c) => c.id === selectedCustomerId);
    if (chosenCust?.address) {
      setPickupAddress((prev) => prev || chosenCust.address || "");
      const matchedPostal = chosenCust.address.match(/\b\d{5}\b/);
      if (matchedPostal) {
        setPostalCode((prev) => prev || matchedPostal[0]);
      }
    }

    const loadVehicles = async () => {
      setIsLoadingVehicles(true);
      try {
        const res = await getCustomerVehicles(selectedCustomerId);
        const list = res?.data || [];
        setVehicles(list);
        if (list.length > 0) {
          setSelectedVehicleId(list[0].id);
          setIsNewVehicle(false);
        } else {
          setIsNewVehicle(true);
          setSelectedVehicleId("");
        }
      } catch (err) {
        if (import.meta.env.DEV) console.error("Gagal memuat kendaraan customer:", err);
        setVehicles([]);
        setIsNewVehicle(true);
      } finally {
        setIsLoadingVehicles(false);
      }
    };

    loadVehicles();
  }, [selectedCustomerId, isNewCustomer, customers, setPickupAddress, setPostalCode]);

  const filteredCustomers = useMemo(() => {
    const q = customerSearchQuery.toLowerCase().trim();
    if (!q) return customers;
    return customers.filter(
      (c) =>
        c.fullname?.toLowerCase().includes(q) ||
        c.phone_number?.toLowerCase().includes(q) ||
        c.nik?.toLowerCase().includes(q),
    );
  }, [customers, customerSearchQuery]);

  const handleSelectNewCustomer = () => {
    setIsNewCustomer(true);
    setIsNewVehicle(true);
  };

  const handleSelectExistingCustomer = () => {
    setIsNewCustomer(false);
  };

  return {
    isNewCustomer,
    setIsNewCustomer,
    handleSelectNewCustomer,
    handleSelectExistingCustomer,
    selectedCustomerId,
    setSelectedCustomerId,
    customerSearchQuery,
    setCustomerSearchQuery,
    newCustomerData,
    setNewCustomerData,
    filteredCustomers,
    isNewVehicle,
    setIsNewVehicle,
    selectedVehicleId,
    setSelectedVehicleId,
    vehicles,
    isLoadingVehicles,
    newVehicleData,
    setNewVehicleData,
    currentYear,
    availableYears,
  };
}
