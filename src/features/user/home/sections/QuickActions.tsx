import { useEffect, useState } from "react";
import { Calculator, CheckCircle2, ChevronDown, FileText, Printer, ShieldCheck, X } from "lucide-react";
import { motion } from "framer-motion";
import TaxCalculatorSection from "../../services/components/TaxCalculatorSection";
import CetakKtlSection from "./CetakKtlSection";

type SelectedForm = "calculator" | "ktl" | null;

export default function QuickActions() {
  const [selectedForm, setSelectedForm] = useState<SelectedForm>(null);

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
          onClick={() => setSelectedForm(selectedForm === "calculator" ? null : "calculator")}
          className={`group relative flex min-h-[150px] w-full items-center justify-between overflow-hidden rounded-2xl p-5 text-left text-white shadow-lg transition-all hover:-translate-y-1 sm:p-6 ${selectedForm === "calculator" ? "bg-[#12466C]" : "bg-[#092D4B]"}`}
        >
          <span className="pointer-events-none absolute -right-7 -top-12 h-40 w-40 rounded-full border-[22px] border-white/5" />
          <span className="relative z-10 block max-w-sm">
            <span className="mb-2 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F4B817] text-[#092D4B]"><Calculator size={20} /></span>
            <span className="block text-lg font-black sm:text-xl">Cek Estimasi Biaya Pajak</span>
            <span className="mt-1 block text-xs leading-relaxed text-blue-100 sm:text-sm">Hitung perkiraan biaya pajak kendaraan secara cepat dan transparan.</span>
            <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#F4B817] px-4 py-2 text-xs font-extrabold text-[#092D4B]">{selectedForm === "calculator" ? "Tutup Kalkulator" : "Buka Kalkulator"}<ChevronDown className={`h-4 w-4 transition-transform ${selectedForm === "calculator" ? "rotate-180" : ""}`} /></span>
          </span>
          <Calculator className="relative z-10 mr-4 hidden h-24 w-24 text-[#F4B817]/70 sm:block" strokeWidth={1.2} />
        </button>

        <button
          type="button"
          aria-expanded={selectedForm === "ktl"}
          onClick={() => setSelectedForm(selectedForm === "ktl" ? null : "ktl")}
          className={`group relative flex min-h-[150px] w-full items-center justify-between overflow-hidden rounded-2xl border p-5 text-left shadow-sm transition-all hover:-translate-y-1 sm:p-6 ${selectedForm === "ktl" ? "border-amber-300 bg-amber-50" : "border-slate-200 bg-gradient-to-br from-slate-50 to-blue-50"}`}
        >
          <span className="relative z-10 block max-w-sm">
            <span className="mb-2 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-[#B88700]"><Printer size={20} /></span>
            <span className="block text-lg font-black text-[#092D4B] sm:text-xl">Cetak Resi KTL STNK</span>
            <span className="mt-1 block text-xs leading-relaxed text-slate-600 sm:text-sm">Sudah melakukan pembayaran? Ajukan cetak Kartu Tanda Lunas secara online.</span>
            <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-extrabold text-[#092D4B]">{selectedForm === "ktl" ? "Tutup Formulir" : "Buka Formulir"}<ChevronDown className={`h-4 w-4 transition-transform ${selectedForm === "ktl" ? "rotate-180" : ""}`} /></span>
          </span>
          <span aria-hidden="true" className="relative mr-4 hidden h-24 w-20 rotate-3 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#D99B08] shadow-md sm:flex">
            <FileText className="h-12 w-12" strokeWidth={1.3} />
            <CheckCircle2 className="absolute -bottom-2 -right-2 h-8 w-8 fill-blue-600 text-white" />
          </span>
        </button>
      </div>

      {selectedForm && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#061A2A]/75 p-0 backdrop-blur-sm sm:p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedForm(null);
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedForm === "calculator" ? "Kalkulator estimasi pajak" : "Formulir cetak KTL"}
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="h-[100dvh] max-h-[100dvh] w-full max-w-[1500px] overflow-y-auto overscroll-contain bg-[#F4F7FB] shadow-2xl sm:h-[96dvh] sm:max-h-[980px] sm:rounded-[28px]"
          >
            <div className="sticky top-0 z-30 overflow-hidden border-b border-white/10 bg-gradient-to-r from-[#071F35] via-[#092D4B] to-[#123D5C] px-4 py-3.5 text-white shadow-lg sm:px-7">
              <div className="pointer-events-none absolute -right-8 -top-24 h-48 w-48 rounded-full border-[24px] border-white/5" />
              <div className="relative flex items-center justify-between gap-4">
                <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F4B817] text-[#092D4B] shadow-md shadow-black/15 sm:h-12 sm:w-12">
                    {selectedForm === "calculator" ? <Calculator size={23} /> : <Printer size={23} />}
                  </span>
                  <div className="min-w-0">
                    <span className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-[0.18em] text-[#F4B817] sm:text-[10px]">
                      <ShieldCheck size={12} /> BANTU URUSIN <span className="text-white/35">/</span> LAYANAN ONLINE
                    </span>
                    <h2 className="mt-0.5 truncate text-base font-black sm:text-lg">
                      {selectedForm === "calculator" ? "Kalkulator Estimasi Pajak" : "Permintaan Cetak KTL"}
                    </h2>
                    <p className="hidden text-xs text-blue-100/75 sm:block">
                      {selectedForm === "calculator" ? "Lengkapi data kendaraan untuk melihat estimasi biaya." : "Lengkapi data untuk mengajukan cetak Kartu Tanda Lunas."}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedForm(null)}
                  className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:rotate-90 hover:bg-[#F4B817] hover:text-[#092D4B]"
                  aria-label="Tutup formulir"
                  autoFocus
                >
                  <X size={19} />
                </button>
              </div>
              <div className="absolute bottom-0 left-0 h-0.5 w-full bg-gradient-to-r from-transparent via-[#F4B817] to-transparent" />
            </div>
            <div className="min-h-full bg-[#F7FAFC]">
              {selectedForm === "calculator" ? <TaxCalculatorSection compact /> : <CetakKtlSection compact />}
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
