
import { motion } from "framer-motion";
import {
  ArrowRight,
  ClipboardCheck,
  FileText,
  Settings,
  CheckCircle2,
} from "lucide-react";

const steps = [
  {
    num: "01",
    icon: ClipboardCheck,
    title: "Konsultasi / Cek Pajak",
    desc: "Cek estimasi biaya via website kami atau hubungi kami langsung via WhatsApp untuk panduan lengkap.",
  },
  {
    num: "02",
    icon: FileText,
    title: "Kirim Dokumen",
    desc: "Kirimkan dokumen fisik atau foto STNK & KTP. Tim kami memvalidasi keabsahan data terlebih dahulu.",
  },
  {
    num: "03",
    icon: Settings,
    title: "Proses Pengurusan",
    desc: "Kami urus seluruh proses ke instansi Samsat/Kepolisian dengan cepat, transparan, dan legal.",
  },
  {
    num: "04",
    icon: CheckCircle2,
    title: "Selesai & Terima Dokumen",
    desc: "Dokumen asli yang telah terbit kami antarkan langsung ke alamat Anda atau siap diambil di kantor.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="proses"
      className="relative isolate overflow-hidden bg-[#F7FAFC] py-16 sm:py-20 lg:py-24"
    >
      {/* BACKGROUND DECORATION */}
      <div className="absolute -right-32 top-0 -z-10 h-80 w-80 rounded-full bg-amber-100/50 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 -z-10 h-80 w-80 rounded-full bg-blue-100/50 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-12 max-w-3xl text-center sm:mb-16"
        >
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-extrabold uppercase tracking-widest text-[#946600]">
            <Settings size={15} />
            Cara Kerja
          </span>

          <h2 className="text-2xl font-black leading-tight tracking-tight text-[#092D4B] sm:text-3xl md:text-4xl lg:text-[42px]">
            4 Langkah Mudah Urus
            <span className="block text-[#D99B00]">
              Dokumen Kendaraan
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Proses pengurusan yang praktis dan transparan.
            Kami membantu setiap tahap agar lebih mudah bagi Anda.
          </p>
        </motion.div>

        {/* STEPS */}
        <div className="relative grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">

          {/* CONNECTING LINE */}
          <div className="absolute left-[12%] right-[12%] top-10 hidden h-0.5 bg-[#F4B817]/40 lg:block" />

          {steps.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.12, duration: 0.5 }}
              className="group relative flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-amber-300 hover:shadow-xl hover:shadow-blue-950/5 sm:rounded-3xl sm:p-6"
            >
              <div className="relative z-10 mb-6 flex items-center justify-between">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border-4 border-[#F7FAFC] bg-[#092D4B] text-[#F4B817] shadow-md transition-all duration-300 group-hover:rotate-3 group-hover:bg-[#F4B817] group-hover:text-[#092D4B]">
                  <step.icon size={27} strokeWidth={2} />
                </div>

                <span className="text-3xl font-black tracking-tight text-slate-100 transition-colors group-hover:text-amber-200 sm:text-4xl">
                  {step.num}
                </span>
              </div>

              <div className="mb-3 h-1 w-10 rounded-full bg-[#F4B817] transition-all duration-300 group-hover:w-16" />

              <h3 className="text-base font-extrabold leading-snug text-[#092D4B] transition-colors group-hover:text-[#A87500] sm:text-lg">
                {step.title}
              </h3>

              <p className="mt-3 flex-1 text-xs leading-relaxed text-slate-500 sm:text-sm">
                {step.desc}
              </p>

              {idx < steps.length - 1 && (
                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-[11px] font-bold text-slate-400">
                    Langkah berikutnya
                  </span>
                  <ArrowRight
                    size={16}
                    className="text-[#D99B00] transition-transform group-hover:translate-x-1"
                  />
                </div>
              )}

              {idx === steps.length - 1 && (
                <div className="mt-6 flex items-center gap-2 border-t border-slate-100 pt-4">
                  <CheckCircle2 size={16} className="text-[#D99B00]" />
                  <span className="text-[11px] font-bold text-[#092D4B]">
                    Dokumen selesai
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* BOTTOM ACCENT */}
      <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#092D4B] via-[#F4B817] to-[#092D4B]" />
    </section>
  );
}
