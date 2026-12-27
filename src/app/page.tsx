import Header from "@/components/Header";
import Hero from "@/components/Hero";
import VehicleExplorer from "@/components/VehicleExplorer";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <VehicleExplorer />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
