
import {
  Calendar,
  MapPin,
  Phone,
  ShieldCheck,
  ArrowUpRight,
  Clock,
  Car,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#092D4B] pt-16 pb-8 text-white">
      {/* Decorative Background */}
      <div className="absolute left-0 right-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#F4B817] to-transparent" />
      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#F4B817]/5 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 h-80 w-80 rounded-full bg-white/5 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Footer Main */}
        <div className="mb-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">

          {/* Brand */}
          <div className="lg:col-span-3">
            <a href="#beranda" className="mb-6 inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F4B817] text-[#092D4B] shadow-lg shadow-black/10">
                <ShieldCheck className="h-7 w-7" />
              </div>

              <div>
                <h3 className="text-xl font-extrabold tracking-tight text-white">
                  BANTU <span className="text-[#F4B817]">URUSIN</span>
                </h3>
                <p className="text-[10px] font-semibold uppercase tracking-[2px] text-blue-200">
                  Biro Jasa Kendaraanmu
                </p>
              </div>
            </a>

            <p className="max-w-sm text-sm leading-7 text-blue-100/70">
              Partner terpercaya untuk membantu pengurusan pajak dan
              administrasi kendaraan bermotor Anda dengan mudah dan praktis.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
              <Car className="h-4 w-4 text-[#F4B817]" />
              <span className="text-xs font-semibold text-blue-100">
                Melayani Motor & Mobil
              </span>
            </div>
          </div>

          {/* Layanan */}
          <div className="lg:col-span-2">
            <h4 className="mb-6 text-base font-bold text-white">
              Layanan Kami
              <span className="mt-2 block h-1 w-9 rounded-full bg-[#F4B817]" />
            </h4>

            <ul className="space-y-4 text-sm text-blue-100/70">
              {[
                "Perpanjang Pajak Motor",
                "Perpanjang Pajak Mobil",
                "Pengurusan STNK",
                "Balik Nama & Mutasi",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#layanan"
                    className="group inline-flex items-start gap-2 transition-colors hover:text-[#F4B817]"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F4B817] transition-transform group-hover:scale-125" />
                    <span>{item}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Informasi */}
          <div className="lg:col-span-2">
            <h4 className="mb-6 text-base font-bold text-white">
              Informasi
              <span className="mt-2 block h-1 w-9 rounded-full bg-[#F4B817]" />
            </h4>

            <ul className="space-y-4 text-sm text-blue-100/70">
              <li>
                <a
                  href="#harga"
                  className="transition-colors hover:text-[#F4B817]"
                >
                  Daftar Harga
                </a>
              </li>
              <li>
                <a
                  href="#beranda"
                  className="transition-colors hover:text-[#F4B817]"
                >
                  Beranda
                </a>
              </li>
            </ul>

            <a
              href="#layanan"
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#F4B817] transition-all hover:gap-3"
            >
              Lihat Layanan
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* Kontak */}
          <div className="lg:col-span-3">
            <h4 className="mb-6 text-base font-bold text-white">
              Hubungi Kami
              <span className="mt-2 block h-1 w-9 rounded-full bg-[#F4B817]" />
            </h4>

            <ul className="space-y-5 text-sm text-blue-100/70">
              <li className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/5 text-[#F4B817]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div className="pt-1">
                  <span className="mb-1 block text-xs font-bold text-white">
                    Alamat
                  </span>
                  <span>Jl. Sudirman No. 123, Jakarta</span>
                </div>
              </li>

              <li className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/5 text-[#F4B817]">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <span className="mb-1 block text-xs font-bold text-white">
                    Telepon / WhatsApp
                  </span>
                  <span>0812-3456-7890</span>
                </div>
              </li>

              <li className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/5 text-[#F4B817]">
                  <Calendar className="h-4 w-4" />
                </div>
                <div>
                  <span className="mb-1 block text-xs font-bold text-white">
                    Hari Pelayanan
                  </span>
                  <span>Senin - Sabtu</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Jam Operasional */}
          <div className="lg:col-span-2">
            <h4 className="mb-6 text-base font-bold text-white">
              Jam Operasional
              <span className="mt-2 block h-1 w-9 rounded-full bg-[#F4B817]" />
            </h4>

            <div className="mb-5 flex items-center gap-2 text-xs text-blue-100/60">
              <Clock className="h-4 w-4 text-[#F4B817]" />
              <span>Waktu pelayanan kami</span>
            </div>

            <ul className="space-y-4 text-xs text-blue-100/70 sm:text-sm">
              <li className="flex flex-wrap items-center justify-between gap-2">
                <span>Senin - Jumat</span>
                <span className="font-semibold text-white">08.00 - 17.00</span>
              </li>

              <li className="flex flex-wrap items-center justify-between gap-2">
                <span>Sabtu</span>
                <span className="font-semibold text-white">08.00 - 14.00</span>
              </li>

              <li className="flex flex-wrap items-center justify-between gap-2">
                <span>Minggu</span>
                <span className="font-bold text-[#F4B817]">Tutup</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10 pt-7">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <p className="text-xs leading-relaxed text-blue-100/50">
              © {new Date().getFullYear()}{" "}
              <span className="font-bold text-white">BANTU URUSIN</span>.
              Seluruh hak cipta dilindungi.
            </p>

            <a
              href="#beranda"
              className="inline-flex items-center gap-2 text-xs font-semibold text-blue-100/60 transition-colors hover:text-[#F4B817]"
            >
              Kembali ke atas
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}