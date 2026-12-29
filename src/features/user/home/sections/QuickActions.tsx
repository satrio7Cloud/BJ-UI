import { useEffect, useState } from "react";
import { Calculator, CheckCircle2, ChevronDown, FileText, Printer, ShieldCheck, X } from "lucide-react";
import TaxCalculatorSection from "../../services/components/TaxCalculatorSection";
import { preloadTaxCalculatorServices } from "../../services/components/calculate/taxServicesCache";
import CetakKtlSection from "./CetakKtlSection";

type SelectedForm = "calculator" | "ktl" | null;

export default function QuickActions() {
  const [selectedForm, setSelectedForm] = useState<SelectedForm>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void preloadTaxCalculatorServices();
    }, 1200);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!selectedForm) return;

    document.documentElement.classList.add("service-form-open");
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedForm(null);
    };

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.documentElement.classList.remove("service-form-open");
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedForm]);

  return (
    <section id="cek-pajak" className="bg-[#F7FAFC] px-4 py-3 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2">
        <button
          type="button"
          aria-expanded={selectedForm === "calculator"}
          onPointerEnter={() => void preloadTaxCalculatorServices()}
          onFocus={() => void preloadTaxCalculatorServices()}
          onClick={() => setSelectedForm(selectedForm === "calculator" ? null : "calculator")}
          className={`group relative flex min-h-37.5 w-full items-center justify-between overflow-hidden rounded-2xl p-5 text-left text-white shadow-lg transition-all hover:-translate-y-1 sm:p-6 ${selectedForm === "calculator" ? "bg-[#12466C]" : "bg-[#092D4B]"}`}
        >
          <span
            className="pointer-events-none absolute -right-7 -top-12 h-40 w-40 rounded-full border-white/5"
            style={{ borderWidth: 22 }}
          />
          <span className="relative z-10 block max-w-sm">
            <span className="mb-2 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F4B817] text-[#092D4B]"><Calculator size={20} /></span>
            <span className="block text-lg font-black sm:text-xl">Cek Estimasi Biaya Pajak</span>
            <span className="mt-1 block text-xs leading-relaxed text-blue-100 sm:text-sm">Hitung perkiraan biaya pajak kendaraan secara cepat dan transparan.</span>
            <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#F4B817] px-4 py-2 text-xs font-extrabold text-[#092D4B] cursor-pointer">{selectedForm === "calculator" ? "Tutup Estimasi" : "Cek Estimasi Pajak"}<ChevronDown className={`h-4 w-4 transition-transform ${selectedForm === "calculator" ? "rotate-180" : ""}`} /></span>
          </span>
          <Calculator className="relative z-10 mr-4 hidden h-24 w-24 text-[#F4B817]/70 sm:block" strokeWidth={1.2} />
        </button>

        <button
          type="button"
          aria-expanded={selectedForm === "ktl"}
          onClick={() => setSelectedForm(selectedForm === "ktl" ? null : "ktl")}
          className={`group relative flex min-h-37.5 w-full items-center justify-between overflow-hidden rounded-2xl border p-5 text-left shadow-sm transition-all hover:-translate-y-1 sm:p-6 ${selectedForm === "ktl" ? "border-amber-300 bg-amber-50" : "border-slate-200 bg-linear-to-br from-slate-50 to-blue-50"}`}
        >
          <span className="relative z-10 block max-w-sm">
            <span className="mb-2 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-[#B88700]"><Printer size={20} /></span>
            <span className="block text-lg font-black text-[#092D4B] sm:text-xl">Cetak Resi KTL STNK</span>
            <span className="mt-1 block text-xs leading-relaxed text-slate-600 sm:text-sm">Sudah melakukan pembayaran? Ajukan cetak Kartu Tanda Lunas secara online.</span>
            <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-extrabold text-[#092D4B] cursor-pointer">{selectedForm === "ktl" ? "Tutup Formulir" : "Ajukan Cetak KTL"}<ChevronDown className={`h-4 w-4 transition-transform ${selectedForm === "ktl" ? "rotate-180" : ""}`} /></span>
          </span>
          <span aria-hidden="true" className="relative mr-4 hidden h-24 w-20 rotate-3 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#D99B08] shadow-md sm:flex">
            <FileText className="h-12 w-12" strokeWidth={1.3} />
            <CheckCircle2 className="absolute -bottom-2 -right-2 h-8 w-8 fill-blue-600 text-white" />
          </span>
        </button>
      </div>

      {selectedForm && (
        <div
          className="fixed inset-0 z-100 flex items-stretch justify-center bg-[#061A2A]/80 sm:items-center sm:p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedForm(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedForm === "calculator" ? "Form estimasi biaya pajak kendaraan" : "Formulir cetak KTL"}
            className="animate-modal-in flex h-dvh max-h-dvh w-full max-w-370 flex-col overflow-hidden bg-[#F4F7FB] shadow-2xl sm:h-[94dvh] sm:max-h-240 sm:rounded-[28px]"
          >
            <div className="relative z-30 shrink-0 overflow-hidden border-b border-white/10 bg-linear-to-r from-[#071F35] via-[#092D4B] to-[#123D5C] px-3 py-3 text-white shadow-lg sm:px-6 sm:py-4 lg:px-7">
              <div
                className="pointer-events-none absolute -right-8 -top-24 h-48 w-48 rounded-full border-white/5"
                style={{ borderWidth: 24 }}
              />
              <div className="relative flex items-center justify-between gap-3 sm:gap-4">
                <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#F4B817] text-[#092D4B] shadow-md shadow-black/15 sm:h-12 sm:w-12">
                    {selectedForm === "calculator" ? <Calculator size={21} /> : <Printer size={21} />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <span className="hidden items-center gap-1.5 truncate text-[10px] font-black uppercase tracking-[0.18em] text-[#F4B817] sm:flex">
                      <ShieldCheck size={12} className="shrink-0" /> BANTU URUSIN <span className="text-white/35">/</span> LAYANAN ONLINE
                    </span>
                    <h2 className="truncate text-base font-black leading-tight sm:mt-0.5 sm:text-lg">
                      {selectedForm === "calculator" ? "Cek Estimasi Biaya Pajak" : "Permintaan Cetak KTL"}
                    </h2>
                    <p className="hidden text-xs text-blue-100/75 sm:block">
                      {selectedForm === "calculator" ? "Lengkapi data kendaraan untuk melihat estimasi biaya." : "Lengkapi data untuk mengajukan cetak Kartu Tanda Lunas."}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedForm(null)}
                  className="relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:rotate-90 hover:bg-[#F4B817] hover:text-[#092D4B] sm:h-10 sm:w-10"
                  aria-label="Tutup formulir"
                  autoFocus
                >
                  <X size={18} />
                </button>
              </div>
              <div className="absolute bottom-0 left-0 h-0.5 w-full bg-linear-to-r from-transparent via-[#F4B817] to-transparent" />
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-[#F7FAFC]">
              {selectedForm === "calculator" ? <TaxCalculatorSection compact /> : <CetakKtlSection compact />}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
