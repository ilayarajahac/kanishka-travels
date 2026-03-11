import HeroSection from "@/components/sections/HeroSection";
import FeaturedCars from "@/components/sections/FeaturedCars";
import ServicesSection from "@/components/sections/ServicesSection";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Destinations from "@/components/sections/Destinations";
import Testimonials from "@/components/sections/Testimonials";
import CallToAction from "@/components/sections/CallToAction";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedCars />
      <ServicesSection />
      <WhyChooseUs />
      <Destinations />
      <Testimonials />
      <CallToAction />
    </>
  );
}
