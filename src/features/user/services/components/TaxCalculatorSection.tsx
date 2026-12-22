
import { Calculator, ShieldCheck, Sparkles, Car, ClipboardList } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { getServices, type ApiService } from "../../../../api/services";
import TaxCalculatorForm, {
  type CalculatorFormData,
  type NopolParts,
} from "./calculator/TaxCalculatorForm";
import TaxEstimateResult, {
  type CalculatedResult,
} from "./calculator/TaxEstimateResult";

interface TaxCalculatorSectionProps {
  compact?: boolean;
}

export default function TaxCalculatorSection({ compact = false }: TaxCalculatorSectionProps) {
  const navigate = useNavigate();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [formData, setFormData] = useState<CalculatorFormData>({
    pajakStnk: "",
    nopol: "",
    tahunKendaraan: new Date().getFullYear().toString(),
    nik: "",
    jenisKendaraan: "motor",
    serviceId: "",
  });

  const [nopolParts, setNopolParts] = useState<NopolParts>({
    p1: "",
    p2: "",
    p3: "",
  });

  const [services, setServices] = useState<ApiService[]>([]);
  const [loadingServices, setLoadingServices] = useState(true);
  const [calculatedResult, setCalculatedResult] =
    useState<CalculatedResult | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  useEffect(() => {
    let isMounted = true;

    getServices()
      .then((res) => {
        if (isMounted) setServices(res.data || []);
      })
      .catch(() => {
        if (isMounted) toast.error("Gagal memuat layanan");
      })
      .finally(() => {
        if (isMounted) setLoadingServices(false);
      });

    return () => {
      isMounted = false;
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    if (isCalculating) return;

    const pkb = parseFloat(formData.pajakStnk.replace(/\D/g, "")) || 0;

    if (pkb <= 0) {
      toast.error(
        "Silakan masukkan nominal PKB (Pajak Kendaraan Bermotor) dari STNK Anda",
      );
      return;
    }

    if (
      !formData.nopol.trim() ||
      !/^[A-Z]{1,2}\s?[0-9]{1,4}\s?[A-Z]{1,3}$/i.test(formData.nopol.trim())
    ) {
      toast.error("Format Nomor Polisi tidak valid. Contoh: B 1234 ABC");
      return;
    }

    if (!formData.nik.trim() || formData.nik.trim().length !== 16) {
      toast.error("NIK / Nomor KTP harus 16 digit angka");
      return;
    }

    const yearInt = parseInt(formData.tahunKendaraan, 10);

    if (
      isNaN(yearInt) ||
      yearInt < 1990 ||
      yearInt > new Date().getFullYear()
    ) {
      toast.error(
        `Tahun kendaraan harus antara 1990 dan ${new Date().getFullYear()}`,
      );
      return;
    }

    const selectedService = services.find((s) => s.id === formData.serviceId);

    if (!selectedService) {
      toast.error("Silakan pilih Tipe Pengurusan Pajak");
      return;
    }

    setIsCalculating(true);

    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      const swdkllj = selectedService.swdkllj_fee;
      const biayaJasa = selectedService.service_fee;
      const adminFee = selectedService.admin_fee;
      const physicalCheckFee = selectedService.physical_check_fee;

      const totalEstimasi =
        pkb + swdkllj + biayaJasa + adminFee + physicalCheckFee;

      setCalculatedResult({
        pkb,
        swdkllj,
        biayaJasa,
        adminFee,
        physicalCheckFee,
        totalEstimasi,
        isValidated: true,
      });

      setIsCalculating(false);
      toast.success("Berhasil dihitung! Cek estimasi biaya kendaraan Anda.");
    }, 1000);
  };

  const handleProceedToCheckout = () => {
    if (!calculatedResult) return;

    const selectedService = services.find((s) => s.id === formData.serviceId);

    if (!selectedService) {
      toast.error("Layanan tidak ditemukan");
      return;
    }

    navigate("/checkout", {
      state: {
        checkoutData: {
          service: selectedService,
          pkg: "reguler",
          price: calculatedResult.totalEstimasi,
        },
        prefill: {
          nopol: formData.nopol.toUpperCase(),
          nik: formData.nik,
          tahun: formData.tahunKendaraan,
          pajakStnk: calculatedResult.pkb,
          jenisKendaraan: formData.jenisKendaraan,
          serviceId: formData.serviceId,
          estimasiPajakTotal:
            calculatedResult.totalEstimasi - calculatedResult.biayaJasa,
        },
      },
    });
  };

  return (
    <section
      id="kalkulator-form"
      className={`relative overflow-hidden ${compact ? "bg-transparent py-4 sm:py-6" : "bg-[#F7F9FC] py-16 sm:py-20 lg:py-24"}`}
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#F4B817]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#092D4B]/5 blur-3xl" />

      <div className={`relative z-10 mx-auto ${compact ? "max-w-[1480px] px-3 sm:px-5 lg:px-7" : "max-w-7xl px-4 sm:px-6 lg:px-8"}`}>
        {/* Section Header */}
        {!compact && <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#F4B817]/40 bg-[#FFF8DF] px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#092D4B]">
            <Calculator className="h-4 w-4 text-[#B88700]" />
            Kalkulator Pajak Kendaraan
          </div>

          <h2 className="mb-5 text-3xl font-extrabold leading-tight tracking-tight text-[#092D4B] sm:text-4xl md:text-5xl">
            Cek Estimasi Pajak
            <span className="mt-1 block text-[#D9A400]">
              & Biaya Layanan
            </span>
          </h2>

          <p className="mx-auto max-w-2xl text-sm leading-7 text-slate-600 sm:text-base lg:text-lg">
            Hitung estimasi total biaya perpanjangan pajak kendaraan Anda
            berdasarkan data di STNK secara transparan sebelum melakukan
            pemesanan.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 sm:text-sm">
              <ShieldCheck className="h-4 w-4 text-[#B88700]" />
              Perhitungan transparan
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 sm:text-sm">
              <Sparkles className="h-4 w-4 text-[#D9A400]" />
              Mudah dan praktis
            </div>
          </div>
        </div>}

        {compact && (
          <div className="relative mb-5 overflow-hidden rounded-[26px] border border-[#163F5D] bg-gradient-to-r from-[#071F35] via-[#092D4B] to-[#16466A] p-5 text-white shadow-xl shadow-[#092D4B]/15 sm:flex sm:items-center sm:justify-between sm:gap-8 sm:px-7 sm:py-5">
            <div className="pointer-events-none absolute -right-10 -top-24 h-52 w-52 rounded-full border-[26px] border-white/5" />
            <div className="relative">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F4B817]/25 bg-white/10 px-3 py-1 text-[9px] font-black uppercase tracking-[0.16em] text-[#F4B817]">
                <Sparkles className="h-3 w-3" /> Simulasi Biaya Kendaraan
              </span>
              <h2 className="mt-2 text-xl font-black tracking-tight sm:text-2xl">Pajak dan biaya layanan, lebih mudah dipahami.</h2>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-blue-100/75 sm:text-sm">Masukkan informasi dari STNK untuk melihat rincian estimasi sebelum memilih layanan.</p>
            </div>
            <div className="relative mt-4 flex shrink-0 items-center gap-2 sm:mt-0">
              <span className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-[10px] font-bold text-white/90">01&nbsp; Data STNK</span>
              <span className="text-[#F4B817]">→</span>
              <span className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-[10px] font-bold text-white/90">02&nbsp; Estimasi</span>
            </div>
          </div>
        )}

        {/* Calculator Content */}
        <div className={`grid items-start ${compact ? "gap-4 lg:grid-cols-12 lg:gap-5" : "gap-6 lg:grid-cols-12 lg:gap-8"}`}>
          {/* Form Input */}
          <div className="lg:col-span-7">
            <div className={`overflow-hidden rounded-[26px] border border-slate-200/80 bg-white shadow-[0_18px_55px_rgba(9,45,75,0.07)] ${compact ? "p-4 sm:p-6" : ""}`}>
              {compact ? <div className="mb-5 flex items-center gap-3 border-b border-slate-100 pb-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FFF2C5] text-[#092D4B]"><Car className="h-5 w-5" /></span>
                <div>
                  <span className="block text-[9px] font-black uppercase tracking-[0.16em] text-[#B88700]">Langkah 1 · Data kendaraan</span>
                  <h3 className="mt-0.5 text-lg font-black text-[#092D4B]">Isi informasi dari STNK</h3>
                </div>
              </div> : <div className="relative overflow-hidden bg-[#092D4B] px-5 py-6 sm:px-7">
                <div className="pointer-events-none absolute -right-12 -top-20 h-48 w-48 rounded-full border-[25px] border-white/5" />

                <div className="relative flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F4B817] text-[#092D4B]">
                    <Car className="h-6 w-6" />
                  </div>

                  <div>
                    <span className="mb-1 block text-[10px] font-bold uppercase tracking-[0.18em] text-[#F4B817]">
                      Data Kendaraan
                    </span>
                    <h3 className="text-lg font-extrabold text-white sm:text-xl">
                      Data Kendaraan Anda
                    </h3>
                    <p className="mt-1 text-xs text-blue-100/75 sm:text-sm">
                      Lengkapi data sesuai informasi pada STNK.
                    </p>
                  </div>
                </div>
              </div>}

              <div className={compact ? "" : "p-4 sm:p-7"}>
                <TaxCalculatorForm
                  formData={formData}
                  setFormData={setFormData}
                  nopolParts={nopolParts}
                  setNopolParts={setNopolParts}
                  services={services}
                  loadingServices={loadingServices}
                  isCalculating={isCalculating}
                  onSubmit={handleCalculate}
                  compact={compact}
                />
              </div>
            </div>
          </div>

          {/* Estimate Result */}
          <div className="lg:col-span-5">
            {!compact && <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_18px_55px_rgba(9,45,75,0.07)]">
              <div className="relative overflow-hidden bg-[#092D4B] px-5 py-6 sm:px-7">
                <div className="pointer-events-none absolute -right-12 -top-20 h-48 w-48 rounded-full border-[25px] border-white/5" />

                <div className="relative flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F4B817] text-[#092D4B]">
                    <ClipboardList className="h-6 w-6" />
                  </div>

                  <div>
                    <span className="mb-1 block text-[10px] font-bold uppercase tracking-[0.18em] text-[#F4B817]">
                      Hasil Perhitungan
                    </span>
                    <h3 className="text-lg font-extrabold text-white sm:text-xl">
                      Rincian Estimasi
                    </h3>
                    <p className="mt-1 text-xs text-blue-100/75 sm:text-sm">
                      Hasil perhitungan biaya kendaraan.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 sm:p-7">
                <TaxEstimateResult
                  calculatedResult={calculatedResult}
                  formData={formData}
                  onProceedToCheckout={handleProceedToCheckout}
                />
              </div>
            </div>}
            {compact && <TaxEstimateResult calculatedResult={calculatedResult} formData={formData} onProceedToCheckout={handleProceedToCheckout} compact />}
          </div>
        </div>

        {/* Information */}
        <div className={`flex items-start gap-3 rounded-2xl border border-[#F4B817]/30 p-4 ${compact ? "mt-5 bg-white shadow-sm" : "mt-8 bg-[#FFF8DF] sm:mt-10 sm:p-5"}`}>
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#092D4B]" />

          <p className="text-xs leading-6 text-slate-600 sm:text-sm">
            <span className="font-bold text-[#092D4B]">Informasi:</span>{" "}
            Hasil kalkulator merupakan estimasi biaya berdasarkan data yang
            dimasukkan dan layanan yang dipilih. Biaya akhir dapat menyesuaikan
            dengan ketentuan serta hasil verifikasi dokumen kendaraan.
          </p>
        </div>
      </div>
    </section>
  );
}
