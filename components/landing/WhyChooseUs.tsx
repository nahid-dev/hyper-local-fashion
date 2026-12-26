import { CheckCircle2, Clock, MapPin, ShoppingBag, Star, Store } from 'lucide-react'
import React from 'react'

const WhyChooseUs = () => {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">Why Shoppers Love Us</h2>
            <p className="text-text-secondary text-lg">We combine the convenience of modern e-commerce with the speed of local delivery.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Hyper-Local Shopping", desc: "Products from stores within your neighborhood.", icon: MapPin },
              { title: "Lightning Fast Delivery", desc: "From store to your door in 1-2 hours.", icon: Clock },
              { title: "Trusted Local Stores", desc: "Every seller is verified and reviewed.", icon: Store },
              { title: "Easy Returns", desc: "Simple 7-day return policy.", icon: CheckCircle2 },
              { title: "Cash on Delivery", desc: "Pay when your order arrives.", icon: ShoppingBag },
              { title: "Verified Sellers", desc: "Only quality-checked local businesses.", icon: Star },
            ].map(({ icon: Icon, title, desc }, idx) => (
              <div key={idx} className="bg-surface p-6 rounded shadow-sm border border-border flex gap-4">
                <div className="shrink-0 mt-1">
                  <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-text-primary mb-2">{title}</h3>
                  <p className="text-text-secondary text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
  )
}

export default WhyChooseUs