import React from 'react';
import HeroSection from './HomePage/sections/Hero';
import AboutSection from './HomePage/sections/About';
import ProductsSection from './HomePage/sections/Products';
import PricingSection from './HomePage/sections/Pricing';
import FaqSection from './HomePage/sections/Faq';
import SocialProofSection from './HomePage/sections/SocialProof';
import ContactSection from './HomePage/sections/Contact';
import GallerySection from './HomePage/sections/Gallery';

export default function HomePage(): React.JSX.Element {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ProductsSection />
      <PricingSection />
      <FaqSection />
      <SocialProofSection />
      <ContactSection />
      <GallerySection />
    </>
  );
}