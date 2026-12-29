
import { Bike, Calculator, Car, CarFront, CheckCircle2, FileText, HelpCircle, IdCard } from "lucide-react";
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
  compact?: boolean;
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
  compact = false,
}: Props) {
  const selectedService = services.find((s) => s.id === formData.serviceId);

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-[#D9A400] focus:bg-white focus:ring-4 focus:ring-[#F4B817]/15";

  const labelClass = compact
    ? "mb-2 block text-[11px] font-extrabold tracking-wide text-[#173A56]"
    : "mb-2 block text-xs font-extrabold uppercase tracking-wider text-[#092D4B]";

  return (
    <div className={compact ? "relative rounded-[22px] border border-slate-200 bg-[#F5F7FA] p-3 shadow-inner sm:rounded-[26px] sm:p-5 lg:p-6" : "relative rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:rounded-3xl sm:p-8"}>

      {/* Form Header */}
      <div className={`mb-4 flex items-center justify-between gap-3 border-b pb-3 sm:mb-5 sm:pb-4 ${compact ? "rounded-2xl border-[#234D6C] bg-linear-to-r from-[#092D4B] via-[#103B5C] to-[#16496C] px-3 py-3 text-white shadow-lg shadow-[#092D4B]/15 sm:px-5 sm:py-4" : "border-slate-100 sm:mb-6 sm:pb-5"}`}>
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl sm:h-11 sm:w-11 ${compact ? "bg-[#092D4B] text-[#F4B817]" : "bg-[#FFF5D8] text-[#092D4B]"}`}>
            <FileText className="h-5 w-5" />
          </div>

          <div className="min-w-0">
            <h3 className={`text-base font-extrabold leading-tight sm:text-lg ${compact ? "text-white" : "text-[#092D4B]"}`}>
              {compact ? "Rincian kendaraan" : "Estimasi Pajak Kendaraan"}
            </h3>
            <p className={`mt-1 text-[11px] leading-snug sm:text-xs ${compact ? "text-blue-100/80" : "text-slate-500"}`}>
              Masukkan nilai sesuai lembar pajak STNK Anda
            </p>
          </div>
        </div>

        <span className="hidden shrink-0 rounded-full border border-[#F4B817]/40 bg-[#FFF8DF] px-3 py-1.5 text-xs font-bold text-[#092D4B] sm:inline-flex">
          Estimasi Biaya
        </span>
      </div>

      <form onSubmit={onSubmit} className={compact ? "space-y-4 sm:space-y-5" : "space-y-6"}>

        {/* Jenis Kendaraan */}
        <div>
          <label className={labelClass}>{compact ? "Pilih jenis kendaraan" : "Jenis Kendaraan"}</label>

        <div className="grid grid-cols-1 gap-2 min-[480px]:grid-cols-2 sm:gap-3">
            <button
              type="button"
              onClick={() =>
                setFormData((prev) => ({
                  ...prev,
                  jenisKendaraan: "motor",
                  serviceId: "",
                }))
              }
              className={`flex cursor-pointer items-center gap-2 border text-left transition-all duration-200 ${compact ? "justify-between rounded-2xl px-3 py-2.5 sm:px-4 sm:py-3" : "justify-center rounded-xl px-3 py-4 text-sm font-bold sm:rounded-2xl"} ${
                formData.jenisKendaraan === "motor"
                  ? compact ? "border-[#092D4B] bg-[#092D4B] text-white shadow-lg shadow-[#092D4B]/20 ring-2 ring-[#F4B817]" : "border-[#092D4B] bg-[#092D4B] text-white shadow-lg shadow-[#092D4B]/15"
                  : compact ? "border-slate-200 bg-white text-slate-600 hover:border-[#D9A400] hover:bg-[#FFFDF5]" : "border-slate-200 bg-slate-50 text-slate-600 hover:border-[#D9A400] hover:bg-[#FFFDF5]"
              }`}
            >
              {compact ? <><span className="flex min-w-0 items-center gap-2 sm:gap-2.5"><span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl sm:h-10 sm:w-10 ${formData.jenisKendaraan === "motor" ? "bg-[#F4B817] text-[#092D4B]" : "bg-slate-100 text-slate-500"}`}><Bike className="h-5 w-5" /></span><span className="min-w-0"><span className="block text-xs font-extrabold sm:text-sm">Sepeda motor</span><span className={`mt-0.5 block text-[10px] font-medium ${formData.jenisKendaraan === "motor" ? "text-blue-100/75" : "text-slate-500"}`}>Kendaraan roda dua</span></span></span>{formData.jenisKendaraan === "motor" && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F4B817]" />}</> : <><Car className="h-4 w-4 shrink-0" />Sepeda Motor</>}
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
              className={`flex cursor-pointer items-center gap-2 border text-left transition-all duration-200 ${compact ? "justify-between rounded-2xl px-3 py-2.5 sm:px-4 sm:py-3" : "justify-center rounded-xl px-3 py-4 text-sm font-bold sm:rounded-2xl"} ${
                formData.jenisKendaraan === "mobil"
                  ? compact ? "border-[#092D4B] bg-[#092D4B] text-white shadow-lg shadow-[#092D4B]/20 ring-2 ring-[#F4B817]" : "border-[#092D4B] bg-[#092D4B] text-white shadow-lg shadow-[#092D4B]/15"
                  : compact ? "border-slate-200 bg-white text-slate-600 hover:border-[#D9A400] hover:bg-[#FFFDF5]" : "border-slate-200 bg-slate-50 text-slate-600 hover:border-[#D9A400] hover:bg-[#FFFDF5]"
              }`}
            >
              {compact ? <><span className="flex min-w-0 items-center gap-2 sm:gap-2.5"><span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl sm:h-10 sm:w-10 ${formData.jenisKendaraan === "mobil" ? "bg-[#F4B817] text-[#092D4B]" : "bg-slate-100 text-slate-500"}`}><CarFront className="h-5 w-5" /></span><span className="min-w-0"><span className="block text-xs font-extrabold sm:text-sm">Mobil / Roda 4</span><span className={`mt-0.5 block text-[10px] font-medium ${formData.jenisKendaraan === "mobil" ? "text-blue-100/75" : "text-slate-500"}`}>Kendaraan roda empat</span></span></span>{formData.jenisKendaraan === "mobil" && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F4B817]" />}</> : <><Car className="h-4 w-4 shrink-0" />Mobil / Roda 4</>}
            </button>
          </div>
        </div>

        {/* Tipe Layanan */}
        <div>
          <label className={labelClass}>Tipe Pengurusan Pajak</label>

          {loadingServices ? (
            <div className="grid animate-pulse grid-cols-1 gap-2 min-[480px]:grid-cols-2">
              <div className="h-11 rounded-xl bg-slate-200 sm:h-12" />
              <div className="h-11 rounded-xl bg-slate-200 sm:h-12" />
              <div className="h-11 rounded-xl bg-slate-200 sm:h-12" />
              <div className="h-11 rounded-xl bg-slate-200 sm:h-12" />
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-2 min-[480px]:grid-cols-2">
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
                      className={`flex min-h-11 cursor-pointer items-center rounded-xl border px-3 py-2.5 text-left text-xs font-bold leading-tight transition-all duration-200 sm:min-h-12 sm:py-3 ${
                        formData.serviceId === s.id
                          ? compact ? "border-[#092D4B] bg-[#092D4B] text-white shadow-md ring-1 ring-[#F4B817]" : "border-[#092D4B] bg-[#092D4B] text-white shadow-md shadow-[#092D4B]/10"
                          : compact ? "border-slate-200 bg-white text-slate-600 hover:border-[#D9A400] hover:bg-[#FFFDF5] hover:text-[#092D4B]" : "border-slate-200 bg-slate-50 text-slate-600 hover:border-[#D9A400] hover:bg-[#FFFDF5] hover:text-[#092D4B]"
                      }`}
                    >
                      <span className="flex w-full min-w-0 items-center justify-between gap-2"><span className="min-w-0">{cleanLabel}</span>{compact && formData.serviceId === s.id && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F4B817]" />}</span>
                    </button>
                  );
                })}
            </div>
          )}
        </div>

        {/* Persyaratan Dokumen */}
        <DocumentRequirementBox selectedService={selectedService} />

        {/* Harga Pajak STNK */}
        <div className={`space-y-3 rounded-2xl border p-3.5 sm:p-5 ${compact ? "border-[#234D6C] bg-linear-to-br from-[#0B304D] to-[#16496C] text-white shadow-md" : "border-[#F4B817]/40 bg-[#FFFDF5]"}`}>
          <div className="flex items-start justify-between gap-2">
          <label className={compact ? "min-w-0 text-[11px] font-extrabold leading-snug tracking-wide text-white" : "text-xs font-extrabold uppercase tracking-wide text-[#092D4B]"}>
              Harga Pajak Tahunan di STNK (PKB Pokok) *
            </label>

            <div className="group relative mt-0.5 shrink-0 cursor-pointer">
              <HelpCircle className={`h-4 w-4 ${compact ? "text-[#F4B817]" : "text-[#B88700]"}`} />

              <div className="pointer-events-none absolute bottom-full right-0 z-30 mb-2 w-64 max-w-[80vw] rounded-xl bg-[#092D4B] p-3 text-xs text-white opacity-0 shadow-xl transition-opacity group-hover:opacity-100">
                Lihat di lembar Pajak STNK pada kolom <b>PKB Pokok</b> (biasanya
                di sisi kanan atas lembar STNK).
              </div>
            </div>
          </div>

        <div className={`relative ${compact ? "rounded-xl border border-white/30 bg-white shadow-sm ring-1 ring-black/5" : ""}`}>
            <span className={`absolute inset-y-0 left-0 flex items-center pl-3 text-sm font-extrabold sm:pl-4 ${compact ? "text-[#B88700]" : "text-[#092D4B]"}`}>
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
              className={`w-full rounded-xl border bg-white py-3 pl-9 pr-3 text-base font-extrabold text-[#092D4B] outline-none transition-all placeholder:text-slate-400 focus:border-[#D9A400] focus:ring-4 focus:ring-[#F4B817]/15 sm:py-4 sm:pl-12 sm:pr-4 sm:text-lg ${compact ? "border-transparent" : "border-slate-200"}`}
            />
          </div>
        </div>

        {/* Nomor Polisi dan Tahun Kendaraan */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="min-w-0 sm:col-span-2">
            <label className={labelClass}>Nomor Polisi (Nopol) *</label>

            <div className={`flex min-w-0 items-center gap-1 sm:gap-1.5 ${compact ? "rounded-xl border border-[#DCE3EB] bg-white p-1.5 shadow-sm" : "gap-2"}`}>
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
                className={`w-11 shrink-0 rounded-lg border px-1 py-3 text-center text-sm font-extrabold uppercase text-slate-800 outline-none transition-all focus:border-[#D9A400] focus:bg-white focus:ring-4 focus:ring-[#F4B817]/15 sm:w-14 ${compact ? "border-white bg-white shadow-sm" : "rounded-xl border-slate-200 bg-slate-50 px-2 sm:w-16"}`}
              />

              <span className="shrink-0 font-bold text-slate-300">-</span>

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
                className={`min-w-0 flex-1 border px-1.5 py-3 text-center text-sm font-extrabold uppercase tracking-widest text-slate-800 outline-none transition-all focus:border-[#D9A400] focus:bg-white focus:ring-4 focus:ring-[#F4B817]/15 sm:px-2 ${compact ? "rounded-lg border-white bg-white shadow-sm" : "rounded-xl border-slate-200 bg-slate-50"}`}
              />

              <span className="shrink-0 font-bold text-slate-300">-</span>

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
                className={`w-12 shrink-0 border px-1 py-3 text-center text-sm font-extrabold uppercase text-slate-800 outline-none transition-all focus:border-[#D9A400] focus:bg-white focus:ring-4 focus:ring-[#F4B817]/15 sm:w-16 ${compact ? "rounded-lg border-white bg-white shadow-sm" : "rounded-xl border-slate-200 bg-slate-50 px-2 sm:w-20"}`}
              />
            </div>
          </div>

          <div className="min-w-0">
            <label className={labelClass}>Tahun Kendaraan *</label>

            <select
              value={formData.tahunKendaraan}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  tahunKendaraan: e.target.value,
                }))
              }
              className={`${inputClass} cursor-pointer ${compact ? "border-white bg-white shadow-sm" : ""}`}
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
        <div className={`space-y-4 border-t pt-4 sm:pt-5 ${compact ? "rounded-2xl border-[#E7D59C] bg-[#FFF9E8] p-3.5 sm:p-4" : "border-slate-100"}`}>
          <div>
            <div className="mb-2 flex items-center justify-between gap-2">
              <label className={`${labelClass} mb-0 min-w-0`}>{compact ? <span className="inline-flex items-center gap-1.5"><IdCard className="h-4 w-4 shrink-0 text-[#B88700]" /> NIK pemilik kendaraan</span> : "NIK / Nomor KTP Pemilik *"}</label>
              {compact && <span className="text-[10px] font-bold tabular-nums text-slate-400">{formData.nik.length}/16</span>}
            </div>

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
              className={`${inputClass} font-mono ${compact ? "border-slate-200 bg-white tracking-[0.12em]" : ""}`}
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
          className={`mt-4 gap-2 cursor-pointer text-sm font-bold transition-all active:scale-[0.99] sm:text-base ${compact ? "rounded-xl bg-linear-to-r from-[#092D4B] to-[#16496C] text-white shadow-lg shadow-[#092D4B]/25 ring-1 ring-[#F4B817] hover:from-[#123F61] hover:to-[#1D5C82]" : "bg-[#092D4B] text-white shadow-lg shadow-[#092D4B]/20 hover:bg-[#12466D]"}`}
        >
          <Calculator className={`h-5 w-5 shrink-0 ${compact ? "text-[#F4B817]" : ""}`} />
          <span className="min-w-0 text-center leading-snug">Hitung Estimasi Biaya Pajak</span>
        </Button>
      </form>
    </div>
  );
}
