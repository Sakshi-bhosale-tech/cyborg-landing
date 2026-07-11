import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Features from "./components/Features";
import Technology from "./components/Technology";
import Timeline from "./components/Timeline";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-[#030712] text-white overflow-x-hidden">

      <Navbar />

      <Hero />

      <Stats />

      <Features />

      <Technology />

      <Timeline />

      <Gallery />

      <Testimonials />

      <CTA />

      <Footer />

    </div>
  );
}

export default App;