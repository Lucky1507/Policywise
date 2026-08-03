import { Target, Clock, Headset, Wallet } from 'lucide-react'
import Image from 'next/image'

const WhyChooseUs = () => {
  const features = [
    { icon: <Target className="text-brand-orange" />, title: 'Personalized Coverage', description: 'Tailored insurance plans based on your lifestyle and budget.' },
    { icon: <Clock className="text-brand-orange" />, title: 'Fast Claims Process', description: 'File claims easily online or by phone with real-time updates.' },
    { icon: <Headset className="text-brand-orange" />, title: 'Expert Advice', description: 'Friendly insurance specialists ready to help 24/7.' },
    { icon: <Wallet className="text-brand-orange" />, title: 'Affordable Premiums', description: 'Competitive rates without sacrificing quality coverage.' },
  ];

  return (
    <section className="py-20 bg-[#FFFFFF]">
      <div className="container mx-auto px-4 text-center">
        <span className="inline-block px-6 py-2 rounded-full border border-[#0A1D5E] bg-[#f3f3f3] text-[#0A1D5E] text-sm font-Urbanist mb-4">
                    Why Choose Us
                </span>
        <h2 className="text-9xl md:text-5xl font-Urbanist font-bold text-[#0A1D5E]">
          Insurance Built on Trust and Transparency
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-gray-600">
          We're here when it matters most — with reliable plans, fast claims, and support you can trust.
        </p>
        <div className="mt-12 grid md:grid-cols-2 gap-12 items-center">
          <div className="text-left">
            <Image src="/amico.png" alt="Privacy and Trust Illustration" width={500} height={400} className="mx-auto" />
          </div>
          <div className="space-y-8 text-left">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="flex-shrink-0 bg-[#FF6B00] p-3 rounded-full">{feature.icon}</div>
                <div>
                  <h3 className="font-Urbanist text-lg text-[#000000]">{feature.title}</h3>
                  <p className="mt-1 text-[#6E6E6E]">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs;