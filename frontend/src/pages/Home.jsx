import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ServicesSection from "../components/ServicesSection";
import Footer from "../components/Footer";
import ZodiacSection from "../components/ZodiacSection";
import TarotSection from "../components/TaroSection";
import WhyChooseUs from "../components/WhyChooseUs";
import AppointmentSection from "../components/AppointmentSection";
import Testimonials from "../components/testimonialSection";
import FAQSection from "../components/FAQSection";
import ContactSection from "../components/ContactSection";
import HoroscopeSection from "../components/HoroscopeSection";
import AstrologersSection from "../components/AstrologerSection";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <ServicesSection />
      <Footer />
      <ZodiacSection/>
      <HoroscopeSection/>
      <TarotSection/>
      <WhyChooseUs/>
      <AppointmentSection/>
      <Testimonials/>
      <FAQSection/>
      <ContactSection/>
      <AstrologersSection/>
    </>
  );
}

export default Home;