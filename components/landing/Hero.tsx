"use client";

import { ArrowRight, Store } from "lucide-react";
import { Button } from "../ui/button";
import { useLocationStore } from "@/store/locationStore";

const Hero = () => {
  const { openLocationModal } = useLocationStore();

  const handleBecomeASeller = () => {
    console.log("click")
  }

  return (
    <section className="bg-background pt-16 pb-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 z-10">
          <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight text-text-primary leading-[1.1]">
            Fashion from Local Stores.<br />
            <span className="text-primary">Delivered in Hours.</span>
          </h1>
          <p className="text-lg text-text-secondary max-w-lg leading-relaxed">
            Shop from the best boutiques in your neighborhood. Get your favorite fashion items delivered in 1-2 hours while supporting local businesses.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              id="hero-shop-nearby"
              className="px-8 py-4 rounded"
              onClick={openLocationModal}
            >
              Shop Nearby <ArrowRight className="w-5 h-5" />
            </Button>
            <Button
              onClick={()=>handleBecomeASeller()}
              className="px-8 py-4 rounded border-primary text-primary text-lg hover:bg-primary hover:text-primary-foreground transition-colors"
              variant="outline"
            >
              Become a Seller
            </Button>
          </div>

          <div className="flex items-center gap-4 pt-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded border-2 border-background bg-secondary/40 flex items-center justify-center overflow-hidden"
                >
                  <img
                    src={`https://api.dicebear.com/7.x/notionists/svg?seed=${i}&backgroundColor=70B5F9`}
                    alt="User"
                  />
                </div>
              ))}
            </div>
            <p className="text-sm font-medium text-text-secondary">Trusted by 10,000+ local shoppers</p>
          </div>
        </div>

        <div className="relative z-10">
          <div className="relative rounded overflow-hidden shadow-lg border-8 border-surface">
            <img
              src="/images/hlf-hero.jpg"
              alt="Happy shopper with local fashion"
              className="w-full h-auto object-cover aspect-[4/3] sm:aspect-square lg:aspect-[4/5] xl:aspect-[4/3]"
            />
            <div className="absolute top-6 right-6 bg-surface py-2 px-4 rounded shadow-md flex items-center gap-2 border border-border">
              <div className="w-2.5 h-2.5 rounded bg-green-500"></div>
              <span className="font-semibold text-sm text-text-primary">Delivery in 1h 15m</span>
            </div>
            <div className="absolute bottom-6 left-6 bg-surface p-4 rounded shadow-md flex items-center gap-3 border border-border">
              <div className="bg-primary/10 p-2 rounded">
                <Store className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-xs text-text-secondary font-medium">Boutique nearby</p>
                <p className="text-sm font-bold text-text-primary">Dhaka Threads</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;