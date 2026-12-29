
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Receipt,
} from "lucide-react";
import Button from "../../../../../shared/components/Button";
import type { CalculatorFormData } from "./TaxCalculateForm";

export interface CalculatedResult {
  pkb: number;
  swdkllj: number;
  biayaJasa: number;
  adminFee: number;
  physicalCheckFee: number;
  totalEstimasi: number;
  isValidated: boolean;
}

interface Props {
  calculatedResult: CalculatedResult | null;
  formData: CalculatorFormData;
  onProceedToCheckout: () => void;
  compact?: boolean;
}

export default function TaxEstimateResult({
  calculatedResult,
  formData,
  onProceedToCheckout,
  compact = false,
}: Props) {
  return (
    <div className="min-w-0 lg:col-span-5">
      <div className={`overflow-hidden rounded-[26px] border p-4 shadow-xl sm:p-6 lg:p-7 ${compact ? "border-[#174466] bg-linear-to-br from-[#071F35] via-[#092D4B] to-[#16466A] text-white shadow-[#092D4B]/20" : "rounded-2xl border-slate-200 bg-white text-slate-800 shadow-[#092D4B]/5 sm:rounded-3xl"}`}>

        {/* Header */}
        <div className={`mb-4 flex items-center justify-between gap-2 border-b pb-4 sm:mb-6 sm:gap-3 sm:pb-5 ${compact ? "border-white/10" : "border-slate-100"}`}>
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl sm:h-11 sm:w-11 ${compact ? "bg-[#F4B817] text-[#092D4B]" : "rounded-xl bg-[#FFF5D8] text-[#092D4B]"}`}>
              <Sparkles className="h-5 w-5" />
            </div>

            <div className="min-w-0">
              <h3 className={`text-base font-extrabold leading-tight sm:text-lg md:text-xl ${compact ? "text-white" : "text-[#092D4B]"}`}>
                Hasil Estimasi Biaya
              </h3>
              <p className={`mt-1 text-[11px] sm:text-xs ${compact ? "text-blue-100/70" : "text-slate-500"}`}>
                Rincian biaya kendaraan Anda
              </p>
            </div>
          </div>

          <span className={`shrink-0 rounded-full border px-2 py-1 text-[9px] font-extrabold uppercase tracking-wider sm:px-2.5 sm:py-1.5 sm:text-[10px] ${compact ? "border-[#F4B817]/30 bg-white/10 text-[#F4B817]" : "border-[#F4B817]/40 bg-[#FFF8DF] text-[#092D4B]"}`}>
            Transparan
          </span>
        </div>

        {calculatedResult ? (
          <div className="space-y-4 sm:space-y-6">

            {/* Validation */}
            <div className={`flex items-start gap-3 rounded-2xl border p-3.5 text-xs leading-relaxed sm:p-4 ${compact ? "border-[#F4B817]/25 bg-[#F4B817]/10" : "border-[#F4B817]/40 bg-[#FFFDF5]"}`}>
              <CheckCircle2 className={`mt-0.5 h-5 w-5 shrink-0 ${compact ? "text-[#F4B817]" : "text-[#B88700]"}`} />

              <div className="min-w-0">
                <p className={`text-sm font-extrabold ${compact ? "text-white" : "text-[#092D4B]"}`}>
                  Validasi Data Berhasil!
                </p>

                <p className={`mt-1 wrap-break-word  ${compact ? "text-blue-100/75" : "text-slate-600"}`}>
                  Plat: <b className={compact ? "text-white" : "text-[#092D4B]"}>{formData.nopol}</b>
                  {" | "}
                  NIK: <b className={`break-all ${compact ? "text-white" : "text-[#092D4B]"}`}>{formData.nik}</b>
                </p>
              </div>
            </div>

            {/* Breakdown */}
            <div>
              <div className="mb-4 flex items-center gap-2">
                <Receipt className="h-4 w-4 text-[#B88700]" />
                <h4 className={`text-xs font-extrabold uppercase tracking-wider ${compact ? "text-[#F4B817]" : "text-[#092D4B]"}`}>
                  Rincian Biaya
                </h4>
              </div>

              <div className={`space-y-3.5 border-b pb-4 text-sm sm:space-y-4 sm:pb-5 ${compact ? "border-white/10" : "border-slate-100"}`}>

                <div className="flex items-start justify-between gap-2 sm:items-center sm:gap-3">
                  <span className={compact ? "min-w-0 text-blue-100/70" : "min-w-0 text-slate-500"}>
                    PKB (Pajak Pokok STNK)
                  </span>
                  <span className={`shrink-0 whitespace-nowrap font-bold tabular-nums ${compact ? "text-white" : "text-[#092D4B]"}`}>
                    Rp {calculatedResult.pkb.toLocaleString("id-ID")}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-2 sm:items-center sm:gap-3">
                  <div className="flex min-w-0 flex-wrap items-center gap-2">
                    <span className={compact ? "text-blue-100/70" : "text-slate-500"}>SWDKLLJ</span>
                    <span className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${compact ? "bg-white/10 text-[#F4B817]" : "bg-[#FFF5D8] text-[#092D4B]"}`}>
                      {formData.jenisKendaraan === "motor" ? "Motor" : "Mobil"}
                    </span>
                  </div>

                  <span className={`shrink-0 whitespace-nowrap font-bold tabular-nums ${compact ? "text-white" : "text-[#092D4B]"}`}>
                    Rp {calculatedResult.swdkllj.toLocaleString("id-ID")}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-2 sm:items-center sm:gap-3">
                  <span className={compact ? "min-w-0 text-blue-100/70" : "min-w-0 text-slate-500"}>Biaya Jasa</span>
                  <span className={`shrink-0 whitespace-nowrap font-bold tabular-nums ${compact ? "text-white" : "text-[#092D4B]"}`}>
                    Rp {calculatedResult.biayaJasa.toLocaleString("id-ID")}
                  </span>
                </div>

                {calculatedResult.adminFee > 0 && (
                  <div className="flex items-start justify-between gap-2 sm:items-center sm:gap-3">
                    <span className={compact ? "min-w-0 text-blue-100/70" : "min-w-0 text-slate-500"}>Biaya Admin</span>
                    <span className={`shrink-0 whitespace-nowrap font-bold tabular-nums ${compact ? "text-white" : "text-[#092D4B]"}`}>
                      Rp {calculatedResult.adminFee.toLocaleString("id-ID")}
                    </span>
                  </div>
                )}

                {calculatedResult.physicalCheckFee > 0 && (
                  <div className="flex items-start justify-between gap-2 sm:items-center sm:gap-3">
                    <span className={compact ? "min-w-0 text-blue-100/70" : "min-w-0 text-slate-500"}>Biaya Cek Fisik</span>
                    <span className={`shrink-0 whitespace-nowrap font-bold tabular-nums ${compact ? "text-white" : "text-[#092D4B]"}`}>
                      Rp {calculatedResult.physicalCheckFee.toLocaleString("id-ID")}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Total */}
            <div className={`rounded-2xl border p-4 sm:p-5 ${compact ? "border-[#F4B817]/40 bg-linear-to-br from-[#F4B817] to-[#FFD45C] text-[#092D4B]" : "border-[#F4B817]/40 bg-[#FFFDF5]"}`}>
              <p className={`mb-2 text-xs font-extrabold uppercase tracking-wider ${compact ? "text-[#092D4B]/65" : "text-slate-500"}`}>
                Total Estimasi Keseluruhan
              </p>

              <p className="wrap-break-word text-2xl font-extrabold leading-tight tracking-tight text-[#092D4B] tabular-nums sm:text-3xl md:text-4xl">
                Rp {calculatedResult.totalEstimasi.toLocaleString("id-ID")}
              </p>

              <div className={`mt-4 h-1.5 overflow-hidden rounded-full ${compact ? "bg-[#092D4B]/10" : "bg-[#F4B817]/20"}`}>
                <div className="h-full w-full rounded-full bg-[#F4B817]" />
              </div>

              <p className={`mt-3 text-[11px] leading-5 ${compact ? "text-[#092D4B]/70" : "text-slate-500"}`}>
                * Estimasi dapat menyesuaikan jika ada denda keterlambatan
                pajak dari Samsat.
              </p>
            </div>

            {/* Checkout Button */}
            <Button
              variant="secondary"
              size="full"
              onClick={onProceedToCheckout}
              className={`gap-2 cursor-pointer text-sm font-bold transition-all active:scale-[0.99] sm:text-base ${compact ? "bg-white text-[#092D4B] shadow-lg hover:bg-slate-100" : "bg-[#092D4B] text-white shadow-lg shadow-[#092D4B]/15 hover:bg-[#12466D]"}`}
            >
              <span className="min-w-0 leading-snug">Lanjutkan Pemesanan Layanan</span>
              <ArrowRight className="h-5 w-5 shrink-0" />
            </Button>

            <p className={`text-center text-[11px] leading-5 ${compact ? "text-blue-100/60" : "text-slate-400"}`}>
              Pastikan rincian biaya sudah sesuai sebelum melanjutkan pemesanan.
            </p>
          </div>
        ) : compact ? (
          /* Empty State — compact modal */
          <div className="flex flex-col gap-4 rounded-2xl border border-dashed border-white/15 bg-white/5 p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F4B817] text-[#092D4B]">
                <AlertCircle className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <h4 className="text-sm font-extrabold leading-snug text-white sm:text-base">
                  Hasil estimasi akan tampil di sini
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-blue-100/70">
                  Isi data STNK di formulir, lalu tekan{" "}
                  <span className="font-bold text-white">
                    Hitung Estimasi Biaya Pajak
                  </span>
                  .
                </p>
              </div>
            </div>

            {/* Preview rincian biaya */}
            <div className="space-y-2.5 rounded-2xl border border-white/10 bg-[#061A2A]/25 p-3.5 sm:p-4">
              <div className="flex items-center justify-between gap-3 text-xs">
                <span className="text-blue-100/60">
                  PKB (Pajak Pokok STNK)
                </span>
                <span className="font-bold text-white/40">Rp —</span>
              </div>
              <div className="flex items-center justify-between gap-3 text-xs">
                <span className="text-blue-100/60">SWDKLLJ</span>
                <span className="font-bold text-white/40">Rp —</span>
              </div>
              <div className="flex items-center justify-between gap-3 text-xs">
                <span className="text-blue-100/60">Biaya Jasa</span>
                <span className="font-bold text-white/40">Rp —</span>
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-2.5 text-sm">
                <span className="font-extrabold text-[#F4B817]">
                  Total Estimasi
                </span>
                <span className="font-extrabold text-white/50">Rp —</span>
              </div>
            </div>

            <div>
              <p className="mb-2 text-[10px] font-extrabold uppercase tracking-wider text-[#F4B817]">
                Data yang perlu disiapkan
              </p>
              <ul className="space-y-1.5 text-[11px] leading-snug text-blue-100/75">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F4B817]" />
                  Harga PKB pokok di lembar STNK
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F4B817]" />
                  Nomor polisi dan tahun kendaraan
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F4B817]" />
                  NIK pemilik kendaraan (16 digit)
                </li>
              </ul>
            </div>

            <div className="inline-flex w-fit rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[10px] font-bold text-[#F4B817]">
              Menunggu data kendaraan
            </div>
          </div>
        ) : (
          /* Empty State */
          <div className="flex min-h-55 flex-col items-center justify-center space-y-4 rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-8 text-center sm:min-h-75 sm:px-5 sm:py-12">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF5D8] text-[#092D4B]">
              <AlertCircle className="h-8 w-8" />
            </div>

            <div>
              <h4 className="font-extrabold text-[#092D4B]">
                Belum Ada Kalkulasi
              </h4>

              <p className="mx-auto mt-2 max-w-xs text-xs leading-6 text-slate-500">
                Isi form harga pajak STNK, Nopol, Tahun, dan NIK di sebelah
                kiri untuk melihat rincian biaya.
              </p>
            </div>

            <div className="rounded-full border border-[#F4B817]/40 bg-[#FFF8DF] px-4 py-2 text-[11px] font-bold text-[#092D4B]">
              Menunggu data kendaraan
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
