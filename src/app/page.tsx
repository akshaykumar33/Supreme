import Hero from "@/components/Hero";
import Header from "@/components/Header";
import SlideSection from "@/components/SlideSection";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact"

export default function Home() {
  return (
    <div className="font-inter bg-white text-white min-h-screen relative">
      <Header />
      <Hero />
      <SlideSection />
      <Contact/>
      <Footer/>
    </div>
  );
}
