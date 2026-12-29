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
      className="relative isolate overflow-hidden bg-[#F7FAFC] pb-10 sm:pb-12 lg:pb-16"
    >
      {/* Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-0 hidden w-[72%] overflow-hidden lg:block"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 27%, black 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 27%, black 100%)",
        }}
      >
        <img
          src="/hero-monas.webp"
          alt=""
          width={1600}
          height={900}
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-right"
        />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-5 px-4 py-8 sm:gap-6 sm:px-6 sm:py-12 md:py-14 lg:min-h-142.5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-4 lg:px-8 lg:py-8 xl:gap-6">
        {/* HERO TEXT */}
        <div className="relative z-10 min-w-0 w-full max-w-150">
          <div className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-amber-200 bg-white px-3.5 py-2 text-left text-[11px] font-bold leading-snug text-[#092D4B] shadow-sm sm:mb-6 sm:px-4 sm:text-sm">
            <ShieldCheck size={17} className="shrink-0 text-[#D99B08]" />
            Biro Jasa Kendaraan Terpercaya
          </div>

          <h1 className="wrap-break-words text-[32px] font-black leading-[1.12] tracking-[-0.04em] text-[#092D4B] min-[420px]:text-4xl sm:text-5xl lg:text-[44px] xl:text-[48px]">
            Urus Pajak &amp; Administrasi
            <span className="block">Kendaraan Anda</span>
          </h1>

          <div className="mt-3 inline-block max-w-full rounded-xl bg-[#F4B817] px-3 py-2 text-[17px] font-black leading-snug text-[#092D4B] shadow-sm min-[380px]:text-lg sm:px-4 sm:text-2xl lg:text-[27px]">
            Lebih Mudah, Cepat, dan Aman
          </div>

          <p className="mt-4 max-w-127.5 text-sm leading-relaxed text-slate-600 sm:mt-5 sm:text-base">
            Bantu urus pajak motor, mobil, STNK, BPKB, balik nama, hingga mutasi
            kendaraan dengan proses praktis dan informasi yang jelas.
          </p>

          {/* BUTTONS */}
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:gap-3">
            <a
              href="#layanan"
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#F4B817] px-5 py-3 text-sm font-extrabold text-[#092D4B] shadow-lg shadow-amber-500/20 transition-all hover:-translate-y-0.5 hover:bg-[#FFD45C] sm:w-auto sm:px-7 sm:py-3.5"
            >
              <CarFront size={18} className="shrink-0" />
              Lihat Layanan
              <ArrowRight size={17} className="shrink-0" />
            </a>

            <a
              href="#cek-pajak"
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-[#092D4B]/20 bg-white px-5 py-3 text-sm font-bold text-[#092D4B] transition-all hover:-translate-y-0.5 hover:border-[#F4B817] hover:bg-amber-50 sm:w-auto sm:px-7 sm:py-3.5"
            >
              <Calculator size={17} className="shrink-0" />
              Cek Estimasi Pajak
            </a>
          </div>

          {/* TRUST FEATURES */}
          <div className="mt-7 grid grid-cols-3 gap-2.5 border-t border-slate-200 pt-5 sm:gap-3">
            <div className="flex min-w-0 flex-col items-start gap-1.5 sm:flex-row sm:gap-2">
              <Clock3
                size={22}
                className="h-5 w-5 shrink-0 text-[#D99B08] sm:h-5.5 sm:w-5.5"
              />
              <div className="min-w-0">
                <div className="text-[11px] font-extrabold leading-tight text-[#092D4B] sm:text-sm">
                  Proses Cepat
                </div>
                <div className="mt-0.5 text-[10px] leading-snug text-slate-500 sm:mt-1 sm:text-xs">
                  Praktis &amp; terarah
                </div>
              </div>
            </div>

            <div className="flex min-w-0 flex-col items-start gap-1.5 sm:flex-row sm:gap-2">
              <ShieldCheck
                size={22}
                className="h-5 w-5 shrink-0 text-[#D99B08] sm:h-5.5 sm:w-5.5"
              />
              <div className="min-w-0">
                <div className="text-[11px] font-extrabold leading-tight text-[#092D4B] sm:text-sm">
                  Legal &amp; Resmi
                </div>
                <div className="mt-0.5 text-[10px] leading-snug text-slate-500 sm:mt-1 sm:text-xs">
                  Proses transparan
                </div>
              </div>
            </div>

            <div className="flex min-w-0 flex-col items-start gap-1.5 sm:flex-row sm:gap-2">
              <Headset
                size={22}
                className="h-5 w-5 shrink-0 text-[#D99B08] sm:h-5.5 sm:w-5.5"
              />
              <div className="min-w-0">
                <div className="text-[11px] font-extrabold leading-tight text-[#092D4B] sm:text-sm">
                  Dukungan
                </div>
                <div className="mt-0.5 text-[10px] leading-snug text-slate-500 sm:mt-1 sm:text-xs">
                  Siap membantu
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* VEHICLE IMAGE (mobile & tablet) */}
        <div
          className="relative mx-auto w-full max-w-140 min-w-0 lg:hidden"
          style={{
            maskImage:
              "linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)",
          }}
        >
          <img
            src="/hero-monas.webp"
            alt="Mobil dan sepeda motor dengan latar Monas dan pemandangan Jakarta"
            width={1600}
            height={900}
            fetchPriority="high"
            decoding="async"
            className="aspect-video h-auto w-full select-none object-cover object-center"
          />
        </div>
        <div aria-hidden="true" className="hidden lg:block" />
      </div>
    </section>
  );
}
