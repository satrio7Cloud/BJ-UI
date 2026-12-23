import type { Dispatch, SetStateAction } from "react";
import { Car, Loader2 } from "lucide-react";
import type { CustomerVehicle } from "../../../../api/customerVehicle";
import type { VehicleModel } from "../../../../api/vehicle";
import Select from "../../../../shared/components/Select";
import type { NewVehicleForm, PlateNumberInputState } from "../types";
import PlateNumberField from "./PlateNumberField";

interface VehicleSectionProps {
  isNewCustomer: boolean;
  isNewVehicle: boolean;
  onSelectGarage: () => void;
  onSelectNewVehicle: () => void;
  isLoadingVehicles: boolean;
  vehicles: CustomerVehicle[];
  models: VehicleModel[];
  selectedVehicleId: string;
  onVehicleChange: (value: string) => void;
  newVehicleData: NewVehicleForm;
  setNewVehicleData: Dispatch<SetStateAction<NewVehicleForm>>;
  plate: PlateNumberInputState;
  currentYear: number;
  availableYears: number[];
}

export default function VehicleSection({
  isNewCustomer,
  isNewVehicle,
  onSelectGarage,
  onSelectNewVehicle,
  isLoadingVehicles,
  vehicles,
  models,
  selectedVehicleId,
  onVehicleChange,
  newVehicleData,
  setNewVehicleData,
  plate,
  currentYear,
  availableYears,
}: VehicleSectionProps) {
  return (
    <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <Car className="w-5 h-5 text-emerald-600" />
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            2. Data Kendaraan
          </h2>
        </div>

        {!isNewCustomer && vehicles.length > 0 && (
          <div className="flex rounded-xl bg-slate-100 dark:bg-slate-800 p-0.5 text-xs font-semibold">
            <button
              type="button"
              onClick={onSelectGarage}
              className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                !isNewVehicle
                  ? "bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 shadow-xs"
                  : "text-slate-600 dark:text-slate-400"
              }`}
            >
              Garasi Pelanggan ({vehicles.length})
            </button>
            <button
              type="button"
              onClick={onSelectNewVehicle}
              className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                isNewVehicle
                  ? "bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 shadow-xs"
                  : "text-slate-600 dark:text-slate-400"
              }`}
            >
              + Kendaraan Baru
            </button>
          </div>
        )}
      </div>

      {isLoadingVehicles ? (
        <div className="py-6 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
          <Loader2 className="w-4 h-4 animate-spin text-emerald-600" />
          <span>Memuat garasi kendaraan pelanggan...</span>
        </div>
      ) : !isNewVehicle && vehicles.length > 0 ? (
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Pilih Kendaraan <span className="text-rose-500">*</span>
          </label>
          <Select
            value={selectedVehicleId}
            onChange={(e) => onVehicleChange(e.target.value)}
            tone="emerald"
            required
          >
            <option value="">-- Pilih Kendaraan Terdaftar --</option>
            {vehicles.map((v) => {
              const modelInfo = models.find((m) => m.id === v.model_id);
              const modelLabel =
                v.brand_name && v.model_name
                  ? `${v.brand_name} ${v.model_name}`
                  : modelInfo
                    ? `${modelInfo.brand_name ? modelInfo.brand_name + " " : ""}${modelInfo.model_name}`
                    : "Kendaraan";

              return (
                <option key={v.id} value={v.id}>
                  {v.plate_number} - {modelLabel} ({v.year})
                </option>
              );
            })}
          </Select>
        </div>
      ) : (
        <div className="space-y-4">
          <PlateNumberField plate={plate} required={isNewVehicle} />

          <div className="grid sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Model Kendaraan <span className="text-rose-500">*</span>
              </label>
              <Select
                value={newVehicleData.model_id}
                onChange={(e) =>
                  setNewVehicleData((prev) => ({
                    ...prev,
                    model_id: e.target.value,
                  }))
                }
                tone="emerald"
                required={isNewVehicle}
              >
                <option value="">-- Pilih Merk & Model Kendaraan --</option>
                {models.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.brand_name} - {m.model_name} ({m.vehicle_type})
                  </option>
                ))}
              </Select>
              <p className="text-[11px] text-slate-400 mt-1">
                Pilih merk, model, dan tipe kendaraan yang sesuai
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Tahun Pembuatan <span className="text-rose-500">*</span>
              </label>
              <Select
                value={newVehicleData.year}
                onChange={(e) =>
                  setNewVehicleData((prev) => ({
                    ...prev,
                    year: e.target.value,
                  }))
                }
                tone="emerald"
                className="font-semibold cursor-pointer"
                required={isNewVehicle}
              >
                <option value="">-- Pilih Tahun --</option>
                {availableYears.map((yr) => (
                  <option key={yr} value={yr}>
                    {yr}
                  </option>
                ))}
              </Select>
              <p className="text-[11px] text-slate-400 mt-1">
                Rentang: 1970 - {currentYear + 1}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
