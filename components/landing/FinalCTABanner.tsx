"use client";

import { Button } from "../ui/button";
import { useLocationStore } from "@/store/locationStore";

const FinalCTABanner = () => {
  const { openLocationModal } = useLocationStore();

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-primary">
      <div className="max-w-[1280px] mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
          Your Neighborhood Fashion Marketplace
        </h2>
        <p className="text-secondary text-xl max-w-2xl mx-auto mb-10">
          Discover fashion from local stores near you. Get it delivered today.
        </p>
        <Button
          id="cta-explore-nearby"
          className="px-10 py-5 bg-surface text-primary font-bold text-lg hover:bg-background transition-colors"
          onClick={openLocationModal}
        >
          Explore Nearby Fashion
        </Button>
      </div>
    </section>
  );
};

export default FinalCTABanner;