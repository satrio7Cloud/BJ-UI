
import {
  CheckCircle2,
  ShieldCheck,
  Target,
  Zap,
  ArrowUpRight,
} from "lucide-react";

export default function About() {
  const advantages = [
    "Melayani perorangan maupun armada perusahaan",
    "Biaya transparan tanpa pungutan tersembunyi",
    "Proses mengikuti prosedur resmi",
    "Layanan pengiriman berkas yang aman",
    "Tracking status berkas secara online",
  ];

  return (
    <section
      id="tentang-kami"
      className="relative isolate overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
    >
      {/* BACKGROUND DECORATION */}
      <div className="absolute -left-32 top-20 -z-10 h-80 w-80 rounded-full bg-amber-100/50 blur-3xl" />
      <div className="absolute -bottom-32 -right-20 -z-10 h-96 w-96 rounded-full bg-blue-100/50 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* LEFT CONTENT */}
          <div>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#946600]">
              <Target size={16} />
              Tentang Kami
            </span>

            <h2 className="text-3xl font-black leading-tight tracking-tight text-[#092D4B] sm:text-4xl lg:text-[46px]">
              Solusi Praktis Pengurusan
              <span className="mt-1 block text-[#D99B00]">
                Administrasi Kendaraan
              </span>
            </h2>

            <div className="mt-6 h-1.5 w-20 rounded-full bg-[#F4B817]" />

            <p className="mt-6 text-sm leading-7 text-slate-600 sm:text-base">
              BANTU URUSIN hadir untuk membantu kebutuhan administrasi
              kendaraan Anda dengan pelayanan yang mudah, cepat,
              aman, dan transparan.
            </p>

            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Mulai dari pengurusan pajak kendaraan, STNK, BPKB,
              balik nama, hingga mutasi kendaraan. Kami membantu
              Anda menjalani proses administrasi tanpa harus
              repot mengurus semuanya sendiri.
            </p>

            {/* BENEFIT CARDS */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="group flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:-translate-y-1 hover:border-amber-300 hover:shadow-md">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-[#A87500] transition-colors group-hover:bg-[#F4B817]">
                  <Zap size={23} />
                </div>

                <div>
                  <h3 className="text-sm font-extrabold text-[#092D4B]">
                    Proses Mudah
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Lebih praktis dan efisien
                  </p>
                </div>
              </div>

              <div className="group flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:-translate-y-1 hover:border-amber-300 hover:shadow-md">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-[#A87500] transition-colors group-hover:bg-[#F4B817]">
                  <ShieldCheck size={23} />
                </div>

                <div>
                  <h3 className="text-sm font-extrabold text-[#092D4B]">
                    Aman &amp; Terpercaya
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Pelayanan transparan
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="relative">
            <div className="absolute -inset-3 rotate-2 rounded-[2rem] bg-[#F4B817]/20" />

            <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl sm:p-8 lg:p-9">

              {/* CARD HEADER */}
              <div className="mb-7 border-b border-slate-100 pb-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#A87500]">
                    Keunggulan Kami
                  </span>

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#092D4B] text-[#F4B817]">
                    <ShieldCheck size={21} />
                  </div>
                </div>

                <h3 className="mt-4 text-xl font-black text-[#092D4B] sm:text-2xl">
                  Kenapa Memilih BANTU URUSIN?
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  Pelayanan yang mengutamakan kenyamanan dan
                  kepercayaan pelanggan.
                </p>
              </div>

              {/* ADVANTAGES LIST */}
              <div className="space-y-3">
                {advantages.map((item, index) => (
                  <div
                    key={index}
                    className="group flex items-center gap-4 rounded-xl border border-transparent p-3 transition-all hover:border-amber-100 hover:bg-amber-50/70"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-[#A87500] transition-colors group-hover:bg-[#F4B817] group-hover:text-[#092D4B]">
                      <CheckCircle2 size={20} />
                    </div>

                    <p className="flex-1 text-sm font-semibold leading-relaxed text-slate-700">
                      {item}
                    </p>

                    <ArrowUpRight
                      size={17}
                      className="shrink-0 text-slate-300 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#A87500]"
                    />
                  </div>
                ))}
              </div>

              {/* CARD FOOTER */}
              <div className="mt-7 rounded-xl bg-[#092D4B] p-4">
                <p className="text-sm font-bold text-white">
                  BANTU URUSIN
                </p>
                <p className="mt-1 text-xs text-blue-100">
                  Biro Jasa Kendaraanmu
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}