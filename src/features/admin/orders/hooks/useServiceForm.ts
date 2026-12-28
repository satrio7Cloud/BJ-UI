import {
  useCallback,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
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

  const applyServiceDefaults = useCallback(
    (service: ApiService | undefined, level: ServiceLevel) => {
      if (!service) {
        setServiceFee(0);
        setAdminFee(0);
        setPhysicalCheckFee(0);
        setExpressFee(0);
        return;
      }

      setServiceFee(service.service_fee || 0);
      setAdminFee(service.admin_fee || 0);

      const sNameLower = service.service_name.toLowerCase();
      const catLower = service.category.toLowerCase();
      const isMutasiOrBalikNama =
        catLower.includes("mutasi") ||
        catLower.includes("balik nama") ||
        sNameLower.includes("balik nama");

      if (isMutasiOrBalikNama) {
        setIsNameTransferRequired(true);
      }

      const checkFee =
        service.physical_check_fee ||
        (isMutasiOrBalikNama || sNameLower.includes("5 tahun") ? 30000 : 0);
      setPhysicalCheckFee(checkFee);

      if (level === "EXPRESS") {
        setExpressFee(service.express_fee || 50000);
      } else {
        setExpressFee(0);
      }
    },
    [],
  );

  const handleSelectService: Dispatch<SetStateAction<string>> = (value) => {
    const nextId =
      typeof value === "function" ? value(selectedServiceId) : value;
    setSelectedServiceId(nextId);
    applyServiceDefaults(
      services.find((s) => s.id === nextId),
      serviceLevel,
    );
  };

  const handleServiceLevelChange: Dispatch<SetStateAction<ServiceLevel>> = (
    value,
  ) => {
    const nextLevel =
      typeof value === "function" ? value(serviceLevel) : value;
    setServiceLevel(nextLevel);
    applyServiceDefaults(selectedService, nextLevel);
  };

  return {
    selectedServiceId,
    setSelectedServiceId: handleSelectService,
    serviceLevel,
    setServiceLevel: handleServiceLevelChange,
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
