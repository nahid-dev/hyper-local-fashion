import React from 'react'

const HowItWorksTime = () => {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-surface">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">Start Shopping in Minutes</h2>
            <p className="text-text-secondary text-lg">Four simple steps to get local fashion delivered.</p>
          </div>

          <div className="relative">
            <div className="hidden lg:block absolute top-10 left-[12%] right-[12%] h-0.5 bg-border z-0"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
              {[
                { step: "01", title: "Select Your Location", desc: "Tell us where you are to find nearby stores" },
                { step: "02", title: "Browse Nearby Stores", desc: "Explore fashion from local boutiques" },
                { step: "03", title: "Place Your Order", desc: "Add to cart, check out easily" },
                { step: "04", title: "Receive Delivery", desc: "Get your fashion within 1-2 hours" },
              ].map((item) => (
                <div key={item.step} className="bg-surface p-6 rounded border border-border shadow-sm group">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded flex items-center justify-center font-bold text-lg mb-6 group-hover:scale-110 transition-transform">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold text-text-primary mb-2">{item.title}</h3>
                  <p className="text-text-secondary">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
  )
}

export default HowItWorksTime