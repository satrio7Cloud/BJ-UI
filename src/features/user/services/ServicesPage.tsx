import {
  Car,
  CheckCircle,
  CreditCard,
  FileText,
  Headphones,
  LayoutGrid,
  Loader2,
  Search,
  ShieldCheck,
  User,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getServices, type ApiService } from "../../../api/services";
import heroImg from "../../../assets/hero.webp";
import Footer from "../../../shared/layout/Footer";
import Header from "../../../shared/layout/Header";
import ServiceCardItem from "./components/ServiceCardItem";

const getCategoryFilterIcon = (category: string) => {
  const cat = category.toLowerCase();
  if (cat === "semua") return <LayoutGrid className="w-4 h-4" />;
  if (cat.includes("payment")) return <CreditCard className="w-4 h-4" />;
  if (cat.includes("mutasi")) return <Car className="w-4 h-4" />;
  if (cat.includes("balik")) return <User className="w-4 h-4" />;
  return <FileText className="w-4 h-4" />;
};

export default function ServicesPage() {
  const [services, setServices] = useState<ApiService[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const location = useLocation();
  const navigate = useNavigate();
  const prefill = location.state?.prefill;
  const vehicleType = prefill?.jenisKendaraan;
  const serviceId = prefill?.serviceId;
  const estimasiPajakTotal = prefill?.estimasiPajakTotal || 0;

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [selectedPackages, setSelectedPackages] = useState<
    Record<string, "reguler" | "express">
  >({});

  const handleSelectPackage = (id: string, pkg: "reguler" | "express") => {
    setSelectedPackages((prev) => ({ ...prev, [id]: pkg }));
  };

  useEffect(() => {
    let isMounted = true;
    getServices()
      .then((response) => {
        if (isMounted) setServices(response.data || []);
      })
      .catch((err: unknown) => {
        if (isMounted)
          setError(
            err instanceof Error ? err.message : "Gagal memuat layanan",
          );
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const categories = [
    "Semua",
    ...Array.from(new Set(services.map((s) => s.category))),
  ];

  const filteredServices = services.filter((service) => {
    const matchesSearch = service.service_name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "Semua" || service.category === selectedCategory;

    let matchesVehicle = true;
    if (vehicleType === "mobil") {
      matchesVehicle = !service.service_name.toLowerCase().includes("motor");
    } else if (vehicleType === "motor") {
      matchesVehicle = !service.service_name.toLowerCase().includes("mobil");
    }

    if (serviceId) {
      return service.id === serviceId;
    }

    return matchesSearch && matchesCategory && matchesVehicle;
  });

  const handleCheckout = (service: ApiService) => {
    const pkg = selectedPackages[service.id] || "reguler";
    const price =
      (pkg === "reguler" ? service.service_fee : service.express_fee) +
      estimasiPajakTotal;
    navigate("/checkout", {
      state: {
        checkoutData: { service, pkg, price },
        prefill,
      },
    });
  };

  return (
    <div className="flex-1 flex flex-col bg-transparent relative">
      <Header />

      <main className="flex-1 pt-4 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Hero Banner Section */}
          <div className="relative mb-10 overflow-hidden rounded-3xl bg-linear-to-r from-[#071F35] via-[#092D4B] to-[#123D5C] px-5 py-10 text-white shadow-xl shadow-[#092D4B]/15 sm:px-8 sm:py-12 md:py-16">
            <img
              src={heroImg}
              alt=""
              width={1280}
              height={720}
              loading="lazy"
              decoding="async"
              className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-[45%] object-cover opacity-20 mix-blend-overlay md:block"
            />
            <span
              className="pointer-events-none absolute -right-10 -top-20 h-52 w-52 rounded-full border-white/5"
              style={{ borderWidth: 26 }}
            />

            <div className="relative z-10 max-w-xl">
              <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F4B817]/30 bg-[#F4B817]/10 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#F4B817]">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                Layanan Administrasi Kendaraan
              </span>
              <h1 className="mb-4 text-3xl font-black leading-tight tracking-tight sm:text-4xl md:text-5xl">
                Pilih Layanan Anda
              </h1>
              <div className="mb-5 h-1.5 w-16 rounded-full bg-[#F4B817]" />
              <p className="mb-8 text-sm leading-relaxed text-blue-100/80 md:text-base">
                Temukan layanan administrasi kendaraan yang sesuai dengan
                kebutuhan Anda.
              </p>

              {/* Search Input */}
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                  <Search className="h-5 w-5 text-[#A87500]" />
                </div>
                <input
                  type="text"
                  placeholder="Cari layanan (mis: STNK, Mutasi)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="block w-full rounded-2xl border border-transparent bg-white py-3.5 pl-12 pr-4 text-slate-900 shadow-md transition-all placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#F4B817] sm:py-4"
                />
              </div>
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="mb-10">
            <div className="flex flex-wrap gap-2.5 sm:gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-bold transition-all sm:px-5 ${
                    selectedCategory === category
                      ? "border-[#F4B817] bg-[#F4B817] text-[#092D4B] shadow-md shadow-amber-500/20"
                      : "border-slate-200 bg-white text-slate-600 hover:border-[#F4B817] hover:bg-amber-50 hover:text-[#092D4B]"
                  }`}
                >
                  {getCategoryFilterIcon(category)}
                  <span>{category}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Services Grid */}
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="h-8 w-8 animate-spin text-[#D99B08]" />
            </div>
          ) : error ? (
            <div className="rounded-xl bg-red-50 p-4 text-center text-red-600">
              {error}
            </div>
          ) : filteredServices.length === 0 ? (
            <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center">
              <p className="text-lg text-slate-500">
                Tidak ada layanan yang ditemukan.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {filteredServices.map((service) => (
                <ServiceCardItem
                  key={service.id}
                  service={service}
                  selectedPkg={selectedPackages[service.id] || "reguler"}
                  onSelectPackage={(pkg) =>
                    handleSelectPackage(service.id, pkg)
                  }
                  onCheckout={() => handleCheckout(service)}
                  estimasiPajakTotal={estimasiPajakTotal}
                />
              ))}
            </div>
          )}

          {/* Bottom Highlights Trust Banner */}
          <div className="mt-16 grid grid-cols-1 gap-5 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:grid-cols-2 md:grid-cols-4 md:gap-6 md:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#092D4B] text-[#F4B817]">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#092D4B]">
                  Aman &amp; Terpercaya
                </h4>
                <p className="mt-0.5 text-xs text-slate-500">
                  Data Anda terlindungi
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF3C4] text-[#A87500]">
                <Zap className="h-6 w-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#092D4B]">
                  Proses Cepat
                </h4>
                <p className="mt-0.5 text-xs text-slate-500">
                  Layanan cepat dan efisien
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF3C4] text-[#A87500]">
                <Headphones className="h-6 w-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#092D4B]">
                  Dukungan 24/7
                </h4>
                <p className="mt-0.5 text-xs text-slate-500">
                  Tim kami siap membantu
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#092D4B] text-[#F4B817]">
                <CheckCircle className="h-6 w-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#092D4B]">
                  100% Transparan
                </h4>
                <p className="mt-0.5 text-xs text-slate-500">
                  Tanpa biaya tersembunyi
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
