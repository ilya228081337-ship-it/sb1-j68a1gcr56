import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ProductsSection from './components/ProductsSection';
import WhyUsSection from './components/WhyUsSection';
import QuizSection from './components/QuizSection';
import TestimonialsSection from './components/TestimonialsSection';
import WorkflowSection from './components/WorkflowSection';
import FAQSection from './components/FAQSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <ProductsSection />
      <WhyUsSection />
      <QuizSection />
      <TestimonialsSection />
      <WorkflowSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </div>
  );
}

export default App;