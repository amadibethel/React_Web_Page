import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturesSection from "./components/FeaturesSection";
import TestimonialsSection from "./components/TestimonialsSection";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />

      <Hero
        title="Send Money Instantly"
        description="A simple and secure way to manage your digital payments."
        buttonText="Get Started"
      />

      <FeaturesSection />

      <TestimonialsSection />

      <CTASection
        heading="Ready to get started?"
        text="Join thousands of users using SwiftPay today."
        buttonText="Sign Up"
      />

      <Footer />
    </>
  );
}

export default App;

