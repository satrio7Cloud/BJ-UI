import type { Dispatch, ReactNode, SetStateAction } from "react";
import { Check, Loader2, Zap } from "lucide-react";
import Button from "../../../../shared/components/Button";
import Input from "../../../../shared/components/Input";
import type { ServiceLevel } from "../types";

interface OrderSummaryCardProps {
  serviceFee: number;
  setServiceFee: Dispatch<SetStateAction<number>>;
  adminFee: number;
  setAdminFee: Dispatch<SetStateAction<number>>;
  taxAmount: number;
  setTaxAmount: Dispatch<SetStateAction<number>>;
  physicalCheckFee: number;
  setPhysicalCheckFee: Dispatch<SetStateAction<number>>;
  expressFee: number;
  setExpressFee: Dispatch<SetStateAction<number>>;
  deliveryFee: number;
  setDeliveryFee: Dispatch<SetStateAction<number>>;
  serviceLevel: ServiceLevel;
  totalCost: number;
  isSubmitting: boolean;
  isLoadingInitial: boolean;
  onCancel: () => void;
}

interface FeeRowProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  labelClassName?: string;
  valueClassName?: string;
  placeholder?: string;
  labelIcon?: ReactNode;
}

function FeeRow({
  label,
  value,
  onChange,
  labelClassName = "text-slate-500 dark:text-slate-400",
  valueClassName = "font-mono font-semibold",
  placeholder,
  labelIcon,
}: FeeRowProps) {
  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <span className={labelClassName}>
          {labelIcon}
          {label}
        </span>
        <span className={valueClassName}>Rp {value.toLocaleString("id-ID")}</span>
      </div>
        <Input
          type="number"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          inputSize="sm"
          className="font-mono text-right"
        />
    </div>
  );
}

export default function OrderSummaryCard({
  serviceFee,
  setServiceFee,
  adminFee,
  setAdminFee,
  taxAmount,
  setTaxAmount,
  physicalCheckFee,
  setPhysicalCheckFee,
  expressFee,
  setExpressFee,
  deliveryFee,
  setDeliveryFee,
  serviceLevel,
  totalCost,
  isSubmitting,
  isLoadingInitial,
  onCancel,
}: OrderSummaryCardProps) {
  return (
    <div className="lg:col-span-1 sticky top-8 space-y-6">
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
        <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
            Rincian Pembayaran
          </span>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1">
            Biaya & Tagihan Resmi
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Admin dapat menyesuaikan nominal di bawah ini jika diperlukan.
          </p>
        </div>

        <div className="space-y-3.5 text-xs sm:text-sm">
          <FeeRow
            label="Biaya Jasa:"
            value={serviceFee}
            onChange={setServiceFee}
          />
          <FeeRow
            label="Biaya Admin Kantor:"
            value={adminFee}
            onChange={setAdminFee}
          />
          <FeeRow
            label="Pajak Kendaraan (PKB):"
            value={taxAmount}
            onChange={setTaxAmount}
            placeholder="0"
          />
          <FeeRow
            label="Cek Fisik Kendaraan:"
            value={physicalCheckFee}
            onChange={setPhysicalCheckFee}
          />
          {serviceLevel === "EXPRESS" && (
            <FeeRow
              label="Biaya Express:"
              value={expressFee}
              onChange={setExpressFee}
              labelClassName="text-orange-600 font-semibold flex items-center gap-1"
              valueClassName="font-mono font-semibold text-orange-600"
              labelIcon={<Zap size={11} />}
            />
          )}
          <FeeRow
            label="Biaya Antar/Jemput:"
            value={deliveryFee}
            onChange={setDeliveryFee}
          />
        </div>

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Total Biaya Keseluruhan
          </span>
          <div className="text-2xl font-black text-blue-600 dark:text-blue-400 font-mono">
            Rp {totalCost.toLocaleString("id-ID")}
          </div>
        </div>

        <div className="space-y-2.5 pt-2">
          <Button
            type="submit"
            variant="primary"
            disabled={isSubmitting || isLoadingInitial}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2 cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Memproses Pesanan...</span>
              </>
            ) : (
              <>
                <Check className="w-4 h-4 stroke-[2.5]" />
                <span>Buat Pesanan Sekarang</span>
              </>
            )}
          </Button>

          <Button
            type="button"
            variant="ghost"
            onClick={onCancel}
            disabled={isSubmitting}
            className="w-full text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
          >
            Batal
          </Button>
        </div>
      </div>
    </div>
  );
}
