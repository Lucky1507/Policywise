import { Home, HeartPulse, Sparkles, Briefcase } from 'lucide-react'
import Image from 'next/image'

const InsurancePlans = () => {
  const plans = [
    {
      icon: <Home />,
      image: '/home-insurance.png',
      title: 'Home Insurance',
      description: 'Keep your home and valuables safe from fire, theft, natural disasters, and more — with fast claims support.',
    },
    {
      icon: <HeartPulse />,
      image: '/health-insurance.png',
      title: 'Health Insurance',
      description: 'Protect your well-being and medical expenses with flexible plans that cover doctor visits, prescriptions, and emergencies.',
    },
    {
      icon: <Sparkles />,
      image: '/life-insurance.png',
      title: 'Life Insurance',
      description: 'Provide financial security for your loved ones in case the unexpected happens, with term and whole life options.',
    },
    {
      icon: <Briefcase />,
      image: '/business-insurance.png',
      title: 'Business Insurance',
      description: 'Safeguard your business assets, employees, and operations from liability, property damage, and other risks.',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 text-center">
        <span className="inline-block px-6 py-2 rounded-full border border-[#0A1D5E] bg-[#f3f3f3] text-[#0A1D5E] text-sm font-Urbanist mb-6">Plans Overview</span>
        <h2 className="text-4xl md:text-5xl font-Urbanist font-bold text-[#0A1D5E]">Insurance Plans That Fit Every Need</h2>
        <p className="mt-4 max-w-3xl mx-auto font-Urbanist  text-[#6E6E6E]">
          Explore our wide range of insurance policies for individuals and businesses.
        </p>
        <div className="mt-12 p-8 bg-brand-blue rounded-xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {plans.map((plan, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col">
                <Image src={plan.image} alt={plan.title} width={400} height={250} className="w-full h-40 object-cover" />
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-3">
                    <div className="bg-[#FF6B00] text-brand-orange p-2 rounded-full">{plan.icon}</div>
                    <h3 className="font-Urbanist text-xl text-[#000000]">{plan.title}</h3>
                  </div>
                  <p className="mt-4 text-[#6E6E6E] flex-grow">{plan.description}</p>
                  <a href="#" className="mt-6 font-Urbanist text-[#0A1D5E] hover:underline">Learn More →</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default InsurancePlans