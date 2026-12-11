
import {
  ShieldCheck,
  Clock,
  Wallet,
  Headset,
  FileCheck,
  CarFront,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const advantages = [
  {
    icon: ShieldCheck,
    title: "Aman dan Terpercaya",
    description:
      "Pengurusan dokumen kendaraan dilakukan dengan proses yang jelas dan mengutamakan keamanan pelanggan.",
  },
  {
    icon: Clock,
    title: "Hemat Waktu",
    description:
      "Tidak perlu repot mengantre dan mengurus berbagai dokumen sendiri. Kami membantu proses pengurusan kendaraan Anda.",
  },
  {
    icon: Wallet,
    title: "Biaya Transparan",
    description:
      "Informasi biaya disampaikan secara jelas sehingga Anda dapat mengetahui estimasi pengeluaran sebelum memesan.",
  },
  {
    icon: Headset,
    title: "Layanan Responsif",
    description:
      "Tim kami siap membantu menjawab pertanyaan dan memberikan informasi terkait proses pengurusan kendaraan.",
  },
  {
    icon: FileCheck,
    title: "Proses Terarah",
    description:
      "Setiap pengajuan ditangani berdasarkan jenis layanan dan persyaratan dokumen yang dibutuhkan.",
  },
  {
    icon: CarFront,
    title: "Motor dan Mobil",
    description:
      "Melayani berbagai kebutuhan administrasi kendaraan bermotor, baik sepeda motor maupun mobil.",
  },
];

export default function Advantages() {
  return (
    <section
      id="keunggulan"
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-40 top-10 h-80 w-80 rounded-full bg-[#F4B817]/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-[#092D4B]/5 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#F4B817]/40 bg-[#FFF8DF] px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#092D4B]">
            <ShieldCheck className="h-4 w-4 text-[#B88700]" />
            Keunggulan Kami
          </div>

          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#092D4B] sm:text-4xl md:text-5xl">
            Kenapa Memilih
            <span className="block text-[#D9A400]">
              BANTU URUSIN?
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base lg:text-lg">
            Kami hadir untuk membantu kebutuhan administrasi kendaraan Anda
            dengan pelayanan yang praktis, transparan, dan mudah diakses.
          </p>
        </div>

        {/* Advantages Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {advantages.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_8px_30px_rgba(9,45,75,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F4B817]/60 hover:shadow-[0_18px_40px_rgba(9,45,75,0.10)] sm:rounded-3xl sm:p-8"
              >
                {/* Number */}
                <span className="absolute right-6 top-5 text-4xl font-black text-slate-100 transition-colors group-hover:text-[#F4B817]/20">
                  0{index + 1}
                </span>

                {/* Icon */}
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#092D4B] text-[#F4B817] shadow-lg shadow-[#092D4B]/10 transition-all duration-300 group-hover:rotate-3 group-hover:bg-[#F4B817] group-hover:text-[#092D4B]">
                  <Icon className="h-7 w-7" />
                </div>

                {/* Content */}
                <h3 className="mb-3 text-lg font-extrabold text-[#092D4B] sm:text-xl">
                  {item.title}
                </h3>

                <p className="text-sm leading-7 text-slate-500">
                  {item.description}
                </p>

                {/* Bottom Accent */}
                <div className="mt-6 h-1 w-10 rounded-full bg-[#F4B817] transition-all duration-300 group-hover:w-20" />
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="relative mt-12 overflow-hidden rounded-2xl bg-[#092D4B] p-6 shadow-xl shadow-[#092D4B]/10 sm:mt-16 sm:rounded-3xl sm:p-9 lg:p-10">
          <div className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full border-[35px] border-white/5" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full border-[35px] border-white/5" />

          <div className="relative z-10 flex flex-col items-center justify-between gap-7 text-center lg:flex-row lg:text-left">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F4B817]">
                <CheckCircle2 className="h-4 w-4" />
                Solusi Administrasi Kendaraan
              </div>

              <h3 className="text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                Urusan Kendaraan Jadi
                <span className="text-[#F4B817]"> Lebih Mudah!</span>
              </h3>

              <p className="mt-3 max-w-xl text-sm leading-7 text-blue-100/75">
                Percayakan kebutuhan administrasi kendaraan Anda kepada BANTU
                URUSIN. Kami siap membantu Anda.
              </p>
            </div>

            <a
              href="#layanan"
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-[#F4B817] px-7 py-4 text-sm font-extrabold text-[#092D4B] shadow-lg shadow-black/10 transition-all hover:-translate-y-1 hover:bg-[#FFD34D] active:scale-95"
            >
              Lihat Layanan Kami
              <ArrowRight className="h-5 w-5" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
