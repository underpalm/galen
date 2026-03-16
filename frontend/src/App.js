import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import HowItWorksSection from "./components/HowItWorksSection";
import HowGalenHelpsSection from "./components/HowGalenHelpsSection";
import PrivacySection from "./components/PrivacySection";
import TestimonialsSection from "./components/TestimonialsSection";
import FAQSection from "./components/FAQSection";
import CTASection from "./components/CTASection";
import NewsletterSection from "./components/NewsletterSection";
import Footer from "./components/Footer";
import About from "./pages/About";
import Research from "./pages/Research";
import Contact from "./pages/Contact";
import PreOrder from "./pages/PreOrder";
import ScrollToTop from "./components/ScrollToTop";

const Home = () => (
  <div className="App">
    <Header />
    <main>
      <HeroSection />
      <HowItWorksSection />
      <HowGalenHelpsSection />
      <PrivacySection />
      <TestimonialsSection />
      <NewsletterSection />
    </main>
    <Footer />
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/research" element={<Research />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/pre-order" element={<PreOrder />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
