import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Inventory from "@/components/Inventory";
import Story from "@/components/Story";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <div className="grain-overlay" />
      <Nav />
      <Hero />
      <Inventory />
      <Story />
      <Footer />
    </main>
  );
}
