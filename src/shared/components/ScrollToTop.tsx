import { useEffect, useState } from "react";
import { FiArrowUp } from "react-icons/fi";

export default function ScrollTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(
        window.scrollY > 300 &&
          !document.documentElement.classList.contains("service-form-open"),
      );
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const observer = new MutationObserver(onScroll);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Kembali ke atas"
      title="Kembali ke atas"
      className="group fixed bottom-5 right-5 z-[60] flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#F4B817] bg-[#092D4B] text-[#F4B817] shadow-xl shadow-[#092D4B]/25 transition-all duration-300 hover:-translate-y-1 hover:bg-[#123F61] hover:shadow-2xl focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F4B817]/40 sm:bottom-7 sm:right-7 sm:h-14 sm:w-14"
    >
      <FiArrowUp className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 sm:h-6 sm:w-6" />
    </button>
  );
}
