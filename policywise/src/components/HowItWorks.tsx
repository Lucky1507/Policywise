import Image from 'next/image';

const HowItWorks = () => {
  const steps = [
    { num: 1, title: 'Get a Quote', description: 'Fill out a simple form or chat with our voicebot to find the best policy options for you.', image: '/illu-step1.png' },
    { num: 2, title: 'Customize Your Plan', description: 'Adjust your coverage limits and add-ons to fit your specific needs and budget.', image: '/illu-step2.png' },
    { num: 3, title: 'Purchase and Manage Online', description: 'Buy your policy online instantly and manage it anytime through your secure account dashboard.', image: '/illu-step3.png' },
    { num: 4, title: 'File Claims Hassle-Free', description: 'Access our 24/7 claims support and track your claim status in real time.', image: '/illu-step4.png' },
  ];

   return (
    <section className="py-20 bg-[]#FFFFFF">
      <div className="container mx-auto px-4 text-center">
        <span className="inline-block px-6 py-2 rounded-full border border-[#FFFFFF] bg-[#f3f3f3] text-[#0A1D5E] text-sm font-Urbanist mb-6">How It Works</span>
        <h2 className="text-5xl md:text-6xl font-Urbanist font-bold text-[#0A1D5E] mt-2">
          Getting Covered is Easy
        </h2>

        {/* Use space-y for vertical spacing between steps */}
       <div className="mt-20 space-y-24">
          {steps.map((step, index) => (
            <div key={step.num}>
              {/* --- RENDER THIS LAYOUT FOR EVEN ROWS (Step 1, 3, etc.) --- */}
              {index % 2 === 0 && (
                <div className="flex flex-col md:flex-row items-center justify-center gap-24">
                  
                  {/* Text Box Column (Order 1) */}
                  <div className="relative w-full md:w-[500px] h-[244px] text-center md:order-1">
                    <div 
                      className={`
                        relative bg-gray-100 p-8 rounded-lg shadow-md 
                        border-2 border-gray-100
                        after:hidden md:after:block after:content-[''] after:absolute after:top-1/2 after:-translate-y-1/2 after:w-150 after:border-t-2 after:border-dashed after:border-orange-400
                        after:left-full
                        ${index > 0 ? "before:hidden md:before:block before:content-[''] before:absolute before:bottom-full before:left-1/2 before:-translate-x-1/2 before:h-29 before:w-0 before:border-l-2 before:border-dashed before:border-orange-400" : ''}
                      `}
                    >
                      <div className="hidden md:block absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-brand-orange rounded-full border-4 border-gray-50 left-[calc(100%)] ml-4"></div>
                      <h3 className="text-2xl font-Urbanist text-[#000000]">Step {step.num}: {step.title}</h3>
                      <p className="mt-4 text-[#6E6E6E]">{step.description}</p>
                    </div>
                  </div>

                  {/* Image Column (Order 2) */}
                  <div className="w-full md:w-1/2 flex justify-center md:order-2">
                    <Image 
                      src={step.image} 
                      alt={step.title}
                      width={296}
                      height={304}
                      className="object-contain translate-x-28"
                    />
                  </div>
                </div>
              )}

              {/* --- RENDER THIS LAYOUT FOR ODD ROWS (Step 2, 4, etc.) --- */}
              {index % 2 !== 0 && (
                <div className="flex flex-col md:flex-row items-center justify-center gap-24">
                  
                  {/* Text Box Column (Order 2) */}
                  <div className="relative w-full md:w-[500px] h-[244px] text-center md:order-2">
                    <div 
                      className={`
                        relative bg-gray-100 p-8 rounded-lg shadow-md 
                        border-2 border-transparent
                        after:hidden md:after:block after:content-[''] after:absolute after:top-1/2 after:-translate-y-1/2 after:w-150 after:border-t-2 after:border-dashed after:border-orange-400
                        after:right-full
                        before:hidden md:before:block before:content-[''] before:absolute before:bottom-full before:left-1/2 before:-translate-x-1/2 before:h-29 before:w-0 before:border-l-2 before:border-dashed before:border-orange-400
                      `}
                    >
                      <div className="hidden md:block absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-brand-orange rounded-full border-4 border-gray-50 right-[calc(100%)] mr-4"></div>
                      <h3 className="text-2xl font-Urbanist text-[#000000]">Step {step.num}: {step.title}</h3>
                      <p className="mt-4 text-[#6E6E6E]">{step.description}</p>
                    </div>
                  </div>

                  {/* Image Column (Order 1) */}
                  <div className="w-full md:w-1/2 flex justify-center md:order-1">
                    <Image 
                      src={step.image} 
                      alt={step.title}
                      width={296}
                      height={304}
                      className="object-contain -translate-x-28"
                    />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;