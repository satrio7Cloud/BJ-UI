import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { createCustomer } from "../../../../api/customer";
import { createCustomerVehicle } from "../../../../api/customerVehicle";
import { generateInvoiceApi } from "../../../../api/invoice";
import { createOrderAdminApi } from "../../../../api/order";
import type { DeliveryMethod } from "../../../../types/deliveryMethod";
import type {
  NewCustomerForm,
  NewVehicleForm,
  PlateParts,
  ServiceLevel,
} from "../types";

interface CreateOrderSubmitParams {
  selectedServiceId: string;
  selectedCustomerId: string;
  isNewCustomer: boolean;
  newCustomerData: NewCustomerForm;
  selectedVehicleId: string;
  isNewVehicle: boolean;
  plateParts: PlateParts;
  newVehicleData: NewVehicleForm;
  currentYear: number;
  selectedDeliveryMethod?: DeliveryMethod;
  requiresCourier: boolean;
  selectedRate: { courier_name: string; courier_service_name: string } | null;
  postalCode: string;
  pickupAddress: string;
  pickupMethod: string;
  returnMethod: string;
  notes: string;
  serviceLevel: ServiceLevel;
  taxAmount: number;
  serviceFee: number;
  adminFee: number;
  physicalCheckFee: number;
  deliveryFee: number;
  expressFee: number;
  isNameTransferRequired: boolean;
  samsatOrigin: string;
  samsatDestination: string;
  courierNote: string;
}

export function useCreateOrderSubmit(params: CreateOrderSubmitParams) {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!params.selectedServiceId) {
      toast.error("Silakan pilih jenis layanan.");
      return;
    }

    setIsSubmitting(true);

    try {
      let finalCustomerId = params.selectedCustomerId;

      // 1. Buat customer baru jika dipilih
      if (params.isNewCustomer) {
        if (!params.newCustomerData.fullname.trim()) {
          throw new Error("Nama lengkap pelanggan wajib diisi.");
        }
        if (!params.newCustomerData.phone_number.trim()) {
          throw new Error("Nomor WhatsApp pelanggan wajib diisi.");
        }

        const createdCust = await createCustomer({
          fullname: params.newCustomerData.fullname.trim(),
          phone_number: params.newCustomerData.phone_number.trim(),
          nik: params.newCustomerData.nik.trim() || undefined,
          email: params.newCustomerData.email.trim() || undefined,
          address: params.newCustomerData.address.trim() || undefined,
        });

        finalCustomerId = createdCust.data?.id || "";
        if (!finalCustomerId) {
          throw new Error("Gagal mendaftarkan data pelanggan baru.");
        }
      }

      if (!finalCustomerId) {
        throw new Error("Silakan pilih atau daftarkan pelanggan.");
      }

      // 2. Buat kendaraan baru jika dipilih
      let finalVehicleId = params.selectedVehicleId;
      if (params.isNewVehicle) {
        if (
          !params.plateParts.p1.trim() ||
          !params.plateParts.p2.trim() ||
          !params.plateParts.p3.trim()
        ) {
          throw new Error(
            "Harap lengkapi semua kotak nomor plat kendaraan (Kode Wilayah, Angka, dan Seri Belakang). Contoh: B 1234 ABC.",
          );
        }
        const cleanPlate =
          `${params.plateParts.p1.trim()} ${params.plateParts.p2.trim()} ${params.plateParts.p3.trim()}`.toUpperCase();
        if (!/^[A-Z]{1,2}\s[0-9]{1,4}\s[A-Z]{1,3}$/.test(cleanPlate)) {
          throw new Error("Format plat nomor tidak valid. Contoh: B 1234 ABC.");
        }
        if (!params.newVehicleData.model_id) {
          throw new Error("Model kendaraan wajib dipilih.");
        }

        const yearInt = parseInt(params.newVehicleData.year, 10);
        const maxYear = params.currentYear + 1;
        if (!params.newVehicleData.year || isNaN(yearInt)) {
          throw new Error("Tahun pembuatan kendaraan wajib dipilih.");
        }
        if (yearInt < 1970 || yearInt > maxYear) {
          throw new Error(
            `Tahun pembuatan harus berada di antara tahun 1970 dan ${maxYear}.`,
          );
        }

        const createdVeh = await createCustomerVehicle({
          customer_id: finalCustomerId,
          model_id: params.newVehicleData.model_id,
          plate_number: cleanPlate,
          year: yearInt,
        });

        finalVehicleId = createdVeh.data?.id || "";
        if (!finalVehicleId) {
          throw new Error("Gagal mendaftarkan data kendaraan baru.");
        }
      }

      if (!finalVehicleId) {
        throw new Error("Silakan pilih atau daftarkan kendaraan.");
      }

      // 3. Panggil API create order admin
      let finalNotes = params.notes.trim();
      if (params.requiresCourier && params.selectedRate) {
        finalNotes = finalNotes
          ? `${finalNotes} ${params.courierNote}`
          : params.courierNote;
      }

      const formattedPickupAddress =
        params.pickupMethod === "WALK_IN"
          ? "DATANG_LANGSUNG_KE_KANTOR"
          : params.pickupAddress.trim()
            ? params.postalCode.trim()
              ? `${params.pickupAddress.trim()}, Kodepos: ${params.postalCode.trim()}`
              : params.pickupAddress.trim()
            : params.postalCode.trim()
              ? `Kodepos: ${params.postalCode.trim()}`
              : undefined;

      const createdOrderRes = await createOrderAdminApi({
        customer_id: finalCustomerId,
        vehicle_id: finalVehicleId,
        service_id: params.selectedServiceId,
        service_level: params.serviceLevel,
        pickup_method: params.pickupMethod,
        return_method: params.returnMethod,
        pickup_address: formattedPickupAddress,
        tax_amount: params.taxAmount,
        service_fee: params.serviceFee,
        admin_fee: params.adminFee,
        physical_check_fee: params.physicalCheckFee,
        delivery_fee: params.deliveryFee,
        express_fee: params.expressFee,
        is_name_transfer_required: params.isNameTransferRequired,
        samsat_origin: params.isNameTransferRequired
          ? params.samsatOrigin.trim() || undefined
          : undefined,
        samsat_destination: params.isNameTransferRequired
          ? params.samsatDestination.trim() || undefined
          : undefined,
        notes:
          finalNotes ||
          (params.pickupMethod === "WALK_IN"
            ? "[Metode: Datang Langsung ke Kantor]"
            : `[Metode: ${params.selectedDeliveryMethod?.method_name || params.pickupMethod}]`),
      });

      const newOrderId = createdOrderRes?.data?.id;
      const paymentAccessToken =
        createdOrderRes?.data?.payment_access_token ?? "";
      if (newOrderId) {
        try {
          await generateInvoiceApi(newOrderId, paymentAccessToken);
        } catch (invErr) {
          if (import.meta.env.DEV)
            console.warn("Gagal auto-generate invoice saat admin order:", invErr);
        }
      }

      toast.success("Pesanan berhasil dibuat oleh Admin!");
      window.dispatchEvent(new CustomEvent("orderUpdated"));
      navigate("/dashboard");
    } catch (err: unknown) {
      if (import.meta.env.DEV) console.error("Gagal membuat pesanan admin:", err);
      toast.error(err instanceof Error ? err.message : "Terjadi kesalahan saat membuat pesanan.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return { isSubmitting, handleSubmit };
}
