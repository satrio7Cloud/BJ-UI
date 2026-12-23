import { useEffect, useState } from "react";
import type { ApiService } from "../../../../api/services";
import type { ServiceLevel } from "../types";

/**
 * State layanan & rincian biaya yang bisa disesuaikan admin.
 */
export function useServiceForm(services: ApiService[]) {
  const [selectedServiceId, setSelectedServiceId] = useState("");
  const [serviceLevel, setServiceLevel] = useState<ServiceLevel>("REGULER");

  const [isNameTransferRequired, setIsNameTransferRequired] = useState(false);
  const [samsatOrigin, setSamsatOrigin] = useState("");
  const [samsatDestination, setSamsatDestination] = useState("");

  const [taxAmount, setTaxAmount] = useState<number>(0);
  const [serviceFee, setServiceFee] = useState<number>(0);
  const [adminFee, setAdminFee] = useState<number>(0);
  const [physicalCheckFee, setPhysicalCheckFee] = useState<number>(0);
  const [expressFee, setExpressFee] = useState<number>(0);

  const selectedService = services.find((s) => s.id === selectedServiceId);

  useEffect(() => {
    if (!selectedService) {
      setServiceFee(0);
      setAdminFee(0);
      setPhysicalCheckFee(0);
      setExpressFee(0);
      return;
    }

    setServiceFee(selectedService.service_fee || 0);
    setAdminFee(selectedService.admin_fee || 0);

    const sNameLower = selectedService.service_name.toLowerCase();
    const catLower = selectedService.category.toLowerCase();
    const isMutasiOrBalikNama =
      catLower.includes("mutasi") ||
      catLower.includes("balik nama") ||
      sNameLower.includes("balik nama");

    if (isMutasiOrBalikNama) {
      setIsNameTransferRequired(true);
    }

    const checkFee =
      selectedService.physical_check_fee ||
      (isMutasiOrBalikNama || sNameLower.includes("5 tahun") ? 30000 : 0);
    setPhysicalCheckFee(checkFee);

    if (serviceLevel === "EXPRESS") {
      setExpressFee(selectedService.express_fee || 50000);
    } else {
      setExpressFee(0);
    }
  }, [selectedService, serviceLevel]);

  return {
    selectedServiceId,
    setSelectedServiceId,
    serviceLevel,
    setServiceLevel,
    isNameTransferRequired,
    setIsNameTransferRequired,
    samsatOrigin,
    setSamsatOrigin,
    samsatDestination,
    setSamsatDestination,
    taxAmount,
    setTaxAmount,
    serviceFee,
    setServiceFee,
    adminFee,
    setAdminFee,
    physicalCheckFee,
    setPhysicalCheckFee,
    expressFee,
    setExpressFee,
  };
}
