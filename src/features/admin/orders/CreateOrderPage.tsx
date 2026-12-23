import { FilePlus, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  CustomerSection,
  OrderSummaryCard,
  ServiceSection,
  ShippingSection,
  VehicleSection,
} from "./components";
import {
  useCreateOrderSubmit,
  useCustomerVehicleForm,
  useMasterData,
  usePlateNumberInput,
  useServiceForm,
  useShippingForm,
} from "./hooks";

export default function CreateOrderPage() {
  const navigate = useNavigate();

  const { customers, services, models, isLoadingInitial } = useMasterData();
  const shipping = useShippingForm();
  const customerVehicle = useCustomerVehicleForm(
    customers,
    shipping.setPickupAddress,
    shipping.setPostalCode,
  );
  const service = useServiceForm(services);
  const plate = usePlateNumberInput();

  const totalCost =
    service.taxAmount +
    service.serviceFee +
    service.adminFee +
    service.physicalCheckFee +
    shipping.deliveryFee +
    service.expressFee;

  const { isSubmitting, handleSubmit } = useCreateOrderSubmit({
    selectedServiceId: service.selectedServiceId,
    selectedCustomerId: customerVehicle.selectedCustomerId,
    isNewCustomer: customerVehicle.isNewCustomer,
    newCustomerData: customerVehicle.newCustomerData,
    selectedVehicleId: customerVehicle.selectedVehicleId,
    isNewVehicle: customerVehicle.isNewVehicle,
    plateParts: plate.parts,
    newVehicleData: customerVehicle.newVehicleData,
    currentYear: customerVehicle.currentYear,
    selectedDeliveryMethod: shipping.selectedDeliveryMethod,
    requiresCourier: shipping.requiresCourier,
    selectedRate: shipping.selectedRate,
    postalCode: shipping.postalCode,
    pickupAddress: shipping.pickupAddress,
    pickupMethod: shipping.pickupMethod,
    returnMethod: shipping.returnMethod,
    notes: shipping.notes,
    serviceLevel: service.serviceLevel,
    taxAmount: service.taxAmount,
    serviceFee: service.serviceFee,
    adminFee: service.adminFee,
    physicalCheckFee: service.physicalCheckFee,
    deliveryFee: shipping.deliveryFee,
    expressFee: service.expressFee,
    isNameTransferRequired: service.isNameTransferRequired,
    samsatOrigin: service.samsatOrigin,
    samsatDestination: service.samsatDestination,
    courierNote: shipping.courierNote,
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header Halaman */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400">
              <FilePlus className="w-6 h-6 stroke-2" />
            </span>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                Buat Pesanan Baru
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                Input pesanan manual untuk pelanggan walk-in, via WhatsApp, atau
                telepon kantor.
              </p>
            </div>
          </div>
        </div>
      </div>

      {isLoadingInitial ? (
        <div className="py-24 flex flex-col items-center justify-center gap-3 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
          <p className="text-xs text-slate-500 font-medium">
            Menyiapkan data master pelanggan, kendaraan, dan layanan...
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Kolom Kiri: Form Input Lengkap (2 Kolom) */}
            <div className="lg:col-span-2 space-y-6">
              <CustomerSection
                isNewCustomer={customerVehicle.isNewCustomer}
                onSelectExisting={customerVehicle.handleSelectExistingCustomer}
                onSelectNew={customerVehicle.handleSelectNewCustomer}
                customerSearchQuery={customerVehicle.customerSearchQuery}
                onSearchQueryChange={customerVehicle.setCustomerSearchQuery}
                filteredCustomers={customerVehicle.filteredCustomers}
                selectedCustomerId={customerVehicle.selectedCustomerId}
                onCustomerChange={customerVehicle.setSelectedCustomerId}
                newCustomerData={customerVehicle.newCustomerData}
                setNewCustomerData={customerVehicle.setNewCustomerData}
              />

              <VehicleSection
                isNewCustomer={customerVehicle.isNewCustomer}
                isNewVehicle={customerVehicle.isNewVehicle}
                onSelectGarage={() => customerVehicle.setIsNewVehicle(false)}
                onSelectNewVehicle={() => customerVehicle.setIsNewVehicle(true)}
                isLoadingVehicles={customerVehicle.isLoadingVehicles}
                vehicles={customerVehicle.vehicles}
                models={models}
                selectedVehicleId={customerVehicle.selectedVehicleId}
                onVehicleChange={customerVehicle.setSelectedVehicleId}
                newVehicleData={customerVehicle.newVehicleData}
                setNewVehicleData={customerVehicle.setNewVehicleData}
                plate={plate}
                currentYear={customerVehicle.currentYear}
                availableYears={customerVehicle.availableYears}
              />

              <ServiceSection
                services={services}
                selectedServiceId={service.selectedServiceId}
                setSelectedServiceId={service.setSelectedServiceId}
                serviceLevel={service.serviceLevel}
                setServiceLevel={service.setServiceLevel}
                isNameTransferRequired={service.isNameTransferRequired}
                setIsNameTransferRequired={service.setIsNameTransferRequired}
                samsatOrigin={service.samsatOrigin}
                setSamsatOrigin={service.setSamsatOrigin}
                samsatDestination={service.samsatDestination}
                setSamsatDestination={service.setSamsatDestination}
              />

              <ShippingSection
                deliveryMethods={shipping.deliveryMethods}
                pickupMethod={shipping.pickupMethod}
                onPickupMethodChange={shipping.handlePickupMethodChange}
                selectedDeliveryMethod={shipping.selectedDeliveryMethod}
                requiresCourier={shipping.requiresCourier}
                postalCode={shipping.postalCode}
                onPostalCodeChange={shipping.setPostalCode}
                isLoadingRates={shipping.isLoadingRates}
                pickupAddress={shipping.pickupAddress}
                onPickupAddressChange={shipping.setPickupAddress}
                shippingRates={shipping.shippingRates}
                selectedRate={shipping.selectedRate}
                onRateChange={shipping.handleRateChange}
                ratesErrorMessage={shipping.ratesErrorMessage}
                notes={shipping.notes}
                onNotesChange={shipping.setNotes}
              />
            </div>

            {/* Kolom Kanan: Rincian Biaya Sticky (1 Kolom) */}
            <OrderSummaryCard
              serviceFee={service.serviceFee}
              setServiceFee={service.setServiceFee}
              adminFee={service.adminFee}
              setAdminFee={service.setAdminFee}
              taxAmount={service.taxAmount}
              setTaxAmount={service.setTaxAmount}
              physicalCheckFee={service.physicalCheckFee}
              setPhysicalCheckFee={service.setPhysicalCheckFee}
              expressFee={service.expressFee}
              setExpressFee={service.setExpressFee}
              deliveryFee={shipping.deliveryFee}
              setDeliveryFee={shipping.setDeliveryFee}
              serviceLevel={service.serviceLevel}
              totalCost={totalCost}
              isSubmitting={isSubmitting}
              isLoadingInitial={isLoadingInitial}
              onCancel={() => navigate("/dashboard")}
            />
          </div>
        </form>
      )}
    </div>
  );
}
