import {
  AlertCircle,
  Check,
  Loader2,
  Package,
  Truck,
} from "lucide-react";
import type { ShippingRate } from "../../../../api/shipping";
import Input from "../../../../shared/components/Input";
import Select from "../../../../shared/components/Select";
import type { DeliveryMethod } from "../../../../types/deliveryMethod";

interface ShippingSectionProps {
  deliveryMethods: DeliveryMethod[];
  pickupMethod: string;
  onPickupMethodChange: (value: string) => void;
  selectedDeliveryMethod?: DeliveryMethod;
  requiresCourier: boolean;
  postalCode: string;
  onPostalCodeChange: (value: string) => void;
  isLoadingRates: boolean;
  pickupAddress: string;
  onPickupAddressChange: (value: string) => void;
  shippingRates: ShippingRate[];
  selectedRate: ShippingRate | null;
  onRateChange: (rate: ShippingRate) => void;
  ratesErrorMessage: string | null;
  notes: string;
  onNotesChange: (value: string) => void;
}

export default function ShippingSection({
  deliveryMethods,
  pickupMethod,
  onPickupMethodChange,
  selectedDeliveryMethod,
  requiresCourier,
  postalCode,
  onPostalCodeChange,
  isLoadingRates,
  pickupAddress,
  onPickupAddressChange,
  shippingRates,
  selectedRate,
  onRateChange,
  ratesErrorMessage,
  notes,
  onNotesChange,
}: ShippingSectionProps) {
  return (
    <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <Truck className="w-5 h-5 text-blue-600" />
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            4. Logistik & Pengiriman
          </h2>
        </div>
        {requiresCourier && (
          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800 flex items-center gap-1">
            <Package className="w-3.5 h-3.5" />
            Kurir Ekspedisi Aktif
          </span>
        )}
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {/* Metode Penyerahan Dokumen */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Metode Penyerahan Dokumen
          </label>
          <Select
            value={pickupMethod}
            onChange={(e) => onPickupMethodChange(e.target.value)}
          >
            {deliveryMethods.map((m) => (
              <option key={m.id} value={m.method_code}>
                {m.method_name}{" "}
                {m.requires_courier ? "(Perlu Kurir Ekspedisi)" : ""}
              </option>
            ))}
          </Select>
          <p className="text-[11px] text-slate-400 mt-1">
            {selectedDeliveryMethod?.description ||
              "Pilih skenario penyerahan berkas fisik"}
          </p>
        </div>

        {/* Kode Pos Tujuan */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Kode Pos Tujuan{" "}
            {requiresCourier && <span className="text-rose-500">*</span>}
          </label>
          <div className="relative">
            <Input
              type="text"
              placeholder="Contoh: 12345"
              maxLength={5}
              value={postalCode}
              onChange={(e) =>
                onPostalCodeChange(
                  e.target.value.replace(/[^0-9]/g, "").slice(0, 5),
                )
              }
              disabled={!requiresCourier}
              className="font-mono font-bold tracking-wider"
            />
            {isLoadingRates && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5 text-xs text-blue-600 font-medium">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Cek tarif...</span>
              </div>
            )}
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            {requiresCourier
              ? "Ketik 5 digit angka kode pos untuk hitung ongkir otomatis"
              : "Hanya aktif jika metode memerlukan kurir ekspedisi"}
          </p>
        </div>

        {/* Alamat Penjemputan / Pengantaran */}
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Alamat Penjemputan / Pengantaran
          </label>
          <Input
            type="text"
            placeholder={
              pickupMethod === "WALK_IN"
                ? "Datang Langsung ke Kantor"
                : "Contoh: Jl. Sudirman No. 45, RT 01/RW 02, Menteng, Jakarta Pusat"
            }
            disabled={pickupMethod === "WALK_IN"}
            value={pickupAddress}
            onChange={(e) => onPickupAddressChange(e.target.value)}
          />
        </div>

        {/* Box Pilihan Kurir & Tarif Layanan Ekspedisi (Biteship) */}
        {requiresCourier && (
          <div className="sm:col-span-2 p-4 rounded-2xl bg-blue-50/60 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/50 space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                <Package className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                Pilihan Kurir & Tarif Layanan Ekspedisi (Biteship)
              </label>
              {selectedRate && (
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  Rp{" "}
                  {(
                    selectedRate.final_price ??
                    selectedRate.price ??
                    0
                  ).toLocaleString("id-ID")}
                </span>
              )}
            </div>

            {postalCode.length !== 5 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400 italic">
                Silakan masukkan 5 digit Kode Pos Tujuan di atas untuk memuat
                pilihan kurir dan tarif ongkir resmi.
              </p>
            ) : isLoadingRates ? (
              <div className="flex items-center gap-2 text-xs text-blue-600 dark:text-blue-400 py-2 font-medium">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>
                  Menghubungi layanan ekspedisi untuk mengecek tarif ongkir...
                </span>
              </div>
            ) : ratesErrorMessage ? (
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-700 dark:text-amber-300">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{ratesErrorMessage}</span>
              </div>
            ) : shippingRates.length > 0 ? (
              <div className="space-y-2">
                <select
                  value={
                    selectedRate
                      ? `${selectedRate.courier_code}-${selectedRate.courier_service_code}`
                      : ""
                  }
                  onChange={(e) => {
                    const found = shippingRates.find(
                      (r) =>
                        `${r.courier_code}-${r.courier_service_code}` ===
                        e.target.value,
                    );
                    if (found) onRateChange(found);
                  }}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm font-semibold rounded-xl bg-white dark:bg-slate-800 border border-blue-200 dark:border-blue-800 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500/20"
                >
                  {shippingRates.map((r) => {
                    const price = r.final_price ?? r.price ?? 0;
                    return (
                      <option
                        key={`${r.courier_code}-${r.courier_service_code}`}
                        value={`${r.courier_code}-${r.courier_service_code}`}
                      >
                        {r.courier_name} - {r.courier_service_name} (Rp{" "}
                        {price.toLocaleString("id-ID")}) | Estimasi:{" "}
                        {r.duration_range} {r.duration_unit}
                      </option>
                    );
                  })}
                </select>
                {selectedRate && (
                  <p className="text-[11px] text-blue-600 dark:text-blue-400 flex items-center gap-1 font-medium">
                    <Check className="w-3.5 h-3.5" />
                    Tarif terpilih otomatis diterapkan ke rincian pembayaran:{" "}
                    <b>
                      Rp{" "}
                      {(
                        selectedRate.final_price ??
                        selectedRate.price ??
                        0
                      ).toLocaleString("id-ID")}
                    </b>
                  </p>
                )}
              </div>
            ) : null}
          </div>
        )}

        {/* Catatan Khusus */}
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Catatan Khusus Petugas (Notes)
          </label>
          <textarea
            rows={2}
            placeholder="Contoh: Berkas asli dititipkan ke resepsionis / Pelanggan minta diprioritaskan selesai hari ini"
            value={notes}
            onChange={(e) => onNotesChange(e.target.value)}
            className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white outline-none"
          />
        </div>
      </div>
    </div>
  );
}
