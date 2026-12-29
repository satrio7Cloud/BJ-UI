import { Outlet } from "react-router-dom";
import { RouteErrorBoundary } from "../../../shared/components/ErrorBoundary";

export default function UserLayout() {
  return (
    <div className="min-h-screen bg-[#F7FAFC] relative selection:bg-[#F4B817]/40 selection:text-[#092D4B] text-slate-800 antialiased">
      {/* Background layer with overflow-hidden so ambient orbs never trigger horizontal overflow or dual scrollbars */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {/* Master Unified Canvas: Micro-dot grid & soft top glow */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(circle at 50% 0%, rgba(244, 184, 23, 0.10) 0%, transparent 65%),
              radial-gradient(circle at 1px 1px, rgba(9, 45, 75, 0.06) 1.2px, transparent 0)
            `,
            backgroundSize: "100% 100%, 32px 32px",
          }}
        />

        {/* Atmospheric Soft Aurora Lights along document flow */}
        <div className="absolute top-12.5 left-1/2 -translate-x-1/2 w-225 h-137.5 bg-linear-to-b from-amber-200/30 via-[#F4B817]/10 to-transparent rounded-full blur-[140px]" />
        <div className="absolute top-250 -left-37.5 w-150 h-150 bg-amber-100/40 rounded-full blur-[140px]" />
        <div className="absolute top-525 -right-37.5 w-162.5 h-162.5 bg-sky-100/30 rounded-full blur-[140px]" />
        <div className="absolute top-800 left-1/2 -translate-x-1/2 w-200 h-137.5 bg-amber-100/40 rounded-full blur-[140px]" />
        <div className="absolute top-1075 -left-25 w-150 h-150 bg-sky-100/30 rounded-full blur-[140px]" />
      </div>

      {/* Page Content Container */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <RouteErrorBoundary scope="user-layout">
          <Outlet />
        </RouteErrorBoundary>
      </div>
    </div>
  );
}
