import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { getShippingRates, type ShippingRate } from "../../../../api/shipping";
import { useDeliveryMethods } from "../../../../shared/hooks/useDeliveryMethods";

/**
 * State logistik & pengiriman: metode penyerahan, alamat, kode pos,
 * dan tarif kurir ekspedisi (Biteship).
 */
export function useShippingForm() {
  const { deliveryMethods } = useDeliveryMethods();

  const [pickupMethod, setPickupMethod] = useState("WALK_IN");
  const [returnMethod, setReturnMethod] = useState("WALK_IN");
  const [pickupAddress, setPickupAddress] = useState("");
  const [notes, setNotes] = useState("");

  const [postalCode, setPostalCode] = useState("");
  const [shippingRates, setShippingRates] = useState<ShippingRate[]>([]);
  const [selectedRate, setSelectedRate] = useState<ShippingRate | null>(null);
  const [isLoadingRates, setIsLoadingRates] = useState(false);
  const [ratesErrorMessage, setRatesErrorMessage] = useState<string | null>(null);
  const [deliveryFee, setDeliveryFee] = useState<number>(0);

  const selectedDeliveryMethod = deliveryMethods.find(
    (m) => m.method_code === pickupMethod,
  );
  const requiresCourier = Boolean(selectedDeliveryMethod?.requires_courier);

  // Auto-fetch ongkir resmi saat kode pos 5 digit & metode memerlukan kurir
  useEffect(() => {
    if (!requiresCourier) {
      setShippingRates([]);
      setSelectedRate(null);
      setRatesErrorMessage(null);
      if (selectedDeliveryMethod && selectedDeliveryMethod.flat_fee) {
        setDeliveryFee(selectedDeliveryMethod.flat_fee);
      } else {
        setDeliveryFee(0);
      }
      return;
    }

    const cleanPostal = postalCode.trim();
    if (cleanPostal.length === 5) {
      const fetchRates = async () => {
        setIsLoadingRates(true);
        setRatesErrorMessage(null);
        try {
          const res = await getShippingRates(cleanPostal, pickupMethod);
          const rawRates = res?.data?.rates || [];
          if (rawRates.length > 0) {
            setShippingRates(rawRates);
            const defaultRate = rawRates[0];
            setSelectedRate(defaultRate);
            setDeliveryFee(defaultRate.final_price ?? defaultRate.price ?? 0);
            toast.success("Tarif ongkir ekspedisi berhasil dihitung!");
          } else {
            setShippingRates([]);
            setSelectedRate(null);
            setRatesErrorMessage(
              "Tidak ada kurir ekspedisi yang tersedia untuk kode pos ini.",
            );
            toast.error("Tidak ada kurir yang tersedia untuk kode pos ini.");
          }
        } catch (err: unknown) {
          if (import.meta.env.DEV) console.error("Gagal menghitung ongkos kirim:", err);
          setShippingRates([]);
          setSelectedRate(null);
          const errMsg =
            (err instanceof Error && err.message) ||
            "Gagal memuat tarif ongkir. Pastikan kode pos 5 digit benar.";
          setRatesErrorMessage(errMsg);
          toast.error(errMsg);
        } finally {
          setIsLoadingRates(false);
        }
      };

      fetchRates();
    } else {
      setShippingRates([]);
      setSelectedRate(null);
    }
  }, [postalCode, requiresCourier, pickupMethod, selectedDeliveryMethod]);

  const handlePickupMethodChange = (method: string) => {
    setPickupMethod(method);
    setReturnMethod(method);
  };

  const handleRateChange = (rate: ShippingRate) => {
    setSelectedRate(rate);
    setDeliveryFee(rate.final_price ?? rate.price ?? 0);
  };

  const courierNote = useMemo(() => {
    if (!requiresCourier || !selectedRate) return "";
    return `[Ekspedisi: ${selectedRate.courier_name} (${selectedRate.courier_service_name}) - Kodepos: ${postalCode.trim()}]`;
  }, [requiresCourier, selectedRate, postalCode]);

  return {
    deliveryMethods,
    pickupMethod,
    handlePickupMethodChange,
    returnMethod,
    pickupAddress,
    setPickupAddress,
    postalCode,
    setPostalCode,
    notes,
    setNotes,
    shippingRates,
    selectedRate,
    handleRateChange,
    isLoadingRates,
    ratesErrorMessage,
    deliveryFee,
    setDeliveryFee,
    selectedDeliveryMethod,
    requiresCourier,
    courierNote,
  };
}
