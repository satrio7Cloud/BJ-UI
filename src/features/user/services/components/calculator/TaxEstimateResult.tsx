
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Receipt,
} from "lucide-react";
import Button from "../../../../../shared/components/Button";
import type { CalculatorFormData } from "./TaxCalculatorForm";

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
    <div className="lg:col-span-5">
      <div className={`sticky top-4 overflow-hidden rounded-[26px] border p-5 shadow-xl sm:p-7 ${compact ? "border-[#174466] bg-gradient-to-br from-[#071F35] via-[#092D4B] to-[#16466A] text-white shadow-[#092D4B]/20" : "rounded-2xl border-slate-200 bg-white text-slate-800 shadow-[#092D4B]/5 sm:rounded-3xl"}`}>

        {/* Header */}
        <div className={`mb-6 flex items-center justify-between gap-3 border-b pb-5 ${compact ? "border-white/10" : "border-slate-100"}`}>
          <div className="flex items-center gap-3">
            <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${compact ? "bg-[#F4B817] text-[#092D4B]" : "rounded-xl bg-[#FFF5D8] text-[#092D4B]"}`}>
              <Sparkles className="h-5 w-5" />
            </div>

            <div>
              <h3 className={`text-lg font-extrabold sm:text-xl ${compact ? "text-white" : "text-[#092D4B]"}`}>
                Hasil Estimasi Biaya
              </h3>
              <p className={`mt-1 text-xs ${compact ? "text-blue-100/70" : "text-slate-500"}`}>
                Rincian biaya kendaraan Anda
              </p>
            </div>
          </div>

          <span className={`rounded-full border px-2.5 py-1.5 text-[10px] font-extrabold uppercase tracking-wider ${compact ? "border-[#F4B817]/30 bg-white/10 text-[#F4B817]" : "border-[#F4B817]/40 bg-[#FFF8DF] text-[#092D4B]"}`}>
            Transparan
          </span>
        </div>

        {calculatedResult ? (
          <div className="space-y-6">

            {/* Validation */}
            <div className={`flex items-start gap-3 rounded-2xl border p-4 text-xs leading-relaxed ${compact ? "border-emerald-300/20 bg-emerald-300/10" : "border-[#F4B817]/40 bg-[#FFFDF5]"}`}>
              <CheckCircle2 className={`mt-0.5 h-5 w-5 shrink-0 ${compact ? "text-emerald-300" : "text-[#B88700]"}`} />

              <div>
                <p className={`text-sm font-extrabold ${compact ? "text-white" : "text-[#092D4B]"}`}>
                  Validasi Data Berhasil!
                </p>

                <p className={`mt-1 ${compact ? "text-blue-100/75" : "text-slate-600"}`}>
                  Plat: <b className={compact ? "text-white" : "text-[#092D4B]"}>{formData.nopol}</b>
                  {" | "}
                  NIK: <b className={compact ? "text-white" : "text-[#092D4B]"}>{formData.nik}</b>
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

              <div className={`space-y-4 border-b pb-5 text-sm ${compact ? "border-white/10" : "border-slate-100"}`}>

                <div className="flex items-center justify-between gap-3">
                  <span className={compact ? "text-blue-100/70" : "text-slate-500"}>
                    PKB (Pajak Pokok STNK)
                  </span>
                  <span className={`font-bold ${compact ? "text-white" : "text-[#092D4B]"}`}>
                    Rp {calculatedResult.pkb.toLocaleString("id-ID")}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={compact ? "text-blue-100/70" : "text-slate-500"}>SWDKLLJ</span>
                    <span className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${compact ? "bg-white/10 text-[#F4B817]" : "bg-[#FFF5D8] text-[#092D4B]"}`}>
                      {formData.jenisKendaraan === "motor" ? "Motor" : "Mobil"}
                    </span>
                  </div>

                  <span className={`font-bold ${compact ? "text-white" : "text-[#092D4B]"}`}>
                    Rp {calculatedResult.swdkllj.toLocaleString("id-ID")}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className={compact ? "text-blue-100/70" : "text-slate-500"}>Biaya Jasa</span>
                  <span className={`font-bold ${compact ? "text-white" : "text-[#092D4B]"}`}>
                    Rp {calculatedResult.biayaJasa.toLocaleString("id-ID")}
                  </span>
                </div>

                {calculatedResult.adminFee > 0 && (
                  <div className="flex items-center justify-between gap-3">
                    <span className={compact ? "text-blue-100/70" : "text-slate-500"}>Biaya Admin</span>
                    <span className={`font-bold ${compact ? "text-white" : "text-[#092D4B]"}`}>
                      Rp {calculatedResult.adminFee.toLocaleString("id-ID")}
                    </span>
                  </div>
                )}

                {calculatedResult.physicalCheckFee > 0 && (
                  <div className="flex items-center justify-between gap-3">
                    <span className={compact ? "text-blue-100/70" : "text-slate-500"}>Biaya Cek Fisik</span>
                    <span className={`font-bold ${compact ? "text-white" : "text-[#092D4B]"}`}>
                      Rp {calculatedResult.physicalCheckFee.toLocaleString("id-ID")}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Total */}
            <div className={`rounded-2xl border p-5 ${compact ? "border-[#F4B817]/40 bg-gradient-to-br from-[#F4B817] to-[#FFD45C] text-[#092D4B]" : "border-[#F4B817]/40 bg-[#FFFDF5]"}`}>
              <p className={`mb-2 text-xs font-extrabold uppercase tracking-wider ${compact ? "text-[#092D4B]/65" : "text-slate-500"}`}>
                Total Estimasi Keseluruhan
              </p>

              <p className="text-3xl font-extrabold leading-tight tracking-tight text-[#092D4B] sm:text-4xl">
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
              className={`cursor-pointer text-base font-bold transition-all active:scale-[0.99] ${compact ? "bg-white text-[#092D4B] shadow-lg hover:bg-slate-100" : "bg-[#092D4B] text-white shadow-lg shadow-[#092D4B]/15 hover:bg-[#12466D]"}`}
            >
              <span>Lanjutkan Pemesanan Layanan</span>
              <ArrowRight className="h-5 w-5" />
            </Button>

            <p className={`text-center text-[11px] leading-5 ${compact ? "text-blue-100/60" : "text-slate-400"}`}>
              Pastikan rincian biaya sudah sesuai sebelum melanjutkan pemesanan.
            </p>
          </div>
        ) : (
          /* Empty State */
          <div className={`flex min-h-[300px] flex-col items-center justify-center space-y-4 rounded-2xl border px-5 py-12 text-center ${compact ? "border-dashed border-white/15 bg-white/5" : "border-dashed border-slate-200 bg-slate-50/70"}`}>
            <div className={`flex h-16 w-16 items-center justify-center rounded-2xl ${compact ? "bg-[#F4B817] text-[#092D4B]" : "bg-[#FFF5D8] text-[#092D4B]"}`}>
              <AlertCircle className="h-8 w-8" />
            </div>

            <div>
              <h4 className={`font-extrabold ${compact ? "text-white" : "text-[#092D4B]"}`}>
                Belum Ada Kalkulasi
              </h4>

              <p className={`mx-auto mt-2 max-w-xs text-xs leading-6 ${compact ? "text-blue-100/70" : "text-slate-500"}`}>
                Isi form harga pajak STNK, Nopol, Tahun, dan NIK di sebelah
                kiri untuk melihat rincian biaya.
              </p>
            </div>

            <div className={`rounded-full border px-4 py-2 text-[11px] font-bold ${compact ? "border-white/15 bg-white/10 text-[#F4B817]" : "border-[#F4B817]/40 bg-[#FFF8DF] text-[#092D4B]"}`}>
              Menunggu data kendaraan
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
