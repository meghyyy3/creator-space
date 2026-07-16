import Navbar from "../components/landing/Navbar";
import Hero from "../components/landing/Hero";
import Features from "../components/landing/Features";
import Footer from "../components/landing/Footer";
import About from "../components/landing/About";

function LandingPage() {
  return (
    <div
      className="min-h-screen"
      style={{
        background:"#FAF7F2",
      }}
    >
      <Navbar />
      <Hero />
<Features />
<About />
<Footer />
    </div>
  );
}

export default LandingPage;