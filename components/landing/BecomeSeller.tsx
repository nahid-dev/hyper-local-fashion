import { CheckCircle2 } from 'lucide-react'
import React from 'react'
import { Button } from '../ui/button'

const BecomeSeller = () => {
    return (
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#effbfc]">
            <div className="max-w-[1280px] mx-auto">
                <div className="bg-white rounded overflow-hidden shadow-sm border border-gray-100">
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                        <div className="p-12 lg:p-16 flex flex-col justify-center">
                            <div className="inline-block px-4 py-1.5 rounded bg-[#effbfc] text-[#1f7c9b] font-semibold text-sm mb-6 w-max">
                                For Store Owners
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold mb-4">Grow Your Local Fashion Business Online</h2>
                            <p className="text-gray-600 text-lg mb-8">
                                Join hundreds of local stores already selling on HLF. Reach customers in your neighborhood who want to shop local but demand fast delivery.
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 mb-10">
                                {[
                                    "Reach nearby customers",
                                    "Manage products easily",
                                    "Weekly payouts",
                                    "Grow your business",
                                ].map((benefit) => (
                                    <div key={benefit} className="flex items-center gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-[#1f7c9b] shrink-0" />
                                        <span className="font-medium text-gray-700">{benefit}</span>
                                    </div>
                                ))}
                            </div>
                            <Button className="px-8 py-4">Start Selling Today</Button>
                        </div>
                        <div className="relative min-h-[400px] lg:min-h-full">
                            <img src="/images/hlf-seller.jpg" alt="Local boutique owner" className="absolute inset-0 w-full h-full object-cover" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default BecomeSeller