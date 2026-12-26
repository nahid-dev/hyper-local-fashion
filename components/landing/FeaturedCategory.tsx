import { ArrowRight, ChevronRight } from 'lucide-react'

const FeaturedCategory = () => {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">Shop by Category</h2>
              <p className="text-text-secondary text-lg">Explore everything local stores have to offer.</p>
            </div>
            <a href="#" className="text-primary font-medium flex items-center gap-1 hover:text-primary-hover hover:gap-2 transition-all">
              See all categories <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
            <a href="#" className="group relative rounded overflow-hidden shadow-sm aspect-4/3 block">
              <img src="/images/hlf-mens.jpg" alt="Men's Fashion" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors"></div>
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <h3 className="text-2xl font-bold text-white mb-1">Men's Fashion</h3>
                <span className="text-white/90 font-medium flex items-center gap-1 group-hover:text-secondary transition-colors">
                  Shop Now <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </a>

            <a href="#" className="group relative rounded overflow-hidden shadow-sm aspect-4/3 block lg:col-span-2">
              <img src="/images/hlf-womens.jpg" alt="Women's Fashion" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors"></div>
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <h3 className="text-2xl font-bold text-white mb-1">Women's Fashion</h3>
                <span className="text-white/90 font-medium flex items-center gap-1 group-hover:text-secondary transition-colors">
                  Shop Now <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </a>

            <a href="#" className="group relative rounded overflow-hidden shadow-sm aspect-4/3 block">
              <img src="/images/hlf-kids.jpg" alt="Kids" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors"></div>
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <h3 className="text-2xl font-bold text-white mb-1">Kids</h3>
                <span className="text-white/90 font-medium flex items-center gap-1 group-hover:text-secondary transition-colors">
                  Shop Now <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </a>

            <a href="#" className="group relative rounded overflow-hidden shadow-sm aspect-4/3 bg-surface flex flex-col justify-center items-center border border-border hover:border-primary hover:bg-primary/5 transition-colors">
              <h3 className="text-2xl font-bold text-text-primary mb-2">Shoes & Footwear</h3>
              <span className="text-primary font-medium flex items-center gap-1">
                Explore <ChevronRight className="w-4 h-4" />
              </span>
            </a>

            <a href="#" className="group relative rounded overflow-hidden shadow-sm aspect-4/3 bg-surface flex flex-col justify-center items-center border border-border hover:border-primary hover:bg-primary/5 transition-colors">
              <h3 className="text-2xl font-bold text-text-primary mb-2">Bags & Accessories</h3>
              <span className="text-primary font-medium flex items-center gap-1">
                Explore <ChevronRight className="w-4 h-4" />
              </span>
            </a>
          </div>
        </div>
      </section>
  )
}

export default FeaturedCategory