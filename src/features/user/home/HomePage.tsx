
import { useNavigate } from "react-router-dom";

import Footer from "../../../shared/layout/Footer";
import Header from "../../../shared/layout/Header";
import ServicePrice from "../services/ServicePrice";

import About from "./sections/About";
import Excellence from "./sections/Excellence";
import Hero from "./sections/Hero";
import HowItWorks from "./sections/HowItWorks";
import Services from "./sections/Service";
import QuickActions from "./sections/QuickActions";
import Testimonials from "./sections/Testimonial";

export default function Home() {
  const navigate = useNavigate();

  return (
    <>
      <Header />

      <main id="beranda" className="relative bg-transparent">
        <Hero />
        <Services />
        <QuickActions />
        <Excellence />
        <HowItWorks />
        <ServicePrice onOpenServices={() => navigate("/layanan")} />
        <Testimonials />
        <About />
      </main>

      <Footer />
    </>
  );
}
