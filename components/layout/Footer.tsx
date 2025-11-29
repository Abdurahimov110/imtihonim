import { Twitter, Facebook, Instagram, Youtube } from 'lucide-react';

import Image from 'next/image';
import pays from '@/public/pays.png';

export default function Footer() {
    return (
        <footer className="bg-gray-100 ">
            <div className="bg-black rounded-3xl mx-43 relative z-10 py-10 px-8 pt-[-99]">
                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 items-center">
                    <h2 className="text-4xl  font-black text-white leading-tight">
                        STAY UPTO DATE ABOUT
                        <br />
                        OUR LATEST OFFERS
                    </h2>

                    <div className="space-y-4">
                        <div className="relative">
                            <input
                                type="email"
                                placeholder="Enter your email address"
                                className="w-full px-12 py-4 rounded-full text-sm bg-white/90 focus:outline-none focus:ring-4 focus:ring-white/30"
                            />
                            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                        </div>

                        <button className="w-full py-4 bg-white text-black rounded-full font-medium hover:bg-gray-100 transition">
                            Subscribe to Newsletter
                        </button>
                    </div>
                </div>
            </div>

\            <div className="max-w-7xl mx-auto px-6 pt-20 pb-10">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 md:gap-16">
                    <div className="col-span-2 md:col-span-1">
                        <h3 className="text-4xl font-black mb-6">SHOP.CO</h3>
                        <p className="text-gray-600 text-sm leading-relaxed mb-8">
                            We have clothes that suits your style and
                            which you’re proud to wear. From
                            women to men.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center hover:bg-gray-800 transition">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center hover:bg-gray-800 transition">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center hover:bg-gray-800 transition">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center hover:bg-gray-800 transition">
                                <Youtube className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-semibold text-lg mb-6">COMPANY</h4>
                        <ul className="space-y-4 text-gray-600 text-sm">
                            <li><a href="#" className="hover:text-black transition">About</a></li>
                            <li><a href="#" className="hover:text-black transition">Features</a></li>
                            <li><a href="#" className="hover:text-black transition">Works</a></li>
                            <li><a href="#" className="hover:text-black transition">Career</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-lg mb-6">HELP</h4>
                        <ul className="space-y-4 text-gray-600 text-sm">
                            <li><a href="#" className="hover:text-black transition">Customer Support</a></li>
                            <li><a href="#" className="hover:text-black transition">Delivery Details</a></li>
                            <li><a href="#" className="hover:text-black transition">Terms & Conditions</a></li>
                            <li><a href="#" className="hover:text-black transition">Privacy Policy</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-lg mb-6">FAQ</h4>
                        <ul className="space-y-4 text-gray-600 text-sm">
                            <li><a href="#" className="hover:text-black transition">Account</a></li>
                            <li><a href="#" className="hover:text-black transition">Manage Deliveries</a></li>
                            <li><a href="#" className="hover:text-black transition">Orders</a></li>
                            <li><a href="#" className="hover:text-black transition">Payments</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-lg mb-6">RESOURCES</h4>
                        <ul className="space-y-4 text-gray-600 text-sm">
                            <li><a href="#" className="hover:text-black transition">Free eBooks</a></li>
                            <li><a href="#" className="hover:text-black transition">Development Tutorial</a></li>
                            <li><a href="#" className="hover:text-black transition">How to - Blog</a></li>
                            <li><a href="#" className="hover:text-black transition">Youtube Playlist</a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-300 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-600">
                    <p>Shop.co © 2000-2023, All Rights Reserved</p>
                </div>
            </div>
        </footer>
    );
};