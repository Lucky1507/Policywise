// src/app/page.tsx

"use client"; // <-- 1. ADD THIS LINE to make the page interactive

import { useState } from 'react'; // <-- 2. ADD THIS LINE to manage state
import Link from 'next/link';
import Image from 'next/image';
import Stats from '@/components/Stats';
import WhyChooseUs from '@/components/WhyChooseUs';
import InsurancePlans from '@/components/InsurancePlans';
import HowItWorks from '@/components/HowItWorks';
import Testimonials  from '@/components/Testimonials';
import Partners from '@/components/Partners';
import Footer from '@/components/Footer';
import ConnectionWidget from '@/components/ConnectionWidget'; // <-- 3. IMPORT your new component

export default function Home() {
  // <-- 4. ADD THIS STATE to control the widget's visibility
  const [isWidgetVisible, setWidgetVisible] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Bar (No changes here) */}
      <nav className="bg-white shadow-sm py-4 px-6 flex justify-between items-center">
        {/* ... your nav code ... */}
        <div className="flex items-center gap-x-2">
            <img src="/logo.png" alt="Logo" className="h-6" />
            <span className="text-[20px] md:text-[27px] font-Urbanist font-bold text-lg text-blue-900">Policywise</span>
        </div>
        
        <div className="hidden md:flex space-x-20">
            <Link href="#" className="text-[17px] md:text-[18px] text-[#0A1D5EB2] hover:text-blue-600 transition-colors px-3 py-1">Insurance plans</Link>
            <Link href="#" className="text-[17px] md:text-[18px] text-[#0A1D5EB2] hover:text-blue-600 transition-colors px-3 py-1">About Us</Link>
            <Link href="#" className="text-[17px] md:text-[18px] text-[#0A1D5EB2] hover:text-blue-600 transition-colors px-3 py-1">Resources</Link>
            <Link href="#" className="text-[17px] md:text-[18px] text-[#0A1D5EB2]  hover:text-blue-600 transition-colors px-3 py-1">Support</Link>
        </div>
        
        <div className="flex space-x-6">
            <Link href="#" className="text-[17px] md:text-[18px] text-orange-500 font-medium font-Urbanist">Login</Link>
            <Link href="#" className="text-[17px] md:text-[18px] text-orange-500 font-medium font-Urbanist">Sign Up</Link>
        </div>
      </nav>

      {/* Hero Section (Only one change: adding onClick to the button) */}
      <div className="relative bg-white">
        <div className="absolute inset-0 overflow-hidden">
            <div className="absolute left-0 top-0 w-full h-full bg-[#f8f9fa]"></div>
            <div className="absolute -left-0 -bottom-20 w-[600px] h-[600px] bg-[#dd6b20] rounded-full mix-blend-multiply filter blur-[80px] opacity-60"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 flex flex-col md:flex-row items-center bg">
            <div className="md:w-1/2 relative h-80 md:h-[450px] mb-12 md:mb-0 md:pr-8">
                <Image src="/family.png" alt="Happy family protected by insurance" fill className="object-contain object-left scale-110 md:scale-125 -translate-x-47 md:-translate-x-74 translate-y-10 md:translate-y-12" priority sizes="(max-width: 768px) 100vw, 55vw" />
            </div>

            <div className="w-full md:w-1/2 flex items-center justify-center p-6 md:p-12">
                <div className="text-center max-w-md">
                    <h1 className="text-[28px] md:text-[32px] font-Urbanist font-bold text-[#1f2e88] mb-2 leading-tight whitespace-nowrap">Protect What Matters Most</h1>
                    <h2 className="text-[28px] md:text-[32px] font-Urbanist font-bold text-[#1f2e88] mb-4 leading-tight">with Trusted Insurance</h2>
                    <p className="text-sm text-gray-500 mb-8">
                        Whether it's your health, home, or car — we've got you<br />
                        covered, always.
                    </p>

                    <div className="flex justify-center">
                        {/* <-- 5. ADD onClick TO THIS BUTTON */}
                        <button 
                          onClick={() => setWidgetVisible(true)}
                          className="cursor-pointer bg-[#ff6a00] hover:bg-[#e65c00] text-white font-Urbanist text-sm px-5 py-2.5 rounded-md flex items-center gap-2 shadow-md transition-all"
                        >
                            <Image src="/headset-icon.png" alt="Chatbot icon" width={25} height={25} />
                            Talk to Our Bot
                        </button>
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* Your other components (No changes here) */}
      <Stats />
      <WhyChooseUs />
      <InsurancePlans/>
      <HowItWorks/>
      <Testimonials/>
      <Partners/>
      <Footer/>

      {/* <-- 6. ADD THIS ENTIRE BLOCK for the modal popup */}
      {isWidgetVisible && (
        <div 
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={() => setWidgetVisible(false)} // Close when clicking the background
        >
          <ConnectionWidget onClose={() => setWidgetVisible(false)} />
        </div>
      )}
    </div>
  );
}