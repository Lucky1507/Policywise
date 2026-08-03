import Link from 'next/link'
import Image from 'next/image'
import { Instagram, Facebook, Twitter } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-[#0A1D5E] text-[#D9D9D9D4]">
        <div className="bg-[#0A1D5E] py-8 px-4 text-center relative overflow-hidden">


        {/* Top-left corner design as image */}
        <div className="absolute top-4 left-1 w-320 h-auto opacity-700 select-none pointer-events-none">
          <Image
            src="/design-top-left.png" // Your image path
            alt="Decorative math design"
            width={274}
            height={274}
            className="object-contain rotate-12"
          />
        </div>

        
      {/* Main Footer Content */}
      <div className="container mx-auto px-40 py-12">
        {/* Centered Insurance/Support/Legal Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {/* Insurance Plans Column */}
          <div>
            <h3 className="text-lg font-Urbanist mb-4 pb-2 text-[#FFFFFF]">Insurance Plans</h3>
            <ul className="space-y-3">
              <li><Link href="#" className="hover:text-brand-orange transition-colors">Health Insurance</Link></li>
              <li><Link href="#" className="hover:text-brand-orange transition-colors">Life Insurance</Link></li>
              <li><Link href="#" className="hover:text-brand-orange transition-colors">Home Insurance</Link></li>
              <li><Link href="#" className="hover:text-brand-orange transition-colors">Business Insurance</Link></li>
            </ul>
          </div>

          {/* Support Column */}
          <div>
            <h3 className="text-lg font-Urbanist mb-4 pb-2 text-[#FFFFFF]">Support</h3>
            <ul className="space-y-3">
              <li><Link href="#" className="hover:text-brand-orange transition-colors">FAQs</Link></li>
              <li><Link href="#" className="hover:text-brand-orange transition-colors">Claims Center</Link></li>
              <li><Link href="#" className="hover:text-brand-orange transition-colors">Live Chat</Link></li>
              <li><Link href="#" className="hover:text-brand-orange transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h3 className="text-lg font-Urbanist mb-4 pb-2 text-[#FFFFFF]">Legal</h3>
            <ul className="space-y-3">
              <li><Link href="#" className="hover:text-brand-orange transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-brand-orange transition-colors">Terms & Conditions</Link></li>
              <li><Link href="#" className="hover:text-brand-orange transition-colors">Disclaimer</Link></li>
              <li><Link href="#" className="hover:text-brand-orange transition-colors">IRDAI Compliance</Link></li>
            </ul>
          </div>
        </div>

        {/* Brand Column - Moved Below */}
        <div className="mt-16 text-center">
          <Link href="/" className="flex items-center justify-center gap-3 mb-4">
            <Image 
              src="/logo-footer.png" // Replace with your logo path
              alt="Policywise Logo"
              width={42}
              height={42}
              className="h-10 w-auto"
            />
            <span className="text-2xl font-Urbanist text-[#FFFFFF]">Policywise</span>
          </Link>
          <p className="font-Urbanist text-gray-400 mb-6">Smart coverage, wise choices. That's Policywise</p>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="bg-[#FF6B00] py-4">
        <div className="container mx-auto px-0 flex flex-col md:flex-row justify-between items-center text-sm text-[#FFFFFF]">
          <p>© 2025 Policywise. All rights reserved. | Contact: support@policywise.co</p>
          <div className="flex gap-25">
            <Link href="#" className="text-gray-400 hover:text-white transition-colors">
              <Image 
                src="/facebook-icon.png" 
                alt="Facebook"
                width={32}
                height={32}
                className="h-7 w-7 object-contain"
              />
            </Link>
            <Link href="#" className="text-gray-400 hover:text-white transition-colors">
              <Image 
                src="/twitter-icon.png"
                alt="Twitter"
                width={32}
                height={32}
                className="h-7 w-7 object-contain"
              />
            </Link>
            <Link href="#" className="text-gray-400 hover:text-white transition-colors">
              <Image 
                src="/instagram-icon.png" 
                alt="Instagram"
                width={32}
                height={32}
                className="h-7 w-7 object-contain"
              />
            </Link>
          </div>
        </div>
      </div>
      </div>
    </footer>
  )
}

export default Footer