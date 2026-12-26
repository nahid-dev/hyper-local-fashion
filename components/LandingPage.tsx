'use client'
import {
  MapPin,
  ShoppingBag,
  Clock,
  ChevronRight,
  Star,
  CheckCircle2,
  Store,
  ArrowRight,
  Menu,
  X,
  Facebook,
  Instagram,
  Twitter,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "./ui/button";
import Hero from "./landing/Hero";
import HowItWorks from "./landing/HowItWorks";
import FeaturedCategory from "./landing/FeaturedCategory";
import WhyChooseUs from "./landing/WhyChooseUs";
import HowItWorksTime from "./landing/HowItWorksTime";
import BecomeSeller from "./landing/BecomeSeller";
import Testimonials from "./landing/Testimonials";
import FAQ from "./landing/FAQ";
import FinalCTABanner from "./landing/FinalCTABanner";

export default function LandingPage() {

  return (
    <div className="min-h-screen bg-background text-text-primary" style={{ fontFamily: "'Inter', sans-serif" }}>
      
      {/* 2. Hero Section */}
      <Hero/>

      {/* 3. How It Works — Location First */}
      <HowItWorks/>

      {/* 4. Featured Categories */}
      <FeaturedCategory/>

      {/* 5. Why Choose Us */}
      <WhyChooseUs/>

      {/* 6. How It Works — 4 Steps */}
      <HowItWorksTime/>

      {/* 7. Become a Seller */}
      <BecomeSeller/>

      {/* 8. Testimonials */}
      <Testimonials/>

      {/* 9. FAQ Accordion */}
      <FAQ/>

      {/* 10. Final CTA Banner */}
      <FinalCTABanner/>
    </div>
  );
}
