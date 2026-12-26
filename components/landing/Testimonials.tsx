import { Star } from 'lucide-react'
import React from 'react'

const Testimonials = () => {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-surface">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">What Our Shoppers Say</h2>
            <p className="text-text-secondary text-lg">Don't just take our word for it.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Fatima Rahman", location: "Gulshan, Dhaka", quote: "Ordered a dress for an evening event at 3 PM, had it in my hands by 4:15 PM. The speed is unbelievable and the quality is amazing." },
              { name: "Tariq Ahmed", location: "Banani, Dhaka", quote: "I love discovering new local boutiques without having to deal with traffic. HLF makes supporting local businesses so easy." },
              { name: "Sadia Islam", location: "Dhanmondi, Dhaka", quote: "The 1-hour delivery completely changed how I shop for clothes. I don't use standard e-commerce anymore if I can get it nearby." },
            ].map((review) => (
              <div key={review.name} className="bg-surface p-8 rounded border border-border shadow-sm">
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="text-text-primary text-lg leading-relaxed mb-6">"{review.quote}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 text-primary rounded flex items-center justify-center font-bold text-lg">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-text-primary">{review.name}</h4>
                    <p className="text-sm text-text-secondary">{review.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
  )
}

export default Testimonials