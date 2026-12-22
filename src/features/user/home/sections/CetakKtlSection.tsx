
import {
  Bike,
  Car,
  CarFront,
  CheckCircle2,
  MapPin,
  Phone,
  ShieldCheck,
  Upload,
  CreditCard,
  FileCheck,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { createOrderKTL } from "../../../../api/order";
import Button from "../../../../shared/components/Button";
import { validateDocumentUpload } from "../../../../shared/utils/fileValidation";

interface CetakKtlSectionProps {
  compact?: boolean;
}

export default function CetakKtlSection({ compact = false }: CetakKtlSectionProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState({
    customer_name: "",
    phone_number: "",
    vehicle_type: "Motor",
    region: "Jakarta",
    fee: "",
  });

  const [buktiKtlFile, setBuktiKtlFile] = useState<File | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFeeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "");
    setFormData({ ...formData, fee: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.customer_name || !formData.phone_number) {
      toast.error("Nama lengkap dan nomor WhatsApp harus diisi");
      return;
    }

    if (!buktiKtlFile) {
      toast.error("Bukti KTL/STNK harus dilampirkan");
      return;
    }

    const fileError = validateDocumentUpload(buktiKtlFile, "Bukti KTL/STNK");
    if (fileError) {
      toast.error(fileError);
      return;
    }

    const feeNum = Number(formData.fee);

    if (feeNum <= 0) {
      toast.error("Biaya seikhlasnya harus lebih dari Rp 0");
      return;
    }

    try {
      setIsLoading(true);

      const payload = new FormData();
      payload.append("customer_name", formData.customer_name);
      payload.append("phone_number", formData.phone_number);
      payload.append("vehicle_type", formData.vehicle_type);
      payload.append("region", formData.region);
      payload.append("fee", feeNum.toString());
      payload.append("bukti_ktl", buktiKtlFile);

      const response = await createOrderKTL(payload);

      if (response.data.snap_token) {
        (window as any).snap.pay(response.data.snap_token, {
          onSuccess: function (_result: any) {
            toast.success("Pembayaran berhasil! Sedang diproses oleh sistem.");
            setIsSuccess(true);
            setIsLoading(false);
          },
          onPending: function (_result: any) {
            toast.success(
              "Menunggu pembayaran Anda! Silakan selesaikan pembayaran.",
            );
            setIsSuccess(true);
            setIsLoading(false);
          },
          onError: function (_result: any) {
            toast.error("Pembayaran gagal!");
            setIsLoading(false);
          },
          onClose: function () {
            toast.error("Anda belum menyelesaikan pembayaran.");
            setIsLoading(false);
          },
        });
      } else {
        toast.success("Permintaan KTL berhasil dibuat!");
        setIsSuccess(true);
        setIsLoading(false);
      }
    } catch (error: unknown) {
      const err = error as Error;
      toast.error(err.message || "Gagal membuat permintaan KTL");
      setIsLoading(false);
    }
  };

  const inputClass = `w-full rounded-xl border px-4 py-3.5 text-sm font-medium text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-[#D9A400] focus:bg-white focus:ring-4 focus:ring-[#F4B817]/15 ${compact ? "border-slate-200 bg-white shadow-sm" : "border-slate-200 bg-slate-50"}`;

  const labelClass = compact
    ? "mb-2 block text-[11px] font-extrabold tracking-wide text-[#173A56]"
    : "mb-2 block text-xs font-extrabold uppercase tracking-wider text-[#092D4B]";

  if (isSuccess) {
    return (
      <section className={`relative overflow-hidden bg-[#F7F9FC] px-4 ${compact ? "py-10 sm:py-14" : "py-20 sm:py-28"}`}>

        <div className="relative mx-auto max-w-2xl rounded-3xl border border-slate-100 bg-white px-6 py-12 text-center shadow-xl shadow-[#092D4B]/5 sm:px-12">
          <div className="mx-auto mb-7 flex h-24 w-24 items-center justify-center rounded-3xl bg-[#FFF8DF] text-[#B88700]">
            <CheckCircle2 size={48} />
          </div>

          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#F4B817]/40 bg-[#FFF8DF] px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#092D4B]">
            <CheckCircle2 size={15} />
            Permintaan Berhasil
          </span>

          <h2 className="mb-4 text-3xl font-extrabold leading-tight text-[#092D4B] sm:text-4xl">
            Permintaan Cetak KTL Berhasil!
          </h2>

          <p className="mb-8 text-sm leading-7 text-slate-500 sm:text-base">
            Terima kasih! Pembayaran Anda sedang diproses oleh sistem. Kami
            akan segera memproses pencetakan Kartu Tanda Lunas (KTL) STNK Anda.
          </p>

          <Button
            variant="primary"
            onClick={() => setIsSuccess(false)}
          >
            Buat Permintaan Lainnya
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section
      id="cetak-ktl"
      className={`relative overflow-hidden ${compact ? "bg-transparent py-4 sm:py-6" : "bg-[#F7F9FC] py-16 sm:py-20 lg:py-24"}`}
    >
      {/* Background Decoration */}

      <div className={`relative z-10 mx-auto ${compact ? "max-w-[1480px] px-3 sm:px-5 lg:px-7" : "max-w-7xl px-4 sm:px-6 lg:px-8"}`}>
        <div className={`grid items-start ${compact ? "gap-5 lg:grid-cols-[0.78fr_1.22fr] lg:gap-6" : "gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16"}`}>

          {/* Informasi Layanan */}
          <div className={compact ? "relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#071F35] via-[#092D4B] to-[#16466A] p-6 text-white shadow-xl shadow-[#092D4B]/15 sm:p-8" : "lg:sticky lg:top-28"}>
            {compact && <div className="pointer-events-none absolute -right-14 -top-16 h-52 w-52 rounded-full border-[28px] border-white/5" />}
            <div className={`relative mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-extrabold uppercase tracking-wider ${compact ? "border border-[#F4B817]/30 bg-white/10 text-[#F4B817]" : "border border-[#F4B817]/40 bg-[#FFF8DF] text-[#092D4B]"}`}>
              <Sparkles className="h-4 w-4 text-[#B88700]" />
              Layanan Khusus BANTU URUSIN
            </div>

            <h2 className={`relative mb-5 font-extrabold leading-tight tracking-tight ${compact ? "text-3xl text-white sm:text-4xl" : "text-3xl text-[#092D4B] sm:text-4xl md:text-5xl"}`}>
              Cetak Resi
              <span className={`mt-1 block ${compact ? "text-[#F4B817]" : "text-[#D9A400]"}`}>
                KTL STNK Resmi
              </span>
            </h2>

            <p className={`relative mb-6 max-w-xl text-sm leading-7 sm:text-base ${compact ? "text-blue-100/80" : "text-slate-600"}`}>
              Bagi Anda yang sudah melakukan pembayaran pajak STNK secara
              online atau melalui minimarket seperti Indomaret, Alfamart,
              Tokopedia, dan lainnya, kami bantu cetak fisik Kartu Tanda
              Lunas (KTL) tanpa perlu antre ke Samsat.
            </p>

            {/* Feature Cards */}
            <div className={compact ? "relative space-y-3" : "space-y-4"}>
              <div className={`group flex items-start gap-4 rounded-2xl border p-4 transition-all duration-300 ${compact ? "border-white/10 bg-white/5 hover:bg-white/10" : "border-slate-100 bg-white p-5 shadow-sm hover:-translate-y-1 hover:border-[#F4B817]/50 hover:shadow-lg"}`}>
                <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform group-hover:scale-105 ${compact ? "bg-[#F4B817] text-[#092D4B]" : "bg-[#092D4B] text-[#F4B817]"}`}>
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div>
                  <h4 className={`mb-1 font-bold ${compact ? "text-white" : "text-[#092D4B]"}`}>
                    Resmi & Sah Hukum
                  </h4>
                  <p className={`text-xs leading-6 sm:text-sm ${compact ? "text-blue-100/70" : "text-slate-500"}`}>
                    Proses pencetakan legal dan langsung divalidasi ke Samsat.
                  </p>
                </div>
              </div>

              <div className={`group flex items-start gap-4 rounded-2xl border p-4 transition-all duration-300 ${compact ? "border-white/10 bg-white/5 hover:bg-white/10" : "border-slate-100 bg-white p-5 shadow-sm hover:-translate-y-1 hover:border-[#F4B817]/50 hover:shadow-lg"}`}>
                <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform group-hover:scale-105 ${compact ? "bg-[#F4B817] text-[#092D4B]" : "bg-[#F4B817] text-[#092D4B]"}`}>
                  <CreditCard className="h-6 w-6" />
                </div>
                <div>
                  <h4 className={`mb-1 font-bold ${compact ? "text-white" : "text-[#092D4B]"}`}>
                    Biaya Jasa Seikhlasnya
                  </h4>
                  <p className={`text-xs leading-6 sm:text-sm ${compact ? "text-blue-100/70" : "text-slate-500"}`}>
                    Tentukan sendiri nilai apresiasi jasa sesuai kenyamanan
                    Anda.
                  </p>
                </div>
              </div>

              <div className={`group flex items-start gap-4 rounded-2xl border p-4 transition-all duration-300 ${compact ? "border-white/10 bg-white/5 hover:bg-white/10" : "border-slate-100 bg-white p-5 shadow-sm hover:-translate-y-1 hover:border-[#F4B817]/50 hover:shadow-lg"}`}>
                <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform group-hover:scale-105 ${compact ? "bg-[#F4B817] text-[#092D4B]" : "bg-[#092D4B] text-[#F4B817]"}`}>
                  <FileCheck className="h-6 w-6" />
                </div>
                <div>
                  <h4 className={`mb-1 font-bold ${compact ? "text-white" : "text-[#092D4B]"}`}>
                    Proses Lebih Praktis
                  </h4>
                  <p className={`text-xs leading-6 sm:text-sm ${compact ? "text-blue-100/70" : "text-slate-500"}`}>
                    Ajukan permintaan secara online tanpa harus datang langsung
                    untuk melakukan pemesanan.
                  </p>
                </div>
              </div>
            </div>

            {/* Information Note */}
            <div className={`relative mt-5 flex items-start gap-3 rounded-2xl border p-4 ${compact ? "border-[#F4B817]/30 bg-[#F4B817]/10" : "border-[#F4B817]/30 bg-[#FFF8DF] p-5"}`}>
              <ShieldCheck className={`mt-0.5 h-5 w-5 shrink-0 ${compact ? "text-[#F4B817]" : "text-[#092D4B]"}`} />
              <p className={`text-xs leading-6 ${compact ? "text-blue-100/80" : "text-slate-600"}`}>
                Pastikan bukti pembayaran atau foto STNK yang Anda unggah dapat
                terbaca dengan jelas agar proses pemeriksaan berjalan lancar.
              </p>
            </div>
          </div>

          {/* Formulir */}
          <div className="w-full">
          <div className={`overflow-hidden border shadow-[0_20px_60px_rgba(9,45,75,0.09)] ${compact ? "rounded-[28px] border-slate-200 bg-[#F5F7FA]" : "rounded-3xl border-slate-200/80 bg-white"}`}>

              {/* Form Header */}
              {!compact ? <div className="relative overflow-hidden bg-[#092D4B] px-6 py-7 sm:px-8 sm:py-8">
                <div className="pointer-events-none absolute -right-12 -top-20 h-56 w-56 rounded-full border-[28px] border-white/5" />

                <div className="relative flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F4B817] text-[#092D4B] shadow-lg shadow-black/10">
                    <Car className="h-7 w-7" />
                  </div>
                  <div>
                    <span className="mb-1 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#F4B817]">
                      BANTU URUSIN
                    </span>
                    <h3 className="text-xl font-extrabold text-white sm:text-2xl">
                      Formulir Cetak KTL
                    </h3>
                    <p className="mt-1 text-xs text-blue-100/75 sm:text-sm">
                      Lengkapi data berikut untuk mengajukan permintaan.
                    </p>
                  </div>
                </div>
              </div> : <div className="relative overflow-hidden border-b border-[#234D6C] bg-gradient-to-r from-[#092D4B] via-[#103B5C] to-[#16496C] px-5 py-5 text-white sm:px-7">
                <div className="pointer-events-none absolute -right-8 -top-20 h-48 w-48 rounded-full border-[24px] border-white/5" />
                <div className="relative flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F4B817] text-[#092D4B]"><Car className="h-5 w-5" /></span>
                  <div><span className="text-[10px] font-black uppercase tracking-[0.18em] text-[#F4B817]">Data Pengajuan · 01</span>
                  <h3 className="mt-1 text-lg font-black text-white sm:text-xl">Lengkapi detail pemohon</h3>
                  <p className="mt-1 text-xs text-blue-100/75">Kolom bertanda bintang wajib diisi.</p></div>
                </div>
              </div>}

              <form onSubmit={handleSubmit} className={`space-y-5 ${compact ? "p-4 sm:p-6" : "space-y-6 p-5 sm:p-8"}`}>

                {/* Nama dan Nomor WhatsApp */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>
                      Nama Lengkap <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="customer_name"
                      value={formData.customer_name}
                      onChange={handleChange}
                      placeholder="Sesuai nama STNK"
                      className={inputClass}
                      required
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      <span className="inline-flex items-center gap-1.5">
                        <Phone className="h-3.5 w-3.5 text-[#D9A400]" />
                        Nomor WhatsApp
                        <span className="text-red-500">*</span>
                      </span>
                    </label>
                    <input
                      type="tel"
                      name="phone_number"
                      value={formData.phone_number}
                      onChange={handleChange}
                      placeholder="08123456789"
                      className={inputClass}
                      required
                    />
                  </div>
                </div>

                {/* Jenis Kendaraan */}
                <div>
                  <label className={labelClass}>
                    <span className="inline-flex items-center gap-1.5">
                      <Car className="h-3.5 w-3.5 text-[#D9A400]" />
                      Jenis Kendaraan
                    </span>
                    <span className="ml-1 text-red-500">*</span>
                  </label>

                  <div className="grid grid-cols-2 gap-3">
                    {["Motor", "Mobil"].map((type) => (
                      <label
                        key={type}
                        className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-4 transition-all duration-200 ${
                          formData.vehicle_type === type
                            ? compact ? "border-[#092D4B] bg-[#092D4B] font-bold text-white shadow-lg shadow-[#092D4B]/20 ring-2 ring-[#F4B817]" : "border-[#092D4B] bg-[#092D4B] font-bold text-white shadow-lg shadow-[#092D4B]/15"
                            : compact ? "border-slate-200 bg-white font-medium text-slate-600 hover:border-[#D9A400] hover:bg-[#FFFDF5]" : "border-slate-200 bg-slate-50 font-medium text-slate-600 hover:border-[#D9A400] hover:bg-[#FFFDF5]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="vehicle_type"
                          value={type}
                          checked={formData.vehicle_type === type}
                          onChange={handleChange}
                          className="sr-only"
                        />
                        <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${formData.vehicle_type === type ? "bg-[#F4B817] text-[#092D4B]" : "bg-slate-100 text-slate-500"}`}>{type === "Motor" ? <Bike className="h-5 w-5" /> : <CarFront className="h-5 w-5" />}</span>
                        <span className="text-sm">{type}</span>
                        {compact && formData.vehicle_type === type && <CheckCircle2 className="ml-auto h-4 w-4 text-[#F4B817]" />}
                      </label>
                    ))}
                  </div>
                </div>

                {/* Wilayah Samsat */}
                <div>
                  <label className={labelClass}>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#D9A400]" />
                      Wilayah Samsat
                      <span className="text-red-500">*</span>
                    </span>
                  </label>

                  <select
                    name="region"
                    value={formData.region}
                    onChange={handleChange}
                    className={inputClass}
                    required
                  >
                    <option value="Jakarta">Jakarta</option>
                    <option value="Tangerang">Tangerang</option>
                    <option value="Depok">Depok</option>
                    <option value="Bekasi">Bekasi</option>
                  </select>
                </div>

                {/* Upload File */}
                <div>
                  <label className={labelClass}>
                    <span className="inline-flex items-center gap-1.5">
                      <Upload className="h-3.5 w-3.5 text-[#D9A400]" />
                      Bukti Bayar / Foto STNK
                      <span className="text-red-500">*</span>
                    </span>
                  </label>

                  <div className={`rounded-2xl border-2 border-dashed p-5 transition-all hover:border-[#D9A400] hover:bg-[#FFFDF5] ${compact ? "border-[#D5DEE8] bg-white" : "border-slate-200 bg-slate-50"}`}>
                    <div className="mb-3 flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF3C4] text-[#092D4B]">
                        <Upload className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#092D4B]">
                          Unggah dokumen Anda
                        </p>
                        <p className="text-xs text-slate-400">
                          JPG, PNG, atau PDF
                        </p>
                      </div>
                    </div>

                    <input
                      type="file"
                      accept="image/jpeg,image/png,application/pdf"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) {
                          setBuktiKtlFile(null);
                          return;
                        }
                        const error = validateDocumentUpload(file, "Bukti KTL/STNK");
                        if (error) {
                          toast.error(error);
                          e.target.value = "";
                          setBuktiKtlFile(null);
                          return;
                        }
                        setBuktiKtlFile(file);
                      }}
                      className="w-full cursor-pointer text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-[#092D4B] file:px-4 file:py-2.5 file:text-xs file:font-bold file:text-white file:transition-colors hover:file:bg-[#12466D]"
                      required
                    />

                    {buktiKtlFile && (
                      <div className="mt-4 flex items-start gap-2 rounded-xl border border-[#F4B817]/30 bg-[#FFF8DF] p-3">
                        <FileCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#092D4B]" />
                        <p className="break-all text-xs font-semibold text-[#092D4B]">
                          File dipilih: {buktiKtlFile.name}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Biaya Jasa */}
                <div className={`rounded-2xl border p-5 ${compact ? "border-[#234D6C] bg-gradient-to-br from-[#0B304D] to-[#16496C] shadow-md" : "border-[#F4B817]/30 bg-[#FFFDF5]"}`}>
                  <label className={`${labelClass} ${compact ? "text-white" : ""}`}>
                    Nominal Biaya Jasa (Seikhlasnya)
                    <span className="ml-1 text-red-500">*</span>
                  </label>

                  <div className="relative">
                    <span className={`absolute inset-y-0 left-0 flex items-center pl-4 text-sm font-extrabold ${compact ? "text-[#B88700]" : "text-[#092D4B]"}`}>
                      Rp
                    </span>
                    <input
                      type="text"
                      value={
                        formData.fee
                          ? Number(formData.fee).toLocaleString("id-ID")
                          : ""
                      }
                      onChange={handleFeeChange}
                      placeholder="0"
                      className="w-full rounded-xl border border-[#F4B817]/50 bg-white py-4 pl-12 pr-4 text-xl font-extrabold text-[#092D4B] outline-none transition-all placeholder:text-slate-300 focus:border-[#D9A400] focus:ring-4 focus:ring-[#F4B817]/15"
                      required
                    />
                  </div>

                  <p className={`mt-3 text-xs leading-5 ${compact ? "text-blue-100/70" : "text-slate-500"}`}>
                    Masukkan nominal apresiasi jasa sesuai keinginan Anda.
                    Minimal Rp1.
                  </p>
                </div>

                {/* Submit */}
                <div className="pt-1">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className={`w-full rounded-xl py-4 text-sm font-bold shadow-lg transition-all active:scale-[0.98] sm:rounded-2xl sm:text-base ${compact ? "bg-gradient-to-r from-[#092D4B] to-[#16496C] text-white ring-1 ring-[#F4B817] shadow-[#092D4B]/25 hover:from-[#123F61] hover:to-[#1D5C82]" : "bg-[#092D4B] text-white shadow-[#092D4B]/20 hover:bg-[#12466D]"}`}
                    isLoading={isLoading}
                  >
                    <span className="inline-flex items-center justify-center gap-2">
                      <ShieldCheck className={`h-5 w-5 ${compact ? "text-[#F4B817]" : ""}`} />
                      Kirim Permintaan & Bayar
                    </span>
                  </Button>

                  <p className={`mt-4 text-center text-xs leading-5 ${compact ? "text-slate-500" : "text-slate-400"}`}>
                    Pastikan seluruh data sudah benar sebelum mengirim
                    permintaan.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
