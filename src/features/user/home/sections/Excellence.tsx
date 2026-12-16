
import { motion } from "framer-motion";
import {
  Clock,
  FileText,
  Headphones,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

const features = [
  {
    icon: Clock,
    number: "01",
    title: "Cepat",
    desc: "Tidak perlu antre berjam-jam. Serahkan urusan administrasi kepada kami.",
  },
  {
    icon: ShieldCheck,
    number: "02",
    title: "Terpercaya",
    desc: "Proses mengikuti prosedur resmi dan memperhatikan keamanan dokumen.",
  },
  {
    icon: FileText,
    number: "03",
    title: "Transparan",
    desc: "Biaya jelas dan informasi proses dapat diketahui pelanggan.",
  },
  {
    icon: Headphones,
    number: "04",
    title: "Responsif",
    desc: "Tim kami siap membantu kebutuhan dan pertanyaan Anda.",
  },
];

export default function Excellence() {
  return (
    <section
      id="keunggulan"
      className="relative isolate overflow-hidden bg-[#F7FAFC] py-16 text-[#092D4B] sm:py-20 lg:py-24"
    >
      {/* BACKGROUND DECORATION */}

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.15em] text-[#946600]">
              <ShieldCheck size={15} />
              BANTU URUSIN
            </span>

            <h2 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-[48px]">
              Mengapa Memilih
              <span className="mt-1 block text-[#F4B817]">
                BANTU URUSIN?
              </span>
            </h2>

            <div className="mt-6 h-1.5 w-20 rounded-full bg-[#F4B817]" />

            <p className="mt-6 max-w-md text-sm leading-7 text-slate-600 sm:text-base">
              Kami membantu mengurus administrasi kendaraan
              dengan pelayanan yang praktis, transparan,
              dan mudah dijangkau.
            </p>

            <div className="mt-8 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F4B817] text-[#092D4B]">
                <ShieldCheck size={23} />
              </div>
              <div>
                <p className="text-sm font-extrabold text-[#092D4B]">
                  Kenyamanan Pelanggan
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Menjadi prioritas pelayanan kami
                </p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT FEATURE CARDS */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            {features.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#F4B817]/70 hover:shadow-xl hover:shadow-blue-950/5 sm:p-6"
              >
                <div className="absolute right-4 top-3 text-4xl font-black text-[#092D4B]/[0.05]">
                  {item.number}
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF3C4] text-[#A87500] transition-all duration-300 group-hover:bg-[#F4B817] group-hover:text-[#092D4B]">
                  <item.icon size={24} strokeWidth={2.2} />
                </div>

                <div className="mt-5 flex items-center justify-between">
                  <h3 className="text-lg font-extrabold text-[#092D4B]">
                    {item.title}
                  </h3>

                  <ArrowUpRight
                    size={18}
                    className="text-slate-400 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#B88700]"
                  />
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {item.desc}
                </p>

                <div className="mt-5 h-1 w-10 rounded-full bg-[#F4B817]/60 transition-all duration-300 group-hover:w-full" />
              </motion.div>
            ))}
          </div>

        </div>
      </div>

    </section>
  );
}
