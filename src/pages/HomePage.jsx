import { useEffect } from 'react';
import HeroSection from '../components/home/HeroSection';
import TrustStrip from '../components/home/TrustStrip';
import CategorySection from '../components/home/CategorySection';
import BestSellersSection from '../components/home/BestSellersSection';
import GiftSetsSection from '../components/home/GiftSetsSection';
import MaterialsSection from '../components/home/MaterialsSection';
import EditorialStorySection from '../components/home/EditorialStorySection';
import NewArrivalsSection from '../components/home/NewArrivalsSection';
import CraftsmanshipSection from '../components/home/CraftsmanshipSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import FAQSection from '../components/home/FAQSection';
import Newsletter from '../components/home/Newsletter';

export default function HomePage() {
  useEffect(() => {
    document.title = "VELMONT — Refined Men's Accessories & Curated Gift Sets";
  }, []);

  return (
    <>
      <HeroSection />
      <TrustStrip />
      <CategorySection />
      <BestSellersSection />
      <GiftSetsSection />
      <MaterialsSection />
      <EditorialStorySection />
      <NewArrivalsSection />
      <CraftsmanshipSection />
      <TestimonialsSection />
      <FAQSection />
      <Newsletter />
    </>
  );
}
