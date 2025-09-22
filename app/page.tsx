import Header from './components/Header';
import Hero from './components/Hero';
import DiscoverSection from './components/DiscoverSection';
import MenuSection from './components/MenuSection';
import FeaturesSection from './components/FeaturesSection';
import CTASections from './components/CTASections';
import TestimonialSection from './components/TestimonialSection';
import NewsletterSection from './components/NewsletterSection';
import Footer from './components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <DiscoverSection />
      <MenuSection />
      <FeaturesSection />
      <CTASections />
      <TestimonialSection />
      <NewsletterSection />
      <Footer />
    </div>
  );
}
