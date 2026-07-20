import { Clock, MapPin, ShoppingBag } from 'lucide-react'
import React from 'react'

const HowItWorks = () => {
    return (
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
            <div className="max-w-[1280px] mx-auto">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Fashion Delivered to Your Doorstep</h2>
                    <p className="text-gray-600 text-lg">We've reimagined fashion shopping to be as fast as ordering food, while connecting you with stores you love.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { icon: MapPin, title: "Choose Your Area", desc: "Select your neighborhood and instantly see nearby stores with their full collections." },
                        { icon: ShoppingBag, title: "Discover Nearby Fashion", desc: "Browse curated collections from local boutiques and stores right in your city." },
                        { icon: Clock, title: "Get Delivery in 1-2 Hours", desc: "Order placed. Store confirms. Delivered fast. No more waiting days for shipping." },
                    ].map(({ icon: Icon, title, desc }) => (
                        <div key={title} className="p-8 rounded bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-14 h-14 bg-[#effbfc] rounded flex items-center justify-center mb-6">
                                <Icon className="w-7 h-7 text-[#1f7c9b]" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">{title}</h3>
                            <p className="text-gray-600">{desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default HowItWorks