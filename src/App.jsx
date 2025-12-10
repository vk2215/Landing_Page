import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      {/* Header */}
      <header>
        <Navbar />
      </header>

      {/* Main Content */}
      <main>
        <Hero />
        <Features />
        <Testimonials />
        <CTA />
      </main>

      {/* Footer */}
      <footer>
        <Footer />
      </footer>
    </>
  );
}

export default App;
