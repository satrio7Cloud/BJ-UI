import type { Dispatch, SetStateAction } from "react";
import { Clock, DollarSign, Zap } from "lucide-react";
import type { ApiService } from "../../../../api/services";
import Input from "../../../../shared/components/Input";
import Select from "../../../../shared/components/Select";
import type { ServiceLevel } from "../types";

interface ServiceSectionProps {
  services: ApiService[];
  selectedServiceId: string;
  setSelectedServiceId: Dispatch<SetStateAction<string>>;
  serviceLevel: ServiceLevel;
  setServiceLevel: Dispatch<SetStateAction<ServiceLevel>>;
  isNameTransferRequired: boolean;
  setIsNameTransferRequired: Dispatch<SetStateAction<boolean>>;
  samsatOrigin: string;
  setSamsatOrigin: Dispatch<SetStateAction<string>>;
  samsatDestination: string;
  setSamsatDestination: Dispatch<SetStateAction<string>>;
}

export default function ServiceSection({
  services,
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
}: ServiceSectionProps) {
  return (
    <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
      <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
        <DollarSign className="w-5 h-5 text-purple-600" />
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          3. Pilihan Layanan & Tingkat Kecepatan
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Jenis Layanan Biro Jasa <span className="text-rose-500">*</span>
          </label>
          <Select
            value={selectedServiceId}
            onChange={(e) => setSelectedServiceId(e.target.value)}
            tone="purple"
            required
          >
            <option value="">-- Pilih Layanan --</option>
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.service_name} (Rp{" "}
                {s.service_fee.toLocaleString("id-ID")})
              </option>
            ))}
          </Select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Tingkat Kecepatan (Service Level)
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setServiceLevel("REGULER")}
              className={`py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition-all cursor-pointer ${
                serviceLevel === "REGULER"
                  ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 shadow-sm"
                  : "bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700"
              }`}
            >
              <Clock size={13} />
              REGULER
            </button>
            <button
              type="button"
              onClick={() => setServiceLevel("EXPRESS")}
              className={`py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition-all cursor-pointer ${
                serviceLevel === "EXPRESS"
                  ? "bg-orange-500 text-white border-orange-500 shadow-sm"
                  : "bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700"
              }`}
            >
              <Zap size={13} />
              EXPRESS
            </button>
          </div>
        </div>
      </div>

      {/* Balik Nama & Samsat Fields */}
      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="nameTransferCheckboxPage"
            checked={isNameTransferRequired}
            onChange={(e) => setIsNameTransferRequired(e.target.checked)}
            className="rounded text-blue-600 focus:ring-blue-500 w-4 h-4 cursor-pointer"
          />
          <label
            htmlFor="nameTransferCheckboxPage"
            className="text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer"
          >
            Termasuk Proses Balik Nama / Mutasi Wilayah
          </label>
        </div>

        {isNameTransferRequired && (
          <div className="grid sm:grid-cols-2 gap-3 p-3.5 bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50 rounded-2xl">
            <div>
              <label className="block text-[11px] font-semibold text-amber-900 dark:text-amber-300 mb-1">
                Samsat Asal
              </label>
              <Input
                type="text"
                placeholder="Contoh: Samsat Jakarta Barat"
                value={samsatOrigin}
                onChange={(e) => setSamsatOrigin(e.target.value)}
                className="bg-white dark:bg-slate-900"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-amber-900 dark:text-amber-300 mb-1">
                Samsat Tujuan
              </label>
              <Input
                type="text"
                placeholder="Contoh: Samsat Depok"
                value={samsatDestination}
                onChange={(e) => setSamsatDestination(e.target.value)}
                className="bg-white dark:bg-slate-900"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
