
import {
  ArrowRight,
  Calculator,
  ShieldCheck,
  Clock3,
  Headset,
  CheckCircle2,
} from "lucide-react";

export default function Hero() {
  return (
    <section
      id="beranda"
      className="relative isolate overflow-hidden bg-[#F7FAFC]"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_35%,#FFF0C2_0,transparent_32%),linear-gradient(115deg,#F8FBFD_0%,#FFFFFF_55%,#F2F7FA_100%)]" />

      <div className="mx-auto grid min-h-[570px] max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-4 lg:px-8 lg:py-8">

        {/* HERO TEXT */}
        <div className="relative z-10 max-w-[600px]">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-white px-4 py-2 text-xs font-bold text-[#092D4B] shadow-sm sm:text-sm">
            <ShieldCheck size={17} className="text-[#D99B08]" />
            Biro Jasa Kendaraan Terpercaya
          </div>

          <h1 className="text-[36px] font-black leading-[1.12] tracking-[-0.04em] text-[#092D4B] sm:text-5xl lg:text-[52px]">
            Urusan Kendaraan
            <span className="block">Jadi Lebih Mudah</span>
          </h1>

          <div className="mt-4 inline-block rounded-xl bg-[#F4B817] px-4 py-2.5 text-xl font-black leading-tight text-[#092D4B] shadow-sm sm:text-2xl lg:text-[27px]">
            Cepat, Aman, dan Terpercaya
          </div>

          <p className="mt-5 max-w-[510px] text-sm leading-relaxed text-slate-600 sm:text-base">
            Bantu urus pajak motor, mobil, STNK, BPKB, balik nama,
            hingga mutasi kendaraan. Proses lebih praktis dengan
            informasi yang jelas dan transparan.
          </p>

          {/* TRUST POINTS */}
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
            {[
              "Proses praktis",
              "Informasi transparan",
              "Layanan kendaraan",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-1.5 text-xs font-semibold text-[#092D4B] sm:text-sm"
              >
                <CheckCircle2 size={16} className="text-[#D99B08]" />
                {item}
              </div>
            ))}
          </div>

          {/* BUTTONS */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href="#layanan"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#092D4B] px-7 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-blue-950/15 transition-all hover:-translate-y-0.5 hover:bg-[#12466C]"
            >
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
          <div className="mt-9 grid grid-cols-3 gap-3 border-t border-slate-200 pt-6">
            <div className="flex items-start gap-2">
              <Clock3 size={22} className="shrink-0 text-[#D99B08]" />
              <div>
                <div className="text-xs font-extrabold text-[#092D4B] sm:text-sm">
                  Praktis
                </div>
                <div className="mt-1 text-[10px] text-slate-500 sm:text-xs">
                  Lebih mudah
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <ShieldCheck size={22} className="shrink-0 text-[#D99B08]" />
              <div>
                <div className="text-xs font-extrabold text-[#092D4B] sm:text-sm">
                  Terpercaya
                </div>
                <div className="mt-1 text-[10px] text-slate-500 sm:text-xs">
                  Proses jelas
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <Headset size={22} className="shrink-0 text-[#D99B08]" />
              <div>
                <div className="text-xs font-extrabold text-[#092D4B] sm:text-sm">
                  Bantuan
                </div>
                <div className="mt-1 text-[10px] text-slate-500 sm:text-xs">
                  Siap membantu
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* VEHICLE IMAGE */}
        <div className="relative mx-auto mt-2 w-full max-w-[650px] lg:mt-0 lg:-mr-10">
          <div className="absolute left-1/2 top-1/2 h-[75%] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F4B817]/15 blur-3xl" />

          <img
            src="/car.png"
            alt="Kendaraan untuk layanan BANTU URUSIN"
            className="relative z-10 h-auto max-h-[440px] w-full object-contain object-center lg:max-h-[500px] lg:object-right"
          />

          <div className="absolute bottom-5 left-4 z-20 hidden rounded-2xl border border-white/80 bg-white/90 p-4 shadow-xl backdrop-blur-sm sm:block lg:bottom-8 lg:left-0">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-[#092D4B]">
                <ShieldCheck size={22} />
              </div>
              <div>
                <p className="text-sm font-extrabold text-[#092D4B]">
                  BANTU URUSIN
                </p>
                <p className="text-xs text-slate-500">
                  Biro Jasa Kendaraanmu
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM ACCENT */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#092D4B] via-[#F4B817] to-[#092D4B]" />
    </section>
  );
}