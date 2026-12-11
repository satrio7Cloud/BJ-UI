
import {
  ArrowRight,
  Clock,
  Receipt,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import Button from "../../../shared/components/Button";

interface Props {
  onOpenServices: () => void;
}

export default function ServicePrice({ onOpenServices }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-[#F7FAFC] py-16 sm:py-20 lg:py-24">
      {/* BACKGROUND DECORATION */}
      <div className="absolute -left-32 top-0 -z-10 h-80 w-80 rounded-full bg-amber-100/60 blur-3xl" />
      <div className="absolute -right-32 bottom-0 -z-10 h-96 w-96 rounded-full bg-blue-100/60 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        {/* LABEL */}
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#946600] sm:mb-6 sm:text-sm">
          <Sparkles size={16} />
          Transparan &amp; Terjangkau
        </div>

        {/* HEADING */}
        <h2 className="text-2xl font-black leading-tight tracking-tight text-[#092D4B] sm:text-4xl md:text-5xl">
          Daftar Harga Layanan
          <span className="mt-1 block text-[#D99B00]">
            Urus Kendaraan
          </span>
        </h2>

        <div className="mx-auto mt-5 h-1.5 w-20 rounded-full bg-[#F4B817]" />

        {/* DESCRIPTION */}
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base sm:leading-7">
          Pilih layanan sesuai kebutuhan Anda. Kami menyediakan
          berbagai pengurusan dokumen kendaraan dengan proses
          yang praktis, informasi jelas, dan harga transparan.
        </p>

        {/* FEATURE PILLS */}
        <div className="mt-8 flex flex-wrap justify-center gap-3 sm:mt-10 sm:gap-4">
          <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 text-xs font-semibold text-[#092D4B] shadow-sm sm:text-sm">
            <ShieldCheck size={18} className="shrink-0 text-[#B58100]" />
            Tanpa Biaya Tersembunyi
          </div>

          <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 text-xs font-semibold text-[#092D4B] shadow-sm sm:text-sm">
            <Clock size={18} className="shrink-0 text-[#B58100]" />
            Tersedia Paket Express
          </div>

          <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 text-xs font-semibold text-[#092D4B] shadow-sm sm:text-sm">
            <Receipt size={18} className="shrink-0 text-[#B58100]" />
            Invoice Otomatis
          </div>
        </div>

        {/* CTA PANEL */}
        <div className="relative mt-10 overflow-hidden rounded-3xl bg-[#092D4B] p-6 shadow-xl shadow-blue-950/10 sm:mt-12 sm:p-9">
          <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-[#F4B817]/10 blur-2xl" />
          <div className="absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-blue-400/10 blur-2xl" />

          <div className="relative z-10">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F4B817] text-[#092D4B]">
              <Receipt size={24} />
            </div>

            <h3 className="text-xl font-black text-white sm:text-2xl">
              Temukan Layanan yang Anda Butuhkan
            </h3>

            <p className="mx-auto mt-2 max-w-lg text-xs leading-relaxed text-blue-100 sm:text-sm">
              Lihat pilihan layanan dan informasi harga untuk
              membantu Anda menentukan kebutuhan pengurusan kendaraan.
            </p>

            <div className="mt-6 flex justify-center">
              <Button
                onClick={onOpenServices}
                variant="primary"
                size="lg"
                className="w-full rounded-full bg-[#F4B817] px-7 py-3.5 text-sm font-extrabold text-[#092D4B] shadow-lg shadow-black/10 transition-all hover:-translate-y-0.5 hover:bg-[#FFD45C] active:scale-[0.98] sm:w-auto sm:px-9 sm:py-4 sm:text-base"
              >
                <span>Lihat Semua Layanan &amp; Harga</span>
                <ArrowRight size={18} className="ml-2" />
              </Button>
            </div>

            <div className="mt-5 flex items-center justify-center gap-2 text-xs text-blue-100">
              <CheckCircle2 size={15} className="text-[#F4B817]" />
              Informasi layanan tersedia untuk Anda
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}