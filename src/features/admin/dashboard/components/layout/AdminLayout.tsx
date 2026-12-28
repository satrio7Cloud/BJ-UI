import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Menu } from "lucide-react";
import Button from "../../../../../shared/components/Button";
import ErrorBoundary, {
  RouteErrorBoundary,
} from "../../../../../shared/components/ErrorBoundary";
import Sidebar from "./Sidebar";

export default function AdminLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 overflow-hidden font-sans text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <ErrorBoundary
        scope="admin-sidebar"
        fallback={
          <div className="w-16 shrink-0 border-r border-slate-200 dark:border-slate-800 p-4 text-center text-[10px] font-medium text-slate-400">
            Menu tidak tersedia
          </div>
        }
      >
        <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
      </ErrorBoundary>

      <div className="flex-1 overflow-y-auto">
        {/* Mobile Header */}
        <div className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 py-3 flex items-center justify-between sticky top-0 z-10 transition-colors duration-200">
          <h1 className="font-bold text-lg text-blue-600 dark:text-blue-400">Admin Panel</h1>
          <Button 
            variant="ghost"
            size="icon"
            onClick={() => setIsSidebarOpen(true)}
          >
            <Menu className="w-5 h-5" />
          </Button>
        </div>

        {/* Child Routes will be rendered here */}
        <RouteErrorBoundary scope="admin-layout">
          <Outlet />
        </RouteErrorBoundary>
      </div>
    </div>
  );
}
