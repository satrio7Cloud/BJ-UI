
import { Calculator, Car, FileText, HelpCircle } from "lucide-react";
import React from "react";
import type { ApiService } from "../../../../../api/services";
import Button from "../../../../../shared/components/Button";
import DocumentRequirementBox from "./DocumentRequirementBox";

export interface CalculatorFormData {
  pajakStnk: string;
  nopol: string;
  tahunKendaraan: string;
  nik: string;
  jenisKendaraan: "motor" | "mobil";
  serviceId: string;
}

export interface NopolParts {
  p1: string;
  p2: string;
  p3: string;
}

interface Props {
  formData: CalculatorFormData;
  setFormData: React.Dispatch<React.SetStateAction<CalculatorFormData>>;
  nopolParts: NopolParts;
  setNopolParts: React.Dispatch<React.SetStateAction<NopolParts>>;
  services: ApiService[];
  loadingServices: boolean;
  isCalculating: boolean;
  onSubmit: (e: React.FormEvent) => void;
}

export default function TaxCalculatorForm({
  formData,
  setFormData,
  nopolParts,
  setNopolParts,
  services,
  loadingServices,
  isCalculating,
  onSubmit,
}: Props) {
  const selectedService = services.find((s) => s.id === formData.serviceId);

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-[#D9A400] focus:bg-white focus:ring-4 focus:ring-[#F4B817]/15";

  const labelClass =
    "mb-2 block text-xs font-extrabold uppercase tracking-wider text-[#092D4B]";

  return (
    <div className="relative rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:rounded-3xl sm:p-8">

      {/* Form Header */}
      <div className="mb-6 flex items-center justify-between border-b border-slate-100 pb-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF5D8] text-[#092D4B]">
            <FileText className="h-5 w-5" />
          </div>

          <div>
            <h3 className="text-base font-extrabold text-[#092D4B] sm:text-lg">
              Estimasi Pajak Kendaraan
            </h3>
            <p className="mt-1 text-[11px] text-slate-500 sm:text-xs">
              Masukkan nilai sesuai lembar pajak STNK Anda
            </p>
          </div>
        </div>

        <span className="hidden rounded-full border border-[#F4B817]/40 bg-[#FFF8DF] px-3 py-1.5 text-xs font-bold text-[#092D4B] sm:inline-flex">
          Estimasi Biaya
        </span>
      </div>

      <form onSubmit={onSubmit} className="space-y-6">

        {/* Jenis Kendaraan */}
        <div>
          <label className={labelClass}>Jenis Kendaraan</label>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() =>
                setFormData((prev) => ({
                  ...prev,
                  jenisKendaraan: "motor",
                  serviceId: "",
                }))
              }
              className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-4 text-sm font-bold transition-all duration-200 sm:rounded-2xl ${
                formData.jenisKendaraan === "motor"
                  ? "border-[#092D4B] bg-[#092D4B] text-white shadow-lg shadow-[#092D4B]/15"
                  : "border-slate-200 bg-slate-50 text-slate-600 hover:border-[#D9A400] hover:bg-[#FFFDF5]"
              }`}
            >
              <Car className="h-4 w-4" />
              Sepeda Motor
            </button>

            <button
              type="button"
              onClick={() =>
                setFormData((prev) => ({
                  ...prev,
                  jenisKendaraan: "mobil",
                  serviceId: "",
                }))
              }
              className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-4 text-sm font-bold transition-all duration-200 sm:rounded-2xl ${
                formData.jenisKendaraan === "mobil"
                  ? "border-[#092D4B] bg-[#092D4B] text-white shadow-lg shadow-[#092D4B]/15"
                  : "border-slate-200 bg-slate-50 text-slate-600 hover:border-[#D9A400] hover:bg-[#FFFDF5]"
              }`}
            >
              <Car className="h-4 w-4" />
              Mobil / Roda 4
            </button>
          </div>
        </div>

        {/* Tipe Layanan */}
        <div>
          <label className={labelClass}>Tipe Pengurusan Pajak</label>

          {loadingServices ? (
            <div className="grid animate-pulse grid-cols-2 gap-2">
              <div className="h-12 rounded-xl bg-slate-200" />
              <div className="h-12 rounded-xl bg-slate-200" />
              <div className="h-12 rounded-xl bg-slate-200" />
              <div className="h-12 rounded-xl bg-slate-200" />
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              {services
                .filter((s) => {
                  const name = s.service_name.toLowerCase();

                  if (formData.jenisKendaraan === "mobil") {
                    return !name.includes("motor");
                  } else {
                    return !name.includes("mobil");
                  }
                })
                .map((s) => {
                  const cleanLabel = s.service_name
                    .replace(/Mobil/gi, "")
                    .replace(/Motor/gi, "")
                    .replace(/\(MOTOR & MOBIL\)/gi, "")
                    .trim();

                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() =>
                        setFormData((prev) => ({
                          ...prev,
                          serviceId: s.id,
                        }))
                      }
                      className={`flex min-h-12 cursor-pointer items-center rounded-xl border px-3 py-3 text-left text-xs font-bold leading-tight transition-all duration-200 ${
                        formData.serviceId === s.id
                          ? "border-[#092D4B] bg-[#092D4B] text-white shadow-md shadow-[#092D4B]/10"
                          : "border-slate-200 bg-slate-50 text-slate-600 hover:border-[#D9A400] hover:bg-[#FFFDF5] hover:text-[#092D4B]"
                      }`}
                    >
                      {cleanLabel}
                    </button>
                  );
                })}
            </div>
          )}
        </div>

        {/* Persyaratan Dokumen */}
        <DocumentRequirementBox selectedService={selectedService} />

        {/* Harga Pajak STNK */}
        <div className="space-y-3 rounded-2xl border border-[#F4B817]/40 bg-[#FFFDF5] p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <label className="text-xs font-extrabold uppercase tracking-wide text-[#092D4B]">
              Harga Pajak Tahunan di STNK (PKB Pokok) *
            </label>

            <div className="group relative shrink-0 cursor-pointer">
              <HelpCircle className="h-4 w-4 text-[#B88700]" />

              <div className="pointer-events-none absolute bottom-full right-0 z-30 mb-2 w-64 rounded-xl bg-[#092D4B] p-3 text-xs text-white opacity-0 shadow-xl transition-opacity group-hover:opacity-100">
                Lihat di lembar Pajak STNK pada kolom <b>PKB Pokok</b> (biasanya
                di sisi kanan atas lembar STNK).
              </div>
            </div>
          </div>

          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-sm font-extrabold text-[#092D4B]">
              Rp
            </span>

            <input
              type="text"
              placeholder="Contoh: 350.000"
              value={formData.pajakStnk}
              onChange={(e) => {
                const raw = e.target.value.replace(/\D/g, "");
                const formatted = raw
                  ? parseInt(raw, 10).toLocaleString("id-ID")
                  : "";

                setFormData((prev) => ({
                  ...prev,
                  pajakStnk: formatted,
                }));
              }}
              className="w-full rounded-xl border border-[#F4B817]/60 bg-white py-4 pl-12 pr-4 text-lg font-extrabold text-[#092D4B] outline-none transition-all placeholder:text-slate-400 focus:border-[#D9A400] focus:ring-4 focus:ring-[#F4B817]/15"
            />
          </div>
        </div>

        {/* Nomor Polisi dan Tahun Kendaraan */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label className={labelClass}>Nomor Polisi (Nopol) *</label>

            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="B"
                value={nopolParts.p1}
                maxLength={2}
                onChange={(e) => {
                  const val = e.target.value
                    .replace(/[^A-Za-z]/g, "")
                    .toUpperCase();

                  const newParts = { ...nopolParts, p1: val };
                  setNopolParts(newParts);

                  setFormData((prev) => ({
                    ...prev,
                    nopol: `${newParts.p1} ${newParts.p2} ${newParts.p3}`
                      .trim()
                      .replace(/\s+/g, " "),
                  }));
                }}
                className="w-14 rounded-xl border border-slate-200 bg-slate-50 px-2 py-3 text-center text-sm font-bold uppercase text-slate-800 outline-none transition-all focus:border-[#D9A400] focus:bg-white focus:ring-4 focus:ring-[#F4B817]/15 sm:w-16"
              />

              <span className="font-bold text-slate-300">-</span>

              <input
                type="text"
                placeholder="1234"
                value={nopolParts.p2}
                maxLength={4}
                onChange={(e) => {
                  const val = e.target.value.replace(/[^0-9]/g, "");
                  const newParts = { ...nopolParts, p2: val };
                  setNopolParts(newParts);

                  setFormData((prev) => ({
                    ...prev,
                    nopol: `${newParts.p1} ${newParts.p2} ${newParts.p3}`
                      .trim()
                      .replace(/\s+/g, " "),
                  }));
                }}
                className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-2 py-3 text-center text-sm font-bold uppercase tracking-widest text-slate-800 outline-none transition-all focus:border-[#D9A400] focus:bg-white focus:ring-4 focus:ring-[#F4B817]/15"
              />

              <span className="font-bold text-slate-300">-</span>

              <input
                type="text"
                placeholder="ABC"
                value={nopolParts.p3}
                maxLength={3}
                onChange={(e) => {
                  const val = e.target.value
                    .replace(/[^A-Za-z]/g, "")
                    .toUpperCase();

                  const newParts = { ...nopolParts, p3: val };
                  setNopolParts(newParts);

                  setFormData((prev) => ({
                    ...prev,
                    nopol: `${newParts.p1} ${newParts.p2} ${newParts.p3}`
                      .trim()
                      .replace(/\s+/g, " "),
                  }));
                }}
                className="w-16 rounded-xl border border-slate-200 bg-slate-50 px-2 py-3 text-center text-sm font-bold uppercase text-slate-800 outline-none transition-all focus:border-[#D9A400] focus:bg-white focus:ring-4 focus:ring-[#F4B817]/15 sm:w-20"
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Tahun Kendaraan *</label>

            <select
              value={formData.tahunKendaraan}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  tahunKendaraan: e.target.value,
                }))
              }
              className={`${inputClass} cursor-pointer`}
            >
              <option value="" disabled>
                Pilih Tahun
              </option>

              {Array.from(
                { length: new Date().getFullYear() - 1989 },
                (_, i) => new Date().getFullYear() - i,
              ).map((year) => (
                <option key={year} value={year.toString()}>
                  {year}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* NIK */}
        <div className="space-y-4 border-t border-slate-100 pt-5">
          <div>
            <label className={labelClass}>NIK / Nomor KTP Pemilik *</label>

            <input
              type="text"
              maxLength={16}
              placeholder="16 Digit NIK KTP"
              value={formData.nik}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, "").slice(0, 16);

                setFormData((prev) => ({
                  ...prev,
                  nik: val,
                }));
              }}
              className={`${inputClass} font-mono`}
            />

            <p className="mt-2 text-[11px] text-slate-400">
              Masukkan 16 digit NIK sesuai KTP pemilik kendaraan.
            </p>
          </div>
        </div>

        {/* Submit */}
        <Button
          type="submit"
          variant="primary"
          size="full"
          isLoading={isCalculating}
          className="mt-4 cursor-pointer bg-[#092D4B] text-base font-bold text-white shadow-lg shadow-[#092D4B]/20 transition-all hover:bg-[#12466D] active:scale-[0.99]"
        >
          <Calculator className="h-5 w-5" />
          Hitung Estimasi Biaya Pajak
        </Button>
      </form>
    </div>
  );
}