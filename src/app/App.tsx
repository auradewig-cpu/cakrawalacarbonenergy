import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Products } from "./components/Products";
import { Gallery } from "./components/Gallery";
import { Clients } from "./components/Clients";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      <Navbar />
      <Hero />
      <About />
      <Products />
      <Gallery />
      <Clients />
      <Contact />
      <Footer />
    </div>
  );
}
