import { Layout } from "@/components/layout/Layout";
import { SEOHead } from "@/components/SEOHead";
import { HeroSection } from "@/components/home/HeroSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { FAQSection } from "@/components/home/FAQSection";
import { CTASection } from "@/components/home/CTASection";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "DigitalSpark - Digital Marketing Agency",
  "image": "/og-image.jpg",
  "description": "Leading digital marketing agency in Delhi NCR offering SEO, social media marketing, Google Ads, Facebook Ads, and website development services.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "123, Business Hub, Connaught Place",
    "addressLocality": "New Delhi",
    "postalCode": "110001",
    "addressCountry": "IN"
  },
  "telephone": "+919876543210",
  "email": "hello@digitalspark.in",
  "url": "https://digitalspark.in",
  "priceRange": "₹₹",
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    "opens": "09:00",
    "closes": "19:00"
  }
};

const Index = () => {
  return (
    <Layout>
      <SEOHead
        title="Home"
        description="DigitalSpark is a leading digital marketing agency in Delhi NCR. We help businesses grow with SEO, social media marketing, Google Ads, Facebook Ads, and website development. Get a free consultation today!"
        keywords="digital marketing agency, SEO services, social media marketing, Google Ads, Facebook Ads, website development, Delhi NCR, lead generation"
        structuredData={structuredData}
      />
      <HeroSection />
      <ServicesSection />
      <WhyChooseUs />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
    </Layout>
  );
};

export default Index;
