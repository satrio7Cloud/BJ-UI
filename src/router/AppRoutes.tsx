import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import PageLoader from "../shared/components/PageLoader";

// Layout dimuat eager agar shell halaman langsung tampil.
import { AdminLayout } from "../features/admin/dashboard/components/layout";
import UserLayout from "../features/user/layout/UserLayout";
import ProtectedRouter from "./ProtectedRouter";

// Halaman dimuat lazy per route untuk memisahkan bundle (admin & user).
const LoginPage = lazy(() => import("../features/admin/auth/LoginPage"));
const Dashboard = lazy(() => import("../features/admin/dashboard/DashboardPage"));
const Invoices = lazy(() => import("../features/admin/invoice/Invoices"));
const SettingsPage = lazy(() => import("../features/admin/settings/SettingsPage"));
const VehiclesPage = lazy(() => import("../features/admin/vehicles/VehiclesPage"));
const CreateOrderPage = lazy(() => import("../features/admin/orders/CreateOrderPage"));
const CheckoutPage = lazy(() => import("../features/user/checkout/CheckoutPage"));
const Home = lazy(() => import("../features/user/home/HomePage"));
const QrisPaymentPage = lazy(() => import("../features/user/invoice/QrisPaymentPage"));
const ServicesPage = lazy(() => import("../features/user/services/ServicesPage"));
const MyVehiclesPage = lazy(() => import("../features/user/vehicles/MyVehiclesPage"));

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<UserLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/layanan" element={<ServicesPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/my-vehicles" element={<MyVehiclesPage />} />
          <Route path="/pay/:orderId" element={<QrisPaymentPage />} />
        </Route>
        <Route path="/admin" element={<LoginPage />} />
        <Route element={<ProtectedRouter />}>
          <Route element={<AdminLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/invoice" element={<Invoices />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/vehicles" element={<VehiclesPage />} />
            <Route path="/create-order" element={<CreateOrderPage />} />
          </Route>
        </Route>
      </Routes>
    </Suspense>
  );
}
