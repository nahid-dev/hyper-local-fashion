import { CheckCircle2 } from 'lucide-react'
import React from 'react'
import { Button } from '../ui/button'

const BecomeSeller = () => {
    return (
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
            <div className="max-w-[1280px] mx-auto">
                <div className="bg-surface rounded overflow-hidden shadow-sm border border-border">
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                        <div className="p-12 lg:p-16 flex flex-col justify-center">
                            <div className="inline-block px-4 py-1.5 rounded bg-primary/10 text-primary font-semibold text-sm mb-6 w-max">
                                For Store Owners
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">Grow Your Local Fashion Business Online</h2>
                            <p className="text-text-secondary text-lg mb-8">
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
                                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                                        <span className="font-medium text-text-primary">{benefit}</span>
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