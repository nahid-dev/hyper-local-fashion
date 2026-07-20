import { Facebook, Instagram, MapPin, Twitter } from 'lucide-react'
import React from 'react'

const Footer = () => {
    return (
        <footer className="bg-white pt-16 pb-8 px-4 sm:px-6 lg:px-8 border-t border-gray-100">
            <div className="max-w-[1280px] mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <div className="bg-[#1f7c9b] text-white p-1.5 rounded">
                                <MapPin className="w-5 h-5" />
                            </div>
                            <span className="text-xl font-bold tracking-tight text-[#111827]">HLF</span>
                        </div>
                        <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                            Connecting you with local boutiques for the fastest fashion delivery experience in Bangladesh.
                        </p>
                        <div className="flex items-center gap-4 pt-2">
                            <a href="#" className="text-gray-400 hover:text-[#1f7c9b] transition-colors"><Facebook className="w-5 h-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-[#1f7c9b] transition-colors"><Instagram className="w-5 h-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-[#1f7c9b] transition-colors"><Twitter className="w-5 h-5" /></a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold text-lg mb-6">Quick Links</h4>
                        <ul className="space-y-3">
                            {["Home", "All Stores", "Categories", "How it Works"].map((link) => (
                                <li key={link}><a href="#" className="text-gray-500 hover:text-[#1f7c9b] transition-colors">{link}</a></li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-lg mb-6">For Sellers</h4>
                        <ul className="space-y-3">
                            {["Become a Seller", "Seller Portal", "Pricing & Fees", "Seller Success Guide"].map((link) => (
                                <li key={link}><a href="#" className="text-gray-500 hover:text-[#1f7c9b] transition-colors">{link}</a></li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-lg mb-6">Contact</h4>
                        <ul className="space-y-3">
                            <li><a href="#" className="text-gray-500 hover:text-[#1f7c9b] transition-colors">Help & Support</a></li>
                            <li><a href="#" className="text-gray-500 hover:text-[#1f7c9b] transition-colors">Returns & Refunds</a></li>
                            <li><span className="text-gray-500">support@hlf.com.bd</span></li>
                            <li><span className="text-gray-500">+880 1234 567890</span></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-gray-500">© 2025 Hyper-Local Fashion. All rights reserved.</p>
                    <div className="flex items-center gap-6">
                        <a href="#" className="text-sm text-gray-500 hover:text-[#1f7c9b] transition-colors">Privacy Policy</a>
                        <a href="#" className="text-sm text-gray-500 hover:text-[#1f7c9b] transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer