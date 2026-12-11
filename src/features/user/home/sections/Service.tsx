
import { motion } from "framer-motion";
import {
  Car,
  Bike,
  FileText,
  Users,
  ArrowUpRight,
  IdCard,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: Bike,
    title: "Perpanjang Pajak Motor",
    description:
      "Pajak tahunan dan 5 tahunan sepeda motor dengan proses yang mudah.",
  },
  {
    icon: Car,
    title: "Perpanjang Pajak Mobil",
    description:
      "Bantu pengurusan pajak tahunan dan 5 tahunan kendaraan mobil.",
  },
  {
    icon: FileText,
    title: "Pengurusan STNK",
    description:
      "Duplikat, perpanjangan, dan perubahan data STNK kendaraan.",
  },
  {
    icon: Users,
    title: "Balik Nama Kendaraan",
    description:
      "Proses balik nama STNK dan BPKB sesuai prosedur resmi.",
  },
  {
    icon: IdCard,
    title: "Mutasi Kendaraan",
    description:
      "Mutasi kendaraan keluar atau masuk daerah dengan pendampingan.",
  },
];

export default function Services() {
  return (
    <section
      id="layanan"
      className="relative isolate overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
    >
      {/* BACKGROUND DECORATION */}
      <div className="absolute -right-32 top-10 -z-10 h-80 w-80 rounded-full bg-amber-100/40 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 -z-10 h-80 w-80 rounded-full bg-blue-100/40 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-12 max-w-3xl text-center sm:mb-14"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-extrabold tracking-widest text-[#946600]">
            <FileText size={15} />
            LAYANAN KAMI
          </span>

          <h2 className="mt-5 text-2xl font-black tracking-tight text-[#092D4B] sm:text-4xl lg:text-[42px]">
            Pilihan Layanan Kendaraan
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Berbagai layanan administrasi kendaraan untuk membantu
            kebutuhan Anda menjadi lebih praktis dan mudah.
          </p>

          <div className="mx-auto mt-5 h-1.5 w-16 rounded-full bg-[#F4B817]" />
        </motion.div>

        {/* SERVICE CARDS */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {services.map((service, index) => (
            <motion.a
              key={service.title}
              href="#cek-pajak"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.45 }}
              className="group relative flex min-h-[265px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-amber-300 hover:shadow-xl hover:shadow-blue-950/5 sm:rounded-3xl sm:p-6"
            >
              {/* CARD NUMBER */}
              <span className="absolute right-4 top-3 text-4xl font-black text-slate-100 transition-colors group-hover:text-amber-100">
                0{index + 1}
              </span>

              {/* ICON */}
              <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#092D4B] text-[#F4B817] shadow-md transition-all duration-300 group-hover:rotate-3 group-hover:bg-[#F4B817] group-hover:text-[#092D4B]">
                <service.icon size={26} strokeWidth={2} />
              </div>

              {/* CONTENT */}
              <h3 className="mt-6 text-base font-extrabold leading-snug text-[#092D4B] transition-colors group-hover:text-[#A87500] sm:text-[17px]">
                {service.title}
              </h3>

              <p className="mt-3 flex-1 text-xs leading-relaxed text-slate-500 sm:text-[13px]">
                {service.description}
              </p>

              {/* CARD FOOTER */}
              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-xs font-extrabold text-[#092D4B]">
                  Lihat layanan
                </span>

                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-100 text-[#A87500] transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#F4B817] group-hover:text-[#092D4B]">
                  <ArrowUpRight size={18} />
                </span>
              </div>

              <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#F4B817] transition-all duration-300 group-hover:w-full" />
            </motion.a>
          ))}
        </div>

        {/* BOTTOM INFORMATION */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl bg-[#092D4B] px-6 py-5 sm:flex-row sm:px-8"
        >
          <div>
            <h3 className="text-base font-extrabold text-white">
              Butuh bantuan menentukan layanan?
            </h3>
            <p className="mt-1 text-xs text-blue-100 sm:text-sm">
              Pilih layanan yang sesuai dengan kebutuhan kendaraan Anda.
            </p>
          </div>

          <a
            href="#cek-pajak"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#F4B817] px-5 py-3 text-xs font-extrabold text-[#092D4B] transition-all hover:bg-[#FFD45C]"
          >
            Mulai Sekarang
            <ArrowRight size={16} />
          </a>
        </motion.div>

      </div>
    </section>
  );
}