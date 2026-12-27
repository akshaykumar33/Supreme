import Header from "@/components/Header";
import Showroom from "@/components/Showroom";
import Production from "@/components/Production";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Showroom />
        <Production />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
