
import {
  Menu,
  Phone,
  ChevronDown,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const menu = [
    { label: "Beranda", href: "/" },
    { label: "Layanan", href: "#layanan", dropdown: true },
    { label: "Cek Pajak", href: "#cek-pajak" },
    { label: "Estimasi Biaya", href: "#cek-pajak" },
    { label: "Testimoni", href: "#testimoni" },
    { label: "Tentang Kami", href: "#tentang-kami" },
  ];

  const getHref = (href: string) =>
    href.startsWith("#")
      ? location.pathname === "/"
        ? href
        : `/${href}`
      : href;

  const isActive = (href: string) => {
    if (href === "/") return location.pathname === "/";
    return location.hash === href;
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
        scrolled
          ? "border-slate-100 bg-white/95 shadow-lg shadow-[#092D4B]/10 backdrop-blur-xl"
          : "border-slate-100 bg-white"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[72px] items-center justify-between gap-4 lg:h-[78px]">

          {/* BRAND */}
          <Link
            to="/"
            className="group flex shrink-0 items-center gap-3"
            onClick={() => setOpen(false)}
          >
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-white shadow-md shadow-[#092D4B]/15 transition-transform duration-300 group-hover:scale-105">
              <img
                src="/logo-bantu-urusin-crop.png"
                alt="Logo Bantu Urusin STNK"
                className="h-full w-full object-contain"
              />
            </div>

            <div className="leading-tight">
              <h1 className="text-[17px] font-black tracking-tight text-[#092D4B] sm:text-xl">
                BANTU <span className="text-[#D9A400]">URUSIN</span>
              </h1>
              <p className="mt-1 text-[10px] font-semibold tracking-wide text-slate-500 sm:text-[11px]">
                Biro Jasa Kendaraanmu
              </p>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-5 lg:flex xl:gap-7">
            {menu.map((item) => {
              const active = isActive(item.href);

              return item.href.startsWith("#") ? (
                <a
                  key={item.label}
                  href={getHref(item.href)}
                  className={`group relative inline-flex items-center gap-1.5 py-3 text-[13px] font-bold transition-colors xl:text-sm ${
                    active
                      ? "text-[#092D4B]"
                      : "text-slate-600 hover:text-[#092D4B]"
                  }`}
                >
                  {item.label}

                  {item.dropdown && (
                    <ChevronDown
                      size={14}
                      className="text-[#D99B00] transition-transform group-hover:rotate-180"
                    />
                  )}

                  <span
                    className={`absolute bottom-0 left-0 h-[3px] rounded-full bg-[#F4B817] transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </a>
              ) : (
                <Link
                  key={item.label}
                  to={item.href}
                  className={`group relative py-3 text-[13px] font-bold transition-colors xl:text-sm ${
                    active
                      ? "text-[#092D4B]"
                      : "text-slate-600 hover:text-[#092D4B]"
                  }`}
                >
                  {item.label}

                  <span
                    className={`absolute bottom-0 left-0 h-[3px] rounded-full bg-[#F4B817] transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* CONTACT BUTTON */}
          <a
            href="#kontak"
            className="hidden shrink-0 items-center justify-center gap-2 rounded-full bg-[#F4B817] px-5 py-3 text-[13px] font-extrabold text-[#092D4B] shadow-md shadow-[#F4B817]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E5A900] hover:shadow-lg xl:px-6 md:inline-flex"
          >
            <Phone size={16} />
            Hubungi Kami
          </a>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF5D8] text-[#092D4B] transition-all hover:bg-[#F4B817] lg:hidden"
          >
            {open ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      <div
        className={`absolute left-0 right-0 top-full overflow-hidden border-t border-slate-100 bg-white shadow-xl transition-all duration-300 lg:hidden ${
          open
            ? "visible max-h-[520px] opacity-100"
            : "invisible max-h-0 opacity-0"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
          {menu.map((item) => {
            const active = isActive(item.href);

            return item.href.startsWith("#") ? (
              <a
                key={item.label}
                href={getHref(item.href)}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-bold transition-colors ${
                  active
                    ? "bg-[#FFF5D8] text-[#092D4B]"
                    : "text-slate-700 hover:bg-[#FFF5D8] hover:text-[#092D4B]"
                }`}
              >
                {item.label}

                {item.dropdown && (
                  <ChevronDown size={16} className="text-[#D99B00]" />
                )}
              </a>
            ) : (
              <Link
                key={item.label}
                to={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-xl px-4 py-3.5 text-sm font-bold transition-colors ${
                  active
                    ? "bg-[#FFF5D8] text-[#092D4B]"
                    : "text-slate-700 hover:bg-[#FFF5D8] hover:text-[#092D4B]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          {/* MOBILE CONTACT */}
          <a
            href="#kontak"
            onClick={() => setOpen(false)}
            className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#F4B817] px-4 py-3.5 font-extrabold text-[#092D4B] transition-colors hover:bg-[#E5A900]"
          >
            <Phone size={17} />
            Hubungi Kami
          </a>

          <p className="mt-3 text-center text-[11px] font-medium text-slate-400">
            BANTU URUSIN - Biro Jasa Kendaraanmu
          </p>
        </nav>
      </div>
    </header>
  );
}
