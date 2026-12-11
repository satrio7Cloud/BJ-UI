
import { useEffect, useState } from "react";
import {
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
} from "lucide-react";

const testimonials = [
  {
    name: "Budi Santoso",
    service: "Perpanjangan STNK",
    rating: 5,
    message:
      "Pelayanan cepat dan sangat membantu. Saya tinggal terima beres, tidak perlu bolak-balik cuti kerja.",
  },
  {
    name: "Siti Aminah",
    service: "Balik Nama Kendaraan",
    rating: 5,
    message:
      "Adminnya ramah dan selalu update progres. Semua berkas diurus tuntas dan transparan.",
  },
  {
    name: "Rizky Pratama",
    service: "Mutasi Kendaraan",
    rating: 5,
    message:
      "Proses transparan dari awal sampai selesai. Estimasi waktunya juga tepat sesuai kesepakatan.",
  },
  {
    name: "Andi Wijaya",
    service: "Blokir Kendaraan",
    rating: 5,
    message:
      "Proses resmi dan aman. Cocok sekali buat yang tidak mau ribet urusan birokrasi Samsat.",
  },
  {
    name: "Dewi Lestari",
    service: "STNK Hilang",
    rating: 5,
    message:
      "Awalnya bingung harus mulai dari mana, tapi di sini semuanya diurus dari laporan sampai fisik jadi.",
  },
  {
    name: "Fajar Ramadhan",
    service: "Balik Nama Kendaraan",
    rating: 5,
    message:
      "Pelayanan sangat cepat dan komunikatif. Harga jelas tanpa biaya tersembunyi.",
  },
];

export default function Testimonials() {
  const [itemsPerSlide, setItemsPerSlide] = useState(3);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setItemsPerSlide(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerSlide(2);
      } else {
        setItemsPerSlide(3);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const totalSlides = Math.ceil(testimonials.length / itemsPerSlide);

  useEffect(() => {
    if (currentSlide >= totalSlides) {
      setCurrentSlide(0);
    }
  }, [totalSlides, currentSlide]);

  useEffect(() => {
    if (totalSlides <= 1) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 5000);

    return () => clearInterval(interval);
  }, [totalSlides]);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  return (
    <section
      id="testimoni"
      className="relative isolate overflow-hidden bg-[#F7FAFC] px-4 py-16 sm:py-20 lg:py-24"
    >
      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-80 w-80 rounded-full bg-[#F4B817]/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-[#092D4B]/5 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* SECTION HEADER */}
        <div className="mb-10 text-center sm:mb-14">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#946600]">
            <MessageCircle size={16} />
            Testimoni Pelanggan
          </div>

          <h2 className="text-3xl font-black leading-tight tracking-tight text-[#092D4B] sm:text-4xl md:text-5xl">
            Dipercaya oleh
            <span className="block text-[#D99B00]">
              Pelanggan Kami
            </span>
          </h2>

          <div className="mx-auto mt-5 h-1.5 w-20 rounded-full bg-[#F4B817]" />

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            Pengalaman dari pelanggan yang telah merasakan kemudahan
            layanan pengurusan dokumen kendaraan bersama BANTU URUSIN.
          </p>
        </div>

        {/* TESTIMONIAL CAROUSEL */}
        <div className="relative overflow-hidden px-1 sm:px-3">
          <div
            className="flex transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
            style={{
              transform: `translateX(-${currentSlide * 100}%)`,
            }}
          >
            {Array.from({ length: totalSlides }).map((_, slideIndex) => (
              <div
                key={slideIndex}
                className="grid min-w-full grid-cols-1 gap-5 px-1 md:grid-cols-2 lg:grid-cols-3 lg:gap-7"
              >
                {testimonials
                  .slice(
                    slideIndex * itemsPerSlide,
                    slideIndex * itemsPerSlide + itemsPerSlide
                  )
                  .map((item, index) => (
                    <div
                      key={`${slideIndex}-${index}`}
                      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-300 hover:shadow-xl hover:shadow-blue-950/5 sm:rounded-3xl sm:p-8"
                    >
                      {/* DECORATIVE QUOTE */}
                      <Quote
                        size={48}
                        className="pointer-events-none absolute right-5 top-5 -rotate-12 text-[#092D4B]/5 transition-colors group-hover:text-[#F4B817]/25"
                      />

                      <div className="relative z-10">
                        {/* RATING */}
                        <div className="mb-5 flex items-center gap-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              size={17}
                              className={
                                i < item.rating
                                  ? "fill-[#F4B817] text-[#F4B817]"
                                  : "text-slate-300"
                              }
                            />
                          ))}

                          <span className="ml-2 text-xs font-bold text-slate-500">
                            {item.rating}.0 / 5.0
                          </span>
                        </div>

                        {/* MESSAGE */}
                        <p className="mb-7 text-sm leading-7 text-slate-600 sm:text-base">
                          "{item.message}"
                        </p>
                      </div>

                      {/* CUSTOMER INFORMATION */}
                      <div className="relative z-10 flex items-center gap-3 border-t border-slate-100 pt-5">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#092D4B] text-lg font-extrabold text-[#F4B817] shadow-md">
                          {item.name.charAt(0)}
                        </div>

                        <div className="min-w-0">
                          <h4 className="truncate text-sm font-extrabold text-[#092D4B] sm:text-base">
                            {item.name}
                          </h4>

                          <p className="mt-1 truncate text-[11px] font-bold uppercase tracking-wider text-[#A87500] sm:text-xs">
                            {item.service}
                          </p>
                        </div>

                        <div className="ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-50 text-[#A87500]">
                          <MessageCircle size={17} />
                        </div>
                      </div>

                      {/* BOTTOM ACCENT */}
                      <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#F4B817] transition-all duration-300 group-hover:w-full" />
                    </div>
                  ))}
              </div>
            ))}
          </div>

          {/* CAROUSEL CONTROLS */}
          <div className="relative z-10 mt-9 flex items-center justify-between px-2 sm:mt-12 sm:justify-center sm:gap-8">
            <button
              onClick={handlePrev}
              disabled={totalSlides <= 1}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-[#092D4B] shadow-sm transition-all hover:border-[#092D4B] hover:bg-[#092D4B] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Previous slide"
            >
              <ChevronLeft size={21} />
            </button>

            {/* PAGINATION */}
            <div className="flex items-center gap-2">
              {Array.from({ length: totalSlides }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentSlide === idx
                      ? "w-8 bg-[#092D4B]"
                      : "w-2 bg-slate-300 hover:bg-[#F4B817]"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                  aria-current={currentSlide === idx ? "true" : undefined}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              disabled={totalSlides <= 1}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-[#092D4B] shadow-sm transition-all hover:border-[#092D4B] hover:bg-[#092D4B] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Next slide"
            >
              <ChevronRight size={21} />
            </button>
          </div>
        </div>
      </div>

      {/* BOTTOM ACCENT */}
      <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#092D4B] via-[#F4B817] to-[#092D4B]" />
    </section>
  );
}