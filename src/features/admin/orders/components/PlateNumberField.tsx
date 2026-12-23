import { AlertCircle, Check } from "lucide-react";
import Input from "../../../../shared/components/Input";
import type { PlateNumberInputState } from "../types";

interface PlateNumberFieldProps {
  plate: PlateNumberInputState;
  required?: boolean;
}

/**
 * Input nomor polisi terpisah: [Kode Wilayah] - [Nomor] - [Seri Belakang].
 */
export default function PlateNumberField({
  plate,
  required = false,
}: PlateNumberFieldProps) {
  const {
    parts,
    p1Ref,
    p2Ref,
    p3Ref,
    isComplete,
    plateNumber,
    handlePartChange,
    handleKeyDown,
  } = plate;

  return (
    <div>
      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
        Nomor Polisi (Plat) <span className="text-rose-500">*</span>
      </label>
      <div className="flex items-center gap-2 max-w-sm">
        <Input
          ref={p1Ref}
          type="text"
          placeholder="B"
          value={parts.p1}
          maxLength={2}
          onChange={(e) => handlePartChange("p1", e.target.value)}
          onKeyDown={(e) => handleKeyDown("p1", e)}
          tone="emerald"
          fullWidth={false}
          className="w-16 font-mono font-bold uppercase text-center focus:bg-white dark:focus:bg-slate-800 shrink-0"
          required={required}
        />
        <span className="text-slate-400 dark:text-slate-600 font-bold text-sm shrink-0">
          -
        </span>
        <Input
          ref={p2Ref}
          type="text"
          placeholder="1234"
          value={parts.p2}
          maxLength={4}
          onChange={(e) => handlePartChange("p2", e.target.value)}
          onKeyDown={(e) => handleKeyDown("p2", e)}
          tone="emerald"
          fullWidth={false}
          className="flex-1 font-mono font-bold uppercase text-center tracking-widest focus:bg-white dark:focus:bg-slate-800"
          required={required}
        />
        <span className="text-slate-400 dark:text-slate-600 font-bold text-sm shrink-0">
          -
        </span>
        <Input
          ref={p3Ref}
          type="text"
          placeholder="XYZ"
          value={parts.p3}
          maxLength={3}
          onChange={(e) => handlePartChange("p3", e.target.value)}
          onKeyDown={(e) => handleKeyDown("p3", e)}
          tone="emerald"
          fullWidth={false}
          className="w-20 font-mono font-bold uppercase text-center focus:bg-white dark:focus:bg-slate-800 shrink-0"
          required={required}
        />
      </div>
      {isComplete === true ? (
        <p className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-1.5 flex items-center gap-1 font-medium">
          <Check className="w-3.5 h-3.5 shrink-0" />
          Plat nomor:{" "}
          <span className="font-mono font-bold">{plateNumber}</span>
        </p>
      ) : isComplete === false ? (
        <p className="text-[11px] text-amber-600 dark:text-amber-400 mt-1.5 flex items-center gap-1 font-medium">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          Lengkapi [Wilayah] - [Nomor] - [Seri]
        </p>
      ) : (
        <p className="text-[11px] text-slate-400 mt-1">Contoh: B - 1234 - XYZ</p>
      )}
    </div>
  );
}
