import type { Dispatch, SetStateAction } from "react";
import { Search, User } from "lucide-react";
import type { Customer } from "../../../../api/customer";
import Input from "../../../../shared/components/Input";
import Select from "../../../../shared/components/Select";
import type { NewCustomerForm } from "../types";

interface CustomerSectionProps {
  isNewCustomer: boolean;
  onSelectExisting: () => void;
  onSelectNew: () => void;
  customerSearchQuery: string;
  onSearchQueryChange: (value: string) => void;
  filteredCustomers: Customer[];
  selectedCustomerId: string;
  onCustomerChange: (value: string) => void;
  newCustomerData: NewCustomerForm;
  setNewCustomerData: Dispatch<SetStateAction<NewCustomerForm>>;
}

export default function CustomerSection({
  isNewCustomer,
  onSelectExisting,
  onSelectNew,
  customerSearchQuery,
  onSearchQueryChange,
  filteredCustomers,
  selectedCustomerId,
  onCustomerChange,
  newCustomerData,
  setNewCustomerData,
}: CustomerSectionProps) {
  return (
    <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <User className="w-5 h-5 text-blue-600" />
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            1. Data Pelanggan
          </h2>
        </div>

        <div className="flex rounded-xl bg-slate-100 dark:bg-slate-800 p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={onSelectExisting}
            className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
              !isNewCustomer
                ? "bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-xs"
                : "text-slate-600 dark:text-slate-400"
            }`}
          >
            Pelanggan Terdaftar
          </button>
          <button
            type="button"
            onClick={onSelectNew}
            className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
              isNewCustomer
                ? "bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-xs"
                : "text-slate-600 dark:text-slate-400"
            }`}
          >
            + Pelanggan Baru
          </button>
        </div>
      </div>

      {!isNewCustomer ? (
        <div className="space-y-3">
          <div className="relative">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              placeholder="Cari pelanggan berdasarkan Nama / No. HP / NIK..."
              value={customerSearchQuery}
              onChange={(e) => onSearchQueryChange(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
            />
          </div>
          <Select
            value={selectedCustomerId}
            onChange={(e) => onCustomerChange(e.target.value)}
            required
          >
            <option value="">-- Pilih Pelanggan Terdaftar --</option>
            {filteredCustomers.map((c) => (
              <option key={c.id} value={c.id}>
                {c.fullname} ({c.phone_number || "Tanpa No HP"}{" "}
                {c.nik ? `- NIK: ${c.nik}` : ""})
              </option>
            ))}
          </Select>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Nama Lengkap <span className="text-rose-500">*</span>
            </label>
            <Input
              type="text"
              placeholder="Contoh: Budi Santoso"
              value={newCustomerData.fullname}
              onChange={(e) =>
                setNewCustomerData((prev) => ({
                  ...prev,
                  fullname: e.target.value,
                }))
              }
              required={isNewCustomer}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Nomor WhatsApp <span className="text-rose-500">*</span>
            </label>
            <Input
              type="tel"
              placeholder="Contoh: 08123456789"
              value={newCustomerData.phone_number}
              onChange={(e) =>
                setNewCustomerData((prev) => ({
                  ...prev,
                  phone_number: e.target.value.replace(/\D/g, ""),
                }))
              }
              required={isNewCustomer}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              NIK (KTP 16 Digit)
            </label>
            <Input
              type="text"
              maxLength={16}
              placeholder="Contoh: 3201234567890001"
              value={newCustomerData.nik}
              onChange={(e) =>
                setNewCustomerData((prev) => ({
                  ...prev,
                  nik: e.target.value.replace(/\D/g, ""),
                }))
              }
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Email
            </label>
            <Input
              type="email"
              placeholder="pelanggan@example.com"
              value={newCustomerData.email}
              onChange={(e) =>
                setNewCustomerData((prev) => ({
                  ...prev,
                  email: e.target.value,
                }))
              }
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Alamat Domisili
            </label>
            <Input
              type="text"
              placeholder="Jalan, RT/RW, Kelurahan, Kecamatan, Kota"
              value={newCustomerData.address}
              onChange={(e) =>
                setNewCustomerData((prev) => ({
                  ...prev,
                  address: e.target.value,
                }))
              }
            />
          </div>
        </div>
      )}
    </div>
  );
}
