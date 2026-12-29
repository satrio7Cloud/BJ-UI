import {
  ArrowRight,
  ShoppingCart,
  Zap,
} from "lucide-react";
import type { ApiService } from "../../../../api/services";
import Button from "../../../../shared/components/Button";
import { getCategoryStyle } from "./categoryStyle";

interface Props {
  service: ApiService;
  selectedPkg: "reguler" | "express";
  onSelectPackage: (pkg: "reguler" | "express") => void;
  onCheckout: () => void;
  estimasiPajakTotal?: number;
}

export default function ServiceCardItem({
  service,
  selectedPkg,
  onSelectPackage,
  onCheckout,
  estimasiPajakTotal = 0,
}: Props) {
  const styles = getCategoryStyle(service.category);
  const hasExpress = service.express_fee > 0;

  return (
    <div className="group flex h-full flex-col rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-300 hover:shadow-xl hover:shadow-blue-950/5 sm:p-6">
      <div className="mb-4">
        {/* Dynamic Category Icon Container */}
        <div
          className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#092D4B] text-[#F4B817] shadow-md transition-all duration-300 group-hover:rotate-3 group-hover:bg-[#F4B817] group-hover:text-[#092D4B]`}
        >
          <styles.icon className="h-6 w-6" />
        </div>

        <span
          className={`mb-3 inline-block rounded-lg px-3 py-1.5 ${styles.bg} ${styles.text} text-[10px] font-extrabold uppercase tracking-wider`}
        >
          {service.category}
        </span>

        <h3 className="text-lg font-extrabold leading-tight text-[#092D4B] transition-colors group-hover:text-[#A87500]">
          {service.service_name}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm text-slate-500">
          {service.description ||
            `Layanan pengurusan ${service.service_name.toLowerCase()}`}
        </p>
      </div>

      <div className="mt-auto space-y-4">
        <div className="space-y-1 rounded-2xl border border-slate-200/70 bg-[#F7FAFC] p-1.5">
          {/* Reguler Option */}
          <button
            type="button"
            onClick={() => onSelectPackage("reguler")}
            className={`flex w-full cursor-pointer items-center justify-between rounded-xl border p-2.5 text-left transition-all ${
              selectedPkg === "reguler"
                ? "border-[#F4B817] bg-white shadow-xs"
                : "border-transparent hover:bg-amber-50/60"
            }`}
          >
            <div className="flex items-center gap-2">
              <div
                className={`flex h-3.5 w-3.5 items-center justify-center rounded-full border ${
                  selectedPkg === "reguler"
                    ? "border-[#F4B817] bg-[#F4B817]"
                    : "border-slate-300"
                }`}
              >
                {selectedPkg === "reguler" && (
                  <div className="h-1.5 w-1.5 rounded-full bg-[#092D4B]" />
                )}
              </div>
              <span
                className={`text-xs font-bold ${
                  selectedPkg === "reguler"
                    ? "text-[#092D4B]"
                    : "text-slate-600"
                }`}
              >
                Reguler
              </span>
            </div>
            <span
              className={`text-sm font-extrabold tabular-nums ${
                selectedPkg === "reguler"
                  ? "text-[#092D4B]"
                  : "text-slate-500"
              }`}
            >
              Rp{" "}
              {(service.service_fee + estimasiPajakTotal).toLocaleString(
                "id-ID",
              )}
            </span>
          </button>

          {/* Express Option */}
          {hasExpress && (
            <button
              type="button"
              onClick={() => onSelectPackage("express")}
              className={`flex w-full cursor-pointer items-center justify-between rounded-xl border p-2.5 text-left transition-all ${
                selectedPkg === "express"
                  ? "border-[#F4B817] bg-white shadow-xs"
                  : "border-transparent hover:bg-amber-50/60"
              }`}
            >
              <div className="flex items-center gap-2">
                <div
                  className={`flex h-3.5 w-3.5 items-center justify-center rounded-full border ${
                    selectedPkg === "express"
                      ? "border-[#F4B817] bg-[#F4B817]"
                      : "border-slate-300"
                  }`}
                >
                  {selectedPkg === "express" && (
                    <div className="h-1.5 w-1.5 rounded-full bg-[#092D4B]" />
                  )}
                </div>
                <div className="flex items-center gap-1.5">
                  <span
                    className={`text-xs font-bold ${
                      selectedPkg === "express"
                        ? "text-[#092D4B]"
                        : "text-slate-600"
                    }`}
                  >
                    Express
                  </span>
                  <span className="flex items-center gap-0.5 rounded bg-[#FFF3C4] px-1.5 py-0.5 text-[9px] font-extrabold text-[#A87500]">
                    <Zap className="h-2.5 w-2.5" /> Prioritas
                  </span>
                </div>
              </div>
              <span
                className={`text-sm font-extrabold tabular-nums ${
                  selectedPkg === "express"
                    ? "text-[#092D4B]"
                    : "text-slate-500"
                }`}
              >
                Rp{" "}
                {(service.express_fee + estimasiPajakTotal).toLocaleString(
                  "id-ID",
                )}
              </span>
            </button>
          )}
        </div>

        <p className="-mt-2 text-center text-[10px] text-slate-400">
          * Harga belum termasuk biaya admin{" "}
          {(service.admin_fee || 0) > 0
            ? `Rp ${service.admin_fee.toLocaleString("id-ID")}`
            : ""}{" "}
          &amp; cek fisik (jika ada)
        </p>

        <Button
          variant="primary"
          size="full"
          onClick={onCheckout}
          className="justify-between rounded-xl bg-[#F4B817]! text-[#092D4B]! shadow-lg shadow-amber-500/20! hover:bg-[#FFD45C]! group-hover:scale-[1.01] cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <ShoppingCart className="h-4 w-4 text-[#092D4B]" />
            <span>Pesan Sekarang</span>
          </div>
          <ArrowRight className="h-4 w-4 text-[#092D4B] transition-transform group-hover:translate-x-1" />
        </Button>
      </div>
    </div>
  );
}

