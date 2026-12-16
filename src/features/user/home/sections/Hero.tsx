
import {
  ArrowRight,
  Calculator,
  ShieldCheck,
  Clock3,
  Headset,
  CarFront,
} from "lucide-react";

export default function Hero() {
  return (
    <section
      id="beranda"
      className="relative isolate overflow-hidden bg-[#F7FAFC]"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_35%,#FFF0C2_0,transparent_32%),linear-gradient(115deg,#F8FBFD_0%,#FFFFFF_55%,#F2F7FA_100%)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-0 hidden w-[72%] overflow-hidden lg:block"
        style={{
          maskImage: "linear-gradient(to right, transparent 0%, black 27%, black 100%)",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 27%, black 100%)",
        }}
      >
        <img
          src="/hero-monas.png"
          alt=""
          className="h-full w-full object-cover object-right"
        />
      </div>

      <div className="relative z-10 mx-auto grid min-h-[570px] max-w-7xl items-center gap-5 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-4 lg:px-8 lg:py-8">

        {/* HERO TEXT */}
        <div className="relative z-10 max-w-[600px]">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-white px-4 py-2 text-xs font-bold text-[#092D4B] shadow-sm sm:text-sm">
            <ShieldCheck size={17} className="text-[#D99B08]" />
            Biro Jasa Kendaraan Terpercaya
          </div>

          <h1 className="text-[36px] font-black leading-[1.12] tracking-[-0.04em] text-[#092D4B] sm:text-5xl lg:text-[48px]">
            Urus Pajak &amp; Administrasi
            <span className="block">Kendaraan Anda</span>
          </h1>

          <div className="mt-3 inline-block rounded-xl bg-[#F4B817] px-4 py-2 text-xl font-black leading-tight text-[#092D4B] shadow-sm sm:text-2xl lg:text-[27px]">
            Lebih Mudah, Cepat, dan Aman
          </div>

          <p className="mt-5 max-w-[510px] text-sm leading-relaxed text-slate-600 sm:text-base">
            Bantu urus pajak motor, mobil, STNK, BPKB, balik nama, hingga mutasi
            kendaraan dengan proses praktis dan informasi yang jelas.
          </p>

          {/* BUTTONS */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href="#layanan"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F4B817] px-7 py-3.5 text-sm font-extrabold text-[#092D4B] shadow-lg shadow-amber-500/20 transition-all hover:-translate-y-0.5 hover:bg-[#FFD45C]"
            >
              <CarFront size={18} />
              Lihat Layanan
              <ArrowRight size={17} />
            </a>

            <a
              href="#cek-pajak"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#092D4B]/20 bg-white px-7 py-3.5 text-sm font-bold text-[#092D4B] transition-all hover:-translate-y-0.5 hover:border-[#F4B817] hover:bg-amber-50"
            >
              <Calculator size={17} />
              Cek Estimasi Pajak
            </a>
          </div>

          {/* TRUST FEATURES */}
          <div className="mt-7 grid grid-cols-3 gap-2 border-t border-slate-200 pt-5">
            <div className="flex items-start gap-2">
              <Clock3 size={22} className="shrink-0 text-[#D99B08]" />
              <div>
                <div className="text-xs font-extrabold text-[#092D4B] sm:text-sm">
                  Proses Cepat
                </div>
                <div className="mt-1 text-[10px] text-slate-500 sm:text-xs">
                  Praktis &amp; terarah
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <ShieldCheck size={22} className="shrink-0 text-[#D99B08]" />
              <div>
                <div className="text-xs font-extrabold text-[#092D4B] sm:text-sm">
                  Legal &amp; Resmi
                </div>
                <div className="mt-1 text-[10px] text-slate-500 sm:text-xs">
                  Proses transparan
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <Headset size={22} className="shrink-0 text-[#D99B08]" />
              <div>
                <div className="text-xs font-extrabold text-[#092D4B] sm:text-sm">
                  Dukungan
                </div>
                <div className="mt-1 text-[10px] text-slate-500 sm:text-xs">
                  Siap membantu
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* VEHICLE IMAGE */}
        <div
          className="relative mx-auto mt-2 w-full max-w-[720px] lg:hidden"
          style={{
            maskImage: "linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)",
          }}
        >
          <img
            src="/hero-monas.png"
            alt="Mobil dan sepeda motor dengan latar Monas dan pemandangan Jakarta"
            className="h-auto max-h-[360px] w-full object-cover object-right"
          />
        </div>
        <div aria-hidden="true" className="hidden lg:block" />
      </div>

      {/* BOTTOM ACCENT */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#092D4B] via-[#F4B817] to-[#092D4B]" />
    </section>
  );
}
